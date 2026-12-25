window.KrabblerTiere = window.KrabblerTiere || [];

(function () {
  'use strict';

  /* =====================================================================
     1. KONFIGURATION (gesammelt am Anfang)
     ===================================================================== */
  var TIER_NAME = 'Großer Wüstenfalke';
  var FALKE_GROESSE = 98;//78
  var FALKE_TEMPO = 165;
  var AKTION_DAUER_MS = 1100;
  var STYLE_ID = 'wuestenfalke-styles';

  /* =====================================================================
     2. STYLES EINMALIG EINFÜGEN
     ===================================================================== */
  function stylesEinfuegen() {
    if (document.getElementById(STYLE_ID)) return;

    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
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
    ].join('\n');
    document.head.appendChild(style);
  }

  /* =====================================================================
     3. SVG & REGISTRIERUNG
     ===================================================================== */
  var falkeSvg = [
    '<svg class="falke-svg-root" viewBox="0 0 100 100" width="100%" height="100%" style="overflow:visible;">',
    '  <g class="falke-koerper">',
    '    <path class="falke-fluegel-l" d="M 46 50 Q 20 26, 8 44 Q 24 58, 46 56 Z" fill="#78350f" stroke="#451a03" stroke-width="2" />',
    '    <path class="falke-fluegel-r" d="M 54 50 Q 80 26, 92 44 Q 76 58, 54 56 Z" fill="#78350f" stroke="#451a03" stroke-width="2" />',
    '    <ellipse cx="50" cy="54" rx="11" ry="18" fill="#92400e" stroke="#451a03" stroke-width="2" />',
    '    <polygon points="45,70 55,70 50,86" fill="#d97706" />',
    '    <circle cx="50" cy="36" r="8" fill="#fef3c7" stroke="#451a03" stroke-width="1.5" />',
    '    <polygon points="47,36 53,36 50,27" fill="#f59e0b" />',
    '    <circle cx="47" cy="35" r="1.6" fill="#111827" />',
    '    <circle cx="53" cy="35" r="1.6" fill="#111827" />',
    '  </g>',
    '</svg>'
  ].join('');

  stylesEinfuegen();

  window.KrabblerTiere.push({
    name: TIER_NAME,
    groesse: FALKE_GROESSE,
    tempo: FALKE_TEMPO,
    panikTempo: 360,
    nurBoden: false,
    eigeneKlickReaktion: true,
    svg: falkeSvg
  });

  /* =====================================================================
     4. KLICK-/TOUCH-REAKTION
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

