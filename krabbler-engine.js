(function () {
  'use strict';

  /* =====================================================================
     1. VARIABLEN & KONFIGURATION (alles gesammelt am Anfang)
     ===================================================================== */
  var WARTEZEIT_SEKUNDEN = 5;          // Nach 5 Sekunden startet das erste Zufallstier
  var BLEIBEDAUER_SEKUNDEN = 30;       // Wie lange ein Tier auf der Bühne bleibt
  var STANDARD_GROESSE = 40;           // Fallback-Größe in Pixeln, falls ein Tier nichts setzt
  var GRUPPEN_ABSTAND_MS = 650;        // Zeitversatz zwischen Tieren einer Gruppe
  var STAGE_ID = 'web-krabbler-stage';
  var STYLE_ID = 'krabbler-engine-styles';
  var STAGE_Z_INDEX = 1000;            // Über Kulissen/Wiese/Schnee, unter Modal-Overlays

  var stageEl = null;
  var aktiveStopper = [];              // Merkt sich Timer & Frames zum sauberen Aufräumen
  var autoStartTimer = null;

  window.KrabblerTiere = window.KrabblerTiere || [];

  /* =====================================================================
     2. STYLES & BÜHNE AUFBAUEN
     ===================================================================== */
  function stylesEinfuegen() {
    if (document.getElementById(STYLE_ID)) return;

    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      '#' + STAGE_ID + ' {',
      '  position: fixed; inset: 0; width: 100vw; height: 100lvh;',
      '  pointer-events: none; z-index: ' + STAGE_Z_INDEX + '; overflow: hidden;',
      '}',
      '.web-krabbler-tier {',
      '  position: absolute; top: 0; left: 0; pointer-events: auto;',
      '  user-select: none; display: none; cursor: pointer;',
      '  will-change: transform; -webkit-tap-highlight-color: transparent;',
      '}',
      '.web-krabbler-inner { width: 100%; height: 100%; transform-origin: center center; }',
      '.laeuft .bein-gruppe-1 { animation: strampeln 0.14s infinite alternate; }',
      '.laeuft .bein-gruppe-2 { animation: strampeln 0.14s infinite alternate-reverse; }',
      '.panik .bein-gruppe-1 { animation: strampeln 0.05s infinite alternate; }',
      '.panik .bein-gruppe-2 { animation: strampeln 0.05s infinite alternate-reverse; }',
      '@keyframes strampeln { from { transform: rotate(-12deg); } to { transform: rotate(12deg); } }',
      '.bein-gruppe-1, .bein-gruppe-2 { transform-origin: 50px 50px; }'
    ].join('\n');
    document.head.appendChild(style);
  }

  function sicherstelleStage() {
    stylesEinfuegen();
    stageEl = document.getElementById(STAGE_ID);
    if (!stageEl) {
      stageEl = document.createElement('div');
      stageEl.id = STAGE_ID;
      document.body.appendChild(stageEl);
    }
    return stageEl;
  }

  function findeTierIndexNachName(name) {
    var liste = window.KrabblerTiere;
    for (var i = 0; i < liste.length; i++) {
      if (liste[i] && liste[i].name === name) return i;
    }
    return -1;
  }

  /* =====================================================================
     3. EINZELNES TIER ERZEUGEN & BEWEGEN
     ===================================================================== */
  function erzeugeIndividuum(tier, startVerzoegerungMs, istEinzelSchwarm) {
    var stage = sicherstelleStage();
    var anzahl = tier.anzahl || 1;
    var variation = (anzahl > 1 || istEinzelSchwarm) ? (0.9 + Math.random() * 0.2) : 1;
    var groesse = (tier.groesse || STANDARD_GROESSE) * variation;
    var basisTempo = (tier.tempo || 90) * variation;
    var panikTempo = tier.panikTempo || 350;

    var krabbler = document.createElement('div');
    krabbler.className = 'web-krabbler-tier';
    krabbler.style.width = groesse + 'px';
    krabbler.style.height = groesse + 'px';
    krabbler.innerHTML = '<div class="web-krabbler-inner">' + tier.svg + '</div>';
    stage.appendChild(krabbler);

    var krabblerInner = krabbler.querySelector('.web-krabbler-inner');
    var aktuelleX = 0;
    var aktuelleY = 0;
    var sollGehen = false;
    var istWeg = false;
    var animFrameId = null;
    var pausenTimer = null;
    var abgangTimer = null;
    var startTimer = null;

    function stoppeTier() {
      istWeg = true;
      clearTimeout(startTimer);
      clearTimeout(pausenTimer);
      clearTimeout(abgangTimer);
      cancelAnimationFrame(animFrameId);
      krabbler.remove();
    }
    aktiveStopper.push(stoppeTier);

    function renderPosition() {
      krabbler.style.transform = 'translate3d(' + aktuelleX + 'px, ' + aktuelleY + 'px, 0)';
    }

    function bewegeZu(zielX, zielY, options) {
      if (istWeg) return;
      options = options || {};
      cancelAnimationFrame(animFrameId);
      clearTimeout(pausenTimer);

      var sofortDrehen = Boolean(options.sofortDrehen);
      var geschwindigkeit = options.geschwindigkeit || basisTempo;
      var istPanik = Boolean(options.istPanik);
      var verlasseBildschirm = Boolean(options.verlasseBildschirm);

      if (krabbler.dataset.syncPos === 'true') {
        var matrix = new DOMMatrixReadOnly(window.getComputedStyle(krabbler).transform);
        aktuelleX = matrix.m41;
        aktuelleY = matrix.m42;
        krabbler.dataset.syncPos = 'false';
      }

      var startX = aktuelleX;
      var startY = aktuelleY;
      var deltaX = zielX - startX;
      var deltaY = zielY - startY;
      var distanz = Math.hypot(deltaX, deltaY);
      var winkel = Math.atan2(deltaY, deltaX) * (180 / Math.PI) + 90;
      var dauerMs = Math.max((distanz / geschwindigkeit) * 1000, 140);

      function loslaufen() {
        if (istWeg) return;
        krabbler.classList.remove('laeuft', 'panik');
        krabbler.classList.add(istPanik ? 'panik' : 'laeuft');

        var startZeit = null;
        function schritt(zeitstempel) {
          if (istWeg) return;
          if (!startZeit) startZeit = zeitstempel;
          var fortschritt = Math.min((zeitstempel - startZeit) / dauerMs, 1);

          aktuelleX = startX + deltaX * fortschritt;
          aktuelleY = startY + deltaY * fortschritt;
          renderPosition();

          if (fortschritt < 1) {
            animFrameId = requestAnimationFrame(schritt);
          } else {
            krabbler.classList.remove('laeuft', 'panik');
            if (verlasseBildschirm) {
              stoppeTier();
            } else if (sollGehen) {
              abgangStarten();
            } else {
              var pauseMs = istPanik ? 300 + Math.random() * 1000 : 500 + Math.random() * 2500;
              pausenTimer = setTimeout(naechsterZug, pauseMs);
            }
          }
        }
        animFrameId = requestAnimationFrame(schritt);
      }

      if (tier.nurBoden) {
        krabblerInner.style.transition = 'none';
        krabblerInner.style.transform = 'rotate(0deg)';
        var flipWrap = krabbler.querySelector('.boden-flip-wrap, .panda-flip-wrap');
        if (flipWrap) flipWrap.style.transform = deltaX < 0 ? 'scaleX(-1)' : 'scaleX(1)';
        loslaufen();
      } else if (sofortDrehen) {
        krabblerInner.style.transition = 'none';
        krabblerInner.style.transform = 'rotate(' + winkel + 'deg)';
        loslaufen();
      } else {
        var drehZeit = istPanik ? 0.07 : 0.25;
        krabblerInner.style.transition = 'transform ' + drehZeit + 's ease-out';
        krabblerInner.style.transform = 'rotate(' + winkel + 'deg)';
        pausenTimer = setTimeout(loslaufen, drehZeit * 1000);
      }
    }

    function zufallsZiel() {
      var x = Math.random() * Math.max(80, window.innerWidth - 60) + 30;
      var y = tier.nurBoden
        ? (tier.flugHoehe ? (40 + Math.random() * (window.innerHeight * tier.flugHoehe)) : Math.max(40, window.innerHeight - groesse - 8))
        : Math.random() * Math.max(80, window.innerHeight - 60) + 30;
      return { x: x, y: y };
    }

    function naechsterZug() {
      if (istWeg) return;
      if (sollGehen) {
        abgangStarten();
        return;
      }
      var ziel = zufallsZiel();
      bewegeZu(ziel.x, ziel.y);
    }

    function abgangStarten() {
      if (istWeg) return;
      var rand = groesse + 25;
      if (tier.nurBoden) {
        var zielX = (aktuelleX < window.innerWidth / 2) ? -rand : window.innerWidth + rand;
        bewegeZu(zielX, aktuelleY, { verlasseBildschirm: true });
        return;
      }
      var ziel = zufallsZiel();
      ziel.x = (aktuelleX < window.innerWidth / 2) ? -rand : window.innerWidth + rand;
      bewegeZu(ziel.x, ziel.y, { verlasseBildschirm: true });
    }

    function erschrecken(event) {
      if (istWeg) return;
      event.stopPropagation();
      if (event.type === 'touchstart') event.preventDefault();
      var ziel = zufallsZiel();
      bewegeZu(ziel.x, ziel.y, { geschwindigkeit: panikTempo, istPanik: true });
    }

    if (!tier.eigeneKlickReaktion) {
      krabbler.addEventListener('mousedown', erschrecken);
      krabbler.addEventListener('touchstart', erschrecken, { passive: false });
    }

    startTimer = setTimeout(function () {
      if (istWeg) return;
      var rand = groesse + 25;
      if (tier.nurBoden) {
        var vonLinks = Math.random() < 0.5;
        aktuelleX = vonLinks ? -rand : window.innerWidth + rand;
        aktuelleY = tier.flugHoehe
          ? (40 + Math.random() * (window.innerHeight * tier.flugHoehe))
          : Math.max(40, window.innerHeight - groesse - 8);
      } else {
        aktuelleX = Math.random() * window.innerWidth;
        aktuelleY = Math.random() < 0.5 ? -rand : window.innerHeight + rand;
      }
      renderPosition();
      krabbler.style.display = 'block';

      var ziel = zufallsZiel();
      bewegeZu(ziel.x, ziel.y, { sofortDrehen: true });

      abgangTimer = setTimeout(function () {
        sollGehen = true;
      }, BLEIBEDAUER_SEKUNDEN * 1000);
    }, startVerzoegerungMs);
  }

  /* =====================================================================
     4. ÖFFENTLICHE API (Einzeltier, Gruppe + Hintergrund, Aufräumen)
     ===================================================================== */
  function starteTier(tierIndex, sofortStarten) {
    var tier = window.KrabblerTiere[tierIndex];
    if (!tier) return;

    var schwarmGroesse = tier.anzahl || 1;
    var basisWartezeitMs = sofortStarten ? 50 : WARTEZEIT_SEKUNDEN * 1000;

    for (var i = 0; i < schwarmGroesse; i++) {
      var versatzMs = i * (Math.random() * 800);
      erzeugeIndividuum(tier, basisWartezeitMs + versatzMs, schwarmGroesse > 1);
    }
  }

  function starteGruppe(namenListe, optionen) {
    optionen = optionen || {};
    if (optionen.welt && typeof window.weltWechseln === 'function') {
      window.weltWechseln(optionen.welt, false);
    }
    if (optionen.schnee && typeof window.schneeEinschalten === 'function') {
      window.schneeEinschalten();
    }

    namenListe.forEach(function (name, pos) {
      var idx = findeTierIndexNachName(name);
      if (idx === -1) return;
      setTimeout(function () {
        starteTier(idx, true);
      }, pos * GRUPPEN_ABSTAND_MS);
    });
  }

  function zufallsTierStarten(sofortStarten) {
    if (!window.KrabblerTiere.length) return;
    var idx = Math.floor(Math.random() * window.KrabblerTiere.length);
    starteTier(idx, Boolean(sofortStarten));
  }

  function stoppeAlleKrabbler() {
    while (aktiveStopper.length) {
      var stop = aktiveStopper.pop();
      if (typeof stop === 'function') stop();
    }
    if (stageEl) stageEl.innerHTML = '';
  }

  window.starteKrabblerTier = starteTier;
  window.starteKrabblerGruppe = starteGruppe;
  window.zufallsTierStarten = function () { zufallsTierStarten(true); };
  window.stoppeAlleKrabbler = stoppeAlleKrabbler;

  function init() {
    sicherstelleStage();
    clearTimeout(autoStartTimer);
    // Nach 5 Sekunden automatisch ein Zufallstier über die Seite schicken
    autoStartTimer = setTimeout(function () {
      zufallsTierStarten(true);
    }, WARTEZEIT_SEKUNDEN * 1000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

