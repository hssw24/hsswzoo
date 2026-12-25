window.KrabblerTiere = window.KrabblerTiere || [];

(function () {
  'use strict';

  var TIER_NAME = 'Wüsten-Kaktus';
  var KAKTUS_GROESSE = 114;//72
  var KAKTUS_TEMPO = 56;
  var AKTION_DAUER_MS = 1200;
  var STYLE_ID = 'wuestenkaktus-styles';

  function stylesEinfuegen() {
    if (document.getElementById(STYLE_ID)) return;

    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      '.kaktus-bluete { transform-origin: 50px 24px; transform: scale(0); transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1); }',
      '.kaktus-blueht .kaktus-bluete { transform: scale(1.25); }',
      '.kaktus-blueht .kaktus-koerper { animation: kaktusWackel 0.45s ease-in-out 2; }',
      '.kaktus-koerper { transform-origin: 50px 85px; }',
      '@keyframes kaktusWackel {',
      '  0%, 100% { transform: rotate(0deg); }',
      '  35% { transform: rotate(-9deg); }',
      '  70% { transform: rotate(9deg); }',
      '}'
    ].join('\n');
    document.head.appendChild(style);
  }

  var kaktusSvg = [
    '<svg class="kaktus-svg-root" viewBox="0 0 100 100" width="100%" height="100%" style="overflow:visible;">',
    '  <g class="boden-flip-wrap">',
    '    <g class="kaktus-koerper">',
    '      <rect x="41" y="28" width="18" height="58" rx="9" fill="#16a34a" stroke="#14532d" stroke-width="2.5" />',
    '      <path d="M 41 60 Q 22 60, 22 42" fill="none" stroke="#16a34a" stroke-width="11" stroke-linecap="round" />',
    '      <path d="M 59 52 Q 78 52, 78 35" fill="none" stroke="#16a34a" stroke-width="11" stroke-linecap="round" />',
    '      <g class="kaktus-bluete">',
    '        <circle cx="50" cy="20" r="9" fill="#f43f5e" />',
    '        <circle cx="50" cy="20" r="4" fill="#fde047" />',
    '      </g>',
    '    </g>',
    '  </g>',
    '</svg>'
  ].join('');

  stylesEinfuegen();

  window.KrabblerTiere.push({
    name: TIER_NAME,
    groesse: KAKTUS_GROESSE,
    tempo: KAKTUS_TEMPO,
    panikTempo: 160,
    nurBoden: true,
    eigeneKlickReaktion: true,
    svg: kaktusSvg
  });

  function kaktusReaktion(event) {
    var svg = event.target.closest('.kaktus-svg-root');
    if (!svg) return;
    var krabbler = svg.closest('.web-krabbler-tier');
    if (!krabbler || krabbler.dataset.pausiert === 'true') return;

    event.stopPropagation();
    if (event.type === 'touchstart') event.preventDefault();

    krabbler.dataset.pausiert = 'true';
    krabbler.classList.add('kaktus-blueht');
    setTimeout(function () {
      krabbler.classList.remove('kaktus-blueht');
      krabbler.dataset.pausiert = 'false';
    }, AKTION_DAUER_MS);
  }

  document.addEventListener('mousedown', kaktusReaktion, true);
  document.addEventListener('touchstart', kaktusReaktion, { capture: true, passive: false });
})();

