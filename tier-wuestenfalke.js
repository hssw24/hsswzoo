window.KrabblerTiere = window.KrabblerTiere || [];

(function () {
  'use strict';

  /* =====================================================================
     1. KONFIGURATION (gesammelt am Anfang)
     ===================================================================== */
  var TIER_NAME = 'Kleiner Wüstenfalke';
  var FALKE_ANZAHL = 3;
  var FALKE_GROESSE = 68;//78
  var FALKE_TEMPO = 165;
  var AKTION_DAUER_MS = 1100;
  var STYLE_ID = 'wuestenfalke-styles';

  var FARB_VARIANTEN = [
    { name: 'Dünen-Braun',  fluegel: '#78350f', koerper: '#92400e', rand: '#451a03', kopf: '#fef3c7', schnabel: '#f59e0b', schwanz: '#d97706' },
    { name: 'Ocker-Gold',   fluegel: '#b45309', koerper: '#d97706', rand: '#78350f', kopf: '#fffbeb', schnabel: '#fbbf24', schwanz: '#f59e0b' },
    { name: 'Schiefer-Grau', fluegel: '#334155', koerper: '#475569', rand: '#0f172a', kopf: '#f1f5f9', schnabel: '#eab308', schwanz: '#64748b' }
  ];

  var varianteZaehler = 0;

  /* =====================================================================
     2. STYLES EINMALIG EINFÜGEN
     ===================================================================== */
  function stylesEinfuegen() {
    if (document.getElementById(STYLE_ID)) return;

    var cssZeilen = [
      '.falke-fluegel-l { transform-origin: 46px 50px; animation: falkeFlatter 0.45s ease-in-out infinite alternate; }',
      '.falke-fluegel-r { transform-origin: 54px 50px; animation: falkeFlatterR 0.45s ease-in-out infinite alternate; }',
      '@keyframes falkeFlatter { from { transform: rotate(16deg); } to { transform: rotate(-22deg); } }',
      '@keyframes falkeFlatterR { from { transform: rotate(-16deg); } to { transform: rotate(22deg); } }',
      '.falke-sturzflug .falke-koerper { animation: falkeLoop 1.05s cubic-bezier(0.22, 1, 0.36, 1); }',
      '.falke-koerper { transform-origin: 50px 50px; }',
      '@keyframes falkeLoop {',
      '  0%   { transform: scale(1) rotate(0deg); }',
      '  45%  { transform: scale(1.38) rotate(24deg); filter: drop-shadow(0 0 10px rgba(251, 191, 36, 0.85)); }',
      '  100% { transform: scale(1) rotate(360deg); }',
      '}'
    ];

    FARB_VARIANTEN.forEach(function (v, idx) {
      var selector = '.falke-variante-' + idx;
      cssZeilen.push(
        selector + ' .falke-fluegel-l, ' + selector + ' .falke-fluegel-r { fill: ' + v.fluegel + '; stroke: ' + v.rand + '; }',
        selector + ' .falke-rumpf { fill: ' + v.koerper + '; stroke: ' + v.rand + '; }',
        selector + ' .falke-schwanz { fill: ' + v.schwanz + '; }',
        selector + ' .falke-kopf { fill: ' + v.kopf + '; stroke: ' + v.rand + '; }',
        selector + ' .falke-schnabel { fill: ' + v.schnabel + '; }'
      );
    });

    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = cssZeilen.join('\n');
    document.head.appendChild(style);
  }

  /* =====================================================================
     3. SVG & REGISTRIERUNG
     ===================================================================== */
  var basis = FARB_VARIANTEN[0];
  var falkeSvg = [
    '<svg class="falke-svg-root falke-variante-0" viewBox="0 0 100 100" width="100%" height="100%" style="overflow:visible;">',
    '  <g class="falke-koerper">',
    '    <path class="falke-fluegel-l" d="M 46 50 Q 20 26, 8 44 Q 24 58, 46 56 Z" fill="' + basis.fluegel + '" stroke="' + basis.rand + '" stroke-width="2" />',
    '    <path class="falke-fluegel-r" d="M 54 50 Q 80 26, 92 44 Q 76 58, 54 56 Z" fill="' + basis.fluegel + '" stroke="' + basis.rand + '" stroke-width="2" />',
    '    <ellipse class="falke-rumpf" cx="50" cy="54" rx="11" ry="18" fill="' + basis.koerper + '" stroke="' + basis.rand + '" stroke-width="2" />',
    '    <polygon class="falke-schwanz" points="45,70 55,70 50,86" fill="' + basis.schwanz + '" />',
    '    <circle class="falke-kopf" cx="50" cy="36" r="8" fill="' + basis.kopf + '" stroke="' + basis.rand + '" stroke-width="1.5" />',
    '    <polygon class="falke-schnabel" points="47,36 53,36 50,27" fill="' + basis.schnabel + '" />',
    '    <circle cx="47" cy="35" r="1.6" fill="#111827" />',
    '    <circle cx="53" cy="35" r="1.6" fill="#111827" />',
    '  </g>',
    '</svg>'
  ].join('');

  stylesEinfuegen();

  window.KrabblerTiere.push({
    name: TIER_NAME,
    anzahl: FALKE_ANZAHL,
    groesse: FALKE_GROESSE,
    tempo: FALKE_TEMPO,
    panikTempo: 360,
    nurBoden: false,
    eigeneKlickReaktion: true,
    svg: falkeSvg
  });

  /* =====================================================================
     4. FARB-ROTATION FÜR JEDEN NEUEN FALKEN AUF DER BÜHNE
     ===================================================================== */
  function wendeNaechsteVarianteAn(wurzel) {
    if (!wurzel || !wurzel.querySelectorAll) return;
    var svgs = wurzel.querySelectorAll('.falke-svg-root');
    svgs.forEach(function (svg) {
      if (svg.dataset.falkeGefaerbt === 'true') return;
      var idx = varianteZaehler % FARB_VARIANTEN.length;
      varianteZaehler += 1;

      FARB_VARIANTEN.forEach(function (_, i) {
        svg.classList.remove('falke-variante-' + i);
      });
      svg.classList.add('falke-variante-' + idx);
      svg.dataset.falkeGefaerbt = 'true';
    });
  }

  function beobachteBuehne() {
    var observer = new MutationObserver(function (mutations) {
      mutations.forEach(function (m) {
        m.addedNodes.forEach(function (node) {
          wendeNaechsteVarianteAn(node);
        });
      });
    });

    function start() {
      if (document.body) {
        wendeNaechsteVarianteAn(document.body);
        observer.observe(document.body, { childList: true, subtree: true });
      }
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', start);
    } else {
      start();
    }
  }

  beobachteBuehne();

  /* =====================================================================
     5. KLICK-/TOUCH-REAKTION
     ===================================================================== */
  function falkeReaktion(event) {
    var svg = event.target.closest('.falke-svg-root');
    if (!svg) return;
    var krabbler = svg.closest('.web-krabbler-tier');
    if (!krabbler || krabbler.dataset.pausiert === 'true') return;

    event.stopPropagation();
    if (event.type === 'touchstart') event.preventDefault();

    krabbler.dataset.pausiert = 'true';
    krabbler.classList.add('falke-sturzflug');
    setTimeout(function () {
      krabbler.classList.remove('falke-sturzflug');
      krabbler.dataset.pausiert = 'false';
    }, AKTION_DAUER_MS);
  }

  document.addEventListener('mousedown', falkeReaktion, true);
  document.addEventListener('touchstart', falkeReaktion, { capture: true, passive: false });
})();

