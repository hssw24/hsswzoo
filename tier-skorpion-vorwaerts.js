window.KrabblerTiere = window.KrabblerTiere || [];

(function () {
  'use strict';

  /* =====================================================================
     1. VARIABLEN & KONFIGURATION (alles gesammelt am Anfang)
     ===================================================================== */
  var TIER_NAME = 'Wüsten-Skorpion (Vorwärts)';
  var SKORPION_GROESSE = 76;
  var SKORPION_TEMPO = 78;
  var STICH_DAUER_MS = 900;
  var STYLE_ID = 'skorpion-vorwaerts-styles';

  var FARBEN = {
    panzer: '#b45309',
    rand: '#451a03',
    schwanz: '#d97706',
    stachel: '#ef4444'
  };

  /* =====================================================================
     2. STYLES EINMALIG EINFÜGEN
     ===================================================================== */
  function stylesEinfuegen() {
    if (document.getElementById(STYLE_ID)) return;

    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      /* +90deg dreht den Kopf nach rechts -> Vorwärtslauf bei scaleX(1) */
      '.skorpion-vw-profil {',
      '  width: 100%; height: 100%;',
      '  transform-origin: 50px 55px;',
      '  transform: rotate(90deg);',
      '}',
      '.skorpion-vw-stachel {',
      '  transform-origin: 50px 68px;',
      '  transition: transform 0.2s ease-out;',
      '}',
      '.skorpion-vw-sticht .skorpion-vw-stachel {',
      '  transform: rotate(38deg) scale(1.12);',
      '}'
    ].join('\n');
    document.head.appendChild(style);
  }

  /* =====================================================================
     3. SVG & REGISTRIERUNG
     ===================================================================== */
  var skorpionSvg = [
    '<svg class="skorpion-vw-svg-root" viewBox="0 0 100 100" width="100%" height="100%" style="overflow:visible;">',
    '  <g class="boden-flip-wrap">',
    '    <g class="skorpion-vw-profil">',
    '      <!-- Scheren (zeigen nach +90deg nach rechts = Vorwärtsrichtung) -->',
    '      <path d="M 32 45 Q 16 32, 22 20" stroke="' + FARBEN.panzer + '" stroke-width="5" fill="none" stroke-linecap="round" />',
    '      <path d="M 68 45 Q 84 32, 78 20" stroke="' + FARBEN.panzer + '" stroke-width="5" fill="none" stroke-linecap="round" />',
    '      <!-- Körper -->',
    '      <ellipse cx="50" cy="54" rx="16" ry="18" fill="' + FARBEN.panzer + '" stroke="' + FARBEN.rand + '" stroke-width="2" />',
    '      <!-- Beine -->',
    '      <g class="bein-gruppe-1" stroke="' + FARBEN.rand + '" stroke-width="2.5" fill="none">',
    '        <path d="M 36 46 L 20 42 M 35 55 L 18 58 M 37 64 L 22 72" />',
    '      </g>',
    '      <g class="bein-gruppe-2" stroke="' + FARBEN.rand + '" stroke-width="2.5" fill="none">',
    '        <path d="M 64 46 L 80 42 M 65 55 L 82 58 M 63 64 L 78 72" />',
    '      </g>',
    '      <!-- Schwanz & Giftstachel -->',
    '      <g class="skorpion-vw-stachel">',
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
    panikTempo: 290,
    nurBoden: true,
    eigeneKlickReaktion: true,
    svg: skorpionSvg
  });

  /* =====================================================================
     4. KLICK-/TOUCH-REAKTION (nur auf eigene SVG-Klasse begrenzt)
     ===================================================================== */
  function stichReaktion(event) {
    var svg = event.target.closest('.skorpion-vw-svg-root');
    if (!svg) return;
    var krabbler = svg.closest('.web-krabbler-tier');
    if (!krabbler || krabbler.dataset.pausiert === 'true') return;

    event.stopPropagation();
    if (event.type === 'touchstart') event.preventDefault();

    krabbler.dataset.pausiert = 'true';
    krabbler.classList.add('skorpion-vw-sticht');
    setTimeout(function () {
      krabbler.classList.remove('skorpion-vw-sticht');
      krabbler.dataset.pausiert = 'false';
    }, STICH_DAUER_MS);
  }

  document.addEventListener('mousedown', stichReaktion, true);
  document.addEventListener('touchstart', stichReaktion, { capture: true, passive: false });
})();

