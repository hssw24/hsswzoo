window.KrabblerTiere = window.KrabblerTiere || [];

(function () {
  'use strict';

  var TIER_NAME = 'Sandwirbel';
  var WIRBEL_GROESSE = 124;//74
  var WIRBEL_TEMPO = 120;
  var AKTION_DAUER_MS = 950;
  var STYLE_ID = 'sandwirbel-styles';

  function stylesEinfuegen() {
    if (document.getElementById(STYLE_ID)) return;

    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      '.wirbel-wrap { width: 100%; height: 100%; transform-origin: 50px 55px; animation: wirbelDreh 1.4s linear infinite; }',
      '@keyframes wirbelDreh { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }',
      '.wirbel-boee .wirbel-wrap { animation: wirbelBoee 0.9s ease-out; }',
      '@keyframes wirbelBoee {',
      '  0%   { transform: scale(1) rotate(0deg); }',
      '  40%  { transform: scale(1.45) rotate(540deg); filter: drop-shadow(0 0 10px rgba(217, 119, 6, 0.8)); }',
      '  100% { transform: scale(1) rotate(720deg); }',
      '}'
    ].join('\n');
    document.head.appendChild(style);
  }

  var wirbelSvg = [
    '<svg class="wirbel-svg-root" viewBox="0 0 100 100" width="100%" height="100%" style="overflow:visible;">',
    '  <g class="boden-flip-wrap">',
    '    <g class="wirbel-wrap">',
    '      <path d="M 22 76 Q 50 68, 78 76" stroke="#b45309" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.55" />',
    '      <path d="M 28 60 Q 50 52, 72 60" stroke="#d97706" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.7" />',
    '      <path d="M 35 44 Q 50 37, 65 44" stroke="#f59e0b" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.85" />',
    '      <path d="M 42 29 Q 50 24, 58 29" stroke="#fde68a" stroke-width="4" fill="none" stroke-linecap="round" />',
    '    </g>',
    '  </g>',
    '</svg>'
  ].join('');

  stylesEinfuegen();

  window.KrabblerTiere.push({
    name: TIER_NAME,
    groesse: WIRBEL_GROESSE,
    tempo: WIRBEL_TEMPO,
    panikTempo: 340,
    nurBoden: true,
    eigeneKlickReaktion: true,
    svg: wirbelSvg
  });

  function wirbelReaktion(event) {
    var svg = event.target.closest('.wirbel-svg-root');
    if (!svg) return;
    var krabbler = svg.closest('.web-krabbler-tier');
    if (!krabbler || krabbler.dataset.pausiert === 'true') return;

    event.stopPropagation();
    if (event.type === 'touchstart') event.preventDefault();

    krabbler.dataset.pausiert = 'true';
    krabbler.classList.add('wirbel-boee');
    setTimeout(function () {
      krabbler.classList.remove('wirbel-boee');
      krabbler.dataset.pausiert = 'false';
    }, AKTION_DAUER_MS);
  }

  document.addEventListener('mousedown', wirbelReaktion, true);
  document.addEventListener('touchstart', wirbelReaktion, { capture: true, passive: false });
})();

