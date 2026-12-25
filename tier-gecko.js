window.KrabblerTiere = window.KrabblerTiere || [];

(function () {
  'use strict';

  var GECKO_GROESSE = 48;
  var GECKO_TEMPO = 145;

  var geckoSvg = [
    '<svg viewBox="0 0 100 100" width="100%" height="100%" style="overflow:visible;">',
    '  <g class="bein-gruppe-1" stroke="#65a30d" stroke-width="4" fill="none" stroke-linecap="round">',
    '    <path d="M 42 42 L 22 30 M 44 64 L 24 76" />',
    '  </g>',
    '  <g class="bein-gruppe-2" stroke="#65a30d" stroke-width="4" fill="none" stroke-linecap="round">',
    '    <path d="M 58 42 L 78 30 M 56 64 L 76 76" />',
    '  </g>',
    '  <path d="M 50 72 Q 62 86, 52 98" stroke="#84cc16" stroke-width="6" fill="none" stroke-linecap="round" />',
    '  <ellipse cx="50" cy="54" rx="11" ry="19" fill="#a3e635" stroke="#4d7c0f" stroke-width="2" />',
    '  <circle cx="45" cy="36" r="2.5" fill="#111827" />',
    '  <circle cx="55" cy="36" r="2.5" fill="#111827" />',
    '</svg>'
  ].join('');

  window.KrabblerTiere.push({
    name: 'Wüsten-Gecko',
    anzahl: 3,
    groesse: GECKO_GROESSE,
    tempo: GECKO_TEMPO,
    panikTempo: 420,
    svg: geckoSvg
  });
})();

