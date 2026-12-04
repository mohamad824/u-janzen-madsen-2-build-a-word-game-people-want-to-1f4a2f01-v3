/* Chromaword paint engine: region state, word chain, ink, scoring, stars.
   Written formulas (also shown on screen):
   - Word base points: 50 + 10 per letter. Chained words multiply by the chain multiplier (x2..x5).
   - Ink: scene starts at 100. Wrong guess -8. Chained word +4 ink (max 100).
   - Stars: 3 stars if ink >= 55 at completion, 2 if >= 30, else 1.
   - Ink bonus at completion: ink remaining x 2. Total = word points + chain bonus + ink bonus.
   - Ink refill costs 150 score points and restores 50 ink. */
(function () {
  var C = (window.Chroma = window.Chroma || {});

  C.RULES = {
    startInk: 100,
    wrongInk: 8,
    chainRefund: 4,
    maxMultiplier: 5,
    refillCost: 150,
    refillInk: 50,
    hintFirst: 10,
    hintVowels: 15,
    hintClue: 5
  };

  C.wordBase = function (word) { return 50 + 10 * word.length; };
  C.starsForInk = function (ink) { return ink >= 55 ? 3 : ink >= 30 ? 2 : 1; };
  C.inkBonus = function (ink) { return Math.max(0, ink) * 2; };

  C.newSceneState = function (sceneIndex) {
    var scene = C.SCENES[sceneIndex];
    return {
      sceneIndex: sceneIndex,
      painted: [],
      selected: 0,
      ink: C.RULES.startInk,
      score: 0,
      wordPoints: 0,
      chainBonus: 0,
      hintsInkSpent: 0,
      chainLetter: null,
      multiplier: 1,
      chainRun: 0,
      bestChain: 0,
      guesses: 0,
      correct: 0,
      complete: false,
      regions: scene.regions.map(function (rg, i) {
        return {
          tiles: C.makeBank(rg.word, "scene" + sceneIndex + "-region" + i),
          slots: C.emptySlots(rg.word.length),
          clueBought: false,
          firstBought: false,
          vowelsBought: false
        };
      })
    };
  };

  C.selectRegion = function (state, idx) {
    if (state.painted.indexOf(idx) >= 0) return false;
    state.selected = idx;
    return true;
  };
  C.cycleRegion = function (state, dir) {
    var n = C.SCENES[state.sceneIndex].regions.length;
    var idx = state.selected;
    for (var k = 0; k < n; k++) {
      idx = (idx + dir + n) % n;
      if (state.painted.indexOf(idx) < 0) { state.selected = idx; return idx; }
    }
    return state.selected;
  };
  C.nextUnpainted = function (state) {
    var n = C.SCENES[state.sceneIndex].regions.length;
    for (var k = 1; k <= n; k++) {
      var idx = (state.selected + k) % n;
      if (state.painted.indexOf(idx) < 0) return idx;
    }
    return -1;
  };

  /* Check the current guess for the selected region. Slots must be full.
     Returns a result object describing what happened. */
  C.checkGuess = function (state) {
    var scene = C.SCENES[state.sceneIndex];
    var idx = state.selected;
    var rg = scene.regions[idx];
    var rs = state.regions[idx];
    if (!C.slotsFull(rs.slots)) return { type: "incomplete" };
    var guess = C.slotsWord(rs.slots, rs.tiles);
    state.guesses++;

    if (guess !== rg.word) {
      var analysis = C.analyzeWrong(guess, rg.word);
      state.ink = Math.max(0, state.ink - C.RULES.wrongInk);
      var returned = analysis.positions.slice();
      returned.forEach(function (pos) { C.returnSlot(rs.slots, rs.tiles, pos); });
      return {
        type: "wrong",
        guess: guess,
        wrongCount: analysis.count,
        returnedPositions: returned,
        ink: state.ink,
        outOfInk: state.ink <= 0
      };
    }

    state.correct++;
    var chained = state.chainLetter !== null && rg.word.charAt(0) === state.chainLetter;
    var chainBreak = state.chainLetter !== null && !chained;
    if (chained) {
      state.multiplier = Math.min(C.RULES.maxMultiplier, state.multiplier + 1);
      state.chainRun++;
      state.ink = Math.min(C.RULES.startInk, state.ink + C.RULES.chainRefund);
    } else {
      state.multiplier = 1;
      state.chainRun = 1;
    }
    if (state.chainRun > state.bestChain) state.bestChain = state.chainRun;
    var base = C.wordBase(rg.word);
    var gained = base * state.multiplier;
    state.wordPoints += base;
    state.chainBonus += gained - base;
    state.score += gained;
    state.chainLetter = rg.word.charAt(rg.word.length - 1);
    state.painted.push(idx);
    state.complete = state.painted.length === scene.regions.length;

    var result = {
      type: "correct",
      region: idx,
      word: rg.word,
      feedback: rg.feedback,
      chained: chained,
      chainBreak: chainBreak,
      multiplier: state.multiplier,
      gained: gained,
      base: base,
      chainLetter: state.chainLetter,
      complete: state.complete
    };
    if (!state.complete) {
      var next = C.nextUnpainted(state);
      if (next >= 0) state.selected = next;
    }
    return result;
  };

  C.breakdown = function (state) {
    var bonus = C.inkBonus(state.ink);
    return {
      wordPoints: state.wordPoints,
      chainBonus: state.chainBonus,
      inkBonus: bonus,
      hintsInkSpent: state.hintsInkSpent,
      total: state.wordPoints + state.chainBonus + bonus,
      stars: C.starsForInk(state.ink),
      ink: state.ink
    };
  };

  C.canRefill = function (state) { return state.score >= C.RULES.refillCost; };
  C.refillInk = function (state) {
    if (!C.canRefill(state)) return false;
    state.score -= C.RULES.refillCost;
    state.ink = C.RULES.refillInk;
    return true;
  };

  /* Longest chain path (word -> next word starting with its last letter) within a word list. */
  C.longestChainPath = function (words) {
    var best = 0;
    var n = words.length;
    function dfs(last, used, len) {
      if (len > best) best = len;
      for (var i = 0; i < n; i++) {
        if (used[i]) continue;
        if (last === null || words[i].charAt(0) === last) {
          used[i] = true;
          dfs(words[i].charAt(words[i].length - 1), used, len + 1);
          used[i] = false;
        }
      }
    }
    dfs(null, words.map(function () { return false; }), 0);
    return best;
  };
})();
