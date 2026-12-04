/* Chromaword hints: bought with ink. First letter 10, vowels 15, detailed clue 5. */
(function () {
  var C = (window.Chroma = window.Chroma || {});

  function spend(state, cost) {
    if (state.ink < cost) return false;
    state.ink -= cost;
    state.hintsInkSpent += cost;
    return true;
  }

  C.buyHint = function (state, kind) {
    var scene = C.SCENES[state.sceneIndex];
    var idx = state.selected;
    var rg = scene.regions[idx];
    var rs = state.regions[idx];
    var word = rg.word;

    if (kind === "clue") {
      if (rs.clueBought) return { ok: false, reason: "already" };
      if (!spend(state, C.RULES.hintClue)) return { ok: false, reason: "ink" };
      rs.clueBought = true;
      return { ok: true, kind: kind, clue: rg.clue, ink: state.ink };
    }
    if (kind === "first") {
      if (rs.firstBought) return { ok: false, reason: "already" };
      if (!spend(state, C.RULES.hintFirst)) return { ok: false, reason: "ink" };
      rs.firstBought = true;
      C.forceLetterIntoSlot(rs.slots, rs.tiles, 0, word.charAt(0));
      return { ok: true, kind: kind, letter: word.charAt(0), ink: state.ink };
    }
    if (kind === "vowels") {
      if (rs.vowelsBought) return { ok: false, reason: "already" };
      if (!spend(state, C.RULES.hintVowels)) return { ok: false, reason: "ink" };
      rs.vowelsBought = true;
      var placed = [];
      for (var i = 0; i < word.length; i++) {
        if ("AEIOU".indexOf(word[i]) >= 0) {
          if (C.forceLetterIntoSlot(rs.slots, rs.tiles, i, word[i])) placed.push(i);
        }
      }
      return { ok: true, kind: kind, placed: placed, ink: state.ink };
    }
    return { ok: false, reason: "kind" };
  };
})();
