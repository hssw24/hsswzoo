window.KrabblerTiere = window.KrabblerTiere || [];

(function () {
  'use strict';

  /* =====================================================================
     SKORPION – KONFIGURATION (gesammelt am Anfang)
     ===================================================================== */
  var SKORPION_GROESSE = 76;
  var SKORPION_TEMPO = 78;
  var STICH_DAUER_MS = 900;

  var style = document.createElement('style');
  style.textContent = [
    /* Auf Seitenprofil ausrichten (schaut im Grundzustand nach rechts) */
    '.skorpion-profil {',
    '  width: 100%; height: 100%;',
    '  transform-origin: 50px 55px;',
    '  transform: rotate(-90deg);',
    '}',
    '.skorpion-stachel {',
    '  transform-origin: 50px 68px;',
    '  transition: transform 0.2s ease-out;',
    '}',
    '.skorpion-sticht .skorpion-stachel {',
    '  transform: rotate(-38deg) scale(1.12);',
    '}'
  ].join('\n');
  document.head.appendChild(style);

  var skorpionSvg = [
    '<svg class="skorpion-svg-root" viewBox="0 0 100 100" width="100%" height="100%" style="overflow:visible;">',
    '  <g class="boden-flip-wrap">',
    '    <g class="skorpion-profil">',
    '      <!-- Scheren (zeigen nach dem -90°-Drehen nach rechts) -->',
    '      <path d="M 32 45 Q 16 32, 22 20" stroke="#7c2d12" stroke-width="5" fill="none" stroke-linecap="round" />',
    '      <path d="M 68 45 Q 84 32, 78 20" stroke="#7c2d12" stroke-width="5" fill="none" stroke-linecap="round" />',
    '      <!-- Körper -->',
    '      <ellipse cx="50" cy="54" rx="16" ry="18" fill="#9a3412" stroke="#431407" stroke-width="2" />',
    '      <!-- Beine -->',
    '      <g class="bein-gruppe-1" stroke="#431407" stroke-width="2.5" fill="none">',
    '        <path d="M 36 46 L 20 42 M 35 55 L 18 58 M 37 64 L 22 72" />',
    '      </g>',
    '      <g class="bein-gruppe-2" stroke="#431407" stroke-width="2.5" fill="none">',
    '        <path d="M 64 46 L 80 42 M 65 55 L 82 58 M 63 64 L 78 72" />',
    '      </g>',
    '      <!-- Schwanz & Giftstachel (zeigen nach dem Drehen nach links/hinten) -->',
    '      <g class="skorpion-stachel">',
    '        <path d="M 50 70 Q 68 84, 58 95 Q 48 92, 52 80" stroke="#c2410c" stroke-width="5" fill="none" stroke-linecap="round" />',
    '        <polygon points="52,78 46,72 56,73" fill="#ef4444" />',
    '      </g>',
    '    </g>',
    '  </g>',
    '</svg>'
  ].join('');

  window.KrabblerTiere.push({
    name: 'Wüsten-Skorpion (Rückwärts)',
    groesse: SKORPION_GROESSE,
    tempo: SKORPION_TEMPO,
    panikTempo: 290,
    nurBoden: true,
    eigeneKlickReaktion: true,
    svg: skorpionSvg
  });

  function stichReaktion(event) {
    var svg = event.target.closest('.skorpion-svg-root');
    if (!svg) return;
    var krabbler = svg.closest('.web-krabbler-tier');
    if (!krabbler || krabbler.dataset.pausiert === 'true') return;

    event.stopPropagation();
    if (event.type === 'touchstart') event.preventDefault();

    krabbler.dataset.pausiert = 'true';
    krabbler.classList.add('skorpion-sticht');
    setTimeout(function () {
      krabbler.classList.remove('skorpion-sticht');
      krabbler.dataset.pausiert = 'false';
    }, STICH_DAUER_MS);
  }

  document.addEventListener('mousedown', stichReaktion, true);
  document.addEventListener('touchstart', stichReaktion, { capture: true, passive: false });
})();
