/* Chromaword deterministic screenshot states, selected with ?shot=cover|howto|complete|gallery.
   Rendered through the normal render path with fixed state: no randomness. */
(function () {
  var C = (window.Chroma = window.Chroma || {});

  C.shotName = function () {
    try {
      var q = new URLSearchParams(window.location.search);
      var v = q.get("shot");
      return ["cover", "howto", "complete", "gallery"].indexOf(v) >= 0 ? v : null;
    } catch (e) {
      return null;
    }
  };

  function coverState() {
    var state = C.newSceneState(6); /* Scene 7 of 20: Owlwood Clearing */
    state.painted = [0, 1, 2]; /* OWL, LEAF, FERN: the left half is color, the right half gray */
    state.selected = 3; /* NEST */
    state.ink = 72;
    state.wordPoints = 260;
    state.chainBonus = 270;
    state.score = 530;
    state.multiplier = 3;
    state.chainLetter = "N";
    state.chainRun = 3;
    state.bestChain = 3;
    state.guesses = 3;
    state.correct = 3;
    state.hintsInkSpent = 5;
    var rs = state.regions[3];
    rs.clueBought = true;
    C.forceLetterIntoSlot(rs.slots, rs.tiles, 0, "N");
    C.forceLetterIntoSlot(rs.slots, rs.tiles, 1, "E");
    return state;
  }

  function completeState() {
    var state = C.newSceneState(6);
    state.painted = [0, 1, 2, 3, 4, 5];
    state.selected = 5;
    state.ink = 68;
    state.wordPoints = 520;
    state.chainBonus = 1220;
    state.score = 1740;
    state.multiplier = 5;
    state.chainLetter = "K";
    state.chainRun = 6;
    state.bestChain = 6;
    state.guesses = 7;
    state.correct = 6;
    state.hintsInkSpent = 15;
    state.complete = true;
    return state;
  }

  function gallerySave() {
    var save = { unlocked: 9, scenes: {}, totals: { guesses: 54, correct: 48, bestChain: 5 }, muted: false };
    var stars = [3, 3, 2, 3, 3, 2, 3, 2];
    var best = [1420, 1510, 1180, 1490, 1660, 1210, 1876, 1195];
    stars.forEach(function (s, i) {
      save.scenes[i] = { stars: s, best: best[i], completed: true };
    });
    return save;
  }

  C.applyShot = function (app, name) {
    if (name === "cover") {
      app.save = gallerySave();
      app.state = coverState();
      app.screen = "play";
      app.message = "The fern spreads emerald fans across the clearing floor. Chain ×3 — a word starting with N keeps the chain alive.";
      app.justPainted = 2;
    } else if (name === "howto") {
      app.screen = "howto";
    } else if (name === "complete") {
      app.save = gallerySave();
      app.state = completeState();
      app.screen = "complete";
      app.message = "Scene complete — every region is painted.";
    } else if (name === "gallery") {
      app.save = gallerySave();
      app.screen = "gallery";
    }
  };
})();
