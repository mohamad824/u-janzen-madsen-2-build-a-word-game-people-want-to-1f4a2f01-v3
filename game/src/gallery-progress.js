/* Chromaword progress: localStorage save, scene unlocks, gallery totals. */
(function () {
  var C = (window.Chroma = window.Chroma || {});
  var KEY = "chromaword-save-v1";

  function blank() {
    return {
      unlocked: 1,
      scenes: {},
      totals: { guesses: 0, correct: 0, bestChain: 0 },
      muted: false
    };
  }

  C.loadSave = function () {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return blank();
      var data = JSON.parse(raw);
      if (!data || typeof data !== "object") return blank();
      if (typeof data.unlocked !== "number") data.unlocked = 1;
      if (!data.scenes) data.scenes = {};
      if (!data.totals) data.totals = { guesses: 0, correct: 0, bestChain: 0 };
      return data;
    } catch (e) {
      return blank();
    }
  };

  C.storeSave = function (save) {
    try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) { /* storage unavailable */ }
  };

  C.isUnlocked = function (save, sceneIndex) { return sceneIndex < save.unlocked; };
  C.isComplete = function (save, sceneIndex) {
    var rec = save.scenes[sceneIndex];
    return !!(rec && rec.completed);
  };

  C.recordCompletion = function (save, sceneIndex, breakdown, state) {
    var prev = save.scenes[sceneIndex] || { stars: 0, best: 0, completed: false };
    save.scenes[sceneIndex] = {
      stars: Math.max(prev.stars || 0, breakdown.stars),
      best: Math.max(prev.best || 0, breakdown.total),
      completed: true
    };
    if (sceneIndex + 2 > save.unlocked && sceneIndex + 1 < C.SCENES.length) {
      save.unlocked = sceneIndex + 2;
    }
    save.totals.guesses += state.guesses;
    save.totals.correct += state.correct;
    if (state.bestChain > save.totals.bestChain) save.totals.bestChain = state.bestChain;
    C.storeSave(save);
    return save;
  };

  C.galleryTotals = function (save) {
    var completed = 0, words = 0, stars = 0, bestScore = 0;
    C.SCENES.forEach(function (scene, i) {
      var rec = save.scenes[i];
      if (rec && rec.completed) {
        completed++;
        words += scene.regions.length;
        stars += rec.stars || 0;
        bestScore += rec.best || 0;
      }
    });
    var acc = save.totals.guesses > 0 ? Math.round((save.totals.correct / save.totals.guesses) * 100) : 100;
    return {
      scenesCompleted: completed,
      scenesTotal: C.SCENES.length,
      wordsPainted: words,
      bestChain: save.totals.bestChain,
      accuracy: acc,
      stars: stars,
      starsTotal: C.SCENES.length * 3,
      bestScore: bestScore
    };
  };

  C.firstUnfinished = function (save) {
    for (var i = 0; i < C.SCENES.length; i++) {
      if (!C.isComplete(save, i)) return i;
    }
    return C.SCENES.length - 1;
  };
})();
