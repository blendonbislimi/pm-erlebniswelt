/* ==========================================================================
   PM-Erlebniswelt – app.js
   --------------------------------------------------------------------------
   Erzeugt aus den Daten in data.js alle wiederkehrenden Teile der Website:
   Header mit Dropdowns und Suche, Footer, Karten, Slider, Zähler, Filter,
   Zeitstrahl, Videos, interaktive Elemente, Methodenfinder und Formular.

   Läuft ohne Framework und ohne Build-Schritt, auch per Doppelklick
   (file://). Deshalb: keine ES-Module, kein fetch(); alle Inhalte kommen
   aus den globalen Variablen in data.js.

   Welche Teile auf einer Seite gebaut werden, steuert das Attribut
   data-seite am <body> (startseite, erfolgsprojekte, projekt, methodenwelt,
   erfahrungsaustausch, ueber-uns). Projektseiten haben zusätzlich
   data-projekt="gotthard" usw.

   Gliederung:
    0. Grundlagen und Hilfsfunktionen
    1. Icons (Inline-SVG, Linienstil)
    2. Header, Navigation, Footer
    3. Suche
    4. Bilder und Platzhalter
    5. Hochzählende Zahlen
    6. Karten (Projekt, Methode)
    7. Slider
    8. Startseite
    9. Erfolgsprojekte (Branchenfilter, Projektvergleich)
   10. Projektseiten (Inhalte, Zeitstrahl, Video)
   11. Interaktive Elemente (Gotthard, OBI, Otto, Vorher-Nachher)
   12. Methodenwelt (Methodenfinder, Filter, Methodenabschnitte)
   13. Erfahrungsaustausch (Leitfragen, Kontaktformular)
   14. Start
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     0. Grundlagen und Hilfsfunktionen
     ------------------------------------------------------------------------ */
  const P = typeof projekte !== 'undefined' ? projekte : [];
  const M = typeof methoden !== 'undefined' ? methoden : [];
  const PHASEN = typeof phasen !== 'undefined' ? phasen : [];
  const CFG = typeof einstellungen !== 'undefined' ? einstellungen : {};
  const REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const IST_LOKAL = location.protocol === 'file:';
  const SEITE = document.body.getAttribute('data-seite') || '';

  /** Platzhalter-Icon je Projekt (für Bilder, die noch fehlen) */
  const PROJEKT_ICON = { london: 'stadion', otto: 'geraete', kehl: 'tram', gotthard: 'tunnel', obi: 'markt' };
  const PHASE_ICON = { 'Initiierung': 'initiierung', 'Planung': 'planung', 'Durchführung': 'durchfuehrung', 'Abschluss': 'abschluss' };
  const AUFWAND_STUFE = { niedrig: 1, mittel: 2, hoch: 3 };

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /** Text für HTML sicher machen */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  /** Quellenverweise [n] in klickbare Hochzahlen umwandeln (Projektseiten)
      oder entfernen (alle anderen Stellen). */
  function refs(text, mitLinks) {
    const t = esc(text);
    if (mitLinks) return t.replace(/\s+(?=\[\d+\])/g, '').replace(/\[(\d+)\]/g, '<sup class="ref"><a href="#quelle-$1" title="Quelle $1">[$1]</a></sup>');
    return t.replace(/\s?\[\d+\]/g, '');
  }

  /** Zahl im deutschen Format (1.600 / 1,2) */
  function fmt(n, dez) {
    const d = dez || 0;
    return new Intl.NumberFormat('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d }).format(n);
  }

  /** Für die Suche: klein schreiben, Umlaute und Akzente vereinheitlichen */
  function norm(s) {
    return String(s || '').toLowerCase()
      .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[–—]/g, '-');
  }

  /** Kurzname einer Methode als HTML, mit Umbruchmöglichkeit nach „/“ */
  const kurzHtml = m => esc(m.kurzname).replace(/\//g, '/<wbr>');
  const projekt = id => P.find(p => p.id === id);
  const methode = id => M.find(m => m.id === id);
  const methodenVon = pid => M.filter(m => m.projekte.indexOf(pid) !== -1);
  const phasenIndex = name => PHASEN.findIndex(ph => ph.name === name);
  const unique = arr => arr.filter((v, i) => arr.indexOf(v) === i);

  /** Methoden in der Reihenfolge der Phasen (Abschnitt 8.1) sortieren */
  function nachPhase(liste) {
    return liste.slice().sort((a, b) => phasenIndex(a.phase) - phasenIndex(b.phase) || M.indexOf(a) - M.indexOf(b));
  }

  /** Inhalt in ein Element schreiben, falls es existiert */
  function fuelle(sel, html) {
    const el = typeof sel === 'string' ? $(sel) : sel;
    if (el) el.innerHTML = html;
    return el;
  }

  /** Scroll-Ereignisse auf ein Mal pro Bild begrenzen */
  function proFrame(fn) {
    let wartet = false;
    return function () {
      if (wartet) return;
      wartet = true;
      requestAnimationFrame(() => { wartet = false; fn(); });
    };
  }


  /* ------------------------------------------------------------------------
     1. Icons (24×24, Linienstil, Farbe über currentColor)
     ------------------------------------------------------------------------ */
  const ICONS = {
    logo: '<path d="M3.5 18.5c2.5-5 5.5-.5 8.5-5s4.5-7.5 8.5-9"/><circle cx="3.5" cy="18.5" r="1.8"/><circle cx="12" cy="13.5" r="1.8"/><circle cx="20.5" cy="4.5" r="1.8"/>',
    suche: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
    schliessen: '<path d="M6 6l12 12M18 6 6 18"/>',
    menue: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    pfeilRechts: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    pfeilLinks: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    extern: '<path d="M14 4h6v6M20 4l-8.5 8.5"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    initiierung: '<path d="M5 21V4"/><path d="M5 4h11.5l-2.5 4 2.5 4H5"/>',
    planung: '<rect x="3" y="4.5" width="18" height="16" rx="2"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4M7 13.5h5M7 17h9"/>',
    durchfuehrung: '<path d="M3 12h4l2.5-6 5 12 2.5-6h4"/>',
    abschluss: '<circle cx="12" cy="12" r="9"/><path d="m8 12.2 2.8 2.8L16.5 9"/>',
    zitat: '<path d="M10 7H6.5A1.5 1.5 0 0 0 5 8.5V12h4.5v.5C9.5 15 8 16.5 6 17M19 7h-3.5A1.5 1.5 0 0 0 14 8.5V12h4.5v.5c0 2.5-1.5 4-3.5 4.5"/>',
    schloss: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    regler: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
    play: '<path d="M8 5.5v13l10.5-6.5z"/>',
    person: '<circle cx="12" cy="7" r="3.3"/><path d="M5.5 20.5c.7-4.3 3.3-6.5 6.5-6.5s5.8 2.2 6.5 6.5z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    haken: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    buch: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5V5.5M8 7.5h8M8 11h6"/>',
    frage: '<path d="M20.5 12a8.5 8.5 0 0 1-12.3 7.6L3.5 21l1.4-4.5A8.5 8.5 0 1 1 20.5 12z"/><path d="M9.7 9.6a2.4 2.4 0 0 1 4.6 1c0 1.6-2.3 2-2.3 3.3M12 16.6v.1"/>',
    partner: '<circle cx="8" cy="8" r="3"/><circle cx="16.5" cy="9" r="2.5"/><path d="M2.5 19.5c.6-3.4 2.7-5.3 5.5-5.3s4.9 1.9 5.5 5.3M14 14.4c.8-.5 1.6-.7 2.5-.7 2.3 0 4.1 1.6 4.5 4.6"/>',
    stadion: '<ellipse cx="12" cy="9.5" rx="9" ry="4"/><path d="M3 9.5V15c0 2.2 4 4 9 4s9-1.8 9-4V9.5M7.5 12.8v5.4M16.5 12.8v5.4M12 13.5v5.5"/>',
    tunnel: '<path d="M2 20 8.5 6l4 6.5 3-4.5L22 20"/><path d="M9 20v-2.5a3 3 0 0 1 6 0V20"/><path d="M2 20h20"/>',
    tram: '<rect x="6" y="5" width="12" height="12.5" rx="3"/><path d="M6 11h12M9.5 17.5 8 20.5M14.5 17.5l1.5 3M12 5V2.5M9 2.5h6"/><path d="M9 14.5h.1M15 14.5h.1"/>',
    geraete: '<rect x="2" y="5" width="13.5" height="9.5" rx="1.5"/><path d="M1 17.5h16"/><rect x="17.5" y="8" width="5" height="11" rx="1.3"/>',
    markt: '<path d="M3.5 9 5.5 4h13l2 5"/><path d="M4.5 9v11h15V9"/><path d="M3.5 9h17M9.5 20v-5.5h5V20"/>',
    bild: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16.5-5-5-9.5 8.5"/>',
    video: '<rect x="2.5" y="5.5" width="14" height="13" rx="2"/><path d="m16.5 10 5-3v10l-5-3"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.1"/>',
    ziel: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".9"/>',
    neustart: '<path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1L3.5 8.5"/><path d="M3.5 3.5v5h5"/>',
    filter: '<path d="M3.5 5h17l-6.5 7.5V19l-4 2v-8.5z"/>',
    kompass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    tauschen: '<path d="M8 7 4 11l4 4M16 9l4 4-4 4M4 11h11M20 13H9"/>',
    warnung: '<path d="M12 3.5 2.5 20h19z"/><path d="M12 10v4.5M12 17.3v.1"/>',
    uni: '<path d="m2.5 9 9.5-5 9.5 5-9.5 5z"/><path d="M6.5 11v5c0 1.4 2.5 3 5.5 3s5.5-1.6 5.5-3v-5M21.5 9v5.5"/>',
    stern: '<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>',
    rakete: '<path d="M12 15.5 8.5 12C10 6.5 14 3.5 20.5 3.5c0 6.5-3 10.5-8.5 12z"/><path d="M8.5 12 5 12.5 3.5 15l4 .5M12 15.5l-.5 3.5-2.5 1.5-.5-4"/><circle cx="15" cy="9" r="1.5"/>'
  };

  /** SVG-Icon als HTML-Text */
  function icon(name, extraKlasse) {
    return `<svg class="icon${extraKlasse ? ' ' + extraKlasse : ''}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[name] || ''}</svg>`;
  }


  /* ------------------------------------------------------------------------
     2. Header, Navigation, Footer
     ------------------------------------------------------------------------ */
  const NAV = [
    { id: 'startseite', text: 'Startseite', href: 'index.html' },
    {
      id: 'methodenwelt', text: 'Methodenwelt', href: 'methodenwelt.html', sub: [
        { text: 'Alle Methoden', href: 'methodenwelt.html#methoden' },
        { text: 'Methodenfinder', href: 'methodenwelt.html#finder' },
        { sep: true }
      ].concat(PHASEN.map(ph => ({ text: ph.name, href: 'methodenwelt.html?phase=' + encodeURIComponent(ph.name) + '#methoden' })))
    },
    {
      id: 'erfolgsprojekte', text: 'Erfolgsprojekte', href: 'erfolgsprojekte.html', sub: [
        { text: 'Alle Projekte', href: 'erfolgsprojekte.html' },
        { sep: true }
      ].concat(['london', 'otto', 'kehl', 'gotthard', 'obi'].map(id => {
        const p = projekt(id);
        const text = { london: 'London 2012', otto: 'Otto.de', kehl: 'Tram Straßburg–Kehl', gotthard: 'Gotthard-Basistunnel', obi: 'OBI' }[id];
        return p ? { text, href: p.datei } : null;
      }).filter(Boolean)).concat([{ sep: true }, { text: 'Projektvergleich', href: 'erfolgsprojekte.html#vergleich' }])
    },
    { id: 'erfahrungsaustausch', text: 'Erfahrungsaustausch', href: 'erfahrungsaustausch.html' },
    { id: 'ueber-uns', text: 'Über uns', href: 'ueber-uns.html' }
  ];

  /** Welcher Menüpunkt ist aktiv? Projektseiten gehören zu „Erfolgsprojekte“. */
  function aktiverMenuepunkt() {
    if (SEITE === 'projekt') return 'erfolgsprojekte';
    return SEITE;
  }

  function renderHeader() {
    const kopf = $('#site-header');
    if (!kopf) return;
    const aktiv = aktiverMenuepunkt();
    const items = NAV.map((n, i) => {
      const istAktiv = n.id === aktiv;
      const link = `<a class="nav-link${istAktiv ? ' is-active' : ''}" href="${n.href}"${istAktiv ? ' aria-current="page"' : ''}>${esc(n.text)}</a>`;
      if (!n.sub) return `<li class="nav-item">${link}</li>`;
      const sub = n.sub.map(s => s.sep ? '<li class="dd-sep" role="separator"></li>' : `<li><a href="${s.href}">${esc(s.text)}</a></li>`).join('');
      return `<li class="nav-item has-dropdown">
          <div class="nav-split">${link}<button class="dd-toggle" type="button" aria-expanded="false" aria-controls="dd-${i}" aria-label="Untermenü ${esc(n.text)} öffnen">${icon('chevron')}</button></div>
          <ul class="dropdown" id="dd-${i}">${sub}</ul>
        </li>`;
    }).join('');

    const chips = (CFG.beliebteSuchbegriffe || []).map(b => `<button class="chip" type="button" data-suchbegriff="${esc(b)}">${esc(b)}</button>`).join('');

    kopf.innerHTML = `
      <div class="container header-inner">
        <a class="brand" href="index.html" aria-label="PM-Erlebniswelt – zur Startseite">
          <span class="brand__mark">${icon('logo')}</span>
          <span class="brand__text">PM-<span>Erlebniswelt</span></span>
        </a>
        <nav class="main-nav" id="main-nav" aria-label="Hauptnavigation">
          <ul class="nav-list">${items}
            <li class="nav-item nav-mobile-cta"><a class="btn btn--primary" href="erfahrungsaustausch.html#kontakt">Partner werden</a></li>
          </ul>
        </nav>
        <div class="header-actions">
          <button class="icon-btn search-toggle" type="button" aria-label="Suche öffnen" aria-expanded="false" aria-controls="search-panel">${icon('suche')}</button>
          <a class="btn btn--primary btn--sm" href="erfahrungsaustausch.html#kontakt">Partner werden</a>
          <button class="icon-btn nav-toggle" type="button" aria-label="Menü öffnen" aria-expanded="false" aria-controls="main-nav">${icon('menue')}</button>
        </div>
      </div>
      <div class="search-panel" id="search-panel" hidden>
        <div class="container">
          <form class="search-form" role="search" action="#" onsubmit="return false;">
            ${icon('suche')}
            <label class="sr-only" for="search-input">Projekte und Methoden durchsuchen</label>
            <input id="search-input" type="search" placeholder="Projekte und Methoden durchsuchen …" autocomplete="off" spellcheck="false">
            <button class="icon-btn search-close" type="button" aria-label="Suche schließen">${icon('schliessen')}</button>
          </form>
          <div class="search-popular"><span class="search-popular__label">Beliebte Suchbegriffe</span>${chips}</div>
          <div class="search-results" id="search-results" aria-live="polite"></div>
        </div>
      </div>`;
  }

  function initHeader() {
    const kopf = $('#site-header');
    if (!kopf) return;
    const nav = $('#main-nav', kopf);
    const navToggle = $('.nav-toggle', kopf);

    // Schatten, sobald gescrollt wurde
    const schatten = () => kopf.classList.toggle('is-scrolled', window.scrollY > 4);
    window.addEventListener('scroll', proFrame(schatten), { passive: true });
    schatten();

    // Dropdowns per Klick (Touch, Tastatur); auf dem Desktop zusätzlich per Hover (CSS)
    function schliesseDropdowns(ausser) {
      $$('.nav-item.is-open', kopf).forEach(li => {
        if (li === ausser) return;
        li.classList.remove('is-open');
        const b = $('.dd-toggle', li);
        if (b) b.setAttribute('aria-expanded', 'false');
      });
    }
    $$('.dd-toggle', kopf).forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const li = btn.closest('.nav-item');
        const offen = !li.classList.contains('is-open');
        schliesseDropdowns(li);
        li.classList.toggle('is-open', offen);
        btn.setAttribute('aria-expanded', String(offen));
      });
    });

    // Hamburger-Menü
    navToggle.addEventListener('click', e => {
      e.stopPropagation(); // Icon wird ausgetauscht – Klick nicht als „außerhalb“ werten
      const offen = !nav.classList.contains('is-open');
      nav.classList.toggle('is-open', offen);
      navToggle.setAttribute('aria-expanded', String(offen));
      navToggle.setAttribute('aria-label', offen ? 'Menü schließen' : 'Menü öffnen');
      navToggle.innerHTML = icon(offen ? 'schliessen' : 'menue');
      if (offen) schliesseSuche();
    });

    // Klick außerhalb und Escape schließen offene Menüs
    document.addEventListener('click', e => {
      if (e.target.isConnected && !kopf.contains(e.target)) {
        schliesseDropdowns();
        schliesseSuche();
        if (nav.classList.contains('is-open')) navToggle.click();
      }
    });
    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      const offenesDd = $('.nav-item.is-open', kopf);
      if (offenesDd) { schliesseDropdowns(); $('.dd-toggle', offenesDd).focus(); }
      if (!$('#search-panel').hidden) { schliesseSuche(); $('.search-toggle').focus(); }
    });
    // Links im mobilen Menü schließen das Menü (wichtig bei Ankern auf derselben Seite)
    $$('#main-nav a', kopf).forEach(a => a.addEventListener('click', () => {
      if (nav.classList.contains('is-open')) navToggle.click();
      schliesseDropdowns();
    }));
  }

  function renderFooter() {
    const fuss = $('#site-footer');
    if (!fuss) return;
    const projektLinks = P.map(p => `<li><a href="${p.datei}">${esc(p.name)}</a></li>`).join('');
    const phasenLinks = PHASEN.map(ph => `<li><a href="methodenwelt.html?phase=${encodeURIComponent(ph.name)}#methoden">${esc(ph.name)}</a></li>`).join('');
    fuss.innerHTML = `
      <div class="container footer-grid">
        <div>
          <a class="footer-brand" href="index.html"><span class="brand__mark">${icon('logo')}</span>PM-Erlebniswelt</a>
          <p>Die PM-Erlebniswelt zeigt an fünf erfolgreichen Projekten, welche Methoden, Arbeitsweisen und Tools funktioniert haben – als Anstoß für Ihre eigenen Projekte und den Austausch mit anderen Unternehmen.</p>
        </div>
        <div>
          <h2 class="footer-title">Erfolgsprojekte</h2>
          <ul>${projektLinks}</ul>
        </div>
        <div>
          <h2 class="footer-title">Methodenwelt</h2>
          <ul>${phasenLinks}<li><a href="methodenwelt.html#finder">Methodenfinder</a></li></ul>
        </div>
        <div>
          <h2 class="footer-title">Kontakt</h2>
          <ul><li><a href="erfahrungsaustausch.html#kontakt">Partner werden</a></li><li><a href="erfahrungsaustausch.html">Erfahrungsaustausch</a></li></ul>
          <p class="footer-uni">${icon('uni')} Studienprojekt der Hochschule Offenburg</p>
        </div>
      </div>
      <div class="footer-bottom">
        <div class="container">
          <span>© 2027 PM-Erlebniswelt</span><span aria-hidden="true">·</span>
          <a href="ueber-uns.html#impressum">Impressum</a><span aria-hidden="true">·</span>
          <a href="ueber-uns.html#datenschutz">Datenschutz</a>
        </div>
      </div>`;
  }


  /* ------------------------------------------------------------------------
     3. Suche (Projekt- und Methodennamen und Kurztexte aus data.js)
     ------------------------------------------------------------------------ */
  let suchIndex = null;

  function baueSuchIndex() {
    const eintraege = [];
    P.forEach(p => eintraege.push({
      typ: 'Projekt', titel: p.name, text: refs(p.kurzGesagt, false), href: p.datei,
      name: norm(p.name + ' ' + p.kurzname),
      inhalt: norm([p.branche, p.kurzGesagt, p.vergleich && p.vergleich.vorgehen].join(' '))
    }));
    M.forEach(m => eintraege.push({
      typ: 'Methode', titel: m.name, text: m.kurzbeschreibung, href: 'methodenwelt.html#' + m.anker,
      name: norm(m.name + ' ' + m.kurzname),
      inhalt: norm([m.kurzbeschreibung, m.ziel, m.kategorie, m.typ, m.phase, m.vorgehensmodell].join(' '))
    }));
    return eintraege;
  }

  /** Treffer suchen: alle Suchwörter müssen vorkommen; Treffer im Namen zählen mehr */
  function suche(anfrage) {
    if (!suchIndex) suchIndex = baueSuchIndex();
    const woerter = norm(anfrage).split(/\s+/).filter(w => w.length > 1);
    if (!woerter.length) return [];
    return suchIndex.map(e => {
      let punkte = 0;
      for (const w of woerter) {
        if (e.name.indexOf(w) !== -1) punkte += 3;
        else if (e.inhalt.indexOf(w) !== -1) punkte += 1;
        else return null;
      }
      if (e.typ === 'Projekt') punkte += 0.5;
      return { e, punkte };
    }).filter(Boolean).sort((a, b) => b.punkte - a.punkte).map(t => t.e);
  }

  /** Suchwort im Ergebnis markieren (ohne Umlaut-Umschreibung) */
  function markiere(text, anfrage) {
    let html = esc(text);
    anfrage.split(/\s+/).filter(w => w.length > 1).forEach(w => {
      const re = new RegExp('(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
      html = html.replace(re, '<mark>$1</mark>');
    });
    return html;
  }

  function zeigeTreffer(anfrage) {
    const box = $('#search-results');
    if (!box) return;
    const q = anfrage.trim();
    if (!q) { box.innerHTML = ''; return; }
    const treffer = suche(q);
    if (!treffer.length) {
      box.innerHTML = `<p class="search-results__count">Keine Treffer für „${esc(q)}“. Versuchen Sie einen der beliebten Suchbegriffe.</p>`;
      return;
    }
    box.innerHTML = `<p class="search-results__count">${treffer.length} ${treffer.length === 1 ? 'Treffer' : 'Treffer'} für „${esc(q)}“</p>
      <ul>${treffer.slice(0, 12).map(t => `
        <li><a class="search-hit" href="${t.href}">
          <span class="tag search-hit__type">${t.typ}</span>
          <span class="search-hit__title">${markiere(t.titel, q)}</span>
          <span class="search-hit__text">${markiere(t.text, q)}</span>
        </a></li>`).join('')}</ul>`;
  }

  function oeffneSuche() {
    const panel = $('#search-panel');
    if (!panel) return;
    panel.hidden = false;
    $('.search-toggle').setAttribute('aria-expanded', 'true');
    $('#search-input').focus();
  }
  function schliesseSuche() {
    const panel = $('#search-panel');
    if (!panel || panel.hidden) return;
    panel.hidden = true;
    $('.search-toggle').setAttribute('aria-expanded', 'false');
  }

  function initSuche() {
    const toggle = $('.search-toggle');
    const input = $('#search-input');
    if (!toggle || !input) return;
    toggle.addEventListener('click', () => ($('#search-panel').hidden ? oeffneSuche() : schliesseSuche()));
    $('.search-close').addEventListener('click', () => { schliesseSuche(); toggle.focus(); });
    input.addEventListener('input', () => zeigeTreffer(input.value));
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') { const erster = $('#search-results a'); if (erster) erster.click(); }
    });
    $$('[data-suchbegriff]').forEach(chip => chip.addEventListener('click', () => {
      input.value = chip.getAttribute('data-suchbegriff');
      zeigeTreffer(input.value);
      input.focus();
    }));
    // Treffer auf derselben Seite (z. B. Methodenanker): Suche danach schließen
    $('#search-results').addEventListener('click', e => { if (e.target.closest('a')) schliesseSuche(); });
  }


  /* ------------------------------------------------------------------------
     4. Bilder und Platzhalter
     ------------------------------------------------------------------------
     Bilder werden als lokale Dateien (img/…) eingebunden. Fehlt eine Datei,
     ersetzt ein gestalteter Platzhalter das Bild: blaue Fläche, Icon,
     Motivbeschreibung und Dateiname.                                      */

  /** <img>-Tag mit Angaben für den Platzhalter */
  function bildTag(b, opt) {
    const o = opt || {};
    return `<img src="${esc(b.datei)}" alt="${esc(o.alt != null ? o.alt : (b.alt || ''))}"${o.eager ? '' : ' loading="lazy"'} data-motiv="${esc(b.motiv || b.alt || '')}" data-icon="${esc(o.icon || 'bild')}"${o.phKlasse ? ` data-ph-klasse="${esc(o.phKlasse)}"` : ''}>`;
  }

  function platzhalter(img) {
    const div = document.createElement('div');
    div.className = 'ph' + (img.dataset.phKlasse ? ' ' + img.dataset.phKlasse : '');
    const motiv = img.dataset.motiv || img.alt || 'Bild';
    div.setAttribute('role', 'img');
    div.setAttribute('aria-label', 'Bild folgt: ' + motiv);
    div.innerHTML = `${icon(img.dataset.icon || 'bild')}<strong>Bild folgt</strong><span>${esc(motiv)}</span><code>${esc(img.getAttribute('src'))}</code>`;
    img.replaceWith(div);
  }

  /** Fehlerbehandlung für alle Bilder mit data-motiv in einem Bereich */
  function initBilder(root) {
    $$('img[data-motiv]', root).forEach(img => {
      if (img.dataset.bereit) return;
      img.dataset.bereit = '1';
      if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) { platzhalter(img); return; }
      img.addEventListener('error', () => platzhalter(img), { once: true });
    });
  }

  /** Bildnachweis (Urheber · Lizenz · Quelle) */
  function bildnachweis(b) {
    const n = (b && b.nachweis) || {};
    const quelle = n.quelleUrl ? `<a href="${esc(n.quelleUrl)}" target="_blank" rel="noopener">${esc(n.quelle || 'Quelle')}</a>` : esc(n.quelle || '');
    const teile = [esc(n.urheber || ''), esc(n.lizenz || ''), quelle].filter(Boolean);
    return teile.length ? 'Bild: ' + teile.join(' · ') : 'Bildnachweis wird ergänzt.';
  }

  /** Großes Projektbild mit Bildnachweis */
  function figur(b, pid, klasse) {
    return `<figure class="figure ${klasse || ''}">
        <div class="media">${bildTag(b, { icon: PROJEKT_ICON[pid] })}</div>
        <figcaption>${bildnachweis(b)}</figcaption>
      </figure>`;
  }


  /* ------------------------------------------------------------------------
     5. Hochzählende Zahlen (zählen einmal hoch, sobald sie sichtbar sind)
     ------------------------------------------------------------------------ */
  function zaehler(k) {
    const endtext = (k.vor || '') + fmt(k.zahl, k.dezimalen) + (k.nach || '');
    return `<span class="js-count" aria-hidden="true" data-ziel="${k.zahl}" data-dez="${k.dezimalen || 0}" data-start="${k.start || 0}" data-vor="${esc(k.vor || '')}" data-nach="${esc(k.nach || '')}">${esc(endtext)}</span><span class="sr-only">${esc(endtext)}</span>`;
  }

  function initZaehler(root) {
    const elemente = $$('.js-count', root).filter(el => !el.dataset.bereit);
    elemente.forEach(el => { el.dataset.bereit = '1'; });
    if (REDUCED || !('IntersectionObserver' in window)) return; // Endwerte stehen schon da
    const text = (el, v) => { el.textContent = el.dataset.vor + fmt(v, +el.dataset.dez) + el.dataset.nach; };
    elemente.forEach(el => text(el, +el.dataset.start));
    const io = new IntersectionObserver(eintraege => {
      eintraege.forEach(e => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        const el = e.target, ziel = +el.dataset.ziel, start = +el.dataset.start, dauer = 1500;
        let t0 = null;
        const schritt = ts => {
          if (t0 === null) t0 = ts;
          const p = Math.min(1, (ts - t0) / dauer);
          const weich = 1 - Math.pow(1 - p, 3);
          text(el, start + (ziel - start) * weich);
          if (p < 1) requestAnimationFrame(schritt); else text(el, ziel);
        };
        requestAnimationFrame(schritt);
      });
    }, { threshold: 0.5 });
    elemente.forEach(el => io.observe(el));
  }


  /* ------------------------------------------------------------------------
     6. Karten
     ------------------------------------------------------------------------ */
  /** Projektkarte: Bild · Branche · Zeitraum · Budget · Ergebniszahl · Größe · Link */
  function projektKarte(p, ueberschrift) {
    const h = ueberschrift || 'h3';
    return `<article class="card pcard" data-branche="${esc(p.brancheGruppe)}">
        <div class="card__media">${bildTag(p.bild, { alt: '', icon: PROJEKT_ICON[p.id] })}</div>
        <div class="card__body">
          <div class="card__top"><span class="tag">${esc(p.branche)}</span><span class="card__meta">${esc(p.zeitraum)}</span></div>
          <${h} class="card__title"><a href="${p.datei}">${esc(p.name)}</a></${h}>
          <div class="pcard__result"><span class="pcard__num">${zaehler(p.ergebnis)}</span><span class="pcard__label">${esc(p.ergebnis.label)}</span></div>
          <dl class="facts"><dt>Budget</dt><dd>${esc(p.budget)}</dd><dt>Größe</dt><dd>${esc(p.groesse)}</dd></dl>
          <span class="card__link link-arrow">Mehr erfahren ${icon('pfeilRechts')}</span>
        </div>
      </article>`;
  }

  /** Methodenkarte mit dem Umsetzungstext eines bestimmten Projekts */
  function methodenKarte(m, text) {
    return `<a class="card mcard card--flat" href="methodenwelt.html#${m.anker}">
        <div class="card__body">
          <div class="card__top"><span class="tag">${esc(m.phase)}</span><span class="mcard__id">${esc(m.id)}</span></div>
          <h3 class="card__title">${kurzHtml(m)}</h3>
          <p class="mcard__text">${esc(text)}</p>
          <span class="card__link link-arrow">Zur Methode ${icon('pfeilRechts')}</span>
        </div>
      </a>`;
  }


  /* ------------------------------------------------------------------------
     7. Slider (wischen, Pfeile, Punkte)
     ------------------------------------------------------------------------ */
  function initSlider(root) {
    const track = $('.slider__track', root);
    const zurueck = $('[data-richtung="-1"]', root);
    const weiter = $('[data-richtung="1"]', root);
    const punkteBox = $('.slider__dots', root);
    if (!track) return;
    const karten = Array.from(track.children);
    const verhalten = REDUCED ? 'auto' : 'smooth';

    const schritt = () => karten[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 24);
    const sichtbar = () => Math.max(1, Math.round(track.clientWidth / schritt()));
    const positionen = () => Math.max(1, karten.length - sichtbar() + 1);

    function baueDots() {
      const n = positionen();
      punkteBox.innerHTML = Array.from({ length: n }, (_, i) =>
        `<button class="slider__dot" type="button" aria-label="Position ${i + 1} von ${n}"></button>`).join('');
      $$('.slider__dot', punkteBox).forEach((d, i) => d.addEventListener('click', () => track.scrollTo({ left: i * schritt(), behavior: verhalten })));
      aktualisiere();
    }
    function aktualisiere() {
      const i = Math.round(track.scrollLeft / schritt());
      $$('.slider__dot', punkteBox).forEach((d, k) => {
        d.classList.toggle('is-active', k === i);
        d.setAttribute('aria-current', k === i ? 'true' : 'false');
      });
      zurueck.disabled = track.scrollLeft <= 4;
      weiter.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    }
    zurueck.addEventListener('click', () => track.scrollBy({ left: -schritt(), behavior: verhalten }));
    weiter.addEventListener('click', () => track.scrollBy({ left: schritt(), behavior: verhalten }));
    track.addEventListener('scroll', proFrame(aktualisiere), { passive: true });
    window.addEventListener('resize', proFrame(baueDots));
    root.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); weiter.click(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); zurueck.click(); }
    });
    baueDots();
  }


  /* ------------------------------------------------------------------------
     8. Startseite
     ------------------------------------------------------------------------ */
  function renderStartseite() {
    // 8.1 Hero-Hintergrund: img/hero.jpg, falls vorhanden – sonst Collage aus den Projektbildern
    const bg = $('#hero-bg');
    if (bg) {
      // Nur Fotos (keine Illustrationen), damit die Collage ruhig wirkt
      const lon = projekt('london'), got = projekt('gotthard'), keh = projekt('kehl');
      const kacheln = [
        got && { b: got.bild, icon: 'tunnel' },
        lon && { b: lon.bild, icon: 'stadion' },
        keh && { b: keh.bild, icon: 'tram' },
        lon && lon.vorherNachher && { b: lon.vorherNachher.nachher, icon: 'stadion' }
      ].filter(Boolean);
      bg.innerHTML = kacheln.map(k => `<div class="home-hero__tile">${bildTag(k.b, { alt: '', eager: true, icon: k.icon })}</div>`).join('');
      initBilder(bg);
      const test = new Image();
      test.onload = () => { bg.classList.add('is-single'); bg.innerHTML = '<img src="img/hero.jpg" alt="">'; };
      test.src = 'img/hero.jpg';
    }

    // 8.2 Projektkarten als Slider
    const track = $('#projekt-slider .slider__track');
    if (track) {
      track.innerHTML = P.map(p => projektKarte(p)).join('');
      initBilder(track);
      initSlider($('#projekt-slider'));
    }

    // 8.4 Methodenkacheln nach Projektphase
    fuelle('#phasen-kacheln', PHASEN.map(ph => {
      const liste = M.filter(m => m.phase === ph.name);
      return `<a class="card phase-tile" href="methodenwelt.html?phase=${encodeURIComponent(ph.name)}#methoden">
          <div class="card__body">
            <div class="phase-tile__icon">${icon(PHASE_ICON[ph.name])}</div>
            <span class="phase-tile__count">${liste.length} Methoden</span>
            <h3 class="card__title">${esc(ph.name)}</h3>
            <ul>${liste.map(m => `<li>${kurzHtml(m)}</li>`).join('')}</ul>
            <span class="card__link link-arrow">Methoden ansehen ${icon('pfeilRechts')}</span>
          </div>
        </a>`;
    }).join(''));

    // 8.5 Leitfragen als Zitat-Karten
    fuelle('#leitfragen-start', (CFG.startseiteLeitfragen || []).map(methode).filter(Boolean).map(m => `
      <figure class="card quote-card">
        <div class="card__body">
          ${icon('zitat', 'quote-card__mark')}
          <blockquote>${esc(m.leitfrage)}</blockquote>
          <figcaption class="quote-card__src">Leitfrage zur Methode <a href="methodenwelt.html#${m.anker}">${kurzHtml(m)}</a></figcaption>
        </div>
      </figure>`).join(''));
  }


  /* ------------------------------------------------------------------------
     9. Erfolgsprojekte: Branchenfilter, Projektraster, Projektvergleich
     ------------------------------------------------------------------------ */
  function renderErfolgsprojekte() {
    const raster = $('#projekt-raster');
    if (raster) {
      raster.innerHTML = P.map(p => projektKarte(p)).join('');
      initBilder(raster);
    }

    // Filter-Chips nach Branche
    const chipsBox = $('#branchen-filter');
    if (chipsBox) {
      const gruppen = ['Alle'].concat(unique(P.map(p => p.brancheGruppe)));
      chipsBox.innerHTML = gruppen.map((g, i) => `<button class="chip" type="button" aria-pressed="${i === 0}" data-branche="${esc(g)}">${esc(g)}</button>`).join('');
      const zaehlText = $('#branchen-anzahl');
      const setze = g => {
        let n = 0;
        $$('.chip', chipsBox).forEach(c => c.setAttribute('aria-pressed', String(c.dataset.branche === g)));
        $$('.pcard', raster).forEach(k => {
          const zeigen = g === 'Alle' || k.dataset.branche === g;
          k.hidden = !zeigen;
          if (zeigen) n++;
        });
        if (zaehlText) zaehlText.textContent = n + ' von ' + P.length + ' Projekten';
      };
      $$('.chip', chipsBox).forEach(c => c.addEventListener('click', () => setze(c.dataset.branche)));
      setze('Alle');
    }

    // Projektvergleich: alle fünf Projekte als Spalten
    const tabelle = $('#vergleich-tabelle');
    if (tabelle) {
      const zeile = (titel, zelle) => `<tr><th scope="row">${titel}</th>${P.map(p => `<td>${zelle(p)}</td>`).join('')}</tr>`;
      tabelle.innerHTML = `
        <table class="table--compare">
          <caption class="sr-only">Vergleich der fünf Erfolgsprojekte</caption>
          <thead><tr><th scope="col">Merkmal</th>${P.map(p => `<th scope="col"><a href="${p.datei}">${esc(p.name)}</a></th>`).join('')}</tr></thead>
          <tbody>
            ${zeile('Branche', p => esc(p.branche))}
            ${zeile('Zeitraum', p => esc(p.zeitraum))}
            ${zeile('Budget', p => esc(p.budget))}
            ${zeile('Vorgehen', p => `<strong>${esc(p.vergleich.vorgehen)}</strong>${p.vergleich.einordnung ? `<span class="einordnung">${esc(p.vergleich.einordnung)}</span>` : ''}`)}
            ${zeile('Art der Einführung', p => esc(p.vergleich.einfuehrung))}
            ${zeile('Wichtigste Methoden', p => `<ul>${p.vergleich.methoden.map(methode).filter(Boolean).map(m => `<li><a href="methodenwelt.html#${m.anker}">${kurzHtml(m)}</a></li>`).join('')}</ul>`)}
            ${zeile('Ergebnis', p => esc(p.vergleich.ergebnis))}
          </tbody>
        </table>`;
    }
  }


  /* ------------------------------------------------------------------------
     10. Projektseiten
     ------------------------------------------------------------------------ */
  function renderProjektseite() {
    const p = projekt(document.body.getAttribute('data-projekt'));
    if (!p) return;
    const ico = PROJEKT_ICON[p.id];

    // 0. Einstiegsbereich
    fuelle('#p-hero', `
      <ol class="breadcrumb"><li><a href="index.html">Startseite</a></li><li><a href="erfolgsprojekte.html">Erfolgsprojekte</a></li><li aria-current="page">${esc(p.kurzname)}</li></ol>
      <span class="eyebrow">${esc(p.branche)}</span>
      <h1>${esc(p.name)}</h1>
      <p class="lead"><strong>Kurz gesagt:</strong> ${refs(p.kurzGesagt, false)}</p>
      <div class="hero-facts">
        <span class="tag">${icon('planung')} ${esc(p.zeitraum)}</span>
        <span class="tag">${icon('ziel')} ${esc(p.budget)}</span>
        <span class="tag">${icon(ico)} ${esc(p.groesse)}</span>
      </div>`);

    // 1. Ausgangslage
    const a = p.ausgangslage;
    fuelle('#p-ausgangslage', `
      <div class="prose">${a.absaetze.map(t => `<p>${refs(t, true)}</p>`).join('')}</div>
      <div class="grid grid--2 mt-24">${a.punkte.map(pt => `
        <div class="info-card"><h3>${icon('info')} ${esc(pt.titel)}</h3><p>${refs(pt.text, true)}</p></div>`).join('')}
      </div>
      ${a.nachsatz ? `<p class="prose mt-24">${refs(a.nachsatz, true)}</p>` : ''}`);

    // 2. Ziele nach Zieldimensionen
    fuelle('#p-ziele', `<dl class="goal-list">${p.ziele.map(z => `
      <div class="goal"><dt>${icon('ziel')} ${esc(z.dimension)}</dt><dd>${refs(z.ziel, true)}</dd></div>`).join('')}</dl>`);

    // 3. Großes Projektfoto mit Bildnachweis
    fuelle('#p-bild', figur(p.bild, p.id, 'figure--wide'));

    // 4. Steckbrief: Kennzahlen-Kacheln + zweispaltige Faktentabelle
    fuelle('#p-steckbrief', `
      <div class="kpis">${p.kennzahlen.map(k => `
        <div class="kpi"><span class="kpi__value">${zaehler(k)}</span><span class="kpi__label">${esc(k.label)}</span></div>`).join('')}
      </div>
      <div class="table-wrap">
        <table class="table--facts">
          <caption class="sr-only">Steckbrief ${esc(p.name)}</caption>
          <tbody>${p.steckbrief.map(s => `<tr><th scope="row">${esc(s.merkmal)}</th><td>${refs(s.inhalt, true)}</td></tr>`).join('')}</tbody>
        </table>
      </div>`);

    // Video-Kachel
    renderVideo($('#p-video'), p);

    // 5. Interaktiver Zeitstrahl
    renderZeitstrahl($('#p-zeitstrahl'), p);

    // 6. Eingesetzte Methoden (✓ in der Excel)
    const eingesetzt = nachPhase(methodenVon(p.id));
    fuelle('#p-methoden-anzahl', `${eingesetzt.length} der 17 Methoden aus der Methodenwelt wurden hier eingesetzt. Jede Karte zeigt, wie – und führt zur Methode.`);
    fuelle('#p-methoden', eingesetzt.map(m => methodenKarte(m, m.umsetzung[p.id])).join(''));

    // 7. Soll-Ist-Vergleich
    const s = p.sollIst;
    fuelle('#p-sollist', `
      <p class="legend">Bewertung:
        <span class="badge badge--erreicht">erreicht</span>
        <span class="badge badge--teilweise">teilweise</span>
        <span class="badge badge--nicht-bewertbar">nicht bewertbar</span>
        <span class="badge badge--offen">offen</span>
      </p>
      <div class="table-wrap">
        <table>
          <caption class="sr-only">Soll-Ist-Vergleich ${esc(p.name)}</caption>
          <thead><tr><th scope="col">Kriterium</th><th scope="col">Soll</th><th scope="col">Ist</th><th scope="col">Bewertung</th></tr></thead>
          <tbody>${s.zeilen.map(z => `
            <tr><th scope="row">${esc(z.kriterium)}</th><td>${refs(z.soll, true)}</td><td>${refs(z.ist, true)}</td>
            <td><span class="badge badge--${esc(z.stufe)}">${esc(z.bewertung)}</span></td></tr>`).join('')}
          </tbody>
        </table>
      </div>
      <p class="note">${refs(s.hinweis, true)}</p>
      <div class="callout-text prose"><p>${refs(s.fazit, true)}</p></div>`);

    // 8. Erfolgsfaktoren
    fuelle('#p-erfolgsfaktoren', `
      ${p.erfolgsfaktorenIntro ? `<p class="prose">${refs(p.erfolgsfaktorenIntro, true)}</p>` : ''}
      <div class="grid grid--3 mt-24">${p.erfolgsfaktoren.map(f => `
        <div class="info-card"><h3>${icon('haken')} ${esc(f.titel)}</h3><p>${refs(f.text, true)}</p></div>`).join('')}
      </div>`);

    // 9. Was Unternehmen daraus lernen
    fuelle('#p-lernen', `<ol class="num-list">${p.lernen.map(t => `<li class="num-card"><p>${refs(t, true)}</p></li>`).join('')}</ol>
      <p class="note">Übertragung der Projektgruppe auf andere Unternehmen, keine Aussage der Projektbeteiligten.</p>`);

    // 10. Quellen (nummeriert wie in der Fallstudie)
    fuelle('#p-quellen', `
      <p class="muted">${esc(p.quellenHinweis || '')}</p>
      <ol class="sources">${p.quellen.map(q => `
        <li id="quelle-${q.nr}"><span class="sources__nr">[${q.nr}]</span>
          <p>${esc(q.text)}${q.url ? `<br><a href="${esc(q.url)}" target="_blank" rel="noopener">${esc(q.url)}</a>` : ''}${q.url2 ? `<br><a href="${esc(q.url2)}" target="_blank" rel="noopener">${esc(q.url2)}</a>` : ''}</p>
        </li>`).join('')}</ol>`);

    // Weitere Projekte: die nächsten zwei in der Liste
    const i = P.indexOf(p);
    const weitere = [P[(i + 1) % P.length], P[(i + 2) % P.length]];
    fuelle('#p-weitere', weitere.map(w => projektKarte(w)).join(''));

    initBilder(document);
  }

  /** Datum "JJJJ", "JJJJ-MM" oder "JJJJ-MM-TT" als Dezimaljahr */
  function zeitwert(s) {
    const t = String(s).split('-').map(Number);
    return t[0] + ((t[1] || 1) - 1) / 12 + ((t[2] || 1) - 1) / 365;
  }

  /** Interaktiver Zeitstrahl: horizontal (Desktop), senkrecht (Smartphone) */
  function renderZeitstrahl(box, p) {
    if (!box || !p.zeitstrahl) return;
    const z = p.zeitstrahl;
    const von = zeitwert(z.von), bis = zeitwert(z.bis), span = bis - von;
    const x = s => clamp((zeitwert(s) - von) / span * 100, 0, 100);

    // Meilensteine auf Spuren verteilen, damit sich Punkte nicht überdecken
    const ABSTAND = 3.2; // Mindestabstand in Prozent der Breite
    const spuren = [];
    const punkte = z.meilensteine.map((m, i) => {
      const px = x(m.datum);
      let s = 0;
      while (spuren[s] !== undefined && px - spuren[s] < ABSTAND) s++;
      spuren[s] = px;
      return { m, i, px, spur: s };
    });
    const SPUR_H = 30;
    const nSpuren = Math.max(1, spuren.length);
    const punkteHoehe = nSpuren * SPUR_H + 14;

    // Jahresmarken auf der Achse
    const jahre = Math.ceil(von), letztes = Math.floor(bis);
    const schritt = span > 14 ? 2 : 1;
    let ticks = '';
    for (let j = jahre; j <= letztes; j += schritt) {
      ticks += `<span class="zs-tick" style="left:${((j - von) / span * 100).toFixed(2)}%"><span>${j}</span></span>`;
    }

    // Phasenbänder
    const zeilen = Math.max(...z.phasen.map(ph => ph.zeile || 0)) + 1;
    const baender = z.phasen.map(ph => {
      const l = x(ph.von), r = x(ph.bis);
      return `<div class="zs-band zs-band--${ph.typ}${ph.geschaetzt ? ' is-estimated' : ''}${(r - l) < 7 ? ' is-narrow' : ''}" style="left:${l.toFixed(2)}%;width:${(r - l).toFixed(2)}%;top:${(ph.zeile || 0) * 34}px" title="${esc(ph.name)}"><span>${esc(ph.name)}</span></div>`;
    }).join('');

    const punkteHtml = punkte.map(o => {
      const top = (nSpuren - 1 - o.spur) * SPUR_H;
      const stiel = punkteHoehe - top - 20;
      return `<button class="zs-point" type="button" data-i="${o.i}" style="left:${o.px.toFixed(2)}%;top:${top}px;--stem:${stiel}px" aria-label="${esc(o.m.anzeige + ': ' + o.m.titel)}"><span class="zs-point__tip">${esc(o.m.anzeige)}</span></button>`;
    }).join('');

    // Senkrechte Liste für schmale Bildschirme
    const phaseFuer = d => z.phasen.find(ph => !(ph.zeile) && zeitwert(d) >= zeitwert(ph.von) && zeitwert(d) <= zeitwert(ph.bis));
    const liste = z.meilensteine.map(m => {
      const ph = phaseFuer(m.datum);
      return `<li><time>${esc(m.anzeige)}</time><h3>${esc(m.titel)}</h3><p>${refs(m.text, true)}</p>${ph ? `<span class="tag tag--outline">${esc(ph.name)}</span>` : ''}</li>`;
    }).join('');

    const typen = unique(z.phasen.map(ph => ph.typ));
    const typName = { vorprojekt: 'Vorprojekt', planung: 'Planung', umsetzung: 'Umsetzung', test: 'Test / Inbetriebnahme', betrieb: 'Betrieb / Abschluss' };
    const legende = typen.map(t => `<span><i style="background:var(--c-ph-${t})"></i>${typName[t]}</span>`).join('') +
      (z.phasen.some(ph => ph.geschaetzt) ? '<span><i style="background:repeating-linear-gradient(135deg,#1F5FBF 0 3px,#8FB0E6 3px 6px)"></i>Zeitraum geschätzt</span>' : '');

    box.innerHTML = `
      <div class="zs">
        <div class="zs-h">
          <div class="zs-points" style="height:${punkteHoehe}px">${punkteHtml}</div>
          <div class="zs-axis">${ticks}</div>
          <div class="zs-bands" style="height:${zeilen * 34}px">${baender}</div>
          <div class="zs-detail" aria-live="polite">
            <div class="zs-detail__count"></div>
            <div class="zs-detail__body"></div>
            <div class="zs-detail__nav">
              <button class="slider__btn" type="button" data-zs="-1" aria-label="Vorheriger Meilenstein">${icon('pfeilLinks')}</button>
              <button class="slider__btn" type="button" data-zs="1" aria-label="Nächster Meilenstein">${icon('pfeilRechts')}</button>
            </div>
          </div>
          <div class="zs-legend">${legende}</div>
        </div>
        <ol class="zs-list">${liste}</ol>
        ${z.danach ? `<div class="zs-after"><strong>Nach Projektende:</strong><ul>${z.danach.map(d => `<li><strong>${esc(d.anzeige)}:</strong> ${refs(d.text, true)}</li>`).join('')}</ul></div>` : ''}
        ${z.hinweis ? `<p class="note">${esc(z.hinweis)}</p>` : ''}
      </div>`;

    // Klick oder Überfahren eines Punktes zeigt Datum und Beschreibung
    let aktiv = 0;
    const zeige = i => {
      aktiv = (i + z.meilensteine.length) % z.meilensteine.length;
      const m = z.meilensteine[aktiv];
      $$('.zs-point', box).forEach(b => b.classList.toggle('is-active', +b.dataset.i === aktiv));
      $('.zs-detail__count', box).textContent = `${aktiv + 1} / ${z.meilensteine.length}`;
      $('.zs-detail__body', box).innerHTML = `<span class="zs-detail__date">${esc(m.anzeige)}</span><h3>${esc(m.titel)}</h3><p>${refs(m.text, true)}</p>`;
    };
    $$('.zs-point', box).forEach(b => {
      b.addEventListener('click', () => zeige(+b.dataset.i));
      b.addEventListener('mouseenter', () => zeige(+b.dataset.i));
      b.addEventListener('focus', () => zeige(+b.dataset.i));
    });
    $$('[data-zs]', box).forEach(b => b.addEventListener('click', () => zeige(aktiv + +b.dataset.zs)));
    zeige(0);
  }

  /** YouTube-ID aus einem Link lesen */
  function youtubeId(url) {
    const m = String(url || '').match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([A-Za-z0-9_-]{11})/);
    return m ? m[1] : '';
  }

  /** Video-Kachel: lokale Datei (video/…) oder YouTube; leer = „Video folgt“ */
  function renderVideo(box, p) {
    if (!box) return;
    const v = p.video;
    if (!v) { const sec = box.closest('section'); if (sec) sec.hidden = true; return; }
    const id = youtubeId(v.videoUrl);
    const lokalEinbetten = !IST_LOKAL || CFG.videosLokalEinbetten;

    let rahmen;
    if (v.lokaleDatei) {
      rahmen = `<video controls preload="metadata" src="${esc(v.lokaleDatei)}"></video>`;
    } else if (id) {
      rahmen = `<button class="video-play" type="button" aria-label="Video abspielen: ${esc(v.titel)}${lokalEinbetten ? '' : ' (öffnet YouTube in einem neuen Tab)'}">
          <span class="video-play__poster">${bildTag(p.bild, { alt: '', icon: PROJEKT_ICON[p.id] })}</span>
          <span class="video-play__btn">${icon('play', 'icon--fill')}</span>
          ${v.dauer ? `<span class="video-play__dur">${esc(v.dauer)}</span>` : ''}
          <span class="video-play__title">${esc(v.titel)}</span>
        </button>`;
    } else {
      rahmen = `<div class="video-soon">${icon('video')}<strong>Video folgt</strong><span>Link in data.js ergänzen (Feld videoUrl)</span></div>`;
    }

    const hinweis = id && !v.lokaleDatei && !lokalEinbetten
      ? `<p class="video-hint">Die Seite ist lokal geöffnet. YouTube spielt eingebettete Videos dann meist nicht ab, deshalb öffnet ein Klick das Video in einem neuen Tab. Über einen Webserver läuft es direkt hier.</p>` : '';

    box.innerHTML = `
      <div class="video-card">
        <div class="video-frame">${rahmen}</div>
        <div class="video-info">
          <span class="tag">${icon('video')} Video</span>
          <h3>${esc(v.titel)}</h3>
          ${v.beschreibung ? `<p>${esc(v.beschreibung)}</p>` : ''}
          <dl class="facts">${v.dauer ? `<dt>Länge</dt><dd>${esc(v.dauer)} min</dd>` : ''}<dt>Quelle</dt><dd>${esc(v.quelle || '')}</dd></dl>
          ${hinweis}
          ${v.videoUrl ? `<a class="link-arrow" href="${esc(v.videoUrl)}" target="_blank" rel="noopener">Auf YouTube ansehen ${icon('extern')}</a>` : ''}
          ${v.weitereQuelle ? `<a class="link-arrow small" href="${esc(v.weitereQuelle.url)}" target="_blank" rel="noopener">${esc(v.weitereQuelle.text)} ${icon('extern')}</a>` : ''}
        </div>
      </div>`;

    const rahmenEl = $('.video-frame', box);
    const einbetten = () => {
      rahmenEl.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="${esc(v.titel)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
    };
    const knopf = $('.video-play', box);
    if (knopf) {
      knopf.addEventListener('click', () => {
        if (lokalEinbetten) einbetten();
        else window.open(v.videoUrl, '_blank', 'noopener');
      });
    }
    // Lokale Datei fehlt? Dann auf YouTube zurückfallen.
    const video = $('video', box);
    if (video && id) {
      video.addEventListener('error', () => {
        p.video = Object.assign({}, v, { lokaleDatei: '' });
        renderVideo(box, p);
      }, { once: true });
    }
    initBilder(box);
  }


  /* ------------------------------------------------------------------------
     11. Interaktive Elemente
     ------------------------------------------------------------------------ */

  /* 11.1 Gotthard: Scroll-Animation „Durchschlag“ ------------------------- */
  function initGotthard() {
    const root = $('#tunnel-scroll');
    if (!root) return;
    const sticky = $('.tunnel-sticky', root);
    const el = id => root.querySelector('#' + id);
    const bohrN = el('t-bohr-n'), bohrS = el('t-bohr-s'), west = el('t-west');
    const tbmN = el('t-tbm-n'), tbmS = el('t-tbm-s'), burst = el('t-burst'), zug = el('t-zug');
    const jahrEl = el('t-jahr'), balken = el('t-progress');
    const items = $$('.tunnel-milestones li', root);

    // Koordinaten im SVG: Nordportal x=70, Südportal x=930 (57 km)
    const X0 = 70, X1 = 930, XM = X0 + (30 / 57) * (X1 - X0); // Hauptdurchschlag 30 km vom Nordportal
    // Fortschritt (0–1) → Jahr; Stützstellen an den Meilensteinen
    const JAHRE = [[0, 1998], [0.05, 1998], [0.12, 1999], [0.26, 2002], [0.72, 2010], [0.82, 2011], [0.94, 2016], [1, 2016]];
    const SCHWELLEN = items.map(li => +li.dataset.p);

    const jahrBei = p => {
      for (let i = 1; i < JAHRE.length; i++) {
        if (p <= JAHRE[i][0]) {
          const [p0, j0] = JAHRE[i - 1], [p1, j1] = JAHRE[i];
          return Math.floor(j0 + (j1 - j0) * ((p - p0) / ((p1 - p0) || 1)));
        }
      }
      return 2016;
    };

    function zeichne(p) {
      const f = clamp((p - 0.12) / (0.72 - 0.12), 0, 1);           // Vortrieb Oströhre
      const xN = X0 + f * (XM - X0), xS = X1 - f * (X1 - XM);
      bohrN.setAttribute('width', Math.max(0, xN - X0).toFixed(1));
      bohrS.setAttribute('x', xS.toFixed(1));
      bohrS.setAttribute('width', Math.max(0, X1 - xS).toFixed(1));
      tbmN.setAttribute('transform', `translate(${xN.toFixed(1)} 0)`);
      tbmS.setAttribute('transform', `translate(${xS.toFixed(1)} 0)`);
      const tbmSichtbar = p < 0.8 ? 1 : clamp(1 - (p - 0.8) / 0.06, 0, 1);
      tbmN.style.opacity = tbmS.style.opacity = tbmSichtbar;
      const fw = clamp((p - 0.74) / (0.82 - 0.74), 0, 1);              // Weströhre
      west.setAttribute('width', (fw * (X1 - X0)).toFixed(1));
      burst.classList.toggle('is-visible', p >= 0.72);
      const fz = clamp((p - 0.94) / 0.06, 0, 1);                      // Zug ab Fahrplanbetrieb
      zug.style.opacity = p >= 0.94 ? 1 : 0;
      zug.setAttribute('transform', `translate(${(X0 - 30 + fz * 0.7 * (X1 - X0)).toFixed(1)} 0)`);
      jahrEl.textContent = jahrBei(p);
      balken.style.width = (p * 100).toFixed(1) + '%';
      items.forEach((li, i) => {
        const erreicht = p >= SCHWELLEN[i] - 1e-6;
        li.classList.toggle('is-done', erreicht);
        li.classList.toggle('is-current', erreicht && (i === items.length - 1 || p < SCHWELLEN[i + 1]));
      });
    }

    if (REDUCED) { root.classList.add('is-static'); zeichne(1); return; }

    const aktualisiere = () => {
      const r = root.getBoundingClientRect();
      const oben = parseFloat(getComputedStyle(sticky).top) || 0;
      const strecke = root.offsetHeight - sticky.offsetHeight;
      zeichne(clamp((oben - r.top) / (strecke || 1), 0, 1));
    };
    window.addEventListener('scroll', proFrame(aktualisiere), { passive: true });
    window.addEventListener('resize', proFrame(aktualisiere));
    aktualisiere();
  }

  /* 11.2 OBI: Traffic-Share-Regler ---------------------------------------- */
  function initTraffic() {
    const root = $('#traffic');
    if (!root) return;
    const regler = $('#traffic-range', root);
    const leute = $('#people', root);
    const status = $('#traffic-status', root);
    const bigBang = $('#bigbang-btn', root);
    const personSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="6.5" r="3.6" fill="currentColor"/><path d="M5 21.5c.6-5 3.2-8 7-8s6.4 3 7 8z" fill="currentColor"/></svg>';
    leute.innerHTML = Array.from({ length: 100 }, () => personSvg).join('');
    const figuren = $$('svg', leute);

    // Texte aus der Fallstudie; Zwischenstufen sind dort nicht veröffentlicht
    function statusText(v) {
      if (v <= 1) return ['1 % – Start im Oktober/November 2023', 'Einer von 100 Besuchern nutzt die neue Plattform, alte und neue laufen parallel. Fehler, die in den Tests nicht aufgefallen sind, treffen nur wenige Kunden und werden priorisiert behoben.'];
      if (v < 50) return [v + ' % – schrittweise mehr', 'Der Anteil steigt Schritt für Schritt. Das Verfahren lässt Zeit, Fehler aus dem Echtbetrieb zu beheben, bevor alle Kunden betroffen sind. Welche Zwischenstufen OBI genau gewählt hat, ist nicht veröffentlicht.'];
      if (v === 50) return ['50 % – Halbzeit', 'Jeder zweite Besucher landet auf der neuen Plattform, die alte läuft weiter parallel. Welche Zwischenstufen OBI genau gewählt hat, ist nicht veröffentlicht.'];
      if (v < 100) return [v + ' % – fast geschafft', 'Der größte Teil der Besucher ist umgestellt; alte und neue Plattform laufen weiter parallel.'];
      return ['100 % – Februar 2024', 'Deutschland ist vollständig umgestellt, der alte Shop für Deutschland abgelöst. Der Rollout fiel in die Zeit vor dem wichtigen Frühjahrsgeschäft – laut CIO eine belastende Phase für die Teams.'];
    }
    function zeitText(v) {
      if (v <= 1) return 'Okt./Nov. 2023';
      if (v >= 100) return 'Feb. 2024';
      return 'zwischen Nov. 2023 und Feb. 2024';
    }

    function setze(v, istBigBang) {
      figuren.forEach((f, i) => f.classList.toggle('is-new', i < v));
      $('#traffic-value', root).textContent = v;
      $('#traffic-zeit', root).textContent = istBigBang ? 'an einem Tag' : zeitText(v);
      $('#bar-neu', root).style.width = v + '%';
      $('#bar-alt', root).style.width = (100 - v) + '%';
      $('#bar-neu-wert', root).textContent = v + ' %';
      $('#bar-alt-wert', root).textContent = (100 - v) + ' %';
      status.classList.toggle('is-bigbang', !!istBigBang);
      if (istBigBang) {
        status.innerHTML = '<strong>Big Bang: alles an einem Tag</strong><p>Alle Besucher wechseln gleichzeitig. Ein Fehler, der in den Tests nicht aufgefallen ist, trifft sofort alle. OBI hat sich dagegen entschieden: Traffic-Share-Rollout und Parallelbetrieb senkten das Risiko eines Fehlstarts deutlich.</p>';
      } else {
        const [titel, text] = statusText(v);
        status.innerHTML = `<strong>${esc(titel)}</strong><p>${esc(text)}</p>`;
      }
    }
    regler.addEventListener('input', () => setze(+regler.value));
    bigBang.addEventListener('click', () => {
      regler.value = 100;
      setze(100, true);
      if (!REDUCED) { leute.classList.remove('is-flash'); void leute.offsetWidth; leute.classList.add('is-flash'); }
    });
    setze(+regler.value);
  }

  /* 11.3 Otto: interaktives magisches Dreieck ----------------------------- */
  function initDreieck() {
    const root = $('#dreieck');
    if (!root) return;
    const knoepfe = $$('[data-modus]', root);
    const ecken = { umfang: $('.corner--umfang', root), zeit: $('.corner--zeit', root), budget: $('.corner--budget', root) };
    const zustand = $$('.state', root);
    const MODI = {
      klassisch: { fix: ['umfang'], titel: 'Klassisch (Wasserfall)', text: 'Der Umfang ist fix. Zeit und Kosten werden geschätzt und sind die variablen Größen.' },
      otto: { fix: ['zeit', 'budget'], titel: 'Otto Responsive (hybrid)', text: 'Zeit und Budget waren fix. Der Umfang wurde über MVPs und Priorisierung gesteuert – im Zweifel gibt der Umfang nach, nicht der Termin.' }
    };
    function setze(modus) {
      const m = MODI[modus];
      Object.keys(ecken).forEach(k => {
        const fix = m.fix.indexOf(k) !== -1;
        ecken[k].classList.toggle('is-fix', fix);
        ecken[k].classList.toggle('is-var', !fix);
      });
      zustand.forEach(t => { t.textContent = m.fix.indexOf(t.dataset.ecke) !== -1 ? 'fix' : 'variabel'; });
      $('.center-lbl', root).textContent = modus === 'otto' ? 'Otto Responsive' : 'Klassisch';
      knoepfe.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.modus === modus)));
      $('#dreieck-text', root).innerHTML = `<strong>${esc(m.titel)}</strong>${esc(m.text)}`;
    }
    knoepfe.forEach(b => b.addEventListener('click', () => setze(b.dataset.modus)));
    setze('klassisch');
  }

  /* 11.4 Vorher-Nachher-Schieber ------------------------------------------ */
  function initVorherNachher() {
    // London: Bilder aus data.js in die Ebenen schreiben
    const london = $('#ba-london');
    const p = projekt('london');
    if (london && p && p.vorherNachher) {
      const vn = p.vorherNachher;
      fuelle($('.ba__before', london), bildTag(vn.vorher, { icon: 'stadion', phKlasse: 'ph--vorher', eager: true }));
      fuelle($('.ba__after', london), bildTag(vn.nachher, { icon: 'stadion', eager: true }));
      fuelle($('.ba__label--before', london), esc(vn.vorher.label));
      fuelle($('.ba__label--after', london), esc(vn.nachher.label));
      fuelle('#ba-london-nachweis', 'Vorher – ' + bildnachweis(vn.vorher) + ' Nachher – ' + bildnachweis(vn.nachher));
      initBilder(london);
    }
    $$('[data-ba]').forEach(ba => {
      const regler = $('.ba__range', ba);
      const setze = () => ba.style.setProperty('--pos', regler.value + '%');
      regler.addEventListener('input', setze);
      setze();
    });
  }


  /* 11.5 Kehl: Streckenverlauf in drei Ausbaustufen ----------------------- */
  function initStrecke() {
    const karte = $('#strecke-karte');
    if (!karte) return;
    const knoepfe = $$('[data-stand]', karte.closest('.interactive')).filter(b => b.tagName === 'BUTTON');
    const text = $('#strecke-text');
    // Texte aus der Fallstudie Tramlinie D (Quellen [9], [1], [6], [2])
    const STAND = [
      { titel: 'Bis April 2017: Bus statt Tram', text: 'Seit 1958 verband die grenzüberschreitende Buslinie 21 Straßburg und Kehl, zuletzt mit bis zu 5.000 Fahrgästen am Tag. Die Tram endete an der Station Aristide Briand.' },
      { titel: 'Ab 29.04.2017: Abschnitt 1 bis Kehl Bahnhof', text: 'Die Tram fährt 2,7 km weiter über Port du Rhin und die neue Beatus-Rhenanus-Brücke bis zum Kehler Bahnhof. Der Bus 21 fuhr am 28.04.2017 zum letzten Mal; zum Tramfest am Eröffnungswochenende kamen rund 110.000 Fahrgäste.' },
      { titel: 'Ab 23.11.2018: Abschnitt 2 bis Kehl Rathaus', text: 'Mit den Haltestellen Hochschule/Läger und Rathaus (1,1 bzw. 1,2 km) ist die Verlängerung komplett. Im Jahr 2024 zählte die Eurométropole nahezu 4 Mio. Fahrten.' }
    ];
    function setze(i) {
      karte.setAttribute('data-stand', String(i));
      knoepfe.forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.stand === i)));
      text.innerHTML = `<strong>${esc(STAND[i].titel)}</strong><p>${esc(STAND[i].text)}</p>`;
    }
    knoepfe.forEach(b => b.addEventListener('click', () => setze(+b.dataset.stand)));
    setze(+karte.getAttribute('data-stand') || 0);
  }


  /* ------------------------------------------------------------------------
     12. Methodenwelt
     ------------------------------------------------------------------------ */

  /* 12.1 Methodenfinder ---------------------------------------------------- */
  const FRAGEN = [
    { key: 'lieferung', frage: 'Lässt sich Ihr Ergebnis in nutzbaren Teilen liefern, oder ist es erst als Ganzes nutzbar?',
      antworten: [{ wert: 'teile', titel: 'In nutzbaren Teilen', text: 'Teilergebnisse bringen schon Nutzen' }, { wert: 'ganzes', titel: 'Erst als Ganzes', text: 'Nutzen erst, wenn alles fertig ist' }] },
    { key: 'anforderungen', frage: 'Wie klar sind die Anforderungen zu Beginn?',
      antworten: [{ wert: 'klar', titel: 'Klar' }, { wert: 'teilweise', titel: 'Teilweise klar' }, { wert: 'unklar', titel: 'Unklar' }] },
    { key: 'beteiligte', frage: 'Wie viele Abteilungen oder Organisationen sind beteiligt?',
      antworten: [{ wert: 'wenige', titel: 'Wenige' }, { wert: 'viele', titel: 'Viele' }] },
    { key: 'abloesung', frage: 'Lösen Sie ein laufendes System oder einen laufenden Betrieb ab?',
      antworten: [{ wert: 'ja', titel: 'Ja' }, { wert: 'nein', titel: 'Nein' }] },
    { key: 'fest', frage: 'Sind Termin und Budget fest vorgegeben?',
      antworten: [{ wert: 'ja', titel: 'Ja' }, { wert: 'nein', titel: 'Nein' }] }
  ];

  const VORGEHEN = {
    wasserfall: { titel: 'Klassisch: Phasenmodell (Wasserfall) mit Stage-Gates', text: 'Ihr Ergebnis ist erst als Ganzes nutzbar. Planen Sie Phasen, die aufeinander aufbauen, und geben Sie jede Phase erst nach einer Prüfung frei.', basis: ['M-30', 'M-27'], fuell: ['M-01', 'M-04'], ref: 'gotthard' },
    agil: { titel: 'Agiles Vorgehen in kurzen Zyklen', text: 'Liefern Sie in kurzen Zyklen nutzbare Teile und passen Sie den Plan laufend an. So lernen Sie bei unklaren Anforderungen schnell.', basis: ['M-26'], fuell: ['M-11', 'M-10'], ref: 'otto' },
    hybrid: { titel: 'Hybrid: klassische Steuerung, agile Umsetzung', text: 'Steuern Sie Termin, Budget und Meilensteine klassisch; die Teams arbeiten agil und entscheiden, was in welcher Reihenfolge gebaut wird.', basis: ['M-29'], fuell: ['M-27', 'M-11'], ref: 'otto' }
  };

  /** Auswertung nach der Logik aus Abschnitt 8.2 des Auftrags */
  function auswerten(a) {
    let art, zusatzHinweis = '';
    if (a.lieferung === 'ganzes') {
      art = 'wasserfall';                                   // Ganzes + klare Anforderungen
      if (a.anforderungen !== 'klar') zusatzHinweis = 'Ihre Anforderungen sind noch nicht ganz klar: Nutzen Sie die Gates, um sie vor der Umsetzung zu klären.';
    } else if (a.fest === 'ja' || a.anforderungen === 'teilweise') {
      art = 'hybrid';                                       // Teile + fester Rahmen oder teilweise klar
    } else if (a.anforderungen === 'unklar') {
      art = 'agil';                                         // Teile + unklare Anforderungen
    } else {
      art = 'hybrid';                                       // Teile + klar + kein fester Rahmen
      zusatzHinweis = 'Klare Anforderungen sprechen für eine klassische Steuerung, die Lieferung in Teilen für agile Umsetzung.';
    }
    const v = VORGEHEN[art];

    // Zusatzmethoden je Antwort; abwechselnd übernehmen, damit jede Antwort vorkommt
    const gruende = {};
    v.basis.forEach(id => { gruende[id] = 'passt zum empfohlenen Vorgehen'; });
    const gruppen = [];
    if (a.abloesung === 'ja') gruppen.push({ ids: ['M-10', 'M-04', 'M-17'], grund: 'weil Sie ein laufendes System ablösen' });
    if (a.beteiligte === 'viele') gruppen.push({ ids: ['M-05', 'M-16', 'M-22'], grund: 'weil viele Beteiligte mitwirken' });
    if (a.fest === 'ja') gruppen.push({ ids: ['M-02', 'M-24'], grund: 'weil Termin und Budget fest sind' });
    let liste = v.basis.slice();
    for (let runde = 0; runde < 3; runde++) {
      gruppen.forEach(g => {
        const id = g.ids[runde];
        if (id && liste.indexOf(id) === -1) { liste.push(id); gruende[id] = gruende[id] || g.grund; }
      });
    }
    v.fuell.forEach(id => {
      if (liste.length < 3 && liste.indexOf(id) === -1) { liste.push(id); gruende[id] = 'ergänzt das Vorgehen'; }
    });
    liste = liste.slice(0, 5);

    const ref = a.abloesung === 'ja' ? 'obi' : v.ref;
    return { art, v, liste, gruende, ref, zusatzHinweis };
  }

  function initFinder() {
    const box = $('#finder-box');
    if (!box) return;
    let schritt = 0;
    const antworten = {};

    function frageZeigen() {
      const f = FRAGEN[schritt];
      box.innerHTML = `
        <div class="finder__top"><span>Frage ${schritt + 1} von ${FRAGEN.length}</span><span>${Math.round(schritt / FRAGEN.length * 100)} %</span></div>
        <div class="finder__bar" role="progressbar" aria-valuemin="0" aria-valuemax="${FRAGEN.length}" aria-valuenow="${schritt}" aria-label="Fortschritt"><span style="width:${schritt / FRAGEN.length * 100}%"></span></div>
        <h3 class="finder__q" tabindex="-1">${esc(f.frage)}</h3>
        <div class="finder__answers">${f.antworten.map(an => `
          <button class="answer" type="button" data-wert="${an.wert}"><strong>${esc(an.titel)}</strong>${an.text ? `<span>${esc(an.text)}</span>` : ''}</button>`).join('')}
        </div>
        ${schritt > 0 ? `<button class="btn btn--ghost btn--sm finder__back" type="button">${icon('pfeilLinks')} Zurück</button>` : ''}`;
      $$('.answer', box).forEach(b => b.addEventListener('click', () => {
        antworten[f.key] = b.dataset.wert;
        schritt++;
        if (schritt < FRAGEN.length) frageZeigen(); else ergebnisZeigen();
      }));
      const zurueck = $('.finder__back', box);
      if (zurueck) zurueck.addEventListener('click', () => { schritt--; frageZeigen(); });
    }

    function ergebnisZeigen() {
      const r = auswerten(antworten);
      const ref = projekt(r.ref);
      const karten = r.liste.map(methode).filter(Boolean).map(m => `
        <a class="card card--flat" href="#${m.anker}">
          <div class="card__body">
            <div class="card__top"><span class="tag">${esc(m.phase)}</span><span class="mcard__id">${esc(m.id)}</span></div>
            <h3 class="card__title">${kurzHtml(m)}</h3>
            <span class="finder-why">${esc(r.gruende[m.id] || '')}</span>
            <span class="card__link link-arrow">Zum Abschnitt ${icon('pfeilRechts')}</span>
          </div>
        </a>`).join('');
      box.innerHTML = `
        <div class="finder__top"><span>Ihr Ergebnis</span><span>100 %</span></div>
        <div class="finder__bar"><span style="width:100%"></span></div>
        <div class="finder-result">
          <div class="finder-result__approach">
            <div class="finder-result__icon">${icon('kompass')}</div>
            <div>
              <span class="eyebrow">Empfohlenes Vorgehen</span>
              <h3 tabindex="-1">${esc(r.v.titel)}</h3>
              <p>${esc(r.v.text)}${r.zusatzHinweis ? ' ' + esc(r.zusatzHinweis) : ''}</p>
            </div>
          </div>
          <h4>Passende Methoden (${r.liste.length})</h4>
          <div class="finder-cards">${karten}</div>
          <h4>Referenzprojekt</h4>
          ${ref ? `<a class="card card--flat finder-ref" href="${ref.datei}">
              <div class="card__media">${bildTag(ref.bild, { alt: '', icon: PROJEKT_ICON[ref.id] })}</div>
              <div class="card__body">
                <span class="tag">${esc(ref.branche)}</span>
                <h3 class="card__title">${esc(ref.name)}</h3>
                <p class="card__text">${esc(ref.vergleich.vorgehen)}${ref.vergleich.einordnung ? ' (' + esc(ref.vergleich.einordnung) + ')' : ''}</p>
                <span class="card__link link-arrow">Projekt ansehen ${icon('pfeilRechts')}</span>
              </div>
            </a>` : ''}
          <div class="btn-row mt-24">
            <button class="btn btn--primary" type="button" id="finder-neu">${icon('neustart')} Neu starten</button>
            <a class="btn btn--outline" href="#methoden">Alle Methoden ansehen</a>
          </div>
          <p class="finder__disclaimer">${icon('info')} Orientierungshilfe, keine Beratung.</p>
        </div>`;
      initBilder(box);
      $('#finder-neu', box).addEventListener('click', () => { schritt = 0; Object.keys(antworten).forEach(k => delete antworten[k]); frageZeigen(); $('.finder__q', box).focus(); });
      const h = $('.finder-result h3', box);
      if (h) h.focus({ preventScroll: true });
    }

    frageZeigen();
  }

  /* 12.2 Filter, Sortierung und Methodenabschnitte -------------------------- */
  const FILTER = [
    { key: 'kategorie', label: 'Kategorie', werte: () => unique(M.map(m => m.kategorie)).sort((a, b) => a.localeCompare(b, 'de')), passt: (m, w) => m.kategorie === w },
    { key: 'modell', label: 'Vorgehensmodell', werte: () => ['klassisch', 'hybrid', 'agil', 'unabhängig'], passt: (m, w) => m.vorgehensmodell.split(/,\s*/).indexOf(w) !== -1 },
    { key: 'typ', label: 'Typ', werte: () => ['Methode', 'Arbeitsweise', 'Tool/Instrument'], passt: (m, w) => m.typ === w, anzeige: w => w === 'Tool/Instrument' ? 'Tool' : w },
    { key: 'kmu', label: 'Eignung für KMU', werte: () => unique(M.map(m => m.eignungKMU)), passt: (m, w) => m.eignungKMU === w },
    { key: 'aufwand', label: 'Einführungsaufwand', werte: () => unique(M.map(m => m.einfuehrungsaufwand)).sort((a, b) => AUFWAND_STUFE[a] - AUFWAND_STUFE[b]), passt: (m, w) => m.einfuehrungsaufwand === w }
  ];
  const SORTIERUNG = [
    { wert: 'az', text: 'A–Z' },
    { wert: 'projekte', text: 'nach Anzahl Projekte' },
    { wert: 'aufwand', text: 'nach Einführungsaufwand' }
  ];
  let filterZustand = { phase: '', sort: 'az' };

  function methodenAbschnitt(m) {
    const stufe = AUFWAND_STUFE[m.einfuehrungsaufwand] || 0;
    return `<article class="method" id="${m.anker}" aria-labelledby="t-${m.anker}">
        <div class="method__head">
          <div class="tag-row"><span class="tag">${esc(m.phase)}</span><span class="tag tag--outline">${esc(m.typ)}</span><span class="tag tag--outline">${esc(m.vorgehensmodell)}</span></div>
          <span class="method__id">${esc(m.id)}</span>
        </div>
        <h3 class="method__title" id="t-${m.anker}">${esc(m.name)}</h3>
        <p class="method__lead">${esc(m.kurzbeschreibung)}</p>
        <div class="method__grid">
          <dl class="method__facts">
            <dt>Ziel / gelöstes Problem</dt><dd>${esc(m.ziel)}</dd>
            <dt>Projektphase</dt><dd>${esc(m.projektphase)}</dd>
            <dt>Vorgehensmodell</dt><dd>${esc(m.vorgehensmodell)}</dd>
            <dt>Einführungsaufwand</dt><dd><span class="effort"><span class="effort__dots" aria-hidden="true">${[1, 2, 3].map(i => `<i class="${i <= stufe ? 'is-on' : ''}"></i>`).join('')}</span>${esc(m.einfuehrungsaufwand)} <span class="sr-only">(Stufe ${stufe} von 3)</span></span></dd>
          </dl>
          <div class="used-in">
            <h4>Eingesetzt in ${m.anzahlProjekte} von 5 Projekten</h4>
            <div class="chip-row">${m.projekte.map(projekt).filter(Boolean).map(p => `<a class="chip" href="${p.datei}#methoden">${icon(PROJEKT_ICON[p.id])} ${esc(p.kurzname)}</a>`).join('')}</div>
          </div>
        </div>
        <div class="procon">
          <div class="pro"><h4>${icon('plus')} Vorteile</h4><ul>${m.vorteile.map(t => `<li>${icon('plus')}<span>${esc(t)}</span></li>`).join('')}</ul></div>
          <div class="con"><h4>${icon('minus')} Grenzen / Nachteile</h4><ul>${m.grenzen.map(t => `<li>${icon('minus')}<span>${esc(t)}</span></li>`).join('')}</ul></div>
        </div>
      </article>`;
  }

  function renderMethodenwelt() {
    const liste = $('#methoden-liste');
    const leiste = $('#filterbar');
    if (!liste || !leiste) return;
    liste.innerHTML = M.map(methodenAbschnitt).join('') +
      `<div class="empty-state" id="methoden-leer" hidden><p>Keine Methode passt zu dieser Filterkombination.</p><button class="btn btn--outline" type="button" data-reset>Filter zurücksetzen</button></div>`;

    // Filterleiste aufbauen
    const phasenChips = [{ name: '' }].concat(PHASEN).map(ph =>
      `<button class="chip" type="button" data-phase="${esc(ph.name)}" aria-pressed="false">${ph.name ? icon(PHASE_ICON[ph.name]) + ' ' + esc(ph.name) : 'Alle Phasen'}</button>`).join('');
    const selects = FILTER.map(f => `
      <div class="select"><label class="sr-only" for="f-${f.key}">${esc(f.label)}</label>
        <select id="f-${f.key}" data-filter="${f.key}">
          <option value="">${esc(f.label)}: alle</option>
          ${f.werte().map(w => `<option value="${esc(w)}">${esc(f.label)}: ${esc(f.anzeige ? f.anzeige(w) : w)}</option>`).join('')}
        </select></div>`).join('') + `
      <div class="select"><label class="sr-only" for="f-sort">Sortierung</label>
        <select id="f-sort" data-sort>${SORTIERUNG.map(s => `<option value="${s.wert}">Sortierung: ${esc(s.text)}</option>`).join('')}</select></div>`;
    leiste.innerHTML = `
      <div class="container filterbar__inner">
        <div class="filterbar__chips" role="group" aria-label="Projektphase">${phasenChips}</div>
        <button class="btn btn--outline btn--sm filter-toggle" type="button" aria-expanded="false" aria-controls="filter-selects">${icon('filter')} Weitere Filter <span class="filter-count"></span></button>
        <div class="filterbar__selects" id="filter-selects">${selects}</div>
        <div class="filterbar__end">
          <span class="filterbar__count" id="methoden-anzahl" aria-live="polite"></span>
          <button class="btn btn--ghost btn--sm" type="button" data-reset>${icon('neustart')} Zurücksetzen</button>
        </div>
      </div>`;

    // Startwerte aus der Adresse übernehmen (z. B. methodenwelt.html?phase=Planung)
    const params = new URLSearchParams(location.search);
    filterZustand = { phase: params.get('phase') || '', sort: params.get('sort') || 'az' };
    FILTER.forEach(f => { filterZustand[f.key] = params.get(f.key) || ''; });
    if (PHASEN.every(ph => ph.name !== filterZustand.phase)) filterZustand.phase = '';

    $$('[data-phase]', leiste).forEach(b => b.addEventListener('click', () => { filterZustand.phase = b.dataset.phase; wendeFilterAn(true); }));
    $$('[data-filter]', leiste).forEach(s => s.addEventListener('change', () => { filterZustand[s.dataset.filter] = s.value; wendeFilterAn(true); }));
    $('[data-sort]', leiste).addEventListener('change', e => { filterZustand.sort = e.target.value; wendeFilterAn(true); });
    $$('[data-reset]').forEach(b => b.addEventListener('click', () => { setzeFilterZurueck(); wendeFilterAn(true); }));
    const toggle = $('.filter-toggle', leiste);
    toggle.addEventListener('click', () => {
      const offen = !leiste.classList.contains('is-open');
      leiste.classList.toggle('is-open', offen);
      toggle.setAttribute('aria-expanded', String(offen));
    });

    if (FILTER.some(f => filterZustand[f.key]) || filterZustand.sort !== 'az') { leiste.classList.add('is-open'); toggle.setAttribute('aria-expanded', 'true'); }

    // Sprung auf eine ausgefilterte Methode: Filter zurücksetzen und hinscrollen
    window.addEventListener('hashchange', () => zeigeMethodeAusHash(true));
    wendeFilterAn(false);
  }

  function setzeFilterZurueck() {
    filterZustand = { phase: '', sort: filterZustand.sort || 'az' };
    FILTER.forEach(f => { filterZustand[f.key] = ''; });
  }

  function wendeFilterAn(adresseAktualisieren) {
    const liste = $('#methoden-liste');
    const leiste = $('#filterbar');
    if (!liste) return;
    const passt = m => (!filterZustand.phase || m.phase === filterZustand.phase) &&
      FILTER.every(f => !filterZustand[f.key] || f.passt(m, filterZustand[f.key]));

    const sortiert = M.slice().sort((a, b) => {
      if (filterZustand.sort === 'projekte') return b.anzahlProjekte - a.anzahlProjekte || a.name.localeCompare(b.name, 'de');
      if (filterZustand.sort === 'aufwand') return AUFWAND_STUFE[a.einfuehrungsaufwand] - AUFWAND_STUFE[b.einfuehrungsaufwand] || a.name.localeCompare(b.name, 'de');
      return a.name.localeCompare(b.name, 'de');
    });
    let n = 0;
    sortiert.forEach(m => {
      const el = document.getElementById(m.anker);
      liste.insertBefore(el, $('#methoden-leer'));
      el.hidden = !passt(m);
      if (!el.hidden) n++;
    });
    $('#methoden-leer').hidden = n > 0;
    $('#methoden-anzahl').textContent = `${n} von ${M.length} Methoden`;

    // Bedienelemente auf den Zustand setzen
    $$('[data-phase]', leiste).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.phase === filterZustand.phase)));
    $$('[data-filter]', leiste).forEach(s => { s.value = filterZustand[s.dataset.filter] || ''; s.classList.toggle('is-set', !!s.value); });
    $('[data-sort]', leiste).value = filterZustand.sort;
    const aktiv = FILTER.filter(f => filterZustand[f.key]).length + (filterZustand.sort !== 'az' ? 1 : 0);
    $('.filter-count', leiste).textContent = aktiv ? String(aktiv) : '';

    // Filter in der Adresse speichern (teilbare Links)
    if (adresseAktualisieren) {
      const p = new URLSearchParams();
      if (filterZustand.phase) p.set('phase', filterZustand.phase);
      FILTER.forEach(f => { if (filterZustand[f.key]) p.set(f.key, filterZustand[f.key]); });
      if (filterZustand.sort !== 'az') p.set('sort', filterZustand.sort);
      const q = p.toString();
      try { history.replaceState(null, '', location.pathname + (q ? '?' + q : '') + location.hash); } catch (e) { /* file:// in manchen Browsern */ }
    }
  }

  /** Bei Ankern wie #m-17 sicherstellen, dass die Methode sichtbar ist */
  function zeigeMethodeAusHash(scrollen) {
    const id = location.hash.slice(1);
    if (!/^m-\d+$/.test(id)) return;
    const el = document.getElementById(id);
    if (!el) return;
    if (el.hidden) { setzeFilterZurueck(); wendeFilterAn(true); }
    if (scrollen) el.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'start' });
  }


  /* ------------------------------------------------------------------------
     13. Erfahrungsaustausch
     ------------------------------------------------------------------------ */
  function renderErfahrungsaustausch() {
    // Leitfragen aller 17 Methoden, gesammelt nach Projektphase
    fuelle('#leitfragen-phasen', PHASEN.map(ph => {
      const liste = M.filter(m => m.phase === ph.name);
      return `<div class="q-group">
          <div class="q-group__head"><span class="phase-tile__icon">${icon(PHASE_ICON[ph.name])}</span><h3>${esc(ph.name)}</h3><span class="muted small">${liste.length} Leitfragen</span></div>
          <div class="q-list">${liste.map(m => `
            <div class="q-item">
              <blockquote>${esc(m.leitfrage)}</blockquote>
              <div class="q-item__foot">
                <a href="methodenwelt.html#${m.anker}">${kurzHtml(m)} (${esc(m.id)})</a>
                <button class="btn btn--ghost btn--sm" type="button" data-frage="${esc(m.id)}">${icon('frage')} Im Austausch ansprechen</button>
              </div>
            </div>`).join('')}
          </div>
        </div>`;
    }).join(''));

    // Formular: Auswahl der Phasen und Methoden
    fuelle('#interesse-phasen', PHASEN.map(ph => `<label><input type="checkbox" name="phase" value="${esc(ph.name)}"><span>${esc(ph.name)}</span></label>`).join(''));
    fuelle('#interesse-methoden', nachPhase(M).map(m => `<label><input type="checkbox" name="methode" value="${esc(m.id)}"><span>${kurzHtml(m)}</span></label>`).join(''));

    const form = $('#kontakt-form');
    if (!form) return;

    // „Im Austausch ansprechen“: Methode und Phase vorauswählen, Nachricht vorbereiten
    $$('[data-frage]').forEach(b => b.addEventListener('click', () => {
      const m = methode(b.dataset.frage);
      if (!m) return;
      const cbM = $(`input[name="methode"][value="${m.id}"]`, form);
      const cbP = $(`input[name="phase"][value="${m.phase}"]`, form);
      if (cbM) cbM.checked = true;
      if (cbP) cbP.checked = true;
      $('details.more', form).open = true;
      const text = $('#f-nachricht', form);
      const zeile = `Zur Leitfrage „${m.leitfrage}“ (${m.kurzname}): `;
      if (text.value.indexOf(m.leitfrage) === -1) text.value = (text.value ? text.value.trim() + '\n\n' : '') + zeile;
      $('#kontakt').scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'start' });
      setTimeout(() => { text.focus({ preventScroll: true }); text.setSelectionRange(text.value.length, text.value.length); }, REDUCED ? 0 : 500);
    }));

    // Absenden: nur Bestätigung anzeigen – es werden keine Daten verschickt oder gespeichert
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      form.classList.add('is-sent');
      const ok = $('.form-success h3', form);
      if (ok) ok.focus();
    });
    const neu = $('#form-neu', form);
    if (neu) neu.addEventListener('click', () => { form.reset(); form.classList.remove('is-sent'); $('#f-name', form).focus(); });
  }


  /* ------------------------------------------------------------------------
     14. Start
     ------------------------------------------------------------------------ */
  function init() {
    if (!P.length || !M.length) {
      const hinweis = document.createElement('p');
      hinweis.style.cssText = 'background:#FFF1CC;padding:12px 16px;margin:0;text-align:center';
      hinweis.textContent = 'Die Inhalte konnten nicht geladen werden. Bitte prüfen Sie, ob data.js im selben Ordner liegt.';
      document.body.prepend(hinweis);
    }
    renderHeader();
    renderFooter();
    initHeader();
    initSuche();

    if (SEITE === 'startseite') renderStartseite();
    if (SEITE === 'erfolgsprojekte') renderErfolgsprojekte();
    if (SEITE === 'projekt') {
      renderProjektseite();
      initGotthard();
      initTraffic();
      initDreieck();
      initVorherNachher();
      initStrecke();
    }
    if (SEITE === 'methodenwelt') { initFinder(); renderMethodenwelt(); }
    if (SEITE === 'erfahrungsaustausch') renderErfahrungsaustausch();

    initBilder(document);
    initZaehler(document);

    // Anker auf erzeugte Inhalte (z. B. #m-17, #quelle-3) nach dem Aufbau ansteuern
    if (location.hash) {
      if (SEITE === 'methodenwelt') zeigeMethodeAusHash(false);
      const ziel = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (ziel) requestAnimationFrame(() => ziel.scrollIntoView({ block: 'start' }));
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
