/* Chromaword scene art: original inline SVG scenes authored in code. */
(function () {
  var C = (window.Chroma = window.Chroma || {});

  function shade(hex, amt) {
    var n = parseInt(hex.slice(1), 16);
    var r = Math.max(0, Math.min(255, (n >> 16) + amt));
    var g = Math.max(0, Math.min(255, ((n >> 8) & 255) + amt));
    var b = Math.max(0, Math.min(255, (n & 255) + amt));
    return "#" + ((r << 16) | (g << 8) | b).toString(16).padStart(6, "0");
  }
  C.shade = shade;

  var GRAY = { m: "#9aa0a6", d: "#666d76", l: "#dde1e6", a: "#7e868f" };

  function pal(color, painted, accent) {
    if (!painted) return GRAY;
    return { m: color, d: shade(color, -42), l: shade(color, 52), a: accent || shade(color, 24) };
  }

  var SHAPES = {
    sun: function (p) { return '<circle r="26" fill="' + p.m + '"/><g stroke="' + p.m + '" stroke-width="6" stroke-linecap="round"><path d="M0-44v-12M31-31l9-9M44 0h12M31 31l9 9M0 44v12M-31 31l-9 9M-44 0h-12M-31-31l-9-9"/></g><circle r="15" fill="' + p.l + '"/>'; },
    moon: function (p) { return '<path d="M18-34A38 38 0 1 0 18 34A29 29 0 1 1 18-34Z" fill="' + p.m + '"/><circle cx="-14" cy="-10" r="5" fill="' + p.d + '" opacity=".5"/><circle cx="-6" cy="12" r="4" fill="' + p.d + '" opacity=".5"/>'; },
    boat: function (p) { return '<path d="M-46 12h92l-12 24H-34Z" fill="' + p.d + '"/><rect x="-3" y="-46" width="6" height="58" fill="' + p.d + '"/><path d="M3-46L42 10H3Z" fill="' + p.m + '"/><path d="M-3-38L-34 10h31Z" fill="' + p.l + '"/><path d="M3-46l18 6-18 6Z" fill="' + p.a + '"/>'; },
    lantern: function (p) { return '<circle r="40" fill="' + p.l + '" opacity=".35"/><rect x="-20" y="-26" width="40" height="54" rx="14" fill="' + p.m + '"/><rect x="-12" y="-36" width="24" height="10" rx="4" fill="' + p.d + '"/><rect x="-12" y="28" width="24" height="8" rx="4" fill="' + p.d + '"/><ellipse cx="0" cy="2" rx="9" ry="16" fill="#fff7d6"/><path d="M0-52v10" stroke="' + p.d + '" stroke-width="4"/>'; },
    lamp: function (p) { return '<rect x="-4" y="-6" width="8" height="52" fill="' + p.d + '"/><circle cx="0" cy="-22" r="20" fill="' + p.m + '"/><circle cx="0" cy="-22" r="10" fill="#fff7d6"/><path d="M-22-38h44l-8-12h-28Z" fill="' + p.d + '"/><path d="M-18 46h36" stroke="' + p.d + '" stroke-width="6" stroke-linecap="round"/>'; },
    beacon: function (p) { return '<path d="M-14 46l6-66h16l6 66Z" fill="' + p.d + '"/><rect x="-12" y="-34" width="24" height="16" fill="' + p.m + '"/><circle cx="0" cy="-26" r="7" fill="#fff7d6"/><path d="M12-26l44-14v28Z" fill="' + p.l + '" opacity=".55"/><path d="M-12-26l-44-14v28Z" fill="' + p.l + '" opacity=".35"/><rect x="-16" y="-42" width="32" height="8" rx="3" fill="' + p.d + '"/>'; },
    net: function (p) { var s = '<path d="M-44-30h88l-10 66H-34Z" fill="' + p.l + '" opacity=".7"/>'; for (var i = -3; i <= 3; i++) { s += '<path d="M' + (i * 13) + '-30l' + (i * 3) + ' 66" stroke="' + p.d + '" stroke-width="2.5"/>'; } for (var j = 0; j < 5; j++) { s += '<path d="M' + (-42 + j * 3) + ' ' + (-16 + j * 13) + 'h' + (84 - j * 6) + '" stroke="' + p.d + '" stroke-width="2.5"/>'; } s += '<circle cx="-16" cy="16" r="8" fill="' + p.m + '"/><circle cx="14" cy="26" r="7" fill="' + p.m + '"/>'; return s; },
    wave: function (p) { return '<path d="M-52 22c10-30 34-46 58-38 20 6 24 24 12 34-10 8-24 2-22-10 1-9 12-12 18-5" fill="none" stroke="' + p.m + '" stroke-width="13" stroke-linecap="round"/><path d="M-52 38c14-8 24 4 38-2s24 4 38-2 20 2 28-2" fill="none" stroke="' + p.l + '" stroke-width="7" stroke-linecap="round"/><circle cx="20" cy="-22" r="5" fill="' + p.l + '"/><circle cx="38" cy="-10" r="4" fill="' + p.l + '"/>'; },
    fish: function (p) { return '<path d="M-44 0c14-18 40-22 58-6 8 7 8 17 0 24-18 16-44 12-58-6Z" fill="' + p.m + '"/><path d="M14 0l30-18c2 12 2 24 0 36Z" fill="' + p.d + '"/><circle cx="-28" cy="-3" r="4.5" fill="#fff"/><path d="M-10-14c6 8 6 20 0 28" stroke="' + p.l + '" stroke-width="4" fill="none"/><path d="M-2-20l10 8-12 4Z" fill="' + p.l + '"/>'; },
    crab: function (p) { return '<ellipse cx="0" cy="8" rx="30" ry="20" fill="' + p.m + '"/><circle cx="-38" cy="-14" r="13" fill="' + p.m + '"/><circle cx="38" cy="-14" r="13" fill="' + p.m + '"/><circle cx="-42" cy="-20" r="6" fill="' + p.l + '"/><circle cx="42" cy="-20" r="6" fill="' + p.l + '"/><circle cx="-10" cy="-12" r="4" fill="#fff"/><circle cx="10" cy="-12" r="4" fill="#fff"/><path d="M-28 20l-16 12M28 20l16 12M-24 26l-8 14M24 26l8 14" stroke="' + p.d + '" stroke-width="5" stroke-linecap="round"/>'; },
    tent: function (p) { return '<path d="M0-42L50 34H-50Z" fill="' + p.m + '"/><path d="M0-42L18 34H-18Z" fill="' + p.d + '"/><path d="M0-42L50 34H18Z" fill="' + p.l + '" opacity=".55"/><path d="M0-54v12" stroke="' + p.d + '" stroke-width="4"/><path d="M0-54l16 5-16 6Z" fill="' + p.a + '"/>'; },
    tower: function (p) { return '<rect x="-20" y="-28" width="40" height="72" fill="' + p.m + '"/><path d="M-28-28h56l-8-16h-40Z" fill="' + p.d + '"/><rect x="-8" y="-14" width="16" height="18" rx="7" fill="#fff7d6"/><rect x="-7" y="16" width="14" height="28" rx="6" fill="' + p.d + '"/><path d="M-20-2h40" stroke="' + p.l + '" stroke-width="5"/>'; },
    pier: function (p) { return '<rect x="-52" y="-8" width="104" height="12" fill="' + p.m + '"/><path d="M-40 4v34M-14 4v34M14 4v34M40 4v34" stroke="' + p.d + '" stroke-width="8"/><path d="M-52-20h104" stroke="' + p.l + '" stroke-width="5"/><path d="M-46-20v12M46-20v12" stroke="' + p.d + '" stroke-width="5"/><path d="M-52 42c12-6 20 4 32-2s20 4 32-2 20 4 40-2" stroke="' + p.a + '" stroke-width="5" fill="none"/>'; },
    tree: function (p) { return '<rect x="-6" y="8" width="12" height="38" fill="#8d5a33"/><circle cx="0" cy="-22" r="30" fill="' + p.m + '"/><circle cx="-26" cy="-4" r="20" fill="' + p.m + '"/><circle cx="26" cy="-4" r="20" fill="' + p.m + '"/><circle cx="-10" cy="-30" r="12" fill="' + p.l + '" opacity=".8"/><circle cx="14" cy="-12" r="4" fill="' + p.a + '"/><circle cx="-18" cy="-8" r="4" fill="' + p.a + '"/>'; },
    moss: function (p) { return '<path d="M-50 26c0-22 16-34 30-28 4-14 24-20 34-8 16-4 30 8 36 36Z" fill="' + p.m + '"/><circle cx="-24" cy="4" r="9" fill="' + p.l + '"/><circle cx="8" cy="-4" r="11" fill="' + p.l + '"/><circle cx="30" cy="10" r="8" fill="' + p.l + '"/><path d="M-14-8l4-12M18-12l6-10" stroke="' + p.d + '" stroke-width="4" stroke-linecap="round"/>'; },
    stone: function (p) { return '<path d="M-44 28l10-34 30-14 34 12 14 36Z" fill="' + p.m + '"/><path d="M-34-6l30-14 10 22-28 10Z" fill="' + p.l + '"/><path d="M6 2l24 10 8 16H2Z" fill="' + p.d + '" opacity=".6"/>'; },
    deer: function (p) { return '<ellipse cx="-10" cy="12" rx="34" ry="20" fill="' + p.m + '"/><path d="M16 0l16-22 14 6-10 22Z" fill="' + p.m + '"/><circle cx="40" cy="-20" r="11" fill="' + p.m + '"/><ellipse cx="50" cy="-14" rx="8" ry="6" fill="' + p.l + '"/><path d="M36-28l-8-20M36-28l6-20M30-40l-12-6M42-42l4-12" stroke="' + p.d + '" stroke-width="4.5" stroke-linecap="round"/><circle cx="42" cy="-22" r="3" fill="#2b2b3a"/><path d="M-32 26v20M-16 30v18M12 30v18M24 24v20" stroke="' + p.d + '" stroke-width="6" stroke-linecap="round"/><circle cx="-22" cy="6" r="4" fill="' + p.l + '"/><circle cx="-2" cy="14" r="3.5" fill="' + p.l + '"/><path d="M-44 4l-8-8 12 2Z" fill="' + p.d + '"/>'; },
    kite: function (p) { return '<path d="M0-48L34-8L0 36L-34-8Z" fill="' + p.m + '"/><path d="M0-48L34-8H-34Z" fill="' + p.l + '" opacity=".7"/><path d="M0-48v84M-34-8h68" stroke="' + p.d + '" stroke-width="3"/><path d="M0 36c-8 12 8 14 0 26" stroke="' + p.d + '" stroke-width="3" fill="none"/><path d="M-4 50l10 4-8 6ZM2 64l10 4-8 6Z" fill="' + p.a + '"/>'; },
    fern: function (p) { var s = ""; for (var i = -2; i <= 2; i++) { var x = i * 16; s += '<path d="M0 34C' + x + ' 10 ' + (x * 1.5) + ' -18 ' + (x * 1.7) + ' -42" stroke="' + p.m + '" stroke-width="5" fill="none" stroke-linecap="round"/>'; for (var j = 0; j < 4; j++) { var yy = 14 - j * 13; s += '<path d="M' + (x * (0.5 + j * 0.18)) + ' ' + yy + 'l' + (i >= 0 ? 14 : -14) + ' -5" stroke="' + p.l + '" stroke-width="3.5" stroke-linecap="round"/>'; } } return s + '<ellipse cx="0" cy="38" rx="24" ry="7" fill="' + p.d + '"/>'; },
    nest: function (p) { return '<ellipse cx="-22" cy="-12" rx="11" ry="14" fill="#bfe3f2"/><ellipse cx="0" cy="-17" rx="12" ry="15" fill="#dceef8"/><ellipse cx="22" cy="-12" rx="11" ry="14" fill="#bfe3f2"/><circle cx="-24" cy="-16" r="2" fill="' + p.d + '"/><circle cx="-2" cy="-21" r="2" fill="' + p.d + '"/><circle cx="20" cy="-15" r="2" fill="' + p.d + '"/><circle cx="3" cy="-12" r="1.8" fill="' + p.d + '"/><path d="M-48-6h96c-3 28-22 44-48 44S-45 22-48-6Z" fill="' + p.m + '"/><path d="M-42 6c14 8 26-4 42 2s28-2 42-4M-32 20c12 6 22-3 34 1s22-1 30-3M-20 30c10 4 20-2 30 0" stroke="' + p.d + '" stroke-width="4" fill="none"/><path d="M-48-6c14-6 30 2 48-2s34-2 48 2" stroke="' + p.l + '" stroke-width="5" fill="none"/>'; },
    owl: function (p) { return '<ellipse cx="0" cy="6" rx="30" ry="38" fill="' + p.m + '"/><path d="M-24-26l10 8M24-26l-10 8" stroke="' + p.d + '" stroke-width="6" stroke-linecap="round"/><circle cx="-12" cy="-12" r="11" fill="#fff7d6"/><circle cx="12" cy="-12" r="11" fill="#fff7d6"/><circle cx="-12" cy="-12" r="5" fill="#33261a"/><circle cx="12" cy="-12" r="5" fill="#33261a"/><path d="M-5-1h10l-5 7Z" fill="' + p.a + '"/><path d="M-28 8c-8 12-6 24 2 32M28 8c8 12 6 24-2 32" stroke="' + p.d + '" stroke-width="6" fill="none"/><path d="M-16 44h32" stroke="#8d5a33" stroke-width="6" stroke-linecap="round"/>'; },
    leaf: function (p) { return '<path d="M0-48C34-24 40 12 14 36 4 45-8 44-14 34-28 10-22-28 0-48Z" fill="' + p.m + '"/><path d="M0-44C2-14 0 14-6 40" stroke="' + p.d + '" stroke-width="4" fill="none"/><path d="M1-24l16-6M0-6l18-4M-2 12l16-2M1-24l-14-8M0-6l-16-6" stroke="' + p.l + '" stroke-width="3.5"/><path d="M-6 40c-4 8-10 12-16 14" stroke="' + p.d + '" stroke-width="4" fill="none"/>'; },
    mushroom: function (p) { return '<path d="M-46 0a46 34 0 0 1 92 0Z" fill="' + p.m + '"/><path d="M-14 0h28l6 40H-20Z" fill="#f3e6cf"/><circle cx="-20" cy="-16" r="7" fill="#fff"/><circle cx="8" cy="-24" r="9" fill="#fff"/><circle cx="26" cy="-10" r="5" fill="#fff"/><ellipse cx="0" cy="42" rx="26" ry="6" fill="' + p.d + '" opacity=".5"/>'; },
    apple: function (p) { return '<path d="M0-24c8-10 30-10 34 8 4 20-14 46-24 46-4 0-6-3-10-3s-6 3-10 3c-10 0-28-26-24-46 4-18 26-18 34-8Z" fill="' + p.m + '"/><path d="M0-24c0-10 4-16 10-20" stroke="#8d5a33" stroke-width="5" fill="none"/><path d="M10-42c12-6 22-2 24 4-8 8-20 6-24-4Z" fill="#43a047"/><ellipse cx="-16" cy="-4" rx="7" ry="13" fill="' + p.l + '" opacity=".8"/>'; },
    egg: function (p) { return '<ellipse cx="0" cy="2" rx="26" ry="36" fill="' + p.l + '"/><ellipse cx="-8" cy="-12" rx="9" ry="14" fill="#fff" opacity=".85"/><path d="M-26 10l10-6 8 8 10-8 10 6 14-4" stroke="' + p.m + '" stroke-width="4" fill="none"/><circle cx="0" cy="16" r="9" fill="' + p.m + '"/>'; },
    grape: function (p) { var s = '<path d="M0-40c2-8 8-12 14-13" stroke="#8d5a33" stroke-width="5" fill="none"/><path d="M12-50c12-4 20 2 20 8-8 6-18 2-20-8Z" fill="#43a047"/>'; var pts = [[-16,-24],[4,-26],[20,-20],[-24,-6],[-6,-8],[14,-6],[28,0],[-16,12],[2,10],[18,14],[-6,28],[10,30],[2,42]]; pts.forEach(function (q) { s += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="11" fill="' + p.m + '"/><circle cx="' + (q[0] - 3) + '" cy="' + (q[1] - 3) + '" r="3.5" fill="' + p.l + '"/>'; }); return s; },
    plum: function (p) { return '<circle cx="0" cy="4" r="32" fill="' + p.m + '"/><path d="M0-28c0-8 3-14 9-18" stroke="#8d5a33" stroke-width="5" fill="none"/><path d="M9-44c12-6 22-2 24 4-8 8-20 6-24-4Z" fill="#43a047"/><ellipse cx="-12" cy="-8" rx="8" ry="14" fill="' + p.l + '" opacity=".8"/><path d="M4-24c6 16 6 34 0 52" stroke="' + p.d + '" stroke-width="4" fill="none"/>'; },
    melon: function (p) { return '<ellipse cx="0" cy="4" rx="44" ry="32" fill="' + p.m + '"/><path d="M-28-20c8 14 8 34 0 48M0-28c6 18 6 44 0 62M28-20c-8 14-8 34 0 48" stroke="' + p.d + '" stroke-width="5" fill="none"/><path d="M0-28c0-8 4-13 10-16" stroke="' + p.d + '" stroke-width="5" fill="none"/><ellipse cx="-16" cy="-10" rx="10" ry="6" fill="' + p.l + '" opacity=".7"/>'; },
    nut: function (p) { return '<path d="M-28-8a28 22 0 0 1 56 0Z" fill="' + p.d + '"/><path d="M-24-4c0 24 10 40 24 48 14-8 24-24 24-48Z" fill="' + p.m + '"/><path d="M0-28c0-8 4-14 10-17" stroke="' + p.d + '" stroke-width="5" fill="none"/><ellipse cx="-10" cy="12" rx="6" ry="12" fill="' + p.l + '" opacity=".8"/>'; },
    cup: function (p) { return '<path d="M-30-14h52l-6 44H-24Z" fill="' + p.m + '"/><path d="M22-6c14-2 18 16 2 22" stroke="' + p.m + '" stroke-width="7" fill="none"/><ellipse cx="-4" cy="-14" rx="26" ry="7" fill="' + p.d + '"/><path d="M-14-28c-4-8 4-10 0-18M2-28c-4-8 4-10 0-18" stroke="' + p.l + '" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-34 38h60" stroke="' + p.d + '" stroke-width="5" stroke-linecap="round"/>'; },
    jar: function (p) { return '<path d="M-24-28h48l6 12v44a14 14 0 0 1-14 14h-32a14 14 0 0 1-14-14V-16Z" fill="' + p.m + '"/><rect x="-28" y="-42" width="56" height="14" rx="5" fill="' + p.d + '"/><path d="M-30-8c12 8 22-4 34 2s20-2 26-6v34a10 10 0 0 1-10 10h-40a10 10 0 0 1-10-10Z" fill="' + p.l + '" opacity=".65"/><path d="M-8-4c4-8 14-8 16 0-6 6-12 6-16 0Z" fill="' + p.d + '"/>'; },
    yam: function (p) { return '<path d="M-46 8c10-20 44-26 68-12 18 10 14 28-2 34-24 10-58-2-66-22Z" fill="' + p.m + '"/><path d="M-30-4c14 6 30 6 46 0M-24 12c16 6 34 6 50-2" stroke="' + p.d + '" stroke-width="4" fill="none"/><ellipse cx="-14" cy="-6" rx="12" ry="5" fill="' + p.l + '" opacity=".8"/>'; },
    bread: function (p) { return '<path d="M-46 16c-6-24 14-38 46-38s52 14 46 38c-2 12-12 18-24 18H-22c-12 0-22-6-24-18Z" fill="' + p.m + '"/><path d="M-30-10l14 10M-8-14l14 10M14-10l14 10" stroke="' + p.l + '" stroke-width="6" stroke-linecap="round"/><path d="M-40 26h80" stroke="' + p.d + '" stroke-width="5" stroke-linecap="round"/>'; },
    dates: function (p) { var s = '<path d="M0-44c2 10 0 18-4 26" stroke="#8d5a33" stroke-width="5" fill="none"/>'; var pts = [[-24,-12],[-6,-18],[14,-14],[28,-6],[-30,6],[-12,2],[8,0],[26,8],[-18,22],[2,20],[20,24],[-2,36]]; pts.forEach(function (q) { s += '<ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="9" ry="14" fill="' + p.m + '"/><ellipse cx="' + (q[0] - 2) + '" cy="' + (q[1] - 4) + '" rx="3" ry="6" fill="' + p.l + '"/>'; }); return s; },
    ginger: function (p) { return '<circle cx="-22" cy="8" r="18" fill="' + p.m + '"/><circle cx="0" cy="-6" r="20" fill="' + p.m + '"/><circle cx="24" cy="10" r="16" fill="' + p.m + '"/><circle cx="-6" cy="20" r="15" fill="' + p.m + '"/><path d="M-14-2c6-4 12-4 18 0M-24 12c6-3 12-3 18 0" stroke="' + p.d + '" stroke-width="4" fill="none"/><ellipse cx="-8" cy="-12" rx="7" ry="4" fill="' + p.l + '"/>'; },
    bowl: function (p) { return '<path d="M-48-6h96c-4 30-24 46-48 46S-44 24-48-6Z" fill="' + p.m + '"/><ellipse cx="0" cy="-8" rx="46" ry="11" fill="#fff"/><circle cx="-18" cy="-12" r="4" fill="' + p.l + '"/><circle cx="2" cy="-15" r="4" fill="' + p.l + '"/><circle cx="20" cy="-11" r="4" fill="' + p.l + '"/><path d="M-30 22h60" stroke="' + p.l + '" stroke-width="5" stroke-linecap="round"/><path d="M-16-26c-4-8 4-10 0-18M6-26c-4-8 4-10 0-18" stroke="' + p.l + '" stroke-width="4" fill="none"/>'; },
    tart: function (p) { return '<circle r="38" fill="' + p.l + '"/><circle r="30" fill="' + p.m + '"/><path d="M-30-8h60M-30 8h60M-8-30v60M8-30v60" stroke="' + p.l + '" stroke-width="6"/><circle cx="0" cy="0" r="7" fill="' + p.d + '"/><path d="M-38 18a38 38 0 0 0 76 0" stroke="' + p.d + '" stroke-width="5" fill="none"/>'; },
    berries: function (p) { var s = '<path d="M0-44c2 12 0 20-4 28" stroke="#3d7a44" stroke-width="5" fill="none"/><path d="M0-42c12-8 24-4 26 4-10 8-22 4-26-4Z" fill="#43a047"/>'; var pts = [[-22,-16],[-4,-20],[14,-14],[26,-4],[-28,4],[-10,0],[10,2],[24,12],[-16,20],[2,18],[16,26],[-2,34]]; pts.forEach(function (q) { s += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="10" fill="' + p.m + '"/><circle cx="' + (q[0] - 3) + '" cy="' + (q[1] - 3) + '" r="3" fill="' + p.l + '"/>'; }); return s; },
    star: function (p) { return '<path d="M0-46l11 30 32 2-25 20 8 31-26-18-26 18 8-31-25-20 32-2Z" fill="' + p.m + '"/><path d="M0-46l11 30H-11Z" fill="' + p.l + '"/><circle r="6" fill="#fff7d6"/>'; },
    rocket: function (p) { return '<path d="M0-52c16 14 22 34 20 58H-20c-2-24 4-44 20-58Z" fill="' + p.m + '"/><circle cx="0" cy="-16" r="11" fill="#bfe3f2"/><circle cx="0" cy="-16" r="6" fill="' + p.d + '"/><path d="M-20 6l-16 26 18-4ZM20 6l16 26-18-4Z" fill="' + p.d + '"/><path d="M-10 8h20l-4 16h-12Z" fill="' + p.a + '"/><path d="M0 26c6 10 4 20 0 28-4-8-6-18 0-28Z" fill="#ff8c42"/>'; },
    planet: function (p) { return '<circle r="26" fill="' + p.m + '"/><path d="M-24-8c14 6 34 6 48 0M-26 6c16 6 36 6 52 0" stroke="' + p.l + '" stroke-width="5" fill="none"/><ellipse cx="0" cy="6" rx="52" ry="14" fill="none" stroke="' + p.a + '" stroke-width="7"/><circle cx="-10" cy="-14" r="5" fill="' + p.l + '"/>'; },
    globe: function (p) { return '<circle r="32" fill="' + p.m + '"/><path d="M-32 0h64M0-32c12 10 12 54 0 64M0-32c-12 10-12 54 0 64" stroke="' + p.l + '" stroke-width="3.5" fill="none"/><path d="M-20-14c8-4 16 2 14 8-8 4-16 0-14-8ZM6 8c8-2 14 4 10 10-8 2-14-4-10-10Z" fill="' + p.a + '"/><path d="M-14 32h28l6 14H-20Z" fill="' + p.d + '"/>'; },
    eclipse: function (p) { return '<circle r="34" fill="' + p.m + '"/><g stroke="' + p.m + '" stroke-width="5" stroke-linecap="round"><path d="M0-48v-8M34-34l6-6M48 0h8M34 34l6 6M0 48v8M-34 34l-6 6M-48 0h-8M-34-34l-6-6"/></g><circle cx="8" cy="-4" r="27" fill="#2b2b3a"/><circle cx="-24" cy="-24" r="3" fill="#fff"/>'; },
    earth: function (p) { return '<circle r="34" fill="' + p.m + '"/><path d="M-24-16c10-6 22 0 20 8-10 6-22 2-20-8ZM-6 6c12-4 24 4 18 14-12 4-24-4-18-14ZM14-22c8-2 14 4 10 10-8 2-14-4-10-10Z" fill="' + p.a + '"/><ellipse cx="-14" cy="-20" rx="8" ry="4" fill="#fff" opacity=".8"/><ellipse cx="16" cy="18" rx="10" ry="4" fill="#fff" opacity=".7"/>'; },
    nova: function (p) { return '<circle r="12" fill="#fff7d6"/><g stroke="' + p.m + '" stroke-width="6" stroke-linecap="round"><path d="M0-46v-8M32-32l6-6M46 0h8M32 32l6 6M0 46v8M-32 32l-6 6M-46 0h-8M-32-32l-6-6"/></g><g stroke="' + p.l + '" stroke-width="4" stroke-linecap="round"><path d="M0-30v-6M22-22l5-5M30 0h6M22 22l5 5M0 30v6M-22 22l-5 5M-30 0h-6M-22-22l-5-5"/></g><circle r="7" fill="' + p.m + '"/>'; },
    atlas: function (p) { return '<path d="M0-34c-14-8-30-8-44-2v64c14-6 30-6 44 2 14-8 30-8 44-2V-36c-14-6-30-6-44 2Z" fill="' + p.m + '"/><path d="M0-34v64" stroke="' + p.d + '" stroke-width="4"/><path d="M-34-18l10 6 8-8 10 8M10-16l8 6 10-6" stroke="#fff7d6" stroke-width="3.5" fill="none"/><circle cx="-24" cy="-12" r="3" fill="#fff7d6"/><circle cx="22" cy="-10" r="3" fill="#fff7d6"/><circle cx="-14" cy="6" r="3" fill="#fff7d6"/><circle cx="16" cy="10" r="3" fill="#fff7d6"/>'; },
    orbit: function (p) { return '<circle r="14" fill="' + p.m + '"/><ellipse rx="50" ry="20" fill="none" stroke="' + p.l + '" stroke-width="4" transform="rotate(-18)"/><circle cx="38" cy="-20" r="9" fill="' + p.a + '"/><circle cx="-42" cy="16" r="5" fill="' + p.l + '"/><circle r="6" fill="#fff7d6"/>'; },
    nebula: function (p) { return '<circle cx="-24" cy="6" r="20" fill="' + p.m + '" opacity=".85"/><circle cx="2" cy="-8" r="26" fill="' + p.m + '" opacity=".9"/><circle cx="28" cy="8" r="18" fill="' + p.l + '" opacity=".85"/><circle cx="-8" cy="14" r="16" fill="' + p.a + '" opacity=".7"/><circle cx="-18" cy="-6" r="3" fill="#fff"/><circle cx="10" cy="2" r="3" fill="#fff"/><circle cx="26" cy="-12" r="2.5" fill="#fff"/><circle cx="-2" cy="-20" r="2.5" fill="#fff"/>'; },
    banner: function (p) { return '<rect x="-4" y="-46" width="8" height="92" fill="' + p.d + '"/><path d="M4-46h48l-10 16 10 16H4Z" fill="' + p.m + '"/><path d="M4-14h40l-8 12 8 12H4Z" fill="' + p.a + '"/><circle cx="0" cy="-50" r="6" fill="' + p.a + '"/><path d="M-20 46h40" stroke="' + p.d + '" stroke-width="6" stroke-linecap="round"/>'; },
    ember: function (p) { return '<path d="M0-44c16 18 24 30 22 46-2 18-14 28-22 28S-20 20-22 2c-2-16 6-28 22-46Z" fill="' + p.m + '"/><path d="M0-18c9 10 12 18 10 28-1 9-6 14-10 14s-9-5-10-14c-2-10 1-18 10-28Z" fill="#ffd166"/><ellipse cx="0" cy="38" rx="26" ry="7" fill="' + p.d + '"/>'; },
    torch: function (p) { return '<path d="M-6 6h12l-3 42h-6Z" fill="' + p.d + '"/><path d="M0-46c13 15 19 26 17 40-1 14-10 22-17 22S-16 8-17-6c-2-14 4-25 17-40Z" fill="' + p.m + '"/><path d="M0-20c7 9 10 16 8 24-1 7-5 11-8 11s-7-4-8-11c-2-8 1-15 8-24Z" fill="#ffd166"/>'; },
    harp: function (p) { return '<path d="M-26-44c26-6 44 10 46 32 1 16-8 34-24 46l-6-6c12-10 18-24 16-38-2-16-14-26-32-28Z" fill="' + p.m + '"/><rect x="-32" y="-46" width="10" height="92" rx="4" fill="' + p.d + '"/><path d="M-22-30l24 8M-22-14l26 10M-22 2l24 12M-22 18l18 12" stroke="' + p.l + '" stroke-width="3"/><path d="M-36 46h56" stroke="' + p.d + '" stroke-width="6" stroke-linecap="round"/>'; },
    drum: function (p) { return '<path d="M-38-22h76v44c0 10-17 18-38 18s-38-8-38-18Z" fill="' + p.m + '"/><ellipse cx="0" cy="-22" rx="38" ry="11" fill="#f3e6cf"/><path d="M-38-8l19 14 19-14 19 14 19-14" stroke="' + p.l + '" stroke-width="4" fill="none"/><path d="M-30-44l22 18M32-46L12-24" stroke="' + p.d + '" stroke-width="5" stroke-linecap="round"/><circle cx="-32" cy="-46" r="6" fill="' + p.d + '"/><circle cx="34" cy="-48" r="6" fill="' + p.d + '"/>'; },
    mask: function (p) { return '<path d="M-44-20c14-12 30-16 44-16s30 4 44 16c-4 28-20 48-44 48S-40 8-44-20Z" fill="' + p.m + '"/><ellipse cx="-18" cy="-8" rx="10" ry="6" fill="#2b2b3a"/><ellipse cx="18" cy="-8" rx="10" ry="6" fill="#2b2b3a"/><path d="M-16 14c10 8 22 8 32 0" stroke="#fff7d6" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="0" cy="-24" r="6" fill="' + p.a + '"/><path d="M-44-20c-8-2-12-8-12-14M44-20c8-2 12-8 12-14" stroke="' + p.a + '" stroke-width="4" fill="none"/>'; },
    pie: function (p) { return '<ellipse cx="0" cy="10" rx="46" ry="20" fill="' + p.l + '"/><path d="M-46 8c10-16 30-24 46-24s36 8 46 24c-14 8-30 12-46 12S-32 16-46 8Z" fill="' + p.m + '"/><path d="M-26-2l52 8M-20 6l44-12" stroke="' + p.d + '" stroke-width="4"/><circle cx="0" cy="-12" r="7" fill="' + p.a + '"/><path d="M-12-26c-4-8 4-10 0-16M8-26c-4-8 4-10 0-16" stroke="' + p.l + '" stroke-width="4" fill="none"/>'; },
    firework: function (p) { var s = '<circle r="7" fill="#fff7d6"/>'; for (var i = 0; i < 12; i++) { var a = (i / 12) * Math.PI * 2; var x1 = Math.cos(a) * 16, y1 = Math.sin(a) * 16, x2 = Math.cos(a) * 44, y2 = Math.sin(a) * 44; s += '<path d="M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + 'L' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '" stroke="' + (i % 2 ? p.l : p.m) + '" stroke-width="5" stroke-linecap="round"/><circle cx="' + x2.toFixed(1) + '" cy="' + y2.toFixed(1) + '" r="4" fill="' + p.a + '"/>'; } return s + '<path d="M0 14c-4 14-10 24-18 34" stroke="' + p.d + '" stroke-width="4" fill="none"/>'; }
  };

  function sparkles(x, y) {
    var s = "";
    var pts = [[-38, -34], [36, -28], [30, 30], [-34, 28], [0, -46]];
    pts.forEach(function (q, i) {
      var cx = x + q[0], cy = y + q[1], r = i % 2 ? 6 : 8;
      var a = r * 0.32, b = r * 0.68;
      s += '<path class="sparkle" d="M' + cx + " " + (cy - r) + "l" + a + " " + b + " " + b + " " + a + " -" + b + " " + a + " -" + a + " " + b + " -" + a + " -" + b + " -" + b + " -" + a + " " + b + " -" + a + 'Z" fill="#fff3b0"/>';
    });
    return s;
  }

  function deco(bg, ch, uid) {
    var s = "";
    if (bg === "harbor") {
      s += '<g fill="#ffffff" opacity=".75"><ellipse cx="120" cy="66" rx="46" ry="14"/><ellipse cx="152" cy="56" rx="30" ry="12"/><ellipse cx="500" cy="52" rx="40" ry="12"/></g>';
      s += '<path d="M0 300h640v120H0Z" fill="#8fb6bd" opacity=".8"/><path d="M0 300c60-10 120 8 180-2s120 8 180-2 120 8 180-2 70 6 100 0v16H0Z" fill="#a8ccd2"/>';
      s += '<g stroke="#ffffff" stroke-width="3" opacity=".55" fill="none"><path d="M40 336c20-6 36 4 56-2M240 356c20-6 36 4 56-2M440 336c20-6 36 4 56-2"/></g>';
      s += '<g opacity=".55"><rect x="596" y="196" width="18" height="104" fill="#7c828a"/><path d="M590 196h30l-6-14h-18Z" fill="#666d76"/></g>';
    } else if (bg === "forest") {
      s += '<g fill="#ffffff" opacity=".8"><ellipse cx="140" cy="58" rx="48" ry="14"/><ellipse cx="500" cy="70" rx="42" ry="13"/></g>';
      s += '<g fill="#6f8f63" opacity=".55"><path d="M30 300l26-90 26 90ZM560 300l28-100 28 100ZM90 306l18-64 18 64Z"/></g>';
      s += '<g fill="#ffffff" opacity=".85"><circle cx="80" cy="376" r="4"/><circle cx="210" cy="392" r="4"/><circle cx="360" cy="380" r="4"/><circle cx="520" cy="394" r="4"/><circle cx="600" cy="372" r="4"/></g>';
      s += '<path d="M260 420c30-40 90-52 140-40l-16 40Z" fill="#c9b48a" opacity=".8"/>';
    } else if (bg === "market") {
      s += '<g opacity=".9"><path d="M0 0h640l-24 44H24Z" fill="#e8e0d0"/><path d="M64 0l-10 42M160 0l-6 43M256 0l-2 44M352 0l2 44M448 0l6 43M544 0l10 42" stroke="#c9b48a" stroke-width="10"/></g>';
      s += '<g fill="#a98a64" opacity=".6"><rect x="24" y="300" width="120" height="70"/><rect x="496" y="300" width="120" height="70"/><rect x="268" y="322" width="110" height="52"/></g>';
      s += '<g fill="#ffffff" opacity=".7"><ellipse cx="180" cy="96" rx="38" ry="11"/><ellipse cx="470" cy="86" rx="34" ry="10"/></g>';
    } else if (bg === "observatory") {
      s += '<g fill="#ffffff"><circle cx="70" cy="50" r="2.5"/><circle cx="180" cy="34" r="2"/><circle cx="300" cy="60" r="2.5"/><circle cx="420" cy="36" r="2"/><circle cx="540" cy="56" r="2.5"/><circle cx="600" cy="110" r="2"/><circle cx="240" cy="100" r="2"/><circle cx="470" cy="120" r="2"/><circle cx="110" cy="120" r="2"/></g>';
      s += '<g opacity=".7"><path d="M470 300a70 58 0 0 1 140 0Z" fill="#565f85"/><rect x="462" y="298" width="156" height="60" fill="#454e73"/><rect x="528" y="232" width="12" height="44" fill="#454e73" transform="rotate(24 534 254)"/></g>';
    } else {
      s += '<g stroke="#ffffff" stroke-width="2.5" opacity=".8" fill="none"><path d="M0 40c160 40 480 40 640 0M0 90c160 36 480 36 640 0"/></g>';
      var cols = ["#ff6b9d", "#ffd166", "#2ec4b6", "#b388ff", "#ff8c42"];
      for (var i = 0; i < 12; i++) { var x = 28 + i * 52; var y = 52 + Math.sin(i / 11 * Math.PI) * 18; s += '<path d="M' + x + " " + y + "h22l-11 16Z\" fill=\"" + cols[i % 5] + '"/>'; }
      s += '<g fill="#ffffff" opacity=".85"><circle cx="90" cy="150" r="2.5"/><circle cx="560" cy="130" r="2.5"/><circle cx="330" cy="60" r="2"/></g>';
      s += '<g fill="#5d4a73" opacity=".6"><path d="M36 330l30-52 30 52ZM548 330l30-52 30 52Z"/></g>';
    }
    return s;
  }

  C.renderSceneSVG = function (scene, painted, selected, uid, interactive) {
    var ch = C.CHAPTERS[scene.chapter];
    var gid = "sky" + uid;
    var s = '<svg class="scene-svg" viewBox="0 0 640 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + scene.title + '">';
    s += "<defs><linearGradient id=\"" + gid + "\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"" + ch.sky[0] + "\"/><stop offset=\"1\" stop-color=\"" + ch.sky[1] + "\"/></linearGradient></defs>";
    s += '<rect width="640" height="420" fill="url(#' + gid + ')"/>';
    s += '<circle cx="560" cy="64" r="30" fill="#ffffff" opacity=".5"/>';
    s += deco(ch.bg, ch, uid);
    s += '<path d="M0 292c90-34 180-30 270-10 110 24 220 18 370-16v154H0Z" fill="' + ch.hill + '" opacity=".75"/>';
    s += '<path d="M0 330c120-22 260-16 380-4 100 10 180 6 260-10v104H0Z" fill="' + ch.ground + '"/>';
    scene.regions.forEach(function (rg, i) {
      var isPainted = painted.indexOf(i) >= 0;
      var p = pal(rg.color, isPainted, ch.accent2);
      var fn = SHAPES[rg.shape] || SHAPES.star;
      s += '<g class="region' + (isPainted ? " painted" : " unpainted") + (selected === i ? " selected" : "") + '"' + (interactive ? ' data-region="' + i + '" tabindex="-1"' : "") + ">";
      s += '<ellipse cx="' + rg.x + '" cy="' + (rg.y + 46 * rg.s) + '" rx="' + (44 * rg.s) + '" ry="' + (10 * rg.s) + '" fill="#000000" opacity=".14"/>';
      if (selected === i) {
        s += '<circle class="sel-ring" cx="' + rg.x + '" cy="' + rg.y + '" r="' + (62 * rg.s) + '" fill="none" stroke="' + ch.accent + '" stroke-width="5" stroke-dasharray="12 8"/>';
      }
      s += '<g transform="translate(' + rg.x + " " + rg.y + ") scale(" + rg.s + ')">' + fn(p) + "</g>";
      if (isPainted) s += sparkles(rg.x, rg.y);
      if (!isPainted && interactive) {
        s += '<circle cx="' + (rg.x + 42 * rg.s) + '" cy="' + (rg.y - 42 * rg.s) + '" r="13" fill="#ffffff" stroke="' + ch.accent + '" stroke-width="3"/><text x="' + (rg.x + 42 * rg.s) + '" y="' + (rg.y - 37 * rg.s) + '" text-anchor="middle" font-size="14" font-weight="bold" fill="' + ch.accent + '">' + (i + 1) + "</text>";
      }
      s += "</g>";
    });
    s += "</svg>";
    return s;
  };
})();
