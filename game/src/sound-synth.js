/* Chromaword sound: WebAudio synth only, no audio files. */
(function () {
  var C = (window.Chroma = window.Chroma || {});
  var ctx = null;
  C.muted = false;

  function ensure() {
    if (ctx) return ctx;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    return ctx;
  }

  function tone(freq, dur, type, gain, when) {
    if (C.muted) return;
    var ac = ensure();
    if (!ac) return;
    if (ac.state === "suspended") ac.resume();
    var t = ac.currentTime + (when || 0);
    var osc = ac.createOscillator();
    var g = ac.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(gain || 0.12, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(g);
    g.connect(ac.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  C.sound = {
    click: function () { tone(660, 0.06, "square", 0.05); },
    place: function () { tone(440, 0.07, "triangle", 0.09); },
    back: function () { tone(330, 0.06, "triangle", 0.07); },
    paint: function (multiplier) {
      var base = 523 * Math.pow(1.122, (multiplier || 1) - 1);
      tone(base, 0.16, "sine", 0.14);
      tone(base * 1.25, 0.2, "sine", 0.12, 0.07);
      tone(base * 1.5, 0.28, "sine", 0.11, 0.14);
    },
    wrong: function () { tone(150, 0.22, "sawtooth", 0.1); tone(110, 0.26, "sawtooth", 0.08, 0.05); },
    hint: function () { tone(880, 0.1, "sine", 0.09); tone(1174, 0.14, "sine", 0.07, 0.06); },
    complete: function () {
      [523, 659, 784, 1046].forEach(function (f, i) { tone(f, 0.3, "triangle", 0.12, i * 0.11); });
    }
  };
})();
