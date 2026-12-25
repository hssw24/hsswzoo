(function () {
  'use strict';

  /* =====================================================================
     TIER-BESCHREIBUNGEN (zentrale Textsammlung für die Kacheln)
     Schlüssel = exakter "name" aus window.KrabblerTiere
     ===================================================================== */
  window.ZOO_BESCHREIBUNGEN = {
    'Großer Wüstenfalke': 'Zieht seine Kreise über den Dünen und startet beim Antippen einen schwungvollen Sturzflug-Looping.',
    'Kleiner Wüstenfalke': 'Ziehen zu dritt ihre Kreise über den Dünen und starten beim Antippen schwungvolle Sturzflug-Loopings.',
    'Sandwirbel': 'Wirbelt als kleiner Staubteufel über den Sand – ein Tipp entfacht eine kräftige Wirbelböe.',
    'Wüsten-Kaktus': 'Wandert gemächlich durch die Hitze und lässt beim Antippen eine leuchtende Blüte aufpoppen.',

      /* =====================================================================
      
       WÜSTEN-SKORPIONE (alle 4 Varianten) & WÜSTEN-GECKO
       ===================================================================== */
    'Wüsten-Skorpion': 'Krabbelt über den heißen Wüstensand und zuckt beim Antippen blitzschnell mit dem Giftstachel.',
    'Wüsten-Skorpion (Rückwärts)': 'Ein kleines Easter-Egg für Aufmerksame: läuft im Seitenprofil rückwärts – ganz wie ein Skorpion, der den Rückzug antritt – und sticht bei Berührung.',
    'Wüsten-Skorpion (Vorwärts)': 'Marschiert brav mit den Scheren voran über die Dünen und lässt beim Antippen den Stachel schnellen.',
    'Wüsten-Skorpion (UV-Türkis)': 'Leuchtet im kühlen Neon-Türkis wie unter Schwarzlicht und zuckt bei Fingertipp mit rotglühendem Stachel.',

    'Wüsten-Gecko': 'Flitzt als flinker Dreier-Trupp über den Sand – extrem schreckhaft, sobald man ihn antippt!',

    'Weltraum-Rakete': 'Saust mit flackerndem Feuerstrahl durch den Kosmos und zündet beim Antippen den Turbo!',
    'Mond-Alien': 'Hüpft mit drei Beinchen über den Mondboden und funkt beim Antippen „Beep-Borp!“ mit seinen Antennen.',
    'Astronaut': 'Schwebt schwerelos durch den Kosmos – tippe ihn an für einen Schwerelosigkeits-Salto!',
    'UFO': 'Zieht mit bunten Lichtern über den Himmel und aktiviert bei Berührung seinen grünen Traktorstrahl.',

    'Clownfische': 'Flitzen als munterer Vierer-Schwarm durchs Riff und blubbern fröhlich bei Berührung.',
    'Leucht-Qualle': 'Schwebt pulsierend durch die Tiefsee – tippe sie an, damit sie leuchtend türkis strahlt!',
    'Große Leucht-Qualle': 'Schwebt pulsierend durch die Tiefsee – tippe sie an, damit sie leuchtend türkis strahlt!',
    'Echte Leucht-Qualle': 'Schwebt pulsierend durch die Tiefsee – tippe sie an, damit sie leuchtend türkis erstrahlt!',
    'Meeresschildkröte': 'Gleitet mit ruhigen Flossenschlägen durch den Ozean und legt beim Antippen einen Turbo ein.',

    'Elch': 'Schreitet mit breitem Schaufelgeweih durch den Schnee – schnaubt bei Berührung weiße Atemwölkchen aus!',
    'Rentier': 'Trabt durch die Polarlandschaft und macht beim Antippen einen übermütigen Luftsprung.',
    'Schneefuchs': 'Huscht im weißen Winterfell umher – vollführt bei Berührung einen hohen Kopfsprung in den Schnee!',
    'Eisbär': 'Trottet gemächlich über das Blaueis und richtet sich beim Antippen eindrucksvoll auf die Hinterbeine auf.',

    'Cheeta': 'Hüpft in weiten Bögen durch die Baumkronen, klettert an Stämmen hoch und schwingt bei Berührung an einer Liane!',
    'Tarzan': 'Schwingt an einer langen Liane durch die Lüfte – tippe ihn an für seinen legendären Urwaldschrei!',
    'Jane': 'Spaziert im gelben Entdecker-Kleid über die Lichtung und lässt bei Berührung ihren Sonnenschirm wirbeln.',
    'Schimpanse': 'Hüpft munter durchs Unterholz – bei Fingertipp setzt er sich hin und futtert genüsslich eine Banane.',

    'Giraffe': 'Schreitet hoch erhobenen Hauptes über die Wiese – tippe sie an, damit sie den langen Hals ins Gras beugt!',
    'Elefant': 'Stampft gemütlich umher und sprüht bei Berührung eine erfrischende Wasserfontäne aus dem Rüssel!',
    'Löwe': 'Der König der Savanne mit prächtiger Mähne – brüllt lautstark los, wenn man ihn antippt.',

    'Kaiserpinguin': 'Watschelt im Frack über die Wiese – tippe ihn an, damit er vergnügt auf dem Bauch vorwärts schlittert!',
    'Banksy-Mädchen': 'Das berühmte Street-Art-Motiv – bei Berührung lässt sie den roten Herzballon hoch in den Himmel steigen.',
    'Marienkäfer': 'Krabbelt gemütlich umher und flitzt bei Berührung mit schnellen Beinchen davon.',
    'Spinne': 'Schlanke Schwarze Witwe – seilt sich kopfüber am Faden ab und klettert vorwärts wieder hoch.',
    'Kugelspinne': 'Kompakte, dunkel glänzende Webspinne – wuselt flink umher und baumelt gerne am Faden.',
    'Kreuzspinne': 'Haselnussbraune Gartenkreuzspinne mit weißem Punktkreuz und geringelten Beinen.',
    'Vogelspinne': 'Große, pelzige Riesenspinne – schreitet schwerfällig umher, sprintet bei Berührung los.',
    'Springspinne': 'Kleine Zebra-Springspinne – dreht sich ruckartig und hüpft in kleinen Sätzen.',
    'Kakerlake': 'Flinker Sprinter mit wippenden Fühlern – extrem schreckhaft bei Fingertipp!',
    'Ameisenschwarm': 'Ein ganzer Schwarm wuseliger Ameisen, die gleichzeitig ausschwärmen.',
    'Schmetterling': 'Flattert mit 3D-Flügelschlag über den Text und sonnt sich in den Pausen.',
    'Raupe': 'Bewegt sich wie eine echte Spannerraupe im Ziehharmonika-Takt vorwärts.',
    'Schnecke': 'Kriecht mit glitzernder Schleimspur und zieht sich beim Antippen ins Haus zurück.',
    'Grüner Drache': 'Schwebt majestätisch über die Seite – speit bei Berührung einen Feuerstrahl!',
    'Laubfrosch': 'Hüpft in kleinen Sätzen und schnappt beim Antippen mit seiner langen Zunge.',
    'Spitzmaus': 'Huscht blitzschnell mit wedelndem Schwanz und schnüffelnden Barthaaren umher.',
    'Großer Panda': 'Watschelt unten durch die Wiese – tippe ihn an, damit er genüsslich Bambus mampft!',
    'Wiesen-Igel': 'Trippelt schnüffelnd durch das Gras – rollt sich beim Antippen zu einer Stachelkugel ein.',
    'Bretone': 'Lebhafter rötlich-weißer Épagneul Breton – macht bei Berührung einen Freudensprung und bellt!',
    'Schwarze Katze': 'Samtschwarzer Stubentiger mit smaragdgrünen Augen – macht beim Antippen einen Buckel.',
    'Weiße Glückskatze': 'Schneeweiße Katze mit dunklem, dreifarbigem Schwanz – schnurrt vergnügt bei Berührung.',
    'Fliegende Hexe': 'Saust samt schwarzer Katze auf ihrem Besen durch die Lüfte und versprüht Zaubersterne!',
    'Gänsetrupp': 'Watschelt als munterer Dreiertrupp über die Wiese – schnattert laut bei Berührung.',
    'Maulwurf': 'Wuselt mit rosa Schaufelpfoten durchs Gras und gräbt sich beim Antippen in einen Hügel ein.',
    'Oktopus': 'Schwebt mit acht Tentakeln umher – stößt bei Berührung eine dunkle Tintenwolke aus!',
    'Honigbiene': 'Schwirrt fleißig mit blitzschnellem Flügelschlag über die Seite und saust davon.',
    'Fette Biene': 'Schwirrt langsam mit schnellem Flügelschlag durch Buchholz und saust davon.',
    'Weihnachtsmann': 'Fliegt mit Rudolph und Goldstaub-Spur über den Himmel – wirft Geschenke am Fallschirm ab!'
  };
})();

