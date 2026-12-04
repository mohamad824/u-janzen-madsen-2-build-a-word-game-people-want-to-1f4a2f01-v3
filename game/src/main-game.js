/* Chromaword main game: boot, screens, input, and the complete play loop. */
(function () {
  var C = (window.Chroma = window.Chroma || {});
  var app = {
    screen: "menu",
    save: null,
    state: null,
    message: "",
    justPainted: -1,
    flashSlots: [],
    shake: false,
    uid: 0
  };
  C.app = app;

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function nextUid() { return ++app.uid; }
  function scene() { return C.SCENES[app.state.sceneIndex]; }
  function chapter() { return C.CHAPTERS[scene().chapter]; }

  function starSVG(filled) {
    return '<svg class="star" viewBox="0 0 24 24"><path d="M12 1.8l3.1 6.9 7.5.7-5.6 5 1.7 7.3L12 17.9l-6.7 3.8L7 14.4 1.4 9.4l7.5-.7Z" fill="' + (filled ? "#f2c14e" : "#d8dce1") + '" stroke="#b8860b" stroke-width="1"/></svg>';
  }
  function starsRow(n) {
    var s = '<span class="stars">';
    for (var i = 0; i < 3; i++) s += starSVG(i < n);
    return s + "</span>";
  }

  function topbar(right) {
    return '<header class="topbar"><div class="logo">CHROMA<span>WORD</span></div><div class="top-right">' + right +
      '<button class="btn small" data-action="mute">' + (C.muted ? "Sound: Off" : "Sound: On") + '</button>' +
      '<button class="btn small" data-action="menu">Menu</button></div></header>';
  }

  /* ---------------- Menu ---------------- */
  function renderMenu() {
    var totals = C.galleryTotals(app.save);
    var next = C.firstUnfinished(app.save);
    var started = totals.scenesCompleted > 0 || app.save.unlocked > 1;
    var preview = C.renderSceneSVG(C.SCENES[6], [0, 1, 2], 3, nextUid(), false);
    return '<div class="screen menu-screen">' + topbar("") +
      '<div class="menu-grid"><div class="menu-copy">' +
      '<h1 class="title">Chromaword</h1><p class="tagline">Spell it into color.</p>' +
      '<p class="lede">Every scene begins in gray. Spell the right word and a region bursts into color. Chain your words — last letter to first letter — to multiply your score, and mind your ink: wrong guesses and hints drain it.</p>' +
      '<div class="menu-buttons"><button class="btn primary big" data-action="play">' + (started ? "Continue — Scene " + (next + 1) : "Play") + '</button>' +
      '<button class="btn big" data-action="howto">How to Play</button>' +
      '<button class="btn big" data-action="gallery">Gallery</button></div>' +
      '<div class="totals-chips"><span>Scenes painted: <b>' + totals.scenesCompleted + " / 20</b></span><span>Stars: <b>" + totals.stars + " / 60</b></span><span>Best chain: <b>×" + totals.bestChain + "</b></span><span>Accuracy: <b>" + totals.accuracy + "%</b></span></div>" +
      '</div><div class="menu-art"><div class="frame">' + preview + '</div><p class="frame-caption">Owlwood Clearing, half painted — the gray side is waiting for its words.</p></div></div></div>';
  }

  /* ---------------- How to play ---------------- */
  function renderHowto() {
    return '<div class="screen">' + topbar("") +
      '<div class="howto-wrap"><h1 class="screen-title">How to Play</h1><div class="howto-grid">' +
      '<section class="card"><h2>1 · Paint the gray</h2><p>Each scene is a gray painting with <b>5–7 regions</b>. Pick an unpainted region, read its clue category, and spell its word from the letter bank. A correct word paints the region in full color.</p></section>' +
      '<section class="card"><h2>2 · Spell it</h2><p>Click letter tiles or type <b>A–Z</b>. Click a filled slot or press <b>Backspace</b> to return a letter. When the slots are full, your guess is checked at once. Pick regions by clicking them, or cycle with <b>Tab</b> / arrow keys.</p></section>' +
      '<section class="card"><h2>3 · Chain your words</h2><p>A correct word\'s <b>last letter</b> becomes the chain letter. If your next correct word <b>starts with that letter</b>, the multiplier rises: <b>×2, ×3, up to ×5</b>, and you get <b>+4 ink</b> back. A word that does not chain resets the multiplier to ×1. You choose the order — plan a chain path!</p></section>' +
      '<section class="card"><h2>4 · Mind the ink</h2><p>Each scene starts with <b>100 ink</b>. A wrong guess costs <b>−8 ink</b> and returns the letters that do not belong in the word at all. Hints cost ink: first letter <b>10</b>, vowels <b>15</b>, detailed clue <b>5</b>. At 0 ink, refill 50 ink for <b>150 points</b> — or restart the scene.</p></section>' +
      '<section class="card"><h2>5 · Score &amp; stars</h2><p>Each word scores <b>50 + 10 per letter</b>, times the chain multiplier. Finishing adds an <b>ink bonus: ink left × 2</b>. Stars: <b>3 stars</b> if ink ≥ 55, <b>2 stars</b> if ink ≥ 30, otherwise <b>1 star</b>.</p></section>' +
      '<section class="card"><h2>6 · The exhibition</h2><p>Paint all <b>20 scenes</b> across Harbor, Forest, Market, Observatory and Festival. Scenes unlock in order and can be replayed for better stars. Your gallery keeps every finished painting.</p></section>' +
      '</div><div class="center"><button class="btn primary big" data-action="play">Start Painting</button> <button class="btn big" data-action="menu">Back to Menu</button></div></div></div>';
  }

  /* ---------------- Play ---------------- */
  function renderPlay() {
    var st = app.state;
    var sc = scene();
    var ch = chapter();
    var rg = sc.regions[st.selected];
    var rs = st.regions[st.selected];
    var svg = C.renderSceneSVG(sc, st.painted, st.selected, nextUid(), true);
    var chainBadge = st.chainLetter
      ? '<div class="chain-badge">CHAIN <b>×' + st.multiplier + '</b> — start with <b>' + st.chainLetter + "</b> to grow it</div>"
      : '<div class="chain-badge idle">No chain yet — your first word sets the chain letter</div>';
    var chainForecast = "";
    if (st.chainLetter) {
      var chainable = sc.regions.map(function (r, i) { return i; }).filter(function (i) {
        return st.painted.indexOf(i) < 0 && sc.regions[i].word.charAt(0) === st.chainLetter;
      });
      if (chainable.indexOf(st.selected) >= 0) {
        chainForecast = '<div class="chain-forecast">This region chains! Paint it for ×' + Math.min(5, st.multiplier + 1) + " and +4 ink.</div>";
      } else if (chainable.length) {
        chainForecast = '<div class="chain-forecast">Chain forecast: ' + chainable.map(function (i) { return "Region " + (i + 1) + " (" + esc(sc.regions[i].cat) + ")"; }).join(", ") + " starts with " + st.chainLetter + ".</div>";
      } else {
        chainForecast = '<div class="chain-forecast">Chain forecast: no unpainted region starts with ' + st.chainLetter + " — the next word will break the chain.</div>";
      }
    }
    var slots = rs.slots.map(function (id, i) {
      var cls = "slot" + (id !== null ? " filled" : "") + (app.flashSlots.indexOf(i) >= 0 ? " flash" : "");
      return '<button class="' + cls + '" data-action="slot" data-slot="' + i + '">' + (id !== null ? rs.tiles[id].letter : "") + "</button>";
    }).join("");
    var tiles = rs.tiles.map(function (t) {
      return '<button class="tile' + (t.used ? " used" : "") + '" data-action="tile" data-tile="' + t.id + '"' + (t.used ? " disabled" : "") + ">" + t.letter + "</button>";
    }).join("");
    var pips = sc.regions.map(function (r, i) {
      var cls = st.painted.indexOf(i) >= 0 ? "pip painted" : (i === st.selected ? "pip current" : "pip");
      return '<span class="' + cls + '" title="Region ' + (i + 1) + '"></span>';
    }).join("");
    var inkPct = Math.max(0, Math.min(100, st.ink));
    var refill = "";
    if (st.ink <= 0 && !st.complete) {
      refill = '<div class="refill-box"><b>Out of ink!</b>' +
        (C.canRefill(st)
          ? '<p>Refill 50 ink for 150 score points.</p><button class="btn primary" data-action="refill">Refill Ink (−150 pts)</button>'
          : "<p>You cannot afford a refill (150 pts). Restart the scene to try again.</p>") +
        ' <button class="btn" data-action="restart">Restart Scene</button></div>';
    }
    var clueLine = rs.clueBought ? '<p class="detail-clue">' + esc(rg.clue) + "</p>" : '<p class="detail-clue hidden-clue">Detailed clue hidden — buy it for 5 ink.</p>';

    return '<div class="screen play-screen" style="--accent:' + ch.accent + ';--accent2:' + ch.accent2 + '">' +
      topbar('<span class="hud-score">Score <b>' + st.score + '</b></span><span class="hud-scene">Scene ' + (st.sceneIndex + 1) + " / 20 · " + ch.name + "</span>") +
      '<div class="play-grid"><section class="scene-col">' +
      '<h1 class="scene-title">' + esc(sc.title) + ' <span class="scene-sub">' + ch.name + " · " + ch.mood + "</span></h1>" +
      '<div class="frame play-frame">' + svg + "</div>" +
      '<div class="feedback-bar">' + esc(app.message || "Pick a gray region and spell its word.") + "</div>" +
      '<div class="progress-row"><span class="pips">' + pips + '</span><span>' + st.painted.length + " of " + sc.regions.length + " regions painted</span></div>" +
      '</section><aside class="panel">' +
      chainBadge + chainForecast +
      '<div class="ink-row"><span class="ink-label">Ink</span><div class="ink-meter"><div class="ink-fill" style="width:' + inkPct + '%"></div></div><b>' + st.ink + " / 100</b></div>" +
      '<div class="clue-card"><div class="clue-top">Region ' + (st.selected + 1) + " · " + rg.word.length + ' letters</div><div class="clue-cat">' + esc(rg.cat) + "</div>" + clueLine + "</div>" +
      '<div class="slots' + (app.shake ? " shake" : "") + '">' + slots + "</div>" +
      '<div class="bank">' + tiles + "</div>" +
      '<div class="hints"><button class="btn hint" data-action="hint" data-hint="first"' + (rs.firstBought ? " disabled" : "") + '>First Letter · 10 ink</button>' +
      '<button class="btn hint" data-action="hint" data-hint="vowels"' + (rs.vowelsBought ? " disabled" : "") + '>Vowels · 15 ink</button>' +
      '<button class="btn hint" data-action="hint" data-hint="clue"' + (rs.clueBought ? " disabled" : "") + '>Clue · 5 ink</button></div>' +
      refill +
      '<div class="panel-actions"><button class="btn" data-action="clear">Clear Letters</button><button class="btn" data-action="restart">Restart Scene</button><button class="btn" data-action="howto">How to Play</button></div>' +
      '<p class="formula">Word = 50 + 10 per letter, × chain multiplier · Ink bonus = ink × 2<br>Stars: 3 if ink ≥ 55 · 2 if ink ≥ 30 · 1 otherwise</p>' +
      "</aside></div>" +
      '<footer class="controls-hint">Click a region or press Tab / ← → to choose · Type A–Z or click tiles · Backspace returns a letter</footer></div>';
  }

  /* ---------------- Complete ---------------- */
  function renderComplete() {
    var st = app.state;
    var sc = scene();
    var b = C.breakdown(st);
    var svg = C.renderSceneSVG(sc, st.painted, -1, nextUid(), false);
    var isLast = st.sceneIndex === C.SCENES.length - 1;
    return '<div class="screen">' + topbar("") +
      '<div class="complete-grid"><div><h1 class="screen-title">Scene Complete!</h1><div class="frame">' + svg + '</div><p class="frame-caption">' + esc(sc.title) + " — fully painted.</p></div>" +
      '<div class="breakdown card"><div class="stars-big">' + starsRow(b.stars) + "</div>" +
      '<table class="score-table">' +
      "<tr><td>Word points</td><td>" + b.wordPoints + "</td></tr>" +
      "<tr><td>Chain bonus</td><td>+" + b.chainBonus + "</td></tr>" +
      "<tr><td>Ink bonus (ink " + b.ink + " × 2)</td><td>+" + b.inkBonus + "</td></tr>" +
      "<tr><td>Hints spent</td><td>" + b.hintsInkSpent + " ink</td></tr>" +
      '<tr class="total-row"><td>Total</td><td>' + b.total + "</td></tr></table>" +
      '<p class="formula">Stars: 3 if ink ≥ 55 · 2 if ink ≥ 30 · 1 otherwise — you finished with ' + b.ink + " ink.</p>" +
      '<div class="menu-buttons">' +
      (isLast ? '<button class="btn primary big" data-action="exhibition">Visit the Exhibition</button>' : '<button class="btn primary big" data-action="next">Next Scene</button>') +
      '<button class="btn big" data-action="replay">Replay Scene</button>' +
      '<button class="btn big" data-action="gallery">Gallery</button></div></div></div></div>';
  }

  /* ---------------- Gallery ---------------- */
  function renderGallery() {
    var t = C.galleryTotals(app.save);
    var cards = C.SCENES.map(function (sc, i) {
      var ch = C.CHAPTERS[sc.chapter];
      var unlocked = C.isUnlocked(app.save, i);
      var done = C.isComplete(app.save, i);
      var painted = done ? sc.regions.map(function (_, k) { return k; }) : [];
      var svg = C.renderSceneSVG(sc, painted, -1, nextUid(), false);
      var rec = app.save.scenes[i] || {};
      return '<div class="gallery-card' + (unlocked ? "" : " locked") + '"><div class="frame small">' + svg + "</div>" +
        "<h3>" + (i + 1) + ". " + esc(sc.title) + "</h3>" +
        '<div class="g-row">' + (done ? starsRow(rec.stars || 0) + ' <span class="g-best">' + (rec.best || 0) + "</span>" : '<span class="g-sub">' + (unlocked ? ch.name + " · not painted" : "Locked") + "</span>") +
        (unlocked ? '<button class="btn small g-btn" data-action="scene" data-scene="' + i + '">' + (done ? "Replay" : "Paint") + "</button>" : "") +
        "</div></div>";
    }).join("");
    return '<div class="screen">' + topbar("") +
      '<div class="gallery-wrap"><h1 class="screen-title">The Gallery</h1>' +
      '<div class="totals-bar"><span>Scenes completed: <b>' + t.scenesCompleted + " of 20</b></span><span>Words painted: <b>" + t.wordsPainted + "</b></span><span>Best chain: <b>×" + t.bestChain + "</b></span><span>Accuracy: <b>" + t.accuracy + "%</b></span><span>Stars: <b>" + t.stars + " of 60</b></span></div>" +
      '<div class="gallery-grid">' + cards + "</div></div></div>";
  }

  /* ---------------- Exhibition ---------------- */
  function renderExhibition() {
    var t = C.galleryTotals(app.save);
    var svg = C.renderSceneSVG(C.SCENES[19], C.SCENES[19].regions.map(function (_, k) { return k; }), -1, nextUid(), false);
    return '<div class="screen">' + topbar("") +
      '<div class="exhibition-wrap"><h1 class="screen-title">The Grand Exhibition</h1>' +
      '<p class="lede center">Every gray canvas is painted. Twenty scenes, ' + t.wordsPainted + " words, and a best chain of ×" + t.bestChain + " — the exhibition is yours.</p>" +
      '<div class="frame exhibition-frame">' + svg + "</div>" +
      '<div class="totals-bar"><span>Scenes: <b>' + t.scenesCompleted + " of 20</b></span><span>Words painted: <b>" + t.wordsPainted + "</b></span><span>Stars: <b>" + t.stars + " of 60</b></span><span>Accuracy: <b>" + t.accuracy + "%</b></span><span>Total best score: <b>" + t.bestScore + "</b></span></div>" +
      '<div class="center"><button class="btn primary big" data-action="gallery">Walk the Gallery</button> <button class="btn big" data-action="scene" data-scene="0">Paint Again from Scene 1</button></div></div></div>';
  }

  function render() {
    var root = document.getElementById("app");
    var html;
    if (app.screen === "menu") html = renderMenu();
    else if (app.screen === "howto") html = renderHowto();
    else if (app.screen === "play") html = renderPlay();
    else if (app.screen === "complete") html = renderComplete();
    else if (app.screen === "gallery") html = renderGallery();
    else if (app.screen === "exhibition") html = renderExhibition();
    else html = renderMenu();
    root.innerHTML = html;
    if (app.justPainted >= 0 && app.screen === "play") {
      var g = root.querySelectorAll(".region")[app.justPainted];
      if (g) g.classList.add("just-painted");
    }
  }
  C.render = render;

  /* ---------------- Flow ---------------- */
  function startScene(idx) {
    app.state = C.newSceneState(idx);
    app.screen = "play";
    app.justPainted = -1;
    app.flashSlots = [];
    app.message = "Scene " + (idx + 1) + ": " + C.SCENES[idx].title + ". Pick a gray region and spell its word. Plan your chain: a word's last letter starts the next link.";
    render();
  }
  C.startScene = startScene;

  function afterGuess() {
    var st = app.state;
    var rs = st.regions[st.selected];
    if (!C.slotsFull(rs.slots)) { render(); return; }
    var res = C.checkGuess(st);
    if (res.type === "wrong") {
      C.sound.wrong();
      app.shake = true;
      app.flashSlots = res.returnedPositions;
      app.message = "Not quite — " + res.wrongCount + (res.wrongCount === 1 ? " letter does" : " letters do") + " not belong in this word at all, so " + (res.wrongCount === 1 ? "it flew" : "they flew") + " back to the bank. Ink −8" + (res.outOfInk ? ". You are out of ink!" : ".");
      render();
      setTimeout(function () { app.shake = false; app.flashSlots = []; render(); }, 650);
      return;
    }
    if (res.type === "correct") {
      C.sound.paint(res.multiplier);
      app.justPainted = res.region;
      var chainNote = res.chained
        ? " Chain ×" + res.multiplier + "! +" + res.gained + " points and +4 ink."
        : (res.chainBreak ? " Chain break — the multiplier resets to ×1. +" + res.gained + " points." : " +" + res.gained + " points.");
      app.message = res.feedback + chainNote + (res.complete ? "" : " Next chain letter: " + res.chainLetter + ".");
      render();
      if (res.complete) {
        C.sound.complete();
        var b = C.breakdown(st);
        C.recordCompletion(app.save, st.sceneIndex, b, st);
        setTimeout(function () { app.screen = "complete"; render(); }, 1100);
      }
    }
  }

  function placeTile(tileId) {
    var st = app.state;
    var rs = st.regions[st.selected];
    if (C.placeTile(rs.slots, rs.tiles, tileId)) {
      C.sound.place();
      afterGuess();
    }
  }

  function onAction(action, el) {
    if (action === "mute") {
      C.muted = !C.muted;
      app.save.muted = C.muted;
      C.storeSave(app.save);
      render();
      return;
    }
    if (action === "menu") { C.sound.click(); app.screen = "menu"; render(); return; }
    if (action === "howto") { C.sound.click(); app.screen = "howto"; render(); return; }
    if (action === "gallery") { C.sound.click(); app.screen = "gallery"; render(); return; }
    if (action === "play") { C.sound.click(); startScene(C.firstUnfinished(app.save)); return; }
    if (action === "scene") { C.sound.click(); startScene(parseInt(el.getAttribute("data-scene"), 10)); return; }
    if (action === "exhibition") { C.sound.click(); app.screen = "exhibition"; render(); return; }
    if (action === "next") { C.sound.click(); startScene(Math.min(app.state.sceneIndex + 1, C.SCENES.length - 1)); return; }
    if (action === "replay") { C.sound.click(); startScene(app.state.sceneIndex); return; }
    if (app.screen !== "play" || !app.state) return;
    var st = app.state;
    var rs = st.regions[st.selected];
    if (action === "tile") { placeTile(parseInt(el.getAttribute("data-tile"), 10)); return; }
    if (action === "slot") {
      if (C.returnSlot(rs.slots, rs.tiles, parseInt(el.getAttribute("data-slot"), 10))) C.sound.back();
      render();
      return;
    }
    if (action === "clear") {
      rs.slots.forEach(function (_, i) { C.returnSlot(rs.slots, rs.tiles, i); });
      C.sound.back();
      render();
      return;
    }
    if (action === "restart") { C.sound.click(); startScene(st.sceneIndex); return; }
    if (action === "refill") {
      if (C.refillInk(st)) { C.sound.hint(); app.message = "Ink refilled to 50 for 150 points. Paint on!"; }
      render();
      return;
    }
    if (action === "hint") {
      var kind = el.getAttribute("data-hint");
      var res = C.buyHint(st, kind);
      if (res.ok) {
        C.sound.hint();
        if (kind === "clue") app.message = "Detailed clue revealed for 5 ink.";
        else if (kind === "first") app.message = "First letter revealed: " + res.letter + " (−10 ink).";
        else app.message = "Vowels revealed (−15 ink).";
        afterGuess();
      } else {
        app.message = res.reason === "ink" ? "Not enough ink for that hint." : "That hint is already revealed.";
        render();
      }
      return;
    }
  }

  function boot() {
    app.save = C.loadSave();
    C.muted = !!app.save.muted;
    var shot = C.shotName();
    if (shot) C.applyShot(app, shot);
    var root = document.getElementById("app");
    root.addEventListener("click", function (ev) {
      var regionEl = ev.target.closest ? ev.target.closest("[data-region]") : null;
      if (regionEl && app.screen === "play") {
        var idx = parseInt(regionEl.getAttribute("data-region"), 10);
        if (C.selectRegion(app.state, idx)) {
          C.sound.click();
          app.message = "Region " + (idx + 1) + " selected: " + C.SCENES[app.state.sceneIndex].regions[idx].cat + ". Spell its " + C.SCENES[app.state.sceneIndex].regions[idx].word.length + "-letter word.";
          render();
        }
        return;
      }
      var el = ev.target.closest ? ev.target.closest("[data-action]") : null;
      if (el) onAction(el.getAttribute("data-action"), el);
    });
    document.addEventListener("keydown", function (ev) {
      if (app.screen !== "play" || !app.state) {
        if (ev.key === "Escape") { app.screen = "menu"; render(); }
        return;
      }
      var st = app.state;
      var rs = st.regions[st.selected];
      if (ev.key === "Tab" || ev.key === "ArrowRight") {
        ev.preventDefault();
        C.cycleRegion(st, 1);
        C.sound.click();
        render();
      } else if (ev.key === "ArrowLeft") {
        ev.preventDefault();
        C.cycleRegion(st, -1);
        C.sound.click();
        render();
      } else if (ev.key === "Backspace") {
        ev.preventDefault();
        if (C.returnLast(rs.slots, rs.tiles)) C.sound.back();
        render();
      } else if (ev.key === "Escape") {
        app.screen = "menu";
        render();
      } else if (/^[a-zA-Z]$/.test(ev.key)) {
        var id = C.findTileForLetter(rs.tiles, ev.key.toUpperCase());
        if (id >= 0) placeTile(id);
      }
    });
    render();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
