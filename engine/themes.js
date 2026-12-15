/*!
 * Registry tema undangan.
 * Dipakai oleh: engine (invitation.js), katalog (index.html), generator.html, dan tools/build-demos.js.
 * Menambah tema baru = tambah 1 entri di sini + 1 file CSS di /themes/<id>.css.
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
      '<svg viewBox="0 0 80 100" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.1"><path d="M6 98V44C6 22 22 6 40 2c18 4 34 20 34 42v54"/><path d="M14 98V46c0-17 12-30 26-34 14 4 26 17 26 34v52" stroke-width=".7"/><rect x="31" y="38" width="18" height="18"/><rect x="31" y="38" width="18" height="18" transform="rotate(45 40 47)"/></g></svg>'
  };

  var THEMES = [
    {
      id: '1-jawa-klasik',
      name: 'Jawa Klasik',
      tagline: 'Krem, cokelat & emas dengan ornamen gunungan dan motif kawung.',
      fonts: 'Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Pinyon+Script&family=Jost:wght@300;400;500',
      swatch: ['#f5eddd', '#5a3b28', '#a7803f'],
      emblem: 'gunungan',
      divider: 'diamond',
      thumb: 'media/demo/couple-1.webp'
    },
    {
      id: '2-batik-magenta',
      name: 'Batik Magenta',
      tagline: 'Gading lembut dengan aksen magenta batik pesisiran.',
      fonts: 'Playfair+Display:ital,wght@0,400;0,500;1,400&family=Alex+Brush&family=Nunito+Sans:wght@300;400;600',
      swatch: ['#fbf6f1', '#8e2d5f', '#c99a5b'],
      emblem: 'batik',
      divider: 'batikLine',
      thumb: 'media/demo/couple-2.webp'
    },
    {
      id: '3-modern-minimalis',
      name: 'Modern Minimalis',
      tagline: 'Hitam-putih bersih, tipografi tegas, tanpa banyak ornamen.',
      fonts: 'Italiana&family=Manrope:wght@300;400;500;600',
      swatch: ['#ffffff', '#151515', '#9a9a9a'],
      emblem: 'ring',
      divider: 'line',
      monogram: true,
      thumb: 'media/demo/couple-3.webp'
    },
    {
      id: '4-rustic-sage',
      name: 'Rustic Sage',
      tagline: 'Hijau sage dan kertas kraft dengan dedaunan yang tenang.',
      fonts: 'Libre+Baskerville:ital@0;1&family=Sacramento&family=Karla:wght@300;400;500',
      swatch: ['#f1efe6', '#5f6f52', '#b5a27e'],
      emblem: 'wreath',
      divider: 'leaf',
      monogram: true,
      thumb: 'media/demo/couple-1.webp'
    },
    {
      id: '5-royal-navy',
      name: 'Royal Navy',
      tagline: 'Biru navy gelap dan emas ala art-deco yang megah.',
      fonts: 'Cinzel:wght@400;500;600&family=Parisienne&family=Montserrat:wght@300;400;500',
      swatch: ['#0f1b2d', '#d4b06a', '#f4ecdc'],
      emblem: 'decoFrame',
      divider: 'deco',
      monogram: true,
      thumb: 'media/demo/couple-2.webp'
    },
    {
      id: '6-floral-blush',
      name: 'Floral Blush',
      tagline: 'Merah muda pastel, bunga lembut, dan nuansa romantis.',
      fonts: 'Marcellus&family=Allura&family=Quicksand:wght@400;500;600',
      swatch: ['#fdf3f1', '#c97a7e', '#8a5a5e'],
      emblem: 'bloom',
      divider: 'flower',
      thumb: 'media/demo/couple-3.webp'
    },
    {
      id: '7-emerald-islami',
      name: 'Emerald Islami',
      tagline: 'Hijau zamrud dan champagne dengan bingkai lengkung khas masjid.',
      fonts: 'Amiri:ital,wght@0,400;0,700;1,400&family=Great+Vibes&family=Poppins:wght@300;400;500',
      swatch: ['#0e3b33', '#e6d3a3', '#f7f3ea'],
      emblem: 'arch',
      divider: 'star',
      thumb: 'media/demo/couple-1.webp'
    }
  ];

  function getTheme(id) {
    for (var i = 0; i < THEMES.length; i++) if (THEMES[i].id === id) return THEMES[i];
    return THEMES[0];
  }

  function fontsUrl(theme) {
    return 'https://fonts.googleapis.com/css2?family=' + theme.fonts + '&display=swap';
  }

  var api = { list: THEMES, svg: SVG, get: getTheme, fontsUrl: fontsUrl };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.INVITATION_THEMES = api;
})(typeof self !== 'undefined' ? self : this);
