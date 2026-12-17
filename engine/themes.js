/*!
 * Registry tema undangan.
 * Dipakai oleh: engine (invitation.js), katalog (index.html), generator.html, dan tools/build-demos.js.
 * Menambah tema baru = tambah 1 entri di sini + 1 file CSS di /themes/<id>.css.
 * Warna, huruf & ornamen bisa diganti per klien lewat panel "Tampilan" di generator (cfg.style).
 */
(function (root) {
  'use strict';

  // Ornamen SVG buatan sendiri. Warna mengikuti CSS (currentColor).
  var SVG = {
    gunungan:
      '<svg viewBox="0 0 60 84" aria-hidden="true"><path d="M30 2C45 22 57 41 57 58c0 15-12 24-27 24S3 73 3 58C3 41 15 22 30 2z" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M30 12v68M30 28l-9 9M30 28l9 9M30 42l-13 12M30 42l13 12M30 56l-9 9M30 56l9 9" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/><circle cx="30" cy="20" r="2.4" fill="currentColor"/><path d="M14 80h32" stroke="currentColor" stroke-width="1.4"/></svg>',
    diamond:
      '<svg viewBox="0 0 200 20" aria-hidden="true"><path d="M0 10h82M118 10h82" stroke="currentColor" stroke-width="1"/><path d="M100 2l8 8-8 8-8-8z" fill="none" stroke="currentColor"/><circle cx="100" cy="10" r="2" fill="currentColor"/><circle cx="87" cy="10" r="1.6" fill="currentColor"/><circle cx="113" cy="10" r="1.6" fill="currentColor"/></svg>',
    batik:
      '<svg viewBox="0 0 80 80" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.2"><circle cx="40" cy="40" r="6"/><path d="M40 34c-6-10-6-20 0-28 6 8 6 18 0 28zM40 46c-6 10-6 20 0 28 6-8 6-18 0-28zM34 40c-10-6-20-6-28 0 8 6 18 6 28 0zM46 40c10-6 20-6 28 0-8 6-18 6-28 0z"/><path d="M35 35c-9-3-15-9-17-17 8 2 14 8 17 17zM45 35c9-3 15-9 17-17-8 2-14 8-17 17zM35 45c-9 3-15 9-17 17 8-2 14-8 17-17zM45 45c9 3 15 9 17 17-8-2-14-8-17-17z" stroke-width=".9"/></g></svg>',
    batikLine:
      '<svg viewBox="0 0 200 24" aria-hidden="true"><g fill="none" stroke="currentColor"><path d="M0 12h76M124 12h76" stroke-width="1"/><path d="M100 4c-4 4-4 12 0 16 4-4 4-12 0-16zM92 12c-4-4-12-4-16 0 4 4 12 4 16 0zM108 12c4-4 12-4 16 0-4 4-12 4-16 0z" stroke-width="1.1"/></g></svg>',
    line:
      '<svg viewBox="0 0 200 12" aria-hidden="true"><path d="M50 6h100" stroke="currentColor" stroke-width="1"/><circle cx="100" cy="6" r="2.5" fill="currentColor"/></svg>',
    ring:
      '<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="36" fill="none" stroke="currentColor" stroke-width="1"/><circle cx="40" cy="40" r="31" fill="none" stroke="currentColor" stroke-width=".5"/></svg>',
    leaf:
      '<svg viewBox="0 0 200 30" aria-hidden="true"><path d="M30 15h140" stroke="currentColor" stroke-width="1"/><g fill="currentColor" opacity=".9"><ellipse cx="60" cy="10" rx="8" ry="3" transform="rotate(-25 60 10)"/><ellipse cx="60" cy="20" rx="8" ry="3" transform="rotate(25 60 20)"/><ellipse cx="80" cy="10" rx="8" ry="3" transform="rotate(-25 80 10)"/><ellipse cx="80" cy="20" rx="8" ry="3" transform="rotate(25 80 20)"/><ellipse cx="140" cy="10" rx="8" ry="3" transform="rotate(25 140 10)"/><ellipse cx="140" cy="20" rx="8" ry="3" transform="rotate(-25 140 20)"/><ellipse cx="120" cy="10" rx="8" ry="3" transform="rotate(25 120 10)"/><ellipse cx="120" cy="20" rx="8" ry="3" transform="rotate(-25 120 20)"/><circle cx="100" cy="15" r="3"/></g></svg>',
    wreath:
      '<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1"><path d="M50 92C24 90 8 70 8 48 8 30 18 16 32 10"/><path d="M50 92c26-2 42-22 42-44 0-18-10-32-24-38"/></g><g fill="currentColor"><ellipse cx="12" cy="62" rx="6" ry="2.4" transform="rotate(-60 12 62)"/><ellipse cx="18" cy="76" rx="6" ry="2.4" transform="rotate(-40 18 76)"/><ellipse cx="10" cy="44" rx="6" ry="2.4" transform="rotate(-85 10 44)"/><ellipse cx="17" cy="28" rx="6" ry="2.4" transform="rotate(-115 17 28)"/><ellipse cx="30" cy="86" rx="6" ry="2.4" transform="rotate(-20 30 86)"/><ellipse cx="88" cy="62" rx="6" ry="2.4" transform="rotate(60 88 62)"/><ellipse cx="82" cy="76" rx="6" ry="2.4" transform="rotate(40 82 76)"/><ellipse cx="90" cy="44" rx="6" ry="2.4" transform="rotate(85 90 44)"/><ellipse cx="83" cy="28" rx="6" ry="2.4" transform="rotate(115 83 28)"/><ellipse cx="70" cy="86" rx="6" ry="2.4" transform="rotate(20 70 86)"/></g></svg>',
    deco:
      '<svg viewBox="0 0 200 28" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1"><path d="M0 22h70M130 22h70"/><path d="M100 24L78 6M100 24L88 3M100 24V2M100 24l12-21M100 24l22-18"/><path d="M72 22l6-6 6 6M116 22l6-6 6 6"/></g><circle cx="100" cy="24" r="2.4" fill="currentColor"/></svg>',
    decoFrame:
      '<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1"><path d="M50 4l46 46-46 46L4 50z"/><path d="M50 14l36 36-36 36-36-36z" stroke-width=".6"/><path d="M50 4v10M50 86v10M4 50h10M86 50h10"/></g></svg>',
    flower:
      '<svg viewBox="0 0 200 30" aria-hidden="true"><path d="M20 15h62M118 15h62" stroke="currentColor" stroke-width="1"/><g fill="currentColor"><circle cx="100" cy="7" r="5" opacity=".75"/><circle cx="108" cy="13" r="5" opacity=".75"/><circle cx="105" cy="22" r="5" opacity=".75"/><circle cx="95" cy="22" r="5" opacity=".75"/><circle cx="92" cy="13" r="5" opacity=".75"/><circle cx="100" cy="15" r="3"/></g></svg>',
    bloom:
      '<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="currentColor"><ellipse cx="50" cy="28" rx="11" ry="20" opacity=".55"/><ellipse cx="50" cy="28" rx="11" ry="20" opacity=".55" transform="rotate(72 50 50)"/><ellipse cx="50" cy="28" rx="11" ry="20" opacity=".55" transform="rotate(144 50 50)"/><ellipse cx="50" cy="28" rx="11" ry="20" opacity=".55" transform="rotate(216 50 50)"/><ellipse cx="50" cy="28" rx="11" ry="20" opacity=".55" transform="rotate(288 50 50)"/><circle cx="50" cy="50" r="7"/></g></svg>',
    star:
      '<svg viewBox="0 0 200 24" aria-hidden="true"><path d="M20 12h66M114 12h66" stroke="currentColor" stroke-width="1"/><g fill="none" stroke="currentColor" stroke-width="1.1"><rect x="91" y="3" width="18" height="18"/><rect x="91" y="3" width="18" height="18" transform="rotate(45 100 12)"/></g><circle cx="100" cy="12" r="2.2" fill="currentColor"/></svg>',
    arch:
      '<svg viewBox="0 0 80 100" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.1"><path d="M6 98V44C6 22 22 6 40 2c18 4 34 20 34 42v54"/><path d="M14 98V46c0-17 12-30 26-34 14 4 26 17 26 34v52" stroke-width=".7"/><rect x="31" y="38" width="18" height="18"/><rect x="31" y="38" width="18" height="18" transform="rotate(45 40 47)"/></g></svg>',
    // ---- Ornamen animasi intro & efek (buatan sendiri) ----
    gununganBig:
      '<svg viewBox="0 0 120 170" aria-hidden="true"><g class="draw" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
      '<path pathLength="1" d="M60 4C78 30 104 58 108 92c3 28-10 50-30 58H42c-20-8-33-30-30-58C16 58 42 30 60 4z"/>' +
      '<path pathLength="1" stroke-width=".9" d="M60 18C74 40 94 62 97 92c2 22-8 40-24 46H47c-16-6-26-24-24-46C26 62 46 40 60 18z"/>' +
      '<path pathLength="1" d="M60 26v96"/>' +
      '<path pathLength="1" d="M60 44c-8 2-14 8-16 16M60 44c8 2 14 8 16 16M60 62c-12 2-22 10-26 22M60 62c12 2 22 10 26 22M60 80c-10 2-18 8-22 18M60 80c10 2 18 8 22 18"/>' +
      '<path pathLength="1" d="M40 150v-24h40v24M47 150v-17h26v17M60 133v17M34 126h52M42 120h36l-5-6H47z"/>' +
      '<path pathLength="1" d="M22 156h76M30 162h60"/></g>' +
      '<g class="dots" fill="currentColor"><circle cx="60" cy="22" r="3"/><circle cx="44" cy="60" r="2.4"/><circle cx="76" cy="60" r="2.4"/><circle cx="34" cy="84" r="2.4"/><circle cx="86" cy="84" r="2.4"/><circle cx="38" cy="98" r="2"/><circle cx="82" cy="98" r="2"/></g></svg>',
    siger:
      '<svg viewBox="0 0 160 96" aria-hidden="true"><g class="draw" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
      '<path pathLength="1" d="M8 82C30 62 52 34 80 12c28 22 50 50 72 70"/>' +
      '<path pathLength="1" d="M24 76C42 58 60 40 80 26c20 14 38 32 56 50"/>' +
      '<path pathLength="1" d="M42 70C54 58 66 48 80 40c14 8 26 18 38 30"/>' +
      '<path pathLength="1" d="M8 82Q80 68 152 82M16 90Q80 76 144 90"/>' +
      '<path pathLength="1" d="M80 46l7 8-7 8-7-8z"/></g>' +
      '<g class="dots" fill="currentColor"><circle cx="80" cy="54" r="2"/><circle cx="80" cy="7" r="3.4"/><circle cx="60" cy="22" r="2.6"/><circle cx="100" cy="22" r="2.6"/><circle cx="42" cy="38" r="2.2"/><circle cx="118" cy="38" r="2.2"/><circle cx="28" cy="54" r="1.8"/><circle cx="132" cy="54" r="1.8"/>' +
      '<circle cx="34" cy="80" r="1.4"/><circle cx="52" cy="77" r="1.4"/><circle cx="70" cy="76" r="1.4"/><circle cx="90" cy="76" r="1.4"/><circle cx="108" cy="77" r="1.4"/><circle cx="126" cy="80" r="1.4"/></g></svg>',
    melati:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="#fffdf6"><ellipse cx="12" cy="6" rx="3.2" ry="5.2"/><ellipse cx="12" cy="6" rx="3.2" ry="5.2" transform="rotate(72 12 12)"/><ellipse cx="12" cy="6" rx="3.2" ry="5.2" transform="rotate(144 12 12)"/><ellipse cx="12" cy="6" rx="3.2" ry="5.2" transform="rotate(216 12 12)"/><ellipse cx="12" cy="6" rx="3.2" ry="5.2" transform="rotate(288 12 12)"/></g><circle cx="12" cy="12" r="2.2" fill="#f1d27a"/></svg>',
    kelopak:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C18 6 20 13 12 22 4 13 6 6 12 2z" fill="currentColor"/><path d="M12 5v14" stroke="#fff" stroke-opacity=".35" stroke-width=".8"/></svg>',
    daun:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21C3 10 10 3 21 3c0 11-7 18-18 18z" fill="currentColor"/><path d="M4 20L17 7" stroke="#fff" stroke-opacity=".35" stroke-width=".9"/></svg>'
  };

  /* =====================================================================
   * ORNAMEN BUNGA PROSEDURAL (buatan sendiri, bukan aset pihak lain).
   * Digambar dari kode sehingga warnanya otomatis mengikuti palet
   * yang dipilih di generator (lewat variabel CSS --o-*).
   * ===================================================================== */
  function n1(v) { return Math.round(v * 10) / 10; }
  function petalD(cx, cy, len, ang, wid) {
    var a = ang * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    var px = -s * wid, py = c * wid;
    var m1x = cx + len * .3 * c, m1y = cy + len * .3 * s, m2x = cx + len * .82 * c, m2y = cy + len * .82 * s;
    var tx = cx + len * c, ty = cy + len * s;
    return 'M' + n1(cx) + ' ' + n1(cy) +
      'C' + n1(m1x + px) + ' ' + n1(m1y + py) + ' ' + n1(m2x + px * .8) + ' ' + n1(m2y + py * .8) + ' ' + n1(tx) + ' ' + n1(ty) +
      'C' + n1(m2x - px * .8) + ' ' + n1(m2y - py * .8) + ' ' + n1(m1x - px) + ' ' + n1(m1y - py) + ' ' + n1(cx) + ' ' + n1(cy) + 'Z';
  }
  function circleD(cx, cy, r) {
    return 'M' + n1(cx - r) + ' ' + n1(cy) + 'a' + n1(r) + ' ' + n1(r) + ' 0 1 0 ' + n1(r * 2) + ' 0a' + n1(r) + ' ' + n1(r) + ' 0 1 0 ' + n1(-r * 2) + ' 0Z';
  }
  function Canvas() { this.b = {}; }
  Canvas.prototype.add = function (k, d) { this.b[k] = (this.b[k] || '') + d; return this; };
  Canvas.prototype.leaf = function (x, y, len, ang, k) {
    this.add(k || 'leaf', petalD(x, y, len, ang, len * .26));
    var a = ang * Math.PI / 180;
    return this.add('vein', 'M' + n1(x) + ' ' + n1(y) + 'L' + n1(x + len * .86 * Math.cos(a)) + ' ' + n1(y + len * .86 * Math.sin(a)));
  };
  Canvas.prototype.flower = function (cx, cy, r, k, rot, kinds) {
    kinds = kinds || ['f1', 'f2', 'fc'];
    var i, d = '', e = '';
    for (i = 0; i < k; i++) d += petalD(cx, cy, r, rot + i * 360 / k, r * .52);
    for (i = 0; i < k; i++) e += petalD(cx, cy, r * .62, rot + 180 / k + i * 360 / k, r * .34);
    return this.add(kinds[0], d).add(kinds[1], e).add(kinds[2], circleD(cx, cy, r * .2));
  };
  Canvas.prototype.rose = function (cx, cy, r, rot) {
    var i, a = '', b = '', c = '';
    for (i = 0; i < 5; i++) a += petalD(cx, cy, r, rot + i * 72, r * .62);
    for (i = 0; i < 5; i++) b += petalD(cx, cy, r * .68, rot + 36 + i * 72, r * .5);
    for (i = 0; i < 4; i++) c += petalD(cx, cy, r * .4, rot + 18 + i * 90, r * .34);
    return this.add('f1', a).add('f2', b).add('f3', c).add('fc', circleD(cx, cy, r * .12));
  };
  Canvas.prototype.melati = function (cx, cy, r, rot) {
    var d = '';
    for (var i = 0; i < 5; i++) d += petalD(cx, cy, r, (rot || 0) + i * 72, r * .5);
    return this.add('mel', d).add('melc', circleD(cx, cy, r * .22));
  };
  Canvas.prototype.fan = function (x, y, len, angs, k) {
    var self = this;
    angs.forEach(function (a, i) { self.leaf(x, y, len * (i % 2 ? .82 : 1), a, k); });
    return this;
  };
  // Ranting melengkung dengan daun berselang-seling.
  Canvas.prototype.sprig = function (x0, y0, cx, cy, x1, y1, count, size, k) {
    this.add('stem', 'M' + n1(x0) + ' ' + n1(y0) + 'Q' + n1(cx) + ' ' + n1(cy) + ' ' + n1(x1) + ' ' + n1(y1));
    for (var i = 1; i <= count; i++) {
      var t = i / (count + 1), u = 1 - t;
      var x = u * u * x0 + 2 * u * t * cx + t * t * x1, y = u * u * y0 + 2 * u * t * cy + t * t * y1;
      var dx = 2 * u * (cx - x0) + 2 * t * (x1 - cx), dy = 2 * u * (cy - y0) + 2 * t * (y1 - cy);
      var ang = Math.atan2(dy, dx) * 180 / Math.PI + (i % 2 ? -48 : 48);
      this.leaf(x, y, size * (1.1 - t * .4), ang, k);
    }
    return this.leaf(x1, y1, size * .7, Math.atan2(y1 - cy, x1 - cx) * 180 / Math.PI, k);
  };
  // Awan mega mendung: gabungan lingkaran yang disusutkan bertingkat → pita berlapis.
  Canvas.prototype.cloud = function (cx, cy, s) {
    var C = [[-24, 6, 26], [-8, -8, 30], [12, -4, 28], [28, 8, 22], [2, 12, 26]];
    for (var lv = 0; lv < 4; lv++) {
      var d = '';
      C.forEach(function (c) { var r = c[2] - lv * 5.5; if (r > 1) d += circleD(cx + c[0] * s, cy + c[1] * s, r * s); });
      this.add('cl' + lv, d);
    }
    return this;
  };
  Canvas.prototype.bow = function (cx, cy, s, rot) {
    rot = rot || 0;
    return this.add('bow', petalD(cx, cy, 30 * s, 195 + rot, 15 * s) + petalD(cx, cy, 30 * s, -15 + rot, 15 * s) +
      petalD(cx, cy, 38 * s, 112 + rot, 6 * s) + petalD(cx, cy, 38 * s, 68 + rot, 6 * s))
      .add('bowk', circleD(cx, cy, 6 * s));
  };
  Canvas.prototype.pearls = function (x0, y0, cx, cy, x1, y1, count, r) {
    for (var i = 0; i <= count; i++) {
      var t = i / count, u = 1 - t;
      this.add('prl', circleD(u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1, r));
    }
    return this;
  };
  var ORDER = ['cl0', 'cl1', 'cl2', 'cl3', 'line', 'stem', 'leaf2', 'leaf', 'gold', 'vein', 'f1', 'f2', 'f3', 'fc', 'mel', 'melc', 'prl', 'bow', 'bowk'];
  var STROKE = { line: 1.3, stem: 1.6, vein: .7 };
  Canvas.prototype.svg = function (vb) {
    var b = this.b;
    return '<svg viewBox="' + vb + '" aria-hidden="true">' + ORDER.filter(function (k) { return b[k]; }).map(function (k) {
      if (k === 'prl') return '<path d="' + b[k] + '" style="fill:var(--o-prl);stroke:var(--o-prls);stroke-width:.7"/>';
      return STROKE[k] ? '<path d="' + b[k] + '" style="fill:none;stroke:var(--o-' + k + ');stroke-width:' + STROKE[k] + ';stroke-linecap:round"/>'
        : '<path d="' + b[k] + '" style="fill:var(--o-' + k + ')"/>';
    }).join('') + '</svg>';
  };

  // Sudut: digambar dari pojok kiri-atas (0,0); CSS membalik untuk pojok lain.
  var CORNER = {
    jawa: function () {
      var c = new Canvas();
      c.sprig(2, 10, 96, 6, 192, 26, 6, 20, 'leaf2').sprig(10, 2, 6, 96, 26, 192, 6, 20, 'leaf2');
      c.fan(58, 56, 74, [-18, 22, 66, 108], 'leaf').fan(120, 26, 46, [-28, 18, 60], 'leaf').fan(26, 120, 46, [30, 72, 118], 'leaf');
      c.flower(58, 56, 34, 6, 10).flower(120, 26, 20, 5, -8).flower(26, 120, 20, 5, 30);
      [[98, 90, 9], [80, 122, 8], [142, 64, 7], [156, 18, 6], [18, 156, 6], [118, 112, 6]].forEach(function (m) { c.melati(m[0], m[1], m[2], m[0]); });
      return c.svg('0 0 200 200');
    },
    sunda: function () {
      var c = new Canvas();
      c.cloud(108, 40, 1.1).cloud(36, 124, .85);
      c.fan(52, 50, 70, [-12, 30, 72, 112], 'leaf');
      c.sprig(4, 4, 70, 70, 180, 90, 5, 20, 'leaf2');
      c.flower(52, 50, 32, 8, 0).flower(112, 96, 16, 8, 12).flower(150, 30, 12, 6, 0);
      [[88, 26, 6], [24, 92, 6], [78, 92, 5]].forEach(function (m) { c.melati(m[0], m[1], m[2], 20); });
      return c.svg('0 0 200 200');
    },
    genz: function () {
      var c = new Canvas();
      c.fan(50, 48, 66, [-16, 26, 66, 106], 'leaf2').fan(112, 30, 40, [-24, 30], 'leaf2').fan(30, 112, 40, [60, 114], 'leaf2');
      c.sprig(6, 6, 100, 40, 190, 70, 5, 18, 'leaf').sprig(6, 6, 40, 100, 70, 190, 5, 18, 'leaf');
      c.pearls(6, 30, 70, 120, 150, 150, 16, 3.2).pearls(30, 6, 120, 70, 150, 150, 16, 3.2);
      c.rose(50, 48, 32, 8).rose(112, 30, 20, 40).rose(30, 112, 20, -20).rose(96, 92, 14, 0);
      c.bow(150, 96, .9, 20);
      return c.svg('0 0 200 200');
    },
    elegan: function () {
      var c = new Canvas();
      c.add('line', 'M2 190Q2 2 190 2M14 190Q14 14 190 14M2 120Q40 40 120 2');
      c.sprig(10, 150, 30, 60, 110, 14, 7, 18, 'gold').sprig(150, 10, 70, 40, 40, 110, 5, 14, 'gold');
      c.flower(46, 46, 20, 6, 0, ['gold', 'f2', 'fc']).melati(84, 22, 6, 10).melati(22, 84, 6, 30);
      return c.svg('0 0 200 200');
    }
  };

  // Rangkaian gantung di tepi atas (ronce melati Jawa, untaian mutiara Gen-Z).
  var GARLAND = {
    jawa: function () {
      var c = new Canvas();
      [20, 58, 96, 140, 200, 260, 304, 342, 380].forEach(function (x, i) {
        var len = [92, 64, 110, 70, 128, 70, 110, 64, 92][i];
        c.add('stem', 'M' + x + ' 0V' + len);
        for (var y = 14; y <= len; y += 22) c.melati(x, y, 5.5, y * 7 + x);
        c.flower(x, len + 8, 8, 5, x, ['f1', 'f2', 'fc']);
      });
      c.sprig(0, 0, 100, 30, 200, 4, 7, 16, 'leaf').sprig(400, 0, 300, 30, 200, 4, 7, 16, 'leaf');
      return c.svg('0 0 400 150');
    },
    genz: function () {
      var c = new Canvas();
      c.pearls(0, 4, 100, 70, 200, 4, 22, 3.4).pearls(200, 4, 300, 70, 400, 4, 22, 3.4).pearls(60, 2, 200, 110, 340, 2, 34, 2.8);
      c.bow(200, 14, 1, 0).rose(0, 6, 22, 0).rose(400, 6, 22, 30);
      return c.svg('0 0 400 150');
    }
  };

  // Hiasan kepala kartu (di atas lengkungan).
  var CROWN = {
    jawa: function () { return SVG.gunungan; },
    sunda: function () { return SVG.siger; },
    genz: function () { var c = new Canvas(); c.bow(50, 22, 1, 0).pearls(10, 30, 50, 56, 90, 30, 12, 2.4); return c.svg('0 0 100 70'); },
    elegan: function () { var c = new Canvas(); c.add('line', 'M0 40H38M62 40H100M50 20l10 20-10 20-10-20z').flower(50, 40, 8, 4, 45, ['gold', 'f2', 'fc']); return c.svg('0 0 100 80'); }
  };
  var ORN_CACHE = {};
  function ornament(set, part) {
    var key = set + ':' + part;
    if (ORN_CACHE[key] == null) {
      var table = part === 'garland' ? GARLAND : part === 'crown' ? CROWN : CORNER;
      ORN_CACHE[key] = table[set] ? table[set]() : '';
    }
    return ORN_CACHE[key];
  }

  /* ======================= Palet warna (bisa diganti di generator) ======================= */
  // dark = warna utama/gelap, accent = emas/aksen, light = latar terang, ink = warna teks.
  var PALETTES = [
    { id: 'cokelat-emas', name: 'Cokelat Emas', c: { dark: '#5a3b28', accent: '#c9a45c', light: '#f6eedd', ink: '#4a3324' } },
    { id: 'maroon-emas', name: 'Maroon Emas', c: { dark: '#6e1f2e', accent: '#d4af6a', light: '#fbf2ea', ink: '#4c1c25' } },
    { id: 'hitam-emas', name: 'Hitam Emas', c: { dark: '#1d1b18', accent: '#c8a45e', light: '#f6f1e7', ink: '#2b2823' } },
    { id: 'navy-emas', name: 'Navy Emas', c: { dark: '#16263f', accent: '#d2b06c', light: '#f3eee3', ink: '#1f2c44' } },
    { id: 'zamrud', name: 'Hijau Zamrud', c: { dark: '#0f3d34', accent: '#d8bf88', light: '#f5f1e6', ink: '#22433c' } },
    { id: 'sage', name: 'Hijau Sage', c: { dark: '#55654a', accent: '#bca77c', light: '#f3f0e7', ink: '#3e4937' } },
    { id: 'terakota', name: 'Terakota', c: { dark: '#8a3c2c', accent: '#dba46a', light: '#fbf1e6', ink: '#5a2a20' } },
    { id: 'biru-sunda', name: 'Biru Mega Mendung', c: { dark: '#1f3f66', accent: '#d9a441', light: '#f4f2ec', ink: '#22344d' } },
    { id: 'pink-coquette', name: 'Pink Coquette', c: { dark: '#b25670', accent: '#f1b6c4', light: '#fff6f8', ink: '#6b3442' } },
    { id: 'lilac', name: 'Lilac', c: { dark: '#6c5a8f', accent: '#cdb8e8', light: '#faf6fe', ink: '#4a3e60' } },
    { id: 'dusty-blue', name: 'Dusty Blue', c: { dark: '#43607b', accent: '#b8cadb', light: '#f5f8fb', ink: '#33475a' } },
    { id: 'champagne', name: 'Champagne', c: { dark: '#7b6448', accent: '#e4cfa6', light: '#fdfaf3', ink: '#54452f' } },
    { id: 'sage-rose', name: 'Sage & Rose (taman)', c: { dark: '#4f6a4c', accent: '#c99a5b', light: '#faf6ee', ink: '#3c4a39' } }
  ];

  /* ======================= Pasangan huruf ======================= */
  var FONTS = [
    { id: 'keraton', name: 'Keraton (Cinzel + Imperial Script)', display: "'Cinzel', Georgia, serif", script: "'Imperial Script', cursive", body: "'Montserrat', system-ui, sans-serif", caps: "'Cinzel', Georgia, serif", w: 500, q: "'Cormorant Garamond', Georgia, serif",
      g: 'Cinzel:wght@400;500;600&family=Imperial+Script&family=Montserrat:wght@300;400;500&family=Cormorant+Garamond:ital,wght@0,500;1,500' },
    { id: 'klasik', name: 'Klasik (Cormorant + Pinyon)', display: "'Cormorant Garamond', Georgia, serif", script: "'Pinyon Script', cursive", body: "'Jost', system-ui, sans-serif", w: 600,
      g: 'Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Pinyon+Script&family=Jost:wght@300;400;500' },
    { id: 'royal', name: 'Royal (Cinzel + Great Vibes)', display: "'Cinzel', Georgia, serif", script: "'Great Vibes', cursive", body: "'Montserrat', system-ui, sans-serif", w: 600, q: "'Cormorant Garamond', Georgia, serif",
      g: 'Cinzel:wght@400;500;600;700&family=Great+Vibes&family=Montserrat:wght@300;400;500&family=Cormorant+Garamond:ital,wght@0,500;1,500' },
    { id: 'romantis', name: 'Romantis (Playfair + Alex Brush)', display: "'Playfair Display', Georgia, serif", script: "'Alex Brush', cursive", body: "'Nunito Sans', system-ui, sans-serif", w: 600,
      g: 'Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Alex+Brush&family=Nunito+Sans:wght@300;400;600' },
    { id: 'lembut', name: 'Lembut (Marcellus + Allura)', display: "'Marcellus', Georgia, serif", script: "'Allura', cursive", body: "'Quicksand', system-ui, sans-serif", w: 400,
      g: 'Marcellus&family=Allura&family=Quicksand:wght@400;500;600' },
    { id: 'modern', name: 'Modern (Bodoni + Parisienne)', display: "'Bodoni Moda', Georgia, serif", script: "'Parisienne', cursive", body: "'Manrope', system-ui, sans-serif", w: 500,
      g: 'Bodoni+Moda:ital,wght@0,400;0,500;0,600;1,400&family=Parisienne&family=Manrope:wght@300;400;500' },
    { id: 'islami', name: 'Islami (Amiri + Great Vibes)', display: "'Amiri', Georgia, serif", script: "'Great Vibes', cursive", body: "'Poppins', system-ui, sans-serif", w: 700,
      g: 'Amiri:ital,wght@0,400;0,700;1,400&family=Great+Vibes&family=Poppins:wght@300;400;500' },
    { id: 'taman', name: 'Taman (Cormorant + Great Vibes)', display: "'Cormorant Garamond', Georgia, serif", script: "'Great Vibes', cursive", body: "'Jost', system-ui, sans-serif", caps: "'Marcellus', Georgia, serif", w: 600, q: "'Cormorant Garamond', Georgia, serif",
      g: 'Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Great+Vibes&family=Jost:wght@300;400;500&family=Marcellus' }
  ];

  var ORNAMENTS = [
    { id: 'jawa', name: 'Bunga & melati Jawa' },
    { id: 'sunda', name: 'Mega mendung & bunga Sunda' },
    { id: 'genz', name: 'Mawar, pita & mutiara (Gen-Z)' },
    { id: 'elegan', name: 'Garis emas & ranting (elegan)' },
    { id: 'none', name: 'Tanpa ornamen' }
  ];
  var BACKDROPS = [
    { id: 'foto', name: 'Slideshow foto (cover + galeri)' },
    { id: 'ilustrasi', name: 'Gambar ilustrasi (latar adegan / gambar latar)' },
    { id: 'polos', name: 'Warna polos + motif' }
  ];

  /* ======================= 4 tema utama ======================= */
  var THEMES = [
    {
      id: '1-jawa',
      name: 'Jawa Pendopo',
      tagline: 'Joglo, gunungan & ronce melati dengan nuansa cokelat-emas keraton.',
      palette: 'cokelat-emas', font: 'keraton', ornament: 'jawa', backdrop: 'ilustrasi',
      intro: 'gebyok', petals: 'melati', emblem: 'gunungan', divider: 'diamond',
      pattern: 'kawung',
      // Paket gambar tema (relatif ke folder media/). Dipakai otomatis bila Tampilan = "ikut tema".
      art: {
        ornament: 'theme/jawa/ornament.webp',
        backdrop: 'theme/jawa/backdrop.webp',
        // Untaian bunga di atas sampul (kiri → kanan): [sudut, rangkaian atas, ronce gantung, bunga tengah]
        coverTop: ['theme/jawa/ornament.webp', 'ornamen/jawa/bunga-bawah.webp', 'ornamen/jawa/untaian.webp', 'ornamen/jawa/magnolia.webp'],
        emblem: 'ornamen/jawa/gunungan-emblem.webp',
        petals: ['theme/jawa/petal-1.webp', 'theme/jawa/petal-2.webp', 'theme/jawa/petal-3.webp', 'ornamen/jawa/kelopak.webp'],
        // Pembuka berlapis: kepingan muncul satu per satu (urutan = urutan muncul), lalu bergoyang & ikut kemiringan HP.
        layers: [
          { src: 'ornamen/jawa/gunungan-pembuka.webp', role: 'overture' },
          { src: 'ornamen/jawa/joglo.webp', role: 'house' },
         { src: 'ornamen/jawa/gerbang.webp', role: 'gate' },
          { src: 'ornamen/jawa/tiang-kiri.webp', role: 'pillar-l' },
          { src: 'ornamen/jawa/tiang-kanan.webp', role: 'pillar-r' },
          { src: 'ornamen/jawa/tirai.webp', role: 'curtain' },
          { src: 'ornamen/jawa/wayang-pria.webp', role: 'puppet-l' },
          { src: 'ornamen/jawa/wayang-putri.webp', role: 'puppet-r' },
          { src: 'ornamen/jawa/bunga-bawah.webp', role: 'bed' },
          { src: 'ornamen/jawa/gunungan.webp', role: 'icon' },
          { src: 'ornamen/jawa/pembatas.webp', role: 'divider' }
        ]
      },
      thumb: 'media/demo/couple-1.webp'
    },
    {
      id: '2-sunda',
      name: 'Sunda Siger',
      tagline: 'Siger emas dan mega mendung dengan palet maroon yang anggun.',
      palette: 'maroon-emas', font: 'royal', ornament: 'sunda', backdrop: 'foto',
      intro: 'siger', petals: 'kelopak', emblem: 'siger', divider: 'batikLine',
      pattern: 'mega',
      thumb: 'media/demo/couple-2.webp'
    },
    {
      id: '3-genz',
      name: 'Coquette Gen-Z',
      tagline: 'Pita, mutiara & mawar pastel — manis, viral, dan kekinian.',
      palette: 'pink-coquette', font: 'romantis', ornament: 'genz', backdrop: 'foto',
      intro: 'tirai', petals: 'kelopak', emblem: 'crown', divider: 'flower',
      pattern: 'dots',
      thumb: 'media/demo/couple-3.webp'
    },
    {
      id: '4-elegan',
      name: 'Elegan Gold',
      tagline: 'Hitam-emas mewah dengan garis tipis — cocok untuk semua adat.',
      palette: 'hitam-emas', font: 'royal', ornament: 'elegan', backdrop: 'foto',
      intro: 'tirai', petals: 'none', emblem: 'crown', divider: 'star',
      pattern: 'deco',
      thumb: 'media/demo/couple-2.webp'
    },
    {
      id: '5-jawa-taman',
      name: 'Jawa Taman Sari',
      tagline: 'Lukisan pegunungan Jawa, joglo di tengah taman, peoni & kupu-kupu yang hidup.',
      palette: 'sage-rose', font: 'taman', ornament: 'jawa', backdrop: 'ilustrasi',
      intro: 'gunungan', petals: 'none', emblem: 'gunungan', divider: 'flower',
      pattern: 'kawung',
      art: {
        ornament: 'theme/taman/sudut.webp',
        ornamentBottom: 'theme/taman/sudut-bawah.webp',
        backdrop: 'theme/taman/latar.webp',
        // Bingkai garis emas untuk kartu kotak (9-slice, ikut tinggi kartu).
        frame: 'theme/taman/bingkai.webp',
        // Sampul = adegan taman: tiap keping punya posisi sendiri (lihat themes/5-jawa-taman.css).
        coverScene: [
          { src: 'theme/taman/kelapa.webp', role: 'palm-a' },
          { src: 'theme/taman/palem.webp', role: 'palm-b' },
          { src: 'theme/taman/pohon-dedalu.webp', role: 'tree-far-l' },
          { src: 'theme/taman/pohon-ramping.webp', role: 'tree-far-r' },
          { src: 'theme/taman/pohon-beringin.webp', role: 'tree-r' },
          { src: 'ornamen/jawa/joglo.webp', role: 'house' },
          { src: 'theme/taman/pohon-bunga.webp', role: 'tree-l' },
          { src: 'theme/taman/bunga-sisi.webp', role: 'side-l' },
          { src: 'theme/taman/bunga-sisi.webp', role: 'side-r' },
          { src: 'theme/taman/padang-bunga.webp', role: 'meadow' },
          { src: 'theme/taman/bingkai-tipis.webp', role: 'frame' }
        ],
        emblem: 'ornamen/jawa/gunungan-emblem.webp',
        // Kupu-kupu, kabut & kilau hanya setelah undangan dibuka (tanpa merpati & bunga jatuh).
        fauna: { fly: 'theme/taman/kupu.webp', mist: 'theme/taman/kabut.webp', sparks: true },
        layers: [
          { src: 'ornamen/jawa/gunungan-pembuka.webp', role: 'overture' },
          { src: 'theme/taman/kelapa.webp', role: 'palm-a' },
          { src: 'theme/taman/palem.webp', role: 'palm-b' },
          { src: 'theme/taman/pisang.webp', role: 'palm-c' },
          { src: 'theme/taman/pohon-dedalu.webp', role: 'tree-far-l' },
          { src: 'theme/taman/pohon-ramping.webp', role: 'tree-far-r' },
          { src: 'theme/taman/pohon-beringin.webp', role: 'tree-r' },
          { src: 'ornamen/jawa/joglo.webp', role: 'house' },
          { src: 'theme/taman/pohon-bunga.webp', role: 'tree-l' },
          { src: 'theme/taman/bunga-sisi.webp', role: 'side-l' },
          { src: 'theme/taman/bunga-sisi.webp', role: 'side-r' },
          { src: 'theme/taman/padang-bunga.webp', role: 'meadow' },
          { src: 'theme/taman/garis-bunga.webp', role: 'flourish' },
          { src: 'theme/taman/bingkai-tipis.webp', role: 'frame' }
        ]
      },
      thumb: 'media/theme/taman/thumb.webp'
    }
  ];

  function find(list, id) {
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function getTheme(id) { return find(THEMES, id) || THEMES[0]; }
  function getPalette(id) { return find(PALETTES, id) || PALETTES[0]; }
  function getFont(id) { return find(FONTS, id) || FONTS[0]; }
  THEMES.forEach(function (th) {
    var p = getPalette(th.palette).c;
    th.swatch = [p.light, p.dark, p.accent];
    th.fonts = getFont(th.font).g;
  });

  /** Gabungkan bawaan tema + pilihan "Tampilan" dari generator (cfg.style). */
  function resolveStyle(cfg) {
    var th = getTheme(cfg && cfg.theme);
    var st = (cfg && cfg.style) || {};
    var pal = getPalette(st.palette && st.palette !== 'auto' ? st.palette : th.palette).c;
    var col = {};
    ['dark', 'accent', 'light', 'ink'].forEach(function (k) {
      var v = st.colors && st.colors[k];
      col[k] = /^#[0-9a-f]{6}$/i.test(v || '') ? v : pal[k];
    });
    var orn = st.ornament && st.ornament !== 'auto' ? st.ornament : th.ornament;
    var bd = st.backdrop && st.backdrop !== 'auto' ? st.backdrop : th.backdrop;
    return { theme: th, colors: col, font: getFont(st.font && st.font !== 'auto' ? st.font : th.font), ornament: find(ORNAMENTS, orn) ? orn : th.ornament, backdrop: find(BACKDROPS, bd) ? bd : 'foto' };
  }

  function fontsUrl(theme) {
    return 'https://fonts.googleapis.com/css2?family=' + (theme.g || theme.fonts) + '&display=swap';
  }

  // Pilihan animasi (dipakai generator & engine).
  var INTROS = [
    { id: 'gebyok', name: 'Pintu gebyok Jawa terbuka (3D)' },
    { id: 'gunungan', name: 'Gunungan wayang' },
    { id: 'siger', name: 'Siger Sunda + tirai' },
    { id: 'tirai', name: 'Tirai terbuka (netral)' },
    { id: 'none', name: 'Tanpa animasi intro' }
  ];
  var PETALS = [
    { id: 'melati', name: 'Bunga melati' },
    { id: 'kelopak', name: 'Kelopak bunga' },
    { id: 'daun', name: 'Daun' },
    { id: 'none', name: 'Tanpa efek' }
  ];

  // Pustaka ornamen untuk editor tata letak di generator (Tambah / Ganti keping). src relatif ke media/.
  var LIBRARY = [
    { g: 'Bunga', items: [['theme/taman/bunga-sisi.webp', 'Rangkaian bunga tegak'], ['theme/taman/padang-bunga.webp', 'Hamparan bunga'], ['theme/taman/hamparan.webp', 'Hamparan bunga 2'], ['theme/taman/buket.webp', 'Buket'], ['theme/taman/ranting.webp', 'Ranting bunga'], ['theme/taman/sudut.webp', 'Sudut bunga'], ['theme/taman/sudut-bawah.webp', 'Sudut bunga bawah'], ['ornamen/jawa/bunga-bawah.webp', 'Bunga bawah Jawa'], ['ornamen/jawa/magnolia.webp', 'Magnolia'], ['ornamen/jawa/cempaka.webp', 'Cempaka'], ['ornamen/jawa/melati-tangkai.webp', 'Melati setangkai'], ['ornamen/jawa/kembar-mayang.webp', 'Kembar mayang'], ['ornamen/jawa/untaian.webp', 'Untaian melati'], ['ornamen/jawa/sudut.webp', 'Sudut Jawa'], ['ornamen/jawa/sudut-2.webp', 'Sudut Jawa 2']] },
    { g: 'Hewan (bergerak otomatis)', items: [['theme/taman/kupu.webp', 'Kupu-kupu'], ['theme/taman/merpati.webp', 'Merpati'], ['theme/taman/kawanan.webp', 'Kawanan burung']] },
    { g: 'Pohon', items: [['theme/taman/pohon-bunga.webp', 'Pohon berbunga'], ['theme/taman/pohon-beringin.webp', 'Beringin'], ['theme/taman/pohon-dedalu.webp', 'Dedalu'], ['theme/taman/pohon-ramping.webp', 'Pohon ramping'], ['theme/taman/pohon-bulat.webp', 'Pohon bulat'], ['theme/taman/kelapa.webp', 'Siluet kelapa'], ['theme/taman/palem.webp', 'Siluet palem'], ['theme/taman/pisang.webp', 'Siluet pisang'], ['theme/taman/pohon-siluet.webp', 'Siluet pohon']] },
    { g: 'Bangunan & Jawa', items: [['ornamen/jawa/joglo.webp', 'Rumah joglo'], ['ornamen/jawa/gerbang.webp', 'Gapura'], ['ornamen/jawa/tiang-kiri.webp', 'Tiang kiri'], ['ornamen/jawa/tiang-kanan.webp', 'Tiang kanan'], ['ornamen/jawa/gunungan.webp', 'Gunungan'], ['ornamen/jawa/gunungan-wayang.webp', 'Gunungan wayang'], ['ornamen/jawa/wayang-pria.webp', 'Wayang pria'], ['ornamen/jawa/wayang-putri.webp', 'Wayang putri'], ['ornamen/jawa/tirai.webp', 'Tirai']] },
    { g: 'Garis & bingkai', items: [['theme/taman/garis-bunga.webp', 'Garis bunga emas'], ['theme/taman/garis.webp', 'Garis emas'], ['ornamen/jawa/pembatas.webp', 'Pembatas Jawa'], ['theme/taman/bingkai-tipis.webp', 'Bingkai tipis'], ['theme/taman/bingkai.webp', 'Bingkai daun']] }
  ];

  // Teks yang bisa diatur sendiri (huruf, warna, ukuran, posisi) per halaman. '#ID' = id bagian.
  var TEXT_SLOTS = {
    cover: [['eyebrow', 'Judul kecil', '#cover .eyebrow'], ['names', 'Nama mempelai', '#cover .cover__names'], ['date', 'Tanggal', '#cover .cover__date'], ['guest', 'Nama tamu', '#cover .cover__guest'], ['button', 'Tombol buka', '#cover .btn--open']],
    hero: [['eyebrow', 'Judul kecil', '#home .eyebrow'], ['names', 'Nama mempelai', '#home .hero__names'], ['date', 'Tanggal', '#home .hero__date']],
    section: [['title', 'Judul bagian', '#ID .ttl'], ['eyebrow', 'Teks kecil atas judul', '#ID .sec-head .eyebrow'], ['body', 'Isi teks', '#ID p:not(.eyebrow)']]
  };
  // Huruf yang bisa dipilih per teks (nama keluarga Google Fonts).
  var FONT_FAMILIES = [
    ['Great Vibes', 'sambung'], ['Pinyon Script', 'sambung'], ['Imperial Script', 'sambung'], ['Alex Brush', 'sambung'], ['Allura', 'sambung'], ['Parisienne', 'sambung'], ['Sacramento', 'sambung'], ['Dancing Script', 'sambung'], ['Tangerine', 'sambung'], ['Italianno', 'sambung'],
    ['Cormorant Garamond', 'serif'], ['Playfair Display', 'serif'], ['Cinzel', 'serif'], ['Cinzel Decorative', 'serif'], ['Marcellus', 'serif'], ['Bodoni Moda', 'serif'], ['Amiri', 'serif'], ['Lora', 'serif'], ['EB Garamond', 'serif'],
    ['Jost', 'sans'], ['Montserrat', 'sans'], ['Poppins', 'sans'], ['Josefin Sans', 'sans'], ['Raleway', 'sans']
  ];

  var api = {
    list: THEMES, intros: INTROS, petals: PETALS, palettes: PALETTES, fonts: FONTS, ornaments: ORNAMENTS, backdrops: BACKDROPS,
    library: LIBRARY, textSlots: TEXT_SLOTS, fontFamilies: FONT_FAMILIES, svg: SVG, ornament: ornament, get: getTheme, palette: getPalette, font: getFont, resolveStyle: resolveStyle, fontsUrl: fontsUrl
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.INVITATION_THEMES = api;
})(typeof self !== 'undefined' ? self : this);
