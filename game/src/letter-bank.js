/* Chromaword letter bank: deterministic tiles, slots, wrong-letter analysis. */
(function () {
  var C = (window.Chroma = window.Chroma || {});

  function hashSeed(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function rng(seed) {
    var s = seed || 1;
    return function () {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  /* Bank = the word's letters plus 4 deterministic decoys, shuffled by seed.
     The word is always spellable from its bank. */
  C.makeBank = function (word, seedKey) {
    var rand = rng(hashSeed(seedKey + "|" + word));
    var letters = word.split("");
    var alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    var decoys = [];
    var guard = 0;
    while (decoys.length < 4 && guard++ < 200) {
      var ch = alphabet[Math.floor(rand() * 26)];
      if (decoys.indexOf(ch) < 0) decoys.push(ch);
    }
    var tiles = letters.concat(decoys).map(function (ch, i) {
      return { id: i, letter: ch, used: false };
    });
    for (var i = tiles.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var t = tiles[i]; tiles[i] = tiles[j]; tiles[j] = t;
    }
    tiles.forEach(function (t, i) { t.id = i; });
    return tiles;
  };

  C.spellable = function (word, tiles) {
    var counts = {};
    tiles.forEach(function (t) { counts[t.letter] = (counts[t.letter] || 0) + 1; });
    for (var i = 0; i < word.length; i++) {
      if (!counts[word[i]]) return false;
      counts[word[i]]--;
    }
    return true;
  };

  /* Letters in the guess that do not belong in the answer at all,
     counting duplicates correctly. Returns {count, positions:[slotIndex]}. */
  C.analyzeWrong = function (guess, answer) {
    var counts = {};
    for (var i = 0; i < answer.length; i++) counts[answer[i]] = (counts[answer[i]] || 0) + 1;
    var positions = [];
    for (var j = 0; j < guess.length; j++) {
      var ch = guess[j];
      if (counts[ch] > 0) counts[ch]--;
      else positions.push(j);
    }
    return { count: positions.length, positions: positions };
  };

  /* Slot state helpers. Slots hold tile ids or null. */
  C.emptySlots = function (len) {
    var s = [];
    for (var i = 0; i < len; i++) s.push(null);
    return s;
  };
  C.slotsWord = function (slots, tiles) {
    return slots.map(function (id) { return id === null ? "" : tiles[id].letter; }).join("");
  };
  C.slotsFull = function (slots) {
    return slots.every(function (id) { return id !== null; });
  };
  C.placeTile = function (slots, tiles, tileId) {
    var idx = slots.indexOf(null);
    if (idx < 0 || tiles[tileId].used) return false;
    slots[idx] = tileId;
    tiles[tileId].used = true;
    return true;
  };
  C.returnSlot = function (slots, tiles, slotIdx) {
    var id = slots[slotIdx];
    if (id === null) return false;
    tiles[id].used = false;
    slots[slotIdx] = null;
    return true;
  };
  C.returnLast = function (slots, tiles) {
    for (var i = slots.length - 1; i >= 0; i--) {
      if (slots[i] !== null) return C.returnSlot(slots, tiles, i);
    }
    return false;
  };
  C.findTileForLetter = function (tiles, letter) {
    for (var i = 0; i < tiles.length; i++) {
      if (!tiles[i].used && tiles[i].letter === letter) return i;
    }
    return -1;
  };
  /* Put a specific letter into a specific slot (for hints), returning any displaced tile. */
  C.forceLetterIntoSlot = function (slots, tiles, slotIdx, letter) {
    if (slots[slotIdx] !== null && tiles[slots[slotIdx]].letter === letter) return true;
    if (slots[slotIdx] !== null) C.returnSlot(slots, tiles, slotIdx);
    var id = C.findTileForLetter(tiles, letter);
    if (id < 0) {
      /* the needed tile may be sitting in another slot: move it */
      for (var i = 0; i < slots.length; i++) {
        if (i !== slotIdx && slots[i] !== null && tiles[slots[i]].letter === letter) {
          id = slots[i];
          slots[i] = null;
          break;
        }
      }
    }
    if (id < 0) return false;
    slots[slotIdx] = id;
    tiles[id].used = true;
    return true;
  };
})();
