/* RESONANT configurator – German texts.
   The page shows German when it is opened with ?lang=de (the website passes the language chosen in its menu). */
(function () {
  var q = new URLSearchParams(location.search);
  var lang = (q.get('lang') || '').slice(0, 2).toLowerCase();
  window.RSN_LANG = lang === 'de' ? 'de' : 'en';
  window.RSN_T = function (s) { return s; };
  if (window.RSN_LANG !== 'de') return;
  document.documentElement.lang = 'de';

  var D = {
    // header, viewer
    'Blades /': 'Hölzer /', 'Guided tour': 'Geführte Tour', 'Studio': 'Studio', 'Night': 'Nacht', 'Fullscreen': 'Vollbild',
    'Views': 'Ansichten', 'Front': 'Vorne', '3/4': '3/4', 'Edge': 'Seite', 'Back': 'Hinten', 'Handle': 'Griff', 'Butt': 'Griffende',
    'Layers': 'Schichten', 'X-ray': 'Röntgen', '360°': '360°', 'Stop tour': 'Tour beenden',
    '3D blade. Drag to rotate in any direction, scroll or pinch to zoom.': '3D-Holz. Ziehen zum Drehen in jede Richtung, scrollen oder mit zwei Fingern zoomen.',
    'Drag in any direction · scroll / pinch to zoom at the cursor · right-drag or two fingers to pan · double-click resets': 'In jede Richtung ziehen · scrollen / mit zwei Fingern zoomen · rechte Maustaste oder zwei Finger zum Verschieben · Doppelklick setzt zurück',
    'ASSEMBLING · BLADE · 2 HANDLE HALVES · END CAP': 'MONTAGE · HOLZ · 2 GRIFFSCHALEN · ENDKAPPE',
    'X-ray': 'Röntgen', 'handle shells see-through ·': 'Griffschalen durchsichtig ·', 'hollow space': 'Hohlraum',
    'inside the handle': 'im Griff', '· solid handle: no hollow space': '· massiver Griff: kein Hohlraum',
    'Expand or collapse options': 'Optionen ein- oder ausblenden',
    // panel
    'RESONANT · BUILD YOUR BLADE': 'RESONANT · STELLE DEIN HOLZ ZUSAMMEN', 'Reset': 'Zurücksetzen',
    'Back to the initial configuration': 'Zurück zur Ausgangskonfiguration', 'Back to the initial configuration.': 'Zurück zur Ausgangskonfiguration.',
    'Blade': 'Holz', 'Build': 'Aufbau', 'Extras': 'Extras', 'Blade model': 'Holzmodell', 'construction fixed per model': 'Aufbau je Modell festgelegt',
    'Next: handle →': 'Weiter: Griff →', 'Next: build →': 'Weiter: Aufbau →', 'Next: extras →': 'Weiter: Extras →',
    'Handle shape': 'Griffform', 'Flared': 'Flared', 'Straight': 'Straight', 'Anatomic': 'Anatomic', 'Penhold': 'Penhold',
    'Wood design': 'Holzdesign', 'stripes run along the handle · any shape': 'Streifen verlaufen längs des Griffs · jede Form',
    'About this wood': 'Über dieses Holz', 'Show balance point on the blade': 'Balancepunkt auf dem Holz anzeigen', 'Calculated from the blade and handle construction and the wood densities': 'Berechnet aus dem Aufbau von Holz und Griff und den Holzdichten', 'Balance point': 'Balancepunkt', 'Balance': 'Balance', 'Calculated from the construction of blade and handle and the wood densities. A hollow handle or a different wood moves it.': 'Berechnet aus dem Aufbau von Holz und Griff und den Holzdichten. Ein hohler Griff oder ein anderes Holz verschiebt ihn.', 'Handle wood': 'Griffholz', 'Starts from SaRaiFo with three hornbeam veneers': 'Ausgangspunkt SaRaiFo mit drei Hainbuchen-Furnieren', 'choose wood and width of every stripe': 'Holz und Breite jedes Streifens wählbar', 'Custom stripes': 'Eigene Streifen',
    'Starts from SaRaiFo with three hornbeam veneers · choose wood and width of every stripe': 'Ausgangspunkt SaRaiFo mit drei Hainbuchen-Furnieren · Holz und Breite jedes Streifens wählbar',
    'Stripes, left to right': 'Streifen, von links nach rechts', 'Symmetric': 'Symmetrisch', '+ Add stripe': '+ Streifen hinzufügen',
    'Reset stripes': 'Streifen zurücksetzen', 'Stripes reset to the basic design': 'Streifen auf das Grunddesign zurückgesetzt',
    'The handle width never changes: the outer stripes always fill the rest. Inner stripes: at most 7 and 15 mm in total, each 1–12 mm in 0.5 mm steps; neighbouring stripes must be different woods.': 'Die Griffbreite bleibt immer gleich: Die äusseren Streifen füllen den Rest. Innere Streifen: höchstens 7 und insgesamt 15 mm, je 1–12 mm in 0,5-mm-Schritten; benachbarte Streifen müssen aus verschiedenen Hölzern sein.',
    'End cap': 'Endkappe', 'End-grain wood cap; the RESONANT medallion sits flush in its recess.': 'Endkappe aus Hirnholz; das RESONANT-Medaillon sitzt bündig in seiner Vertiefung.',
    'with the RESONANT medallion': 'mit RESONANT-Medaillon', 'With the RESONANT medallion flush in its recess': 'Mit bündig eingelassenem RESONANT-Medaillon',
    'Inlay between the shells': 'Einlage zwischen den Schalen', 'Inlay wood': 'Holz der Einlage', '1 mm wood strip': '1 mm Holzstreifen',
    'Inserted after both shells are glued to the blade: it hides the joint and makes sure each shell bonds to the blade. Usually a contrasting wood, often the same as the end cap.': 'Wird eingesetzt, nachdem beide Schalen auf das Holz geleimt sind: Sie verdeckt die Fuge und sorgt dafür, dass jede Schale fest mit dem Holz verbunden ist. Meist ein Kontrastholz, oft dasselbe wie die Endkappe.',
    'Even with the same wood type, the joint may be visible due to grain differences.': 'Auch bei gleicher Holzart kann die Fuge wegen Unterschieden in der Maserung sichtbar sein.',
    'Finish': 'Oberfläche', 'Oiled': 'Geölt', 'Untreated': 'Unbehandelt', 'deeper colour, satin': 'tiefere Farbe, seidenmatt', 'matt, as sanded': 'matt, wie geschliffen',
    'oiled': 'geölt', 'untreated': 'unbehandelt',
    'Inside the handle': 'Im Inneren des Griffs', 'Solid': 'Massiv', 'Partly hollow': 'Teilweise hohl', 'Max hollow': 'Maximal hohl',
    'heavy · MAX': 'schwer · MAX', 'medium · MED': 'mittel · MED', 'light · MIN': 'leicht · MIN', 'affects weight': 'beeinflusst das Gewicht',
    'Same outer shape, more or less wood inside. In this step the handle opens up: the two shells, the blade and the end cap move apart, and the hollow space (in the shells and through the blade) is shown in orange. A lighter handle = more head-heavy balance.': 'Gleiche Aussenform, mehr oder weniger Holz im Inneren. In diesem Schritt öffnet sich der Griff: Die beiden Schalen, das Holz und die Endkappe bewegen sich auseinander, und der Hohlraum (in den Schalen und durch das Holz) wird orange angezeigt. Ein leichterer Griff = kopflastigere Balance.',
    'Model label': 'Modell-Aufkleber', 'Sticker on the front of the handle': 'Aufkleber vorne auf dem Griff',
    'Flag': 'Flagge', 'Epoxy badge on the back of the handle': 'Epoxid-Plakette hinten auf dem Griff',
    'Engraving': 'Gravur', 'blade face, serial area': 'Holzfläche, beim Seriennummer-Bereich', 'Your name (max 12)': 'Dein Name (max. 12)',
    'Laser-engraved on the same line as the serial number, in the original CDM_NC lettering, upper and lower case. The line ends at a fixed point and grows to the left. The serial number shown is a sample; every blade gets its own.': 'Lasergraviert auf derselben Zeile wie die Seriennummer, in der originalen CDM_NC-Schrift, Gross- und Kleinbuchstaben. Die Zeile endet an einem festen Punkt und wächst nach links. Die gezeigte Seriennummer ist ein Beispiel; jedes Holz erhält seine eigene.',
    'RESONANT white': 'RESONANT weiss', 'RESONANT black': 'RESONANT schwarz',
    'label + flag': 'Aufkleber + Flagge', 'label': 'Aufkleber', 'flag': 'Flagge', 'engraving': 'Gravur', 'none': 'keine',
    // summary, details, actions
    'Price': 'Preis', 'Est. weight': 'Gewicht ca.', 'Details': 'Details', 'Hide': 'Ausblenden', 'Total': 'Total', 'incl.': 'inkl.',
    'Add to cart': 'In den Warenkorb', 'Adding…': 'Wird hinzugefügt…', 'Added to cart': 'In den Warenkorb gelegt', 'Share': 'Teilen', 'Image': 'Bild',
    'Could not add to cart – please try again': 'Konnte nicht in den Warenkorb gelegt werden – bitte erneut versuchen',
    'Individual manufacturing': 'Individuelle Fertigung', 'Configured blade': 'Konfiguriertes Holz',
    // share / image
    'Share this configuration': 'Diese Konfiguration teilen', 'Copied': 'Kopiert', 'Close': 'Schliessen',
    'The link to this configuration was copied. Anyone who opens it sees exactly this blade. The configuration code is also saved with every order.': 'Der Link zu dieser Konfiguration wurde kopiert. Wer ihn öffnet, sieht genau dieses Holz. Der Konfigurationscode wird ausserdem mit jeder Bestellung gespeichert.',
    'Restore a configuration': 'Konfiguration wiederherstellen', 'Shared link or cfg-… code': 'Geteilter Link oder cfg-…-Code', 'Load': 'Laden',
    'Configuration restored': 'Konfiguration wiederhergestellt', 'Paste a shared link or a code that starts with cfg-': 'Füge einen geteilten Link oder einen Code ein, der mit cfg- beginnt',
    'Product image': 'Produktbild', 'Exported product image': 'Exportiertes Produktbild', 'Backdrop': 'Hintergrund', 'White': 'Weiss', 'Transparent': 'Transparent',
    'Square': 'Quadratisch', 'Viewer format': 'Format der Ansicht', 'Download PNG': 'PNG herunterladen',
    'from the current view. Right-click or long-press the image to save it.': 'aus der aktuellen Ansicht. Rechtsklick oder lange auf das Bild drücken, um es zu speichern.',
    // guided tour
    'DETAIL': 'DETAIL', 'Next ›': 'Weiter ›', '‹ Back': '‹ Zurück',
    'RESONANT medallion': 'RESONANT-Medaillon', 'Set flush into the end cap. Choose the wood of the end cap in step 2.': 'Bündig in die Endkappe eingelassen. Das Holz der Endkappe wählst du in Schritt 2.',
    'Serial number & engraving': 'Seriennummer & Gravur', 'Every blade is laser-engraved with its own serial number. In step 4 you can add your name on the same line.': 'Jedes Holz erhält eine eigene lasergravierte Seriennummer. In Schritt 4 kannst du deinen Namen auf derselben Zeile hinzufügen.',
    'Ply construction': 'Schichtaufbau', 'All plies of the blade show around the edge. Open “Layers” to see each ply and its material.': 'Am Rand sind alle Schichten des Holzes sichtbar. Öffne «Schichten», um jede Schicht und ihr Material zu sehen.',
    'Flared, Straight, Anatomic or Penhold: choose the shape that fits your grip.': 'Flared, Straight, Anatomic oder Penhold: Wähle die Form, die zu deinem Griff passt.',
    'Model sticker': 'Modell-Aufkleber', 'The blade name and its speed class, on the front of the handle.': 'Der Name des Holzes und seine Geschwindigkeitsklasse, vorne auf dem Griff.',
    'Wood stripes': 'Holzstreifen', 'With custom stripes you choose the wood and the width of every stripe.': 'Mit eigenen Streifen wählst du das Holz und die Breite jedes Streifens.',
    'Flag badge': 'Flaggen-Plakette', 'On the back of the handle: the RESONANT badge or the flag of your country.': 'Hinten auf dem Griff: die RESONANT-Plakette oder die Flagge deines Landes.',
    // woods
    'Boxwood': 'Buchsbaum', 'Curly maple': 'Riegelahorn', 'Ebony': 'Ebenholz', 'European cherry': 'Europäische Kirsche', 'European oak': 'Europäische Eiche',
    'European walnut': 'Europäischer Nussbaum', 'Hornbeam': 'Hainbuche', 'Padauk': 'Padouk', 'Pearwood': 'Birnbaum', 'Plumwood': 'Zwetschge',
    'Zebrano': 'Zebrano', 'SaRaiFo': 'SaRaiFo', 'Maple': 'Ahorn', 'Walnut': 'Nussbaum', 'Cherry': 'Kirsche', 'Oak': 'Eiche',
    'pale with flame figure': 'hell mit Flammenmaserung', 'also as veneer': 'auch als Furnier', 'Black': 'Schwarz',
    'yellow, dense, silky': 'gelb, dicht, seidig', 'pale and very hard': 'hell und sehr hart', 'deep black, very dense': 'tiefschwarz, sehr dicht',
    'warm brown, calm grain': 'warmes Braun, ruhige Maserung', 'bold dark stripes': 'kräftige dunkle Streifen', 'honey tone, darkens with time': 'Honigton, dunkelt mit der Zeit nach',
    'deep red-brown with streaks': 'tiefes Rotbraun mit Streifen', 'warm red, deepens when oiled': 'warmes Rot, wird geölt intensiver',
    'fine, even, rosy': 'fein, gleichmässig, rosig', 'open pores, lively grain': 'offene Poren, lebhafte Maserung',
    // countries
    'Afghanistan': 'Afghanistan', 'Albania': 'Albanien', 'Algeria': 'Algerien', 'Andorra': 'Andorra', 'Argentina': 'Argentinien', 'Armenia': 'Armenien',
    'Australia': 'Australien', 'Austria': 'Österreich', 'Azerbaijan': 'Aserbaidschan', 'Bangladesh': 'Bangladesch', 'Belarus': 'Belarus', 'Belgium': 'Belgien',
    'Bosnia & Herzegovina': 'Bosnien und Herzegowina', 'Brazil': 'Brasilien', 'Bulgaria': 'Bulgarien', 'Canada': 'Kanada', 'China': 'China', 'Colombia': 'Kolumbien',
    'Croatia': 'Kroatien', 'Cyprus': 'Zypern', 'Czech Republic': 'Tschechien', 'Denmark': 'Dänemark', 'Ecuador': 'Ecuador', 'Egypt': 'Ägypten', 'Estonia': 'Estland',
    'Finland': 'Finnland', 'France': 'Frankreich', 'Georgia': 'Georgien', 'Germany': 'Deutschland', 'Greece': 'Griechenland', 'Iceland': 'Island', 'India': 'Indien',
    'Iran': 'Iran', 'Iraq': 'Irak', 'Ireland': 'Irland', 'Italy': 'Italien', 'Japan': 'Japan', 'Kosovo': 'Kosovo', 'Latvia': 'Lettland', 'Lebanon': 'Libanon',
    'Liechtenstein': 'Liechtenstein', 'Lithuania': 'Litauen', 'Luxembourg': 'Luxemburg', 'Malta': 'Malta', 'Marshall Islands': 'Marshallinseln', 'Moldova': 'Moldau',
    'Monaco': 'Monaco', 'Montenegro': 'Montenegro', 'Netherlands': 'Niederlande', 'New Zealand': 'Neuseeland', 'North Macedonia': 'Nordmazedonien', 'Norway': 'Norwegen',
    'Pakistan': 'Pakistan', 'Philippines': 'Philippinen', 'Poland': 'Polen', 'Portugal': 'Portugal', 'Romania': 'Rumänien', 'Russia': 'Russland', 'San Marino': 'San Marino',
    'Serbia': 'Serbien', 'Slovakia': 'Slowakei', 'Slovenia': 'Slowenien', 'South Africa': 'Südafrika', 'South Korea': 'Südkorea', 'Spain': 'Spanien', 'Sri Lanka': 'Sri Lanka',
    'Sweden': 'Schweden', 'Switzerland': 'Schweiz', 'Syria': 'Syrien', 'Thailand': 'Thailand', 'Tunisia': 'Tunesien', 'Turkey': 'Türkei', 'Ukraine': 'Ukraine',
    'United Kingdom': 'Vereinigtes Königreich', 'United States': 'Vereinigte Staaten', 'Uruguay': 'Uruguay', 'Vatican City': 'Vatikanstadt', 'Vietnam': 'Vietnam'
  };
  var P = [
    [/^GUIDED TOUR · (\d+) \/ (\d+)$/, function (m) { return 'GEFÜHRTE TOUR · ' + m[1] + ' / ' + m[2]; }],
    [/^Next: (.+) →$/, function (m) { return 'Weiter: ' + tr(m[1]) + ' →'; }],
    [/^(Handle|End cap|Inside|Finish|Flag|Inlay between the shells|Handle wood): (.+)$/, function (m) { return tr(m[1]) + ': ' + tr(m[2]); }],
    [/^Model label \((.+)\)$/, function (m) { return 'Modell-Aufkleber (' + m[1] + ')'; }],
    [/^Engraving “(.*)”$/, function (m) { return 'Gravur «' + m[1] + '»'; }],
    [/^(.+) · size M$/, function (m) { return m[1] + ' · Grösse M'; }],
    [/^Total · est\. (\d+) g ±5 g$/, function (m) { return 'Total · ca. ' + m[1] + ' g ±5 g'; }],
    [/^At most (\d+) inner stripes$/, function (m) { return 'Höchstens ' + m[1] + ' innere Streifen'; }],
    [/^Inner stripes are limited to (.+) mm in total$/, function (m) { return 'Innere Streifen sind auf insgesamt ' + m[1] + ' mm begrenzt'; }],
    [/^(.+): estimated weight (.+) g → (.+) g \(±5 g\)\.$/, function (m) { return tr(m[1]) + ': geschätztes Gewicht ' + m[2] + ' g → ' + m[3] + ' g (±5 g).'; }],
    [/^(.+) × (\d+) px$/, function (m) { return m[0]; }],
    [/^balance (\d+) mm( from the butt)?$/, function (m) { return 'Balance ' + m[1] + ' mm' + (m[2] ? ' vom Griffende' : ''); }],
    [/^(.+) with medallion$/, function (m) { return tr(m[1]) + ' mit Medaillon'; }]
  ];
  var SEPS = [' · ', ' + ', ', '];
  function tr(s) {
    if (!s) return s;
    var t = s.trim();
    if (!t) return s;
    var pre = s.slice(0, s.indexOf(t)), post = s.slice(s.indexOf(t) + t.length);
    if (Object.prototype.hasOwnProperty.call(D, t)) return pre + D[t] + post;
    for (var i = 0; i < P.length; i++) { var m = t.match(P[i][0]); if (m) return pre + P[i][1](m) + post; }
    for (var j = 0; j < SEPS.length; j++) {
      if (t.indexOf(SEPS[j]) > 0) {
        var parts = t.split(SEPS[j]), out = parts.map(function (x) { return tr(x); });
        if (out.join(SEPS[j]) !== t) return pre + out.join(SEPS[j]) + post;
      }
    }
    return s;
  }
  window.RSN_T = tr;
  window.RSN_ADD = function (en, de) { if (en && de) D[en] = de; };
  var done = new WeakMap();
  function node(n) {
    if (n.nodeType === 3) {
      var p = n.parentNode; if (!p || /^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName)) return;
      var v = n.nodeValue; if (!/[A-Za-z]/.test(v) || done.get(n) === v) return;
      // "Back" is both a view (rear side) and the button that goes one step back
      var t = v.trim() === 'Back' && p.closest && p.closest('button.back, .tnav') ? v.replace('Back', 'Zurück') : tr(v); if (t !== v) n.nodeValue = t; done.set(n, n.nodeValue);
    } else if (n.nodeType === 1) {
      ['title', 'placeholder', 'aria-label', 'alt'].forEach(function (a) { var v = n.getAttribute(a); if (v) { var t = tr(v); if (t !== v) n.setAttribute(a, t); } });
      if (/^(SCRIPT|STYLE)$/.test(n.nodeName)) return;
      for (var c = n.firstChild; c; c = c.nextSibling) node(c);
    }
  }
  function start() {
    node(document.body);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === 'characterData') node(m.target);
        else if (m.type === 'attributes') node(m.target);
        else m.addedNodes.forEach(node);
      });
    }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['title', 'placeholder', 'aria-label', 'alt'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
