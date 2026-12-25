window.KrabblerTiere = window.KrabblerTiere || [];

(function () {
  'use strict';

  /* =====================================================================
     1. VARIABLEN & KONFIGURATION (alles gesammelt am Anfang)
     ===================================================================== */
  var TIER_NAME = 'Wüsten-Skorpion (UV-Türkis)';
  var SKORPION_GROESSE = 74;
  var SKORPION_TEMPO = 84;
  var STICH_DAUER_MS = 900;
  var STYLE_ID = 'skorpion-tuerkis-styles';

  var FARBEN = {
    panzer: '#0e7490',
    rand: '#083344',
    schwanz: '#22d3ee',
    stachel: '#f43f5e'
  };

  /* =====================================================================
     2. STYLES EINMALIG EINFÜGEN
     ===================================================================== */
    function stylesEinfuegen() {
    if (document.getElementById(STYLE_ID)) return;

    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      '.skorpion-uv-profil {',
      '  width: 100%; height: 100%;',
      '  transform-origin: 50px 55px;',
      '  transform: rotate(90deg);',
      '}',
      '.skorpion-uv-stachel {',
      '  transform-origin: 50px 68px;',
      '  transition: transform 0.2s ease-out;',
      '}',
      '.skorpion-uv-sticht .skorpion-uv-stachel {',
      '  transform: rotate(38deg) scale(1.12);',
      '  filter: drop-shadow(0 0 6px rgba(239, 68, 68, 0.9));',
      '}',
      '.skorpion-uv-sticht .skorpion-uv-stachel path {',
      '  stroke: #ef4444;',
      '  transition: stroke 0.18s ease-out;',
      '}',
      '.skorpion-uv-sticht .skorpion-uv-stachel polygon {',
      '  fill: #fecaca;',
      '}'
    ].join('\n');
    document.head.appendChild(style);
  }


  /* =====================================================================
     3. SVG & REGISTRIERUNG
     ===================================================================== */
  var skorpionSvg = [
    '<svg class="skorpion-uv-svg-root" viewBox="0 0 100 100" width="100%" height="100%" style="overflow:visible;">',
    '  <g class="boden-flip-wrap">',
    '    <g class="skorpion-uv-profil">',
    '      <path d="M 32 45 Q 16 32, 22 20" stroke="' + FARBEN.panzer + '" stroke-width="5" fill="none" stroke-linecap="round" />',
    '      <path d="M 68 45 Q 84 32, 78 20" stroke="' + FARBEN.panzer + '" stroke-width="5" fill="none" stroke-linecap="round" />',
    '      <ellipse cx="50" cy="54" rx="16" ry="18" fill="' + FARBEN.panzer + '" stroke="' + FARBEN.rand + '" stroke-width="2" />',
    '      <g class="bein-gruppe-1" stroke="' + FARBEN.rand + '" stroke-width="2.5" fill="none">',
    '        <path d="M 36 46 L 20 42 M 35 55 L 18 58 M 37 64 L 22 72" />',
    '      </g>',
    '      <g class="bein-gruppe-2" stroke="' + FARBEN.rand + '" stroke-width="2.5" fill="none">',
    '        <path d="M 64 46 L 80 42 M 65 55 L 82 58 M 63 64 L 78 72" />',
    '      </g>',
    '      <g class="skorpion-uv-stachel">',
    '        <path d="M 50 70 Q 68 84, 58 95 Q 48 92, 52 80" stroke="' + FARBEN.schwanz + '" stroke-width="5" fill="none" stroke-linecap="round" />',
    '        <polygon points="52,78 46,72 56,73" fill="' + FARBEN.stachel + '" />',
    '      </g>',
    '    </g>',
    '  </g>',
    '</svg>'
  ].join('');

  stylesEinfuegen();

  window.KrabblerTiere.push({
    name: TIER_NAME,
    groesse: SKORPION_GROESSE,
    tempo: SKORPION_TEMPO,
    panikTempo: 310,
    nurBoden: true,
    eigeneKlickReaktion: true,
    svg: skorpionSvg
  });

  /* =====================================================================
     4. KLICK-/TOUCH-REAKTION
     ===================================================================== */
  function stichReaktion(event) {
    var svg = event.target.closest('.skorpion-uv-svg-root');
    if (!svg) return;
    var krabbler = svg.closest('.web-krabbler-tier');
    if (!krabbler || krabbler.dataset.pausiert === 'true') return;

    event.stopPropagation();
    if (event.type === 'touchstart') event.preventDefault();

    krabbler.dataset.pausiert = 'true';
    krabbler.classList.add('skorpion-uv-sticht');
    setTimeout(function () {
      krabbler.classList.remove('skorpion-uv-sticht');
      krabbler.dataset.pausiert = 'false';
    }, STICH_DAUER_MS);
  }

  document.addEventListener('mousedown', stichReaktion, true);
  document.addEventListener('touchstart', stichReaktion, { capture: true, passive: false });
})();

