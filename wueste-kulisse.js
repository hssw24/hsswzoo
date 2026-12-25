(function () {
  'use strict';

  /* =====================================================================
     1. VARIABLEN & KONFIGURATION (alles gesammelt am Anfang)
     ===================================================================== */
  var KULISSE_ID = 'wueste-kulisse';
  var STYLE_ID = 'wueste-kulisse-styles';
  var AKTIVE_KLASSE = 'wuestenmodus';
  var STAUB_ANZAHL = 18;

  /* =====================================================================
     2. STYLES EINBinden (nur einmal, damit nichts doppelt im <head> landet)
     ===================================================================== */
  function stylesEinfuegen() {
    if (document.getElementById(STYLE_ID)) return;

    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      '#' + KULISSE_ID + ' {',
      '  position: fixed; inset: 0; pointer-events: none; z-index: 0;',
      '  opacity: 0; transition: opacity 0.9s ease; overflow: hidden;',
      '  background: linear-gradient(180deg, #f59e0b 0%, #fbbf24 34%, #fde68a 68%, #fef3c7 100%);',
      '}',
      'body.' + AKTIVE_KLASSE + ' #' + KULISSE_ID + ' { opacity: 1; }',
      'body.' + AKTIVE_KLASSE + ' #tag-himmel,',
      'body.' + AKTIVE_KLASSE + ' #nacht-himmel,',
      'body.' + AKTIVE_KLASSE + ' #urwald-kulisse,',
      'body.' + AKTIVE_KLASSE + ' #lappland-kulisse,',
      'body.' + AKTIVE_KLASSE + ' #tiefsee-kulisse,',
      'body.' + AKTIVE_KLASSE + ' #weltraum-kulisse,',
      'body.' + AKTIVE_KLASSE + ' #weihnachten-kulisse {',
      '  opacity: 0 !important;',
      '}',
      'body.' + AKTIVE_KLASSE + ' {',
      '  --text: #291d12; --muted: #78350f;',
      '  --card: rgba(255, 251, 235, 0.78); --card-border: rgba(217, 119, 6, 0.35);',
      '}',
      '.wueste-sonne {',
      '  position: absolute; top: 38px; left: 10%; width: 84px; height: 84px;',
      '  border-radius: 50%;',
      '  background: radial-gradient(circle, #fffbeb 0%, #fde047 55%, #f97316 100%);',
      '  box-shadow: 0 0 48px rgba(251, 191, 36, 0.75);',
      '}',
      '.wueste-staub {',
      '  position: absolute; bottom: 8%; width: 8px; height: 4px; border-radius: 999px;',
      '  background: rgba(180, 83, 9, 0.25); filter: blur(1px);',
      '  animation: wuesteStaubZieht linear infinite;',
      '}',
      '@keyframes wuesteStaubZieht {',
      '  0%   { transform: translateX(-12vw) translateY(0); opacity: 0; }',
      '  15%  { opacity: 0.75; }',
      '  85%  { opacity: 0.55; }',
      '  100% { transform: translateX(112vw) translateY(-18px); opacity: 0; }',
      '}',
      '.wueste-duenen { position: absolute; left: 0; right: 0; bottom: 0; height: 230px; }'
    ].join('\n');
    document.head.appendChild(style);
  }

  /* =====================================================================
     3. KULISSE AUFBAUEN (Sonne, Wanderstaub, Dünen & Kakteen)
     ===================================================================== */
  function baueWueste() {
    stylesEinfuegen();

    var alt = document.getElementById(KULISSE_ID);
    if (alt) alt.remove();

    var kulisse = document.createElement('div');
    kulisse.id = KULISSE_ID;

    var sonne = document.createElement('div');
    sonne.className = 'wueste-sonne';
    kulisse.appendChild(sonne);

    // Leichtes Staub-Treiben über dem Sand
    for (var i = 0; i < STAUB_ANZAHL; i++) {
      var staub = document.createElement('div');
      staub.className = 'wueste-staub';
      var dauer = 9 + Math.random() * 8;
      staub.style.left = (Math.random() * 100) + '%';
      staub.style.bottom = (4 + Math.random() * 24) + '%';
      staub.style.animationDuration = dauer + 's';
      staub.style.animationDelay = '-' + (Math.random() * dauer) + 's';
      kulisse.appendChild(staub);
    }

    var duenen = document.createElement('div');
    duenen.className = 'wueste-duenen';
    duenen.innerHTML = [
      '<svg viewBox="0 0 1200 230" preserveAspectRatio="none" width="100%" height="100%">',
      '  <defs>',
      '    <linearGradient id="dueneHinten" x1="0" y1="0" x2="0" y2="1">',
      '      <stop offset="0%" stop-color="#eab308" />',
      '      <stop offset="100%" stop-color="#ca8a04" />',
      '    </linearGradient>',
      '    <linearGradient id="dueneVorn" x1="0" y1="0" x2="0" y2="1">',
      '      <stop offset="0%" stop-color="#f59e0b" />',
      '      <stop offset="100%" stop-color="#b45309" />',
      '    </linearGradient>',
      '  </defs>',
      '  <path d="M 0 120 Q 280 55, 620 120 T 1200 105 L 1200 230 L 0 230 Z" fill="url(#dueneHinten)" opacity="0.82" />',
      '  <path d="M 0 165 Q 360 115, 740 168 T 1200 155 L 1200 230 L 0 230 Z" fill="url(#dueneVorn)" />',
      '  <!-- Schlichter Kaktus links -->',
      '  <g fill="#15803d" stroke="#14532d" stroke-width="2">',
      '    <rect x="115" y="102" width="14" height="62" rx="7" />',
      '    <path d="M 115 132 Q 96 132, 96 116" fill="none" stroke="#15803d" stroke-width="10" stroke-linecap="round" />',
      '    <path d="M 129 124 Q 148 124, 148 108" fill="none" stroke="#15803d" stroke-width="10" stroke-linecap="round" />',
      '  </g>',
      '</svg>'
    ].join('');
    kulisse.appendChild(duenen);

    document.body.insertBefore(kulisse, document.body.firstChild);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', baueWueste);
  } else {
    baueWueste();
  }
})();

