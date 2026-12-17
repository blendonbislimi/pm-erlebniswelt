/* ==========================================================================
   PM-Erlebniswelt – data.js
   --------------------------------------------------------------------------
   Zentrale Inhaltsdatei der Website. Alle Seiten lesen Projekte, Methoden,
   Filter, Suche und Querverweise aus dieser Datei. Inhalte bitte nur hier
   ändern, dann sind sie auf allen Seiten gleich.

   Quellen der Inhalte:
   - projekte: die fünf PDF-Fallstudien (Datenstand Dezember 2026)
   - methoden: Excel-Datei „PM-Methoden_Uebersicht.xlsx“, Blatt „PM-Methoden“
     (Zeilen über die ID, z. B. M-17)

   Schreibweisen in Texten:
   - [3] oder [1][10] = Verweis auf die Quelle Nr. 3 bzw. 1 und 10 im
     Quellenverzeichnis der jeweiligen Fallstudie. Auf den Projektseiten
     werden daraus klickbare Verweise auf die Quellenliste.
   - Datumsangaben für den Zeitstrahl: "JJJJ", "JJJJ-MM" oder "JJJJ-MM-TT".

   Wird die Datei per <script src="data.js"> eingebunden, stehen die
   Variablen projekte, methoden, phasen und einstellungen global bereit.
   ========================================================================== */


/* --------------------------------------------------------------------------
   Einstellungen
   -------------------------------------------------------------------------- */
var einstellungen = {
  // YouTube-Videos werden über einen Webserver (http/https) direkt in der
  // Seite abgespielt. Beim Öffnen per Doppelklick (file://) blockiert
  // YouTube die Einbettung meist; dann öffnet ein Klick das Video in einem
  // neuen Tab. Auf true setzen, um die Einbettung auch lokal zu versuchen.
  videosLokalEinbetten: false,

  // Chips unter dem Suchfeld im Header
  beliebteSuchbegriffe: ["Risikomanagement", "Agil", "Hybrid", "Stage-Gate", "Stufenweise Einführung", "Meilensteinplan", "Gotthard"],

  // Leitfragen (Methoden-IDs), die auf der Startseite als Zitat-Karten erscheinen
  startseiteLeitfragen: ["M-29", "M-27", "M-10"]
};


/* --------------------------------------------------------------------------
   Projektphasen (Gliederung für Startseite und Phasenfilter, Abschnitt 8.1)
   -------------------------------------------------------------------------- */
var phasen = [
  { name: "Initiierung",  kurz: "Vorgehen wählen, Freigaben und Beteiligte klären" },
  { name: "Planung",      kurz: "Projekt gliedern, Termine, Ressourcen und Rollen festlegen" },
  { name: "Durchführung", kurz: "Risiken, Änderungen, Berichte und Teams steuern" },
  { name: "Abschluss",    kurz: "Prüfen, abnehmen und in Stufen einführen" }
];


/* --------------------------------------------------------------------------
   Projekte
   --------------------------------------------------------------------------
   Felder je Projekt (Abschnitt 6 und 7 des Auftrags):
   id, datei            interne Kennung und Dateiname der Projektseite
   name, kurzname       voller Name / kurzer Name für Chips und Menüs
   branche, brancheGruppe  Etikett auf Karten / Gruppe für den Branchenfilter
   zeitraum, budget, groesse   Kartenwerte (Abschnitt 6)
   ergebnis             Ergebniszahl der Karte (zählt hoch): vor + zahl + nach, label
   kurzGesagt           ein Satz für den Einstiegsbereich
   ausgangslage         absaetze (Text) und punkte (Titel + Text)
   ziele                Liste nach Zieldimensionen
   bild                 Projektfoto mit Bildnachweis (urheber, lizenz, quelle, quelleUrl)
   kennzahlen           3–4 hochzählende Kennzahlen-Kacheln über dem Steckbrief
   steckbrief           zweispaltige Faktentabelle
   vergleich            Werte für den Projektvergleich (erfolgsprojekte.html#vergleich)
   zeitstrahl           Achse (von/bis), Phasenbänder, Meilensteine, Ereignisse danach
   video                Video-Kachel: videoUrl (YouTube) oder lokaleDatei (video/…)
   sollIst              Soll-Ist-Tabelle; stufe = erreicht | teilweise | nicht-bewertbar | offen
   erfolgsfaktoren, lernen, quellen
   -------------------------------------------------------------------------- */
var projekte = [

  /* ======================================================================
     London 2012 – Olympia-Bau
     Quelle: Fallstudie „London 2012: Olympia-Bau“ (Datenstand 08.12.2026)
     ====================================================================== */
  {
    id: "london",
    datei: "projekt-london-2012.html",
    name: "London 2012 Olympia-Bau",
    kurzname: "London 2012",
    branche: "Infrastruktur & Bau",
    brancheGruppe: "Infrastruktur & Bau",
    zeitraum: "2006–2014",
    budget: "8.099 Mio. £ verfügbar, Endkosten 6.739 Mio. £",
    ergebnis: { vor: "fast ", zahl: 1.2, dezimalen: 1, nach: " Mrd. £", label: "eingespart (gegenüber dem Budget von 2007)" },
    groesse: "öffentliche Behörde (ODA), über 1.600 beauftragte Unternehmen",
    kurzGesagt: "Die Olympic Delivery Authority (ODA) baute im Londoner Stadtteil Stratford den Olympiapark für die Spiele 2012: acht neue Sportstätten, das Olympische Dorf, ein Medienzentrum, Parkanlagen, Brücken, Straßen und Energieinfrastruktur.",

    ausgangslage: {
      absaetze: [
        "Die ODA wurde im April 2006 gegründet. Sie hatte sechs Jahre Zeit, um den Olympiapark zu bauen, einen Verkehrsplan für die Zuschauer zu entwickeln und die Vorschriften zu Werbung und Handel während der Spiele durchzusetzen [1]."
      ],
      punkte: [
        { titel: "Belastetes Gelände", text: "Das Gelände in Stratford war eine vernachlässigte Industriebrache, belastet mit Öl, Teer, Arsen und Blei. Zwei Millionen Tonnen Boden wurden gereinigt, 80 % davon wiederverwendet [1]." },
        { titel: "Unverrückbarer Termin", text: "Die Spiele begannen am 27.07.2012. Dieser Termin ließ sich nicht verschieben [1]." },
        { titel: "Finanzkrise 2007/08", text: "Die Regierung beschloss, Olympisches Dorf und Medienzentrum öffentlich statt überwiegend privat zu finanzieren. Die ODA übernahm dadurch mehr Aufgaben als zunächst vorgesehen [1]." },
        { titel: "Nachnutzung von Anfang an", text: "Dauerhafte Bauten entstanden nur dort, wo sie eine klare Zukunft hatten. Von jedem ausgegebenen Pfund dienten 75 Pence der langfristigen Erneuerung des Gebiets [1]." }
      ]
    },

    ziele: [
      { dimension: "Termin", ziel: "Olympiapark in sechs Jahren bauen; Spielbeginn am 27.07.2012 als fester Termin [1]" },
      { dimension: "Budget", ziel: "Mit den 2007 festgelegten Mitteln auskommen: 8.099 Mio. £ für die ODA (Basisbudget 7.095 Mio. £ plus 1.004 Mio. £ Reserve der Geldgeber) [1]" },
      { dimension: "Umfang", ziel: "Acht neue Sportstätten, Olympisches und Paralympisches Dorf, Medienzentrum, 250 acres Parkanlagen, neue Brücken, Straßen und Energieinfrastruktur [1]" },
      { dimension: "Standards", ziel: "Sechs Schwerpunkte: Design und Barrierefreiheit; Beschäftigung und Qualifizierung; Gleichstellung und Inklusion; Gesundheit, Sicherheit und Schutz; Nachnutzung (Legacy); Nachhaltigkeit [1]" },
      { dimension: "Transparenz", ziel: "Jedes Jahr zehn öffentliche Meilensteine [1]" }
    ],

    bild: {
      datei: "img/london-stadion.jpg",
      alt: "Olympiastadion London 2012",
      motiv: "Olympiastadion London 2012, Außen- oder Luftaufnahme",
      nachweis: { urheber: "", lizenz: "", quelle: "", quelleUrl: "" }
    },

    // Vorher-Nachher-Schieber (Abschnitt 7.2)
    vorherNachher: {
      vorher: {
        datei: "img/london-vorher.jpg",
        alt: "Gelände in Stratford vor dem Bau",
        label: "Vorher: Industriebrache in Stratford (ca. 2007)",
        motiv: "Gelände in Stratford vor dem Bau (ca. 2007)",
        nachweis: { urheber: "", lizenz: "", quelle: "", quelleUrl: "" }
      },
      nachher: {
        datei: "img/london-nachher.jpg",
        alt: "Olympiapark nach der Fertigstellung",
        label: "Nachher: Olympiapark",
        motiv: "Olympiapark nach Fertigstellung, ähnlicher Blickwinkel",
        nachweis: { urheber: "", lizenz: "", quelle: "", quelleUrl: "" }
      }
    },

    kennzahlen: [
      { zahl: 6739, nach: " Mio. £", label: "erwartete Endkosten des ODA-Programms (Nov. 2014)" },
      { vor: "fast ", zahl: 1.2, dezimalen: 1, nach: " Mrd. £", label: "Einsparungen gegenüber dem Budget von 2007" },
      { vor: "über ", zahl: 1600, label: "direkt beauftragte Unternehmen" },
      { vor: "über ", zahl: 86, nach: " Mio.", label: "Arbeitsstunden ohne arbeitsbedingten Todesfall" }
    ],

    steckbrief: [
      { merkmal: "Auftraggeber", inhalt: "Olympic Delivery Authority (ODA), eine Behörde im Auftrag des Ministeriums für Kultur, Medien und Sport (DCMS); Delivery Partner für das Projektmanagement: CLM, ein Konsortium aus CH2M Hill, Laing O'Rourke und Mace (seit September 2006) [1]" },
      { merkmal: "Umfang", inhalt: "Acht neue Sportstätten (u. a. Olympiastadion), Medienzentrum, Olympisches und Paralympisches Dorf, 250 acres Parkanlagen, neue Brücken, Straßen und Energieinfrastruktur, eine neue Sportanlage außerhalb Londons und Verbesserungen an zwei bestehenden [1]" },
      { merkmal: "Organisation", inhalt: "Board aus sieben Mitgliedern; Audit Committee, Commercial Board (Verträge) und Programme Change Board (Änderungswünsche). Über 1.600 Unternehmen direkt beauftragt, über 46.000 Beschäftigte im Park, zu Spitzenzeiten über 12.000 gleichzeitig [1]" },
      { merkmal: "Vorgehen", inhalt: "Klassisch und planbasiert, am ehesten Wasserfall: feste Phasen, fester Umfang, fester Termin, Änderungen nur über ein geregeltes Verfahren (Einordnung der Fallstudie, keine Aussage der ODA)" },
      { merkmal: "Zeitraum", inhalt: "April 2006 bis 2. Dezember 2014; die Arbeiten im Park waren 2012/13 abgeschlossen, der Umbau des Dorfs bis 2014 [1]" },
      { merkmal: "Budget", inhalt: "Gesamtbudget der Spiele (März 2007) 9.325 Mio. £, davon 8.099 Mio. £ für die ODA; erwartete Endkosten des ODA-Programms 6.739 Mio. £ (Nov. 2014) [1]" },
      { merkmal: "Ergebnis", inhalt: "Fast 1,2 Mrd. £ Einsparungen; auf 1 Mrd. £ der verfügbaren Mittel musste die ODA nicht zurückgreifen. Über 86 Mio. Arbeitsstunden ohne arbeitsbedingten Todesfall; aus dem Olympischen Dorf wurde das East Village mit 2.818 Wohnungen [1]" }
    ],

    vergleich: {
      vorgehen: "klassisch, planbasiert (am ehesten Wasserfall)",
      einordnung: "Einordnung der Fallstudie, keine Aussage der ODA",
      einfuehrung: "Testevents ab Sommer 2011; Park nach den Spielen in zwei Stufen geöffnet (2013, Frühjahr 2014)",
      methoden: ["M-19", "M-17", "M-24", "M-02"],
      ergebnis: "Endkosten 6.739 Mio. £ bei 8.099 Mio. £ verfügbaren Mitteln (Budget 2007)"
    },

    zeitstrahl: {
      von: "2006-01", bis: "2015-01",
      phasen: [
        { name: "Aufbau & Budget", von: "2006-04", bis: "2007-11", typ: "planung" },
        { name: "Bau", von: "2007-11", bis: "2011-07-27", typ: "umsetzung" },
        { name: "Testevents", von: "2011-06", bis: "2012-07-27", typ: "test" },
        { name: "Spiele & Nachnutzung", von: "2012-07-27", bis: "2014-12-02", typ: "betrieb" }
      ],
      meilensteine: [
        { datum: "2006-04", anzeige: "04/2006", titel: "Gründung der ODA", text: "Die Olympic Delivery Authority wird gegründet [1]." },
        { datum: "2006-09", anzeige: "09/2006", titel: "Delivery Partner", text: "CLM wird Delivery Partner für das Projektmanagement des Bauprogramms [1]." },
        { datum: "2007-03", anzeige: "03/2007", titel: "Budget der Spiele", text: "Gesamtbudget 9.325 Mio. £, davon 8.099 Mio. £ für die ODA [1]." },
        { datum: "2007-11", anzeige: "11/2007", titel: "Basisbudget genehmigt", text: "ODA-Basisbudget von 7.095 Mio. £, dazu 1.004 Mio. £ Reserve der Geldgeber [1]." },
        { datum: "2008-03", anzeige: "2007/08", titel: "Finanzkrise", text: "Olympisches Dorf und Medienzentrum werden öffentlich finanziert; die ODA übernimmt eine größere Rolle [1]." },
        { datum: "2009-07", anzeige: "07/2009", titel: "Baustart Copper Box", text: "Bau der Copper Box von Juli 2009 bis Mai 2011 [7]." },
        { datum: "2011-02", anzeige: "02/2011", titel: "Erstes Venue fertig", text: "Das Velodrom ist als erstes Venue im Park fertig, laut ODA im Zeit- und Kostenrahmen [9]." },
        { datum: "2011-06-15", anzeige: "Sommer 2011", titel: "Testevents beginnen", text: "Die Anlagen werden vor den Spielen geprüft und nachjustiert [1]." },
        { datum: "2011-07-27", anzeige: "27.07.2011", titel: "Aquatics Centre fertig", text: "Das letzte der sechs großen Venues ist fertig – ein Jahr vor Spielbeginn [8][1]." },
        { datum: "2012-07-27", anzeige: "27.07.2012", titel: "Beginn der Spiele", text: "Fester, unverrückbarer Termin [1]." },
        { datum: "2012-10", anzeige: "10/2012", titel: "Kostenprognose", text: "Erwartete Endkosten des ODA-Programms 6.714 Mio. £; Gesamtpaket der Spiele 8.921 Mio. £ statt 9.298 Mio. £ [4]." },
        { datum: "2013-07", anzeige: "2013", titel: "Park öffnet (Stufe 1)", text: "Der erste Teil des Queen Elizabeth Olympic Park öffnet ein Jahr nach den Spielen [1]." },
        { datum: "2013-10", anzeige: "Herbst 2013", titel: "East Village", text: "Erste Wohnungen im East Village werden übergeben, die Bewohner ziehen ein [1]." },
        { datum: "2014-04", anzeige: "Frühjahr 2014", titel: "Park öffnet (Stufe 2)", text: "Der Rest des Parks wird geöffnet [1]." },
        { datum: "2014-08", anzeige: "08/2014", titel: "Verkauf des Dorfs", text: "Der Verkauf des Dorfs an das Konsortium QDD ist abgeschlossen [1]." },
        { datum: "2014-12-02", anzeige: "02.12.2014", titel: "Auflösung der ODA", text: "Die Restpflichten gehen an das DCMS über [1]." }
      ],
      hinweis: "Phasenbänder schematisch, an den Daten der Fallstudie ausgerichtet."
    },

    video: {
      titel: "London 2012 Olympic Stadium",
      beschreibung: "Zeitrafferfilm der ODA vom Bau des Olympiastadions",
      dauer: "1:44",
      quelle: "Olympic Delivery Authority, YouTube-Kanal @London2012ODA",
      videoUrl: "https://www.youtube.com/watch?v=ZyXX7YCwCEo",
      lokaleDatei: ""
    },

    sollIst: {
      hinweis: "Die Fallstudie enthält keine fertige Soll-Ist-Tabelle. Die Tabelle stellt ihre Angaben gegenüber; die Bewertung ist eine Einordnung der Projektgruppe.",
      zeilen: [
        { kriterium: "Termin", soll: "Spielbeginn am 27.07.2012 (fester Termin)", ist: "Aquatics Centre als letztes der sechs großen Venues am 27.07.2011 fertig, Testevents ab Sommer 2011 [8][1]", bewertung: "erreicht", stufe: "erreicht" },
        { kriterium: "Kosten ODA", soll: "8.099 Mio. £ verfügbare Mittel (Budget März 2007)", ist: "6.739 Mio. £ erwartete Endkosten (Nov. 2014); Nettoausgaben bei Auflösung 6.711,7 Mio. £ [1]", bewertung: "erreicht (gegenüber dem Budget von 2007)", stufe: "erreicht" },
        { kriterium: "Gesamtpaket der Spiele", soll: "9.298 Mio. £ (Budget, Stand Okt. 2012)", ist: "Prognose 8.921 Mio. £ (Okt. 2012) [4]", bewertung: "erreicht (Prognose)", stufe: "erreicht" },
        { kriterium: "Arbeitssicherheit", soll: "Eigener Health and Safety Standard [1]", ist: "Über 86 Mio. Arbeitsstunden ohne arbeitsbedingten Todesfall [1]", bewertung: "erreicht", stufe: "erreicht" },
        { kriterium: "Nachnutzung", soll: "Dauerhafte Bauten nur mit klarer Zukunft [1]", ist: "East Village mit 2.818 Wohnungen; drei Millionen Parkbesucher innerhalb von zwei Jahren nach den Spielen [1]", bewertung: "erreicht", stufe: "erreicht" },
        { kriterium: "Arbeitsplätze im Park", soll: "Über 20.000 Arbeitsplätze bis 2019, davon 7.500 durch „Here East“ [1]", ist: "In den ausgewerteten Quellen kein Endstand", bewertung: "nicht bewertbar", stufe: "nicht-bewertbar" }
      ],
      fazit: "„Unter Budget“ bezieht sich auf das 2007 festgelegte Budget; Zahlen aus der Bewerbungsphase lagen in den ausgewerteten Quellen nicht vor. Die erwarteten Endkosten schwankten je nach Berichtsdatum: 6.856 Mio. £ (Dez. 2011), 6.714 Mio. £ (Okt. 2012), 6.711 Mio. £ (März 2013) und 6.739 Mio. £ (Nov. 2014, inklusive Restverbindlichkeiten) [3][4][5][1]. Außerhalb des Bauprogramms stiegen die Kosten für die Sicherheit der Venues bis Dezember 2011 um 271 Mio. £ [3]. Und wegen der Finanzkrise 2007/08 musste die öffentliche Hand Dorf und Medienzentrum finanzieren [1]."
    },

    erfolgsfaktorenIntro: "Die Einsparungen entstanden laut ODA vor allem durch Änderungen zur Kostensenkung (Value Engineering), wirksames Risikomanagement, Beschaffung, niedrigere Inflation, effiziente Abwicklung, schnellen Vertragsabschluss und Rückerstattung der Mehrwertsteuer [1].",
    erfolgsfaktoren: [
      { titel: "Delivery Partner mit Anreiz", text: "Die ODA holte Fachleute mit Erfahrung aus Großprojekten und CLM als Delivery Partner für das Projektmanagement. CLM wurde dazu angereizt, Einsparungen zu erzielen [1]." },
      { titel: "Klare Gremien", text: "Board aus sieben Mitgliedern, Audit Committee für Risiko, Finanzen und Sicherheit, Commercial Board für Verträge, Programme Change Board für Änderungswünsche [1]." },
      { titel: "Drei Verteidigungslinien", text: "Die Linienführung steuerte Risiken im Alltag, die Planungsabteilung überwachte, die interne Revision prüfte unabhängig [1]." },
      { titel: "Öffentliche Meilensteine", text: "Jedes Jahr veröffentlichte die ODA zehn Meilensteine [1]." },
      { titel: "Offene Vergabe", text: "Über die Plattform „Compete For“ hatten Unternehmen jeder Größe Zugang zu Aufträgen; fast ein Drittel ging an kleine und mittlere Unternehmen [1]." },
      { titel: "Wissen gesichert", text: "Die „Learning Legacy“-Website riefen über 100.000 Nutzer ab, ein Drittel davon außerhalb Großbritanniens [1]." }
    ],

    lernen: [
      "Holen Sie sich für große Vorhaben einen erfahrenen Steuerungspartner und koppeln Sie seine Vergütung an Einsparungen.",
      "Lassen Sie Änderungswünsche über ein festes Gremium laufen, das die Wirkung auf Kosten und Termine sieht.",
      "Führen Sie die Reserve getrennt vom Basisbudget – London plante 7.095 Mio. £ plus 1.004 Mio. £ Reserve.",
      "Machen Sie den Fortschritt mit wenigen, festen Meilensteinen pro Jahr sichtbar.",
      "Testen Sie unter Echtbedingungen, bevor es ernst wird – wie mit den Testevents ab Sommer 2011."
    ],

    quellenHinweis: "Datenstand der Fallstudie: 8. Dezember 2026. Berücksichtigt wurden Veröffentlichungen von Behörden, Parlament, Rechnungshof und öffentlichen Einrichtungen; [8] gibt eine ODA-Pressemitteilung auf einer Drittseite wieder.",
    quellen: [
      { nr: 1, text: "Olympic Delivery Authority: Final Report and Accounts for the period from 1 April to 2 December 2014 (HC 1098), 12.03.2015.", url: "https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/412429/ODA_AR_2014_-_Web_PDF.pdf" },
      { nr: 2, text: "National Audit Office: The London 2012 Olympic Games and Paralympic Games: Post-Games Review (HC 794, 2012–13).", url: "https://www.nao.org.uk/reports/the-london-2012-olympic-games-and-paralympic-games-post-games-review/" },
      { nr: 3, text: "National Audit Office: Bericht zum Stand der Vorbereitungen der Spiele, Dezember 2011 (PDF).", url: "https://www.nao.org.uk/wp-content/uploads/2011/12/10121596.pdf" },
      { nr: 4, text: "Government Olympic Executive/DCMS: Pressemitteilung „London 2012 forecast to come in nearly £400 million under budget“, Oktober 2012.", url: "https://www.gov.uk/government/news/london-2012-forecast-to-come-in-nearly-400-million-under-budget" },
      { nr: 5, text: "ODA: Pressemitteilung „ODA reports on 2012 and task ahead in final year“ (Annual Report and Accounts 2012–13).", url: "https://www.gov.uk/government/news/oda-sets-out-task-ahead-in-final-year" },
      { nr: 6, text: "ODA: Venue Factfile „Standards“ (Kosten der Anlagen).", url: "https://assets.publishing.service.gov.uk/media/5a7a529ce5274a34770e5d7e/ODA_Venue_Factfile_Standards.pdf" },
      { nr: 7, text: "ODA: Venue Factfile „Olympic Park venues“.", url: "https://assets.publishing.service.gov.uk/media/5a7af988e5274a319e77c12f/ODA_Venue_Factfile_Olympic_Park_venues.pdf" },
      { nr: 8, text: "ODA: Pressemitteilung „Aquatics Centre unveiled“, 27.07.2011 (Wiedergabe auf olympics.ie, Drittseite).", url: "https://olympics.ie/?p=4053" },
      { nr: 9, text: "ODA: Update für die London Assembly (Appendix 1a), london.gov.uk.", url: "https://www.london.gov.uk/about-us/londonassembly/meetings/documents/s5857/Appendix%201a%20-%20ODA%20Update.pdf" },
      { nr: 10, text: "London Legacy Development Corporation: Pressemitteilung „Queen Elizabeth Olympic Park hosts major Olympic event“, 20.11.2026.", url: "https://www.queenelizabetholympicpark.co.uk/node/4144" },
      { nr: 11, text: "LLDC: Corporate Performance Januar bis März 2026 (Q4 2025/26).", url: "https://www.queenelizabetholympicpark.co.uk/sites/default/files/attachments/Q4%20202526%20%28January%20to%20March%202026.pdf" },
      { nr: 12, text: "LLDC: Corporate Report April bis Juni 2026 (Q1 2026/27), GLA-Unterlagen.", url: "https://gla.moderngov.co.uk/documents/s123611/Appendix%203%20-%20LLDC_Corporate%20Report_Q1_APR_JUN_2026_FINAL.pdf" },
      { nr: 13, text: "LLDC: Press Pack Queen Elizabeth Olympic Park, März 2025.", url: "https://queenelizabetholympicpark.co.uk/sites/default/files/attachments/Queen%20Elizabeth%20Olympic%20Park%20Press%20Pack%20March%2025.pdf" },
      { nr: 14, text: "LLDC: Protokoll der Board-Sitzung vom 10.06.2026.", url: "https://www.london.gov.uk/moderngovlldc/documents/g6494/Printed%20minutes%20Wednesday%2010-Jun-2026%2014.00%20Board%20of%20the%20London%20Legacy%20Development%20Corporation.pdf?T=1" },
      { nr: 15, text: "ODA: Annual Report and Accounts 2013–14 (Hinweis auf die Learning-Legacy-Website).", url: "https://www.gov.uk/government/publications/olympic-delivery-authority-annual-report-and-accounts-2013-2014" }
    ]
  },


  /* ======================================================================
     Otto.de – Responsive Design
     Quelle: Fallstudie „Umstellung von otto.de auf Responsive Design“
     (Die Fallstudie nennt ihre Quellen nur gesammelt am Ende.)
     ====================================================================== */
  {
    id: "otto",
    datei: "projekt-otto.html",
    name: "Otto.de Responsive Design",
    kurzname: "Otto.de",
    branche: "Handel & E-Commerce",
    brancheGruppe: "Handel & E-Commerce",
    zeitraum: "2013–2015",
    budget: "ca. 15 Mio. € (laut Fallstudie)",
    ergebnis: { vor: "knapp ", zahl: 50, nach: " %", label: "der Besuche mobil (2015)" },
    groesse: "Konzern, rund 350 Mitarbeitende im Projektumfeld, 13 Teams",
    kurzGesagt: "OTTO hat 2014/15 seinen kompletten Onlineshop so umgebaut, dass er sich automatisch an jedes Endgerät anpasst.",

    ausgangslage: {
      absaetze: [
        "Bis Anfang 2015 betrieb OTTO zwei getrennte Plattformen: den Desktop-Shop (seit Oktober 2013 auf der selbst entwickelten Software aus dem Projekt LHOTSE) und eine eigene Mobile-Variante, die seit 2000 im Einsatz war. Daraus entstanden Probleme, die OTTO im Interview mit der GPM-Fachzeitschrift selbst benennt:"
      ],
      punkte: [
        { titel: "Keine Synchronisation", text: "Warenkorb und Merkzettel wurden zwischen Desktop und Mobile nicht abgeglichen – mit nachweisbaren Kaufabbrüchen als Folge." },
        { titel: "Doppelte Entwicklung", text: "13 Teams arbeiteten am Desktop-Shop, nur ein Team an Mobile. Jede Funktion musste im Grunde zweimal gebaut werden." },
        { titel: "SEO-Nachteil", text: "Suchmaschinen konnten die beiden Indizes nicht miteinander verknüpfen." },
        { titel: "Markt", text: "Im Weihnachtsgeschäft 2014 kamen bis zu 40 % der Besucher über Smartphone und Tablet; sie erzielten rund 25 % des Umsatzes. Die Otto Group wollte bis 2016 mehr als die Hälfte des Online-Umsatzes mobil abwickeln." }
      ],
      nachsatz: "Wichtig für das Projektmanagement: Das Vorprojekt LHOTSE (Neuentwicklung von otto.de, Start 2011, über 100 Personen, Scrum und XP, Go-live am 24.10.2013 – drei Monate vor Plan) hatte die technische Grundlage und die agile Kultur geschaffen."
    },

    ziele: [
      { dimension: "Kunde", ziel: "Einheitliches Einkaufserlebnis auf allen Geräten („Everywhere Commerce“); Warenkorb, Merkzettel und Kundenkonto geräteübergreifend" },
      { dimension: "Technik", ziel: "Eine Codebasis (HTML5, CSS3, JavaScript) statt zwei Plattformen; hohe Ladegeschwindigkeit auch im Mobilfunknetz" },
      { dimension: "Organisation", ziel: "Unternehmen befähigen, „mobile first“ zu denken – auch in Vertrieb, Marketing, Einkauf und Content-Produktion" },
      { dimension: "Wirtschaft", ziel: "Steigender mobiler Umsatzanteil, weniger Kaufabbrüche, keine doppelten Entwicklungsaufwände mehr" }
    ],

    bild: {
      datei: "img/otto.svg",
      alt: "Illustration: derselbe Onlineshop auf Laptop, Tablet und Smartphone",
      motiv: "Derselbe Shop auf Laptop, Tablet und Smartphone (Illustration)",
      nachweis: { urheber: "Eigene Illustration der Projektgruppe", lizenz: "", quelle: "ohne Markenlogos", quelleUrl: "" }
    },

    kennzahlen: [
      { zahl: 13, label: "Teams arbeiteten parallel" },
      { vor: "rund ", zahl: 350, label: "Mitarbeitende im Projektumfeld" },
      { vor: "knapp ", zahl: 50, nach: " %", label: "der Visits mobil (2015)" },
      { zahl: 35, nach: " %", label: "Umsatzanteil mobil (2015)" }
    ],

    steckbrief: [
      { merkmal: "Unternehmen", inhalt: "OTTO GmbH & Co KG (Hamburg), Einzelgesellschaft der Otto Group; Online-Anteil am Umsatz über 85 % (2015)" },
      { merkmal: "Umfang", inhalt: "„Responsive Design“: ein Shop (eine Codebasis) für Desktop, Tablet und Smartphone statt getrennter Desktop- und Mobile-Plattform; ca. 2,2 Mio. Artikelpositionen, rund 6.000 Marken, 120 Spezialkataloge" },
      { merkmal: "Organisation", inhalt: "13 Teams parallel, Umfeld von rund 350 Mitarbeitenden; Projektleitung Jens Hibbeler, Programm-Management Inke Sterzik" },
      { merkmal: "Vorgehen", inhalt: "Hybrid: klassische Steuerung auf Programmebene, agile Umsetzung (Sprints, MVPs) in den Teams" },
      { merkmal: "Zeitraum", inhalt: "Discovery Ende 2013 → Umsetzung 2014 → A/B-Test Jan. 2015 → offizieller Launch 09.04.2015 → Abschluss 2015" },
      { merkmal: "Budget", inhalt: "ca. 15 Mio. € („Millionenprojekt“)" },
      { merkmal: "Ergebnis", inhalt: "Launch 2015; knapp 50 % der Visits und 35 % des Umsatzes mobil (2015); Auszeichnung beim Deutschen Project Excellence Award 2016 (GPM)" }
    ],

    vergleich: {
      vorgehen: "hybrid: klassische Programmsteuerung, agile Teams",
      einordnung: "",
      einfuehrung: "A/B-Test ab Jan. 2015 für einen Teil der Besucher, offizieller Launch am 09.04.2015",
      methoden: ["M-29", "M-26", "M-27", "M-17"],
      ergebnis: "knapp 50 % der Besuche und 35 % des Umsatzes mobil (2015)"
    },

    zeitstrahl: {
      von: "2011-01", bis: "2017-01",
      phasen: [
        { name: "Vorprojekt LHOTSE", von: "2011-01", bis: "2013-10-24", typ: "vorprojekt" },
        { name: "Discovery", von: "2013-10-24", bis: "2014-01", typ: "planung" },
        { name: "Agile Umsetzung", von: "2014-01", bis: "2015-01", typ: "umsetzung" },
        { name: "Rollout", von: "2015-01", bis: "2015-04-09", typ: "test" },
        { name: "Abschluss & Bewertung", von: "2015-04-09", bis: "2016-10-18", typ: "betrieb" }
      ],
      meilensteine: [
        { datum: "2011-01", anzeige: "2011", titel: "Start LHOTSE", text: "Neubau von otto.de mit Scrum und XP, über 100 Personen." },
        { datum: "2013-10-24", anzeige: "24.10.2013", titel: "LHOTSE live", text: "Go-live drei Monate vor Plan – die technische Grundlage für das Responsive-Projekt." },
        { datum: "2013-11-19", anzeige: "19.11.2013", titel: "Proof of Concept", text: "Ein Prototyp ohne Backend zeigt: Ein Shop dieser Größe lässt sich mit einer Codebasis für alle Geräte umsetzen. Offen: Performance, Bildoptimierung, SEO." },
        { datum: "2014-01", anzeige: "2014", titel: "Kick-off und Risiko-Gate", text: "Ziele, Meilensteine und Ressourcenplanung gemeinsam erarbeitet; Zeit und Budget fix, Umfang variabel. Der erste Meilenstein ist ein Risiko-Gate." },
        { datum: "2015-01", anzeige: "Jan. 2015", titel: "A/B-Test", text: "Nur ein Teil der Besucher sieht die responsive Version." },
        { datum: "2015-04-09", anzeige: "09.04.2015", titel: "Offizieller Launch", text: "OTTO verkündet den Launch per Pressemitteilung." },
        { datum: "2015-10", anzeige: "2015", titel: "Projektabschluss", text: "Projekt laut OTTO 2015 abgeschlossen; knapp 50 % der Visits kommen mobil." },
        { datum: "2016-10-18", anzeige: "18.10.2016", titel: "Auszeichnung", text: "Deutscher Project Excellence Award der GPM für „die intelligente Gestaltung hybrider Projektmanagementmethoden“." }
      ],
      hinweis: "Phasenbänder schematisch, an den Daten der Fallstudie ausgerichtet. Eine genaue Projektlaufzeit in Monaten hat OTTO nicht veröffentlicht."
    },

    video: null,

    sollIst: {
      hinweis: "Soll-Ist-Vergleich aus der Fallstudie. Vorab: OTTO hat kein konkretes Plan-Enddatum veröffentlicht; der Vergleich stützt sich auf die öffentlich genannten Ziele und Ergebnisse.",
      zeilen: [
        { kriterium: "Einheitliche UX auf allen Geräten", soll: "Ein responsiver Shop für Desktop, Tablet, Smartphone", ist: "Seit April 2015 live; passt Layout und Funktionen ans Gerät an", bewertung: "erreicht", stufe: "erreicht" },
        { kriterium: "Geräteübergreifende Funktionen", soll: "Warenkorb, Merkzettel, Konto synchron", ist: "Umgesetzt, auch in den OTTO-Apps für iPhone und Android", bewertung: "erreicht", stufe: "erreicht" },
        { kriterium: "Eine Plattform statt zwei", soll: "Doppelentwicklung beenden", ist: "Eine Codebasis; alle Teams entwickeln „mobile first“", bewertung: "erreicht", stufe: "erreicht" },
        { kriterium: "Zeit", soll: "Fix definiert", ist: "Abschluss 2015 (laut OTTO); keine öffentlich gemeldete Verzögerung", bewertung: "teilweise (nicht beziffert)", stufe: "teilweise" },
        { kriterium: "Budget", soll: "Fix definiert, ca. 15 Mio. €", ist: "ca. 15 Mio. €; keine Überschreitung bekannt", bewertung: "erreicht", stufe: "erreicht" },
        { kriterium: "Umfang", soll: "Variabel (MVP-Logik)", ist: "Kernfunktionen vollständig responsive; Feinschliff nach A/B-Test („Kinderkrankheiten“)", bewertung: "erreicht", stufe: "erreicht" },
        { kriterium: "Mobile Nutzung", soll: "Weihnachten 2014: bis 40 % Visits, rund 25 % Umsatz", ist: "2015: knapp 50 % Visits, 35 % Umsatz mobil", bewertung: "erreicht", stufe: "erreicht" },
        { kriterium: "Mobilumsatz über 50 % bis 2016", soll: "Ziel der Otto Group (konzernweit)", ist: "35 % bei OTTO.de in 2015", bewertung: "teilweise", stufe: "teilweise" },
        { kriterium: "Kaufabbrüche", soll: "Reduzieren", ist: "Laut Projektleitung weniger Abbrüche (ohne Zahlen)", bewertung: "erreicht", stufe: "erreicht" },
        { kriterium: "Wirtschaftliches Umfeld", soll: "GJ 2015/16: rund 5 % Umsatzwachstum geplant", ist: "Rund 10 % erreicht; Responsive als Teil der Plattform-Weiterentwicklung genannt (nicht alleinige Ursache)", bewertung: "erreicht", stufe: "erreicht" }
      ],
      fazit: "OTTO hat kein konkretes Plan-Enddatum veröffentlicht. Ob der Termin exakt eingehalten wurde, lässt sich deshalb nicht beziffern – durch die Logik „Zeit und Budget fix, Umfang variabel“ war das Projekt aber so gebaut, dass im Zweifel der Umfang nachgibt, nicht der Termin. Das Konzernziel, bis 2016 mehr als die Hälfte des Online-Umsatzes mobil abzuwickeln, war bei OTTO.de 2015 mit 35 % noch nicht erreicht. Weniger Kaufabbrüche nennt die Projektleitung ohne Zahlen."
    },

    erfolgsfaktoren: [
      { titel: "Vorarbeit LHOTSE", text: "Eigene Software, Continuous Delivery und agile Erfahrung waren schon vorhanden – Responsive war „nur“ der nächste Schritt." },
      { titel: "Methode passt zur Aufgabe", text: "Agil für Unsicherheit (Design, Technik), klassisch für Gesamtrisiken und Überblick." },
      { titel: "Risiken zuerst", text: "Risiko-Gate als erster Meilenstein plus „Show-Stopper first“ in den Sprints." },
      { titel: "Transparenz", text: "Sprint-Demos schufen Vertrauen – „keine bösen Überraschungen“ für das Management." },
      { titel: "Ziele regelmäßig prüfen", text: "Laut Projektleitung wäre das Festhalten an falschen Zielen „katastrophal“ gewesen." },
      { titel: "Kulturwandel", text: "Schulung der Desktop-Teams auf mobiles Denken; Fehler erlaubt, Lernen als Teil des Prozesses." },
      { titel: "Bereichsübergreifend", text: "Auch Bildmotive, Teaser-Texte und Prozesse in Vertrieb, Marketing und Einkauf wurden angepasst." }
    ],

    lernen: [
      "Wählen Sie die Methode nach der Aufgabe: agil, wo experimentiert werden muss, klassisch, wo Gesamtsteuerung und Überblick gebraucht werden.",
      "Legen Sie Zeit und Budget fest und steuern Sie den Umfang über MVPs und Priorisierung.",
      "Stellen Sie ein Risiko-Gate an den Anfang und arbeiten Sie die riskantesten Aufgaben zuerst ab.",
      "Passen Sie Standardrollen an Ihr Projekt an, wenn die fachliche Breite es verlangt – bei OTTO eine Triade statt Product Owner und Scrum Master.",
      "Zeigen Sie Ergebnisse regelmäßig in Sprint-Demos, damit das Management ohne Überraschungen entscheiden kann."
    ],

    quellenHinweis: "Abbildungen der Fallstudie sind eigene Darstellungen auf Basis der genannten Quellen. Eine genaue Projektlaufzeit in Monaten wurde von OTTO nicht veröffentlicht.",
    quellen: [
      { nr: 1, text: "OTTO (09.04.2015): Pressemitteilung „Komfortabler shoppen mit Smartphone, Tablet und PC – OTTOs Onlineshop passt sich jetzt überall perfekt an“.", url: "https://www.otto.de/unternehmen/uploads/documents/PM_convenient-shopping_ENG.pdf" },
      { nr: 2, text: "OTTO (2015): Pressemitteilung „OTTO wächst fünftes Jahr in Folge profitabel“ (GJ 2014/15).", url: "https://www.otto.de/unternehmen/de/news-presse/otto-waechst-fuenftes-jahr-in-folge-profitabel" },
      { nr: 3, text: "OTTO (16.06.2015): Pressemitteilung „20 Jahre otto.de“.", url: "https://www.otto.de/unternehmen/de/presse/20-jahre-otto-de" },
      { nr: 4, text: "OTTO (2015): Pressemitteilung „50 Prozent aller Shop-Besuche kommen über Mobile – jetzt neues Smartwatch-Widget und lernende App“.", url: "https://www.otto.de/unternehmen/en/press/" },
      { nr: 5, text: "OTTO (21.03.2016): Pressemitteilung „OTTO steigert Umsatz um rund zehn Prozent bei überproportionaler Ergebnisentwicklung“.", url: "https://www.otto.de/unternehmen/en/press/" },
      { nr: 6, text: "OTTO Tech-Blog (19.11.2013): „Responsive Webdesign“ (Bericht zum Proof of Concept).", url: "https://www.otto.de/jobs/technology/techblog/artikel/responsive-webdesign_2013-11-19.php" },
      { nr: 7, text: "OTTO Tech-Blog (09.12.2013): „Successful mountaineering – reaching the summit of LHOTSE with agile software development“.", url: "https://www.otto.de/jobs/en/technology/techblog/" },
      { nr: 8, text: "OTTO Tech-Blog (25.02.2018): „Wir holen uns den Pokal!“ (Responsive-Design-Projekt, 2015 abgeschlossen, hybrider Ansatz).", url: "https://dev.otto.de/2018/02/25/wir-holen-uns-den-pokal/" },
      { nr: 9, text: "OTTO Tech-Blog: „Scaling Agile at OTTO“.", url: "https://www.otto.de/jobs/technology/techblog/artikel/scaling-agile-at-otto.php" },
      { nr: 10, text: "Thoughtworks: Kundenreferenz mit Zitat Oliver Wegner, Leiter technisches Produktmanagement OTTO.", url: "https://www.thoughtworks.com/de-de/clients/otto" },
      { nr: 11, text: "Steeger, O. (2017): „Agil mit 350 Mitarbeitern im Team“ – Interview mit Jens Hibbeler und Inke Sterzik (OTTO). In: projektMANAGEMENT aktuell 2/2017, S. 3–14.", url: "https://www.gpm-ipma.de/fileadmin/user_upload/Wissen/Awards/artikel-pmaktuell-otto-2016.pdf" },
      { nr: 12, text: "GPM (2016): „Fünf auf einen Streich“ – Deutscher Project Excellence Award 2016. In: projektMANAGEMENT aktuell 5/2016.", url: "https://www.gpm-ipma.de/fileadmin/user_upload/Wissen/Awards/artikel-pmaktuell-projektteams-mit-spitzenleistung-5-16-S6.pdf" },
      { nr: 13, text: "GPM (2016): „Schaufenster exzellenter Projekte: Deutscher Project Excellence Award 2016 …“.", url: "https://www.gpm-ipma.de/ueber-die-gpm/aktuelles/" },
      { nr: 14, text: "etailment (15.01.2015): „Otto läutet Wechsel auf Responsive Design ein“ (A/B-Test).", url: "https://etailment.de/magazin/otto-laeutet-wechsel-auf-responsive-design-ein" },
      { nr: 15, text: "CIO.de: „Otto setzt voll auf Smartphones und Tablets“ (Mobil-Ziel 2016 der Otto Group).", url: "https://www.cio.de/article/3675545/" },
      { nr: 16, text: "produktbezogen.de (Wolf Brüning, UX OTTO): „Design Systems 101 – Teil 2“ (Responsive Pattern Library 2014–2016).", url: "https://produktbezogen.de/" }
    ]
  },


  /* ======================================================================
     Tram Straßburg–Kehl (Tramlinie D)
     Quelle: Fallstudie „Tramlinie D Straßburg–Kehl“ (Datenstand 04.12.2026)
     ====================================================================== */
  {
    id: "kehl",
    datei: "projekt-kehl.html",
    name: "Tram Straßburg–Kehl",
    kurzname: "Tram Straßburg–Kehl",
    branche: "Infrastruktur & Bau (Verkehr)",
    brancheGruppe: "Infrastruktur & Bau",
    zeitraum: "2014–2018",
    budget: "96,62 Mio. € bis Kehl Bahnhof",
    ergebnis: { vor: "nahezu ", zahl: 4, nach: " Mio.", label: "Fahrten (2024)" },
    groesse: "zwei Kommunen (Eurométropole Straßburg, Stadt Kehl)",
    kurzGesagt: "Seit dem 29. April 2017 verbindet die Straßburger Tramlinie D die Innenstadt mit dem Kehler Bahnhof, seit dem 23. November 2018 fährt sie bis zum Kehler Rathaus.",

    ausgangslage: {
      absaetze: [
        "Zwischen Straßburg und Kehl fuhr seit 1958 die grenzüberschreitende Buslinie 21; zuletzt beförderte sie bis zu 5.000 Fahrgäste am Tag [9]. Die Tram sollte beide Städte ohne Umsteigen verbinden und den Bus ersetzen."
      ],
      punkte: [
        { titel: "Schneller ins Zentrum", text: "Nach der Planung der Eurométropole spart die Tram ab dem Kehler Bahnhof etwa 12 Minuten gegenüber dem Bus bis ins Straßburger Zentrum [16]." },
        { titel: "Stadtentwicklung", text: "Die Strecke erschließt die Entwicklungsgebiete des Projekts „Deux-Rives“; entlang der Gesamtstrecke werden rund 26.000 Einwohner bedient [1][14]." },
        { titel: "Gemeinsam vorbereitet", text: "Das Projekt entstand nach rund drei Jahren gemeinsamer Studien, wurde 2014 gestartet und gilt als Leitprojekt des Eurodistrikts Strasbourg-Ortenau [14][15]." },
        { titel: "Zwei Rechtssysteme", text: "Bis zur Fahrt über den Rhein waren fünf Verträge samt einem Nachtrag sowie Baurecht und Betriebsgenehmigungen auf beiden Seiten nötig: deutsche Planfeststellung und französische Gemeinnützigkeitserklärung [9]." }
      ]
    },

    ziele: [
      { dimension: "Verbindung", ziel: "Straßburg und Kehl ohne Umsteigen verbinden und die Buslinie 21 ersetzen [9]" },
      { dimension: "Reisezeit", ziel: "Etwa 12 Minuten schneller als der Bus vom Kehler Bahnhof bis ins Straßburger Zentrum (Planung der Eurométropole) [16]" },
      { dimension: "Stadtentwicklung", ziel: "Entwicklungsgebiete „Deux-Rives“ erschließen; rund 26.000 Einwohner entlang der Gesamtstrecke [1][14]" },
      { dimension: "Nachfrage", ziel: "Prognose: 2,5 Mio. Fahrgäste für 2020 [11]" },
      { dimension: "Genehmigung", ziel: "Baurecht und Betriebsgenehmigungen in zwei Ländern [9]" }
    ],

    bild: {
      datei: "img/kehl-bruecke.jpg",
      alt: "Tram auf der Beatus-Rhenanus-Brücke über den Rhein",
      motiv: "Tram auf der Beatus-Rhenanus-Brücke über den Rhein",
      nachweis: { urheber: "", lizenz: "", quelle: "", quelleUrl: "" }
    },

    kennzahlen: [
      { zahl: 96.62, dezimalen: 2, nach: " Mio. €", label: "Kosten bis Kehl Bahnhof (netto)" },
      { zahl: 290, nach: " m", label: "Länge der Beatus-Rhenanus-Brücke" },
      { vor: "nahezu ", zahl: 4, nach: " Mio.", label: "Fahrten im Jahr 2024" },
      { vor: "rund ", zahl: 110000, label: "Fahrgäste beim Tramfest am Eröffnungswochenende" }
    ],

    steckbrief: [
      { merkmal: "Auftraggeber", inhalt: "Eurométropole de Strasbourg und Stadt Kehl; Betrieb durch die CTS (Compagnie des Transports Strasbourgeois), Betriebsleitung auf deutscher Seite: Technische Dienste Kehl (TDK) [9][8]" },
      { merkmal: "Umfang", inhalt: "Abschnitt 1: Aristide Briand – Kehl Bahnhof, 2,7 km [1][5]. Abschnitt 2: Kehl Bahnhof – Kehl Rathaus mit zwei Haltestellen; die Quellen nennen 1,1 km [6] bzw. 1,2 km [1]. Beatus-Rhenanus-Brücke: 290 m lang, 16 m breit, 3.000 t [5]" },
      { merkmal: "Organisation", inhalt: "Zwei Kommunen in zwei Ländern; fünf Verträge samt einem Nachtrag; deutsche Planfeststellung und französische Gemeinnützigkeitserklärung [9]" },
      { merkmal: "Vorgehen", inhalt: "Klassisch, Phase für Phase: Studien, Finanzierung, Bau, Tests, Inbetriebnahme (aus dem Ablauf abgeleitet – Einordnung der Projektgruppe)" },
      { merkmal: "Zeitraum", inhalt: "Baubeginn 2014; Betrieb bis Kehl Bahnhof seit 29.04.2017, bis Kehl Rathaus seit 23.11.2018 [1][6]" },
      { merkmal: "Budget", inhalt: "96,62 Mio. € netto bis Kehl Bahnhof, davon Eurométropole 70,40 Mio. € und Stadt Kehl 26,22 Mio. € [1]; Rheinbrücke 24,9 Mio. €, je zur Hälfte [5]; Bauvergabe zweiter Abschnitt 16,6 Mio. € [9]" },
      { merkmal: "Ergebnis", inhalt: "Nahezu 4 Mio. Fahrten im Jahr 2024 (Angabe der Eurométropole) [2]; die Prognose von 2,5 Mio. Fahrgästen für 2020 wurde laut Land Baden-Württemberg übertroffen [11]" }
    ],

    vergleich: {
      vorgehen: "klassisch, Phase für Phase",
      einordnung: "aus dem Ablauf abgeleitet (Einordnung der Projektgruppe)",
      einfuehrung: "Testfahrten und Belastungstests, dann zwei Stufen: Kehl Bahnhof (2017), Kehl Rathaus (2018)",
      methoden: ["M-30", "M-01", "M-04", "M-10"],
      ergebnis: "nahezu 4 Mio. Fahrten (2024); Prognose von 2,5 Mio. für 2020 übertroffen"
    },

    zeitstrahl: {
      von: "2013-06", bis: "2019-03",
      phasen: [
        { name: "Studien & Finanzierung", von: "2013-06", bis: "2014-01", typ: "planung" },
        { name: "Bau Abschnitt 1", von: "2014-01", bis: "2017-01-10", typ: "umsetzung" },
        { name: "Tests", von: "2017-01-10", bis: "2017-04-29", typ: "test" },
        { name: "Betrieb", von: "2017-04-29", bis: "2019-03", typ: "betrieb" },
        { name: "Bau Abschnitt 2", von: "2017-06-20", bis: "2018-11-23", typ: "umsetzung", zeile: 1 }
      ],
      meilensteine: [
        { datum: "2013-12-10", anzeige: "10.12.2013", titel: "Finanzierung gesichert", text: "Bund und Land sagen Fördermittel für den deutschen Teil zu [12]." },
        { datum: "2014-06", anzeige: "06/2014", titel: "Baubeginn Rheinbrücke", text: "Die Verlängerung wird seit 2014 gebaut; im Juni 2014 beginnen die Arbeiten an der Rheinbrücke [1][5]." },
        { datum: "2015-06", anzeige: "Frühjahr/Sommer 2015", titel: "Brückendecks per Schiff", text: "Die zwei Stahldecks kommen per Schiff aus Belgien; der Einschub erfordert zeitweise eine Sperrung des Rheins [5]." },
        { datum: "2016-03", anzeige: "03/2016", titel: "Rheinbrücke fertig", text: "Bauzeit der Brücke: Juni 2014 bis März 2016 [5]." },
        { datum: "2017-01-10", anzeige: "10.01.2017", titel: "Erste Testfahrten", text: "Testfahrten ohne Fahrgäste ab Aristide Briand [9]." },
        { datum: "2017-02-03", anzeige: "03.02.2017", titel: "Über den Rhein", text: "Erste Testfahrt der Tram über den Rhein bis zum Kehler Bahnhof [9]." },
        { datum: "2017-02-14", anzeige: "14./15.02.2017", titel: "Belastungstests", text: "Die Brücken werden mit mehreren Tramzügen belastet [9]." },
        { datum: "2017-04-29", anzeige: "28./29.04.2017", titel: "Eröffnung bis Kehl Bahnhof", text: "Jungfernfahrt mit rund 400 Gästen, letzte Fahrt des Busses 21; am 29.04. reguläre Inbetriebnahme. Tramfest mit rund 110.000 Fahrgästen am Wochenende [9][1]." },
        { datum: "2017-06-20", anzeige: "26.04./20.06.2017", titel: "Zweiter Abschnitt", text: "Auftragsvergabe (16,6 Mio. €) und Baustart für den Abschnitt Bahnhof–Rathaus [9]." },
        { datum: "2018-11-23", anzeige: "23.11.2018", titel: "Eröffnung bis Rathaus", text: "Inbetriebnahme bis Kehl Rathaus mit zwei neuen Haltestellen (1,1 bzw. 1,2 km) [6][15]." }
      ],
      danach: [
        { anzeige: "26.05.2020", text: "Wiederaufnahme des Kehler Betriebs im Testbetrieb nach der Grenzschließung in der Corona-Pandemie [7]" },
        { anzeige: "11/2024", text: "Die Stadt Kehl wird Gesellschafterin der CTS [4]" },
        { anzeige: "08.01.2026", text: "Start der Nachtbuslinie N3 bis Kehl Bahnhof [2]" }
      ],
      hinweis: "Phasenbänder schematisch, an den Daten der Fallstudie ausgerichtet."
    },

    video: {
      titel: "Tramfest am 29. und 30. April",
      beschreibung: "Video der Stadt Kehl zum grenzüberschreitenden Tramfest zur Eröffnung 2017",
      dauer: "2:27",
      quelle: "Stadt Kehl, YouTube",
      videoUrl: "https://www.youtube.com/watch?v=1bHsL9kmKC0",
      lokaleDatei: ""
    },

    sollIst: {
      hinweis: "Die Fallstudie enthält keine fertige Soll-Ist-Tabelle. Die Tabelle stellt ihre Angaben gegenüber; die Bewertung ist eine Einordnung der Projektgruppe.",
      zeilen: [
        { kriterium: "Verbindung ohne Umsteigen", soll: "Straßburg und Kehl direkt verbinden, Buslinie 21 ersetzen", ist: "Seit 29.04.2017 bis Kehl Bahnhof, seit 23.11.2018 bis Kehl Rathaus; Bus 21 fuhr am 28.04.2017 zum letzten Mal [9][6]", bewertung: "erreicht", stufe: "erreicht" },
        { kriterium: "Nachfrage", soll: "Prognose: 2,5 Mio. Fahrgäste für 2020 [11]", ist: "Prognose laut Land Baden-Württemberg übertroffen; 2024 nahezu 4 Mio. Fahrten laut Eurométropole [11][2]", bewertung: "erreicht", stufe: "erreicht" },
        { kriterium: "Genehmigungen in zwei Ländern", soll: "Baurecht und Betriebsgenehmigungen auf beiden Seiten", ist: "Fünf Verträge samt Nachtrag; deutsche Planfeststellung, französische Gemeinnützigkeitserklärung [9]", bewertung: "erreicht", stufe: "erreicht" },
        { kriterium: "Termin", soll: "In der Fallstudie kein Plantermin genannt", ist: "Abschnitt 1 in Betrieb am 29.04.2017, Abschnitt 2 am 23.11.2018", bewertung: "nicht bewertbar", stufe: "nicht-bewertbar" },
        { kriterium: "Kosten", soll: "Planungsstand 2017: rund 90 Mio. € Gesamtkosten (67 Mio. € Straßburg bis zur Grenze, 23 Mio. € Kehl bis Bahnhof) [16]", ist: "96,62 Mio. € netto bis Kehl Bahnhof [1]; keine konsolidierte Schlussabrechnung bis Kehl Rathaus", bewertung: "nicht bewertbar", stufe: "nicht-bewertbar" }
      ],
      fazit: "Für den zweiten Abschnitt nennen die Quellen unterschiedliche Längen: 1,1 km [6] bzw. 1,2 km [1]. Die Kostenangaben stammen aus Dokumenten unterschiedlichen Datums und teils aus Planungsständen; eine offiziell konsolidierte Schlussabrechnung bis Kehl Rathaus lag in den ausgewerteten Quellen nicht vor. Auch die Förderung durch Bund und Land wird unterschiedlich angegeben: 25,2 Mio. € [1], „mehr als 25“ bzw. 26 Mio. € [11]."
    },

    erfolgsfaktorenIntro: "Die Fallstudie nennt keine eigene Liste von Erfolgsfaktoren. Die folgenden Punkte hat die Projektgruppe aus ihren Angaben abgeleitet.",
    erfolgsfaktoren: [
      { titel: "Gemeinsam vorbereitet", text: "Rund drei Jahre gemeinsamer Studien gingen dem Start 2014 voraus [14]." },
      { titel: "Finanzierung vor dem Bau", text: "Bund und Land sagten am 10.12.2013 Fördermittel für den deutschen Teil zu [12]; dazu kamen u. a. 3,25 Mio. € aus dem EU-Programm Interreg [1]." },
      { titel: "Kosten fair geteilt", text: "Die Rheinbrücke (24,9 Mio. €) bezahlten Eurométropole und Stadt Kehl je zur Hälfte [5]." },
      { titel: "Gründlich getestet", text: "Testfahrten ohne Fahrgäste ab 10.01.2017 und Belastungstests der Brücken mit mehreren Tramzügen am 14./15.02.2017 [9]." },
      { titel: "In Stufen eröffnet", text: "Erst bis Kehl Bahnhof (2017), dann bis Kehl Rathaus (2018) [1][6]." },
      { titel: "Öffentlichkeit eingebunden", text: "Tramfest mit rund 110.000 Fahrgästen am Eröffnungswochenende und ein öffentlicher Ratsbeschluss zum Namen der Rheinbrücke [9][1]." }
    ],

    lernen: [
      "Planen Sie mit Partnern zuerst gemeinsam: Drei Jahre Studien schufen die Grundlage für Verträge in zwei Rechtssystemen.",
      "Beginnen Sie mit dem Bau erst, wenn die Finanzierung zugesagt ist.",
      "Teilen Sie die Kosten gemeinsam genutzter Teile klar auf – wie die Rheinbrücke je zur Hälfte.",
      "Testen Sie vor der Eröffnung unter realer Last.",
      "Gehen Sie in Stufen in Betrieb, damit der erste Abschnitt früh Nutzen bringt."
    ],

    quellenHinweis: "Datenstand der Fallstudie: 4. Dezember 2026. Berücksichtigt wurden ausschließlich Veröffentlichungen von Behörden, kommunalen Einrichtungen, öffentlichen Unternehmen und Institutionen sowie, gekennzeichnet, vom Hersteller. Die Fallstudie nennt teils nur die Website der Quelle.",
    quellen: [
      { nr: 1, text: "Eurométropole de Strasbourg: Extension de la ligne D vers Kehl, une extension symbole d’une métropole européenne.", url: "https://www.strasbourg.eu/extension-de-la-ligne-de-tram-d-vers-kehl" },
      { nr: 2, text: "Eurométropole de Strasbourg: Hibus: le réseau de bus de nuit strasbourgeois s’étend jusqu’à Kehl, 06.01.2026.", url: "https://www.strasbourg.eu/-/hibus-le-reseau-de-bus-de-nuit-strasbourgeois-s-etend-jusqu-a-kehl" },
      { nr: 3, text: "Eurométropole de Strasbourg: Un nouveau pont sur le Rhin en 2035, 17.01.2025.", url: "https://www.strasbourg.eu/-/convention_etude_pont_europe_012025" },
      { nr: 4, text: "Eurométropole de Strasbourg: Kehl devient actionnaire de la CTS, 11/2024.", url: "https://www.strasbourg.eu/-/kehl-actionnaire-cts-112024" },
      { nr: 5, text: "CTS: Dossier de presse „Extension de la ligne D du tram vers Kehl – Mise en place du pont sur le Rhin“, 06.11.2015 (PDF), Espace presse.", url: "https://www.cts-strasbourg.eu/" },
      { nr: 6, text: "CTS: Dossier de presse „Résultats CTS 2018“ (PDF) sowie CTS Rapport d’activité 2018 (dort Länge des zweiten Abschnitts mit 1,1 km angegeben).", url: "https://www.cts-strasbourg.eu/" },
      { nr: 7, text: "CTS: Presseinformation „Déconfinement: reprise de la desserte de Kehl par le tram D en test“, 22.05.2020 (PDF).", url: "https://www.cts-strasbourg.eu/" },
      { nr: 8, text: "Stadt Kehl / Technische Dienste Kehl: Tram – Häufig gestellte Fragen; Stadtbus-FAQ (teils Stand 2021).", url: "https://technische-dienste.kehl.de/produkte/oepnv/tram/haeufig+gestellte+fragen" },
      { nr: 9, text: "Stadt Kehl / Technische Dienste Kehl: „Tramkapitel 2017“ (Chronik der Stadt Kehl, PDF).", url: "https://technische-dienste.kehl.de/site/Kehl-TDK/get/documents_E-1138937580/kehl/Dateien/Dokumente/TDK/Tramkapitel-2017.pdf" },
      { nr: 10, text: "Kehl Marketing GmbH (Stadt Kehl): Faltblatt „Bequem von Kehl nach Straßburg“, Ausgabe 10.2025 / 12.2025 (PDF).", url: "https://marketing.kehl.de/" },
      { nr: 11, text: "Land Baden-Württemberg: Pressemitteilungen „Neue Straßenbahnverbindung zwischen Straßburg und Kehl“ (2017) und „Tram von Kehl nach Straßburg ist ein voller Erfolg“.", url: "https://www.baden-wuerttemberg.de/de/service/presse/pressemitteilung/pid/neue-strassenbahnverbindung-zwischen-strassburg-und-kehl", url2: "https://www.baden-wuerttemberg.de/de/service/presse/pressemitteilung/pid/tram-von-kehl-nach-strassburg-ist-ein-voller-erfolg" },
      { nr: 12, text: "Auswärtiges Amt: Pressemitteilung „Funding secured for new tram line across the Rhine“, 10.12.2013.", url: "https://www.auswaertiges-amt.de/" },
      { nr: 13, text: "Collectivité européenne d’Alsace (Département du Bas-Rhin): Beratungsvorlage zur Förderung der Verlängerung der Linie D (Zuschuss 509.845 €).", url: "https://www.alsace.eu/" },
      { nr: 14, text: "Banque des Territoires (Caisse des Dépôts): Extension de la ligne D du tramway à Strasbourg.", url: "https://www.banquedesterritoires.fr/financement-extension-tramway-strasbourg" },
      { nr: 15, text: "Eurodistrikt Strasbourg-Ortenau: Pressemitteilungen 02/2018 (02.02.2018) und 26/2018 (05.12.2018).", url: "https://www.eurodistrict.eu/" },
      { nr: 16, text: "Eurométropole de Strasbourg: Beratungsbericht CP/2017/321 zur Konvention über die Verlängerung der Linie D nach Kehl (PDF).", url: "https://www.alsace.eu/" },
      { nr: 17, text: "CTS: Fahrplanblätter Tram D (u. a. 16.06.–25.07.2025 und 28.07.–22.08.2025, Netz-Betriebszeiten 4.30–0.30 Uhr).", url: "https://www.cts-strasbourg.eu/" },
      { nr: 18, text: "Alstom: Pressemitteilung „À Strasbourg, la CTS réceptionne la 1ère des 39 nouvelles rames Citadis 3“, Juni 2025 (Herstellerangabe).", url: "https://www.alstom.com/" }
    ]
  },


  /* ======================================================================
     Gotthard-Basistunnel
     Quelle: Fallstudie „Gotthard-Basistunnel – Methoden und Arbeitsweisen“
     (Stand der Quellen 08.12.2026)
     ====================================================================== */
  {
    id: "gotthard",
    datei: "projekt-gotthard.html",
    name: "Gotthard-Basistunnel",
    kurzname: "Gotthard",
    branche: "Infrastruktur & Bau",
    brancheGruppe: "Infrastruktur & Bau",
    zeitraum: "1999–2016",
    budget: "rund 12,2 Mrd. CHF",
    ergebnis: { zahl: 57, nach: " km", label: "Tunnel; Reisende pro Tag von 9.000 auf 16.400" },
    groesse: "Staatsprojekt, Bauherrin AlpTransit Gotthard AG",
    kurzGesagt: "Der Gotthard-Basistunnel verbindet Erstfeld (Kanton Uri) mit Bodio (Kanton Tessin) und ist mit zwei Einspurröhren von je 57 km das Herzstück der NEAT, der Neuen Eisenbahn-Alpentransversale.",

    ausgangslage: {
      absaetze: [
        "Der Gotthard-Basistunnel verbindet Erstfeld (Kanton Uri) mit Bodio (Kanton Tessin). Er besteht aus zwei Einspurröhren von je 57 km und ist das Herzstück der NEAT, der Neuen Eisenbahn-Alpentransversale [1][10]."
      ],
      punkte: [
        { titel: "Lange Vorgeschichte", text: "Erste Entwürfe gab es ab 1947. 1998 stimmte das Volk der Finanzierung der NEAT zu, 1999 begann der Hauptvortrieb [1]." },
        { titel: "Nur als Ganzes nutzbar", text: "Ein Tunnel kann nicht in kleinen Teilen geliefert werden. Erst wenn beide Röhren, die Bahntechnik und alle Sicherheitsanlagen fertig und geprüft sind, darf ein Zug fahren." },
        { titel: "Feste Ziele", text: "Länge, Kapazität und Sicherheit standen von Anfang an fest. Deshalb arbeitete das Projekt klassisch: erst planen, dann bauen, dann prüfen, dann übergeben." },
        { titel: "Viele Beteiligte", text: "Die Eidgenossenschaft war Auftraggeberin, die AlpTransit Gotthard AG (ATG) Bauherrin, die SBB Betreiberin; das Bundesamt für Verkehr (BAV) und eine Delegation des Parlaments führten die Aufsicht [1][3][5]." }
      ]
    },

    ziele: [
      { dimension: "Leistung", ziel: "Zwei Einspurröhren von je 57 km zwischen Erstfeld und Bodio; Länge, Kapazität und Sicherheit von Anfang an festgelegt [1][10]" },
      { dimension: "Kosten", ziel: "Kreditrahmen der NEAT von 19,1 Mrd. CHF (Preisstand 1998); alle Kosten auf den Preisstand 1998 bezogen, die Teuerung getrennt ausgewiesen [9]" },
      { dimension: "Termin", ziel: "Inbetriebnahme laut Prognose 2001 im Jahr 2013, laut Prognose 2003 im Jahr 2015, ab der Prognose 2012 im Dezember 2016 [5][6][3]" },
      { dimension: "Sicherheit", ziel: "Betrieb erst, wenn der Testbetrieb alle Nachweise für die Betriebsbewilligung geliefert hat [4]" }
    ],

    bild: {
      datei: "img/gotthard-portal.jpg",
      alt: "Nordportal des Gotthard-Basistunnels bei Erstfeld",
      motiv: "Nordportal Erstfeld oder Tunnelbohrmaschine im Gotthard",
      nachweis: { urheber: "", lizenz: "", quelle: "", quelleUrl: "" }
    },

    kennzahlen: [
      { zahl: 57, nach: " km", label: "Länge je Röhre" },
      { vor: "rund ", zahl: 12.2, dezimalen: 1, nach: " Mrd. CHF", label: "Kosten des Basistunnels" },
      { zahl: 16400, label: "Reisende pro Tag im Basistunnel (2025; 2015: 9.000)" },
      { vor: "rund ", zahl: 3500, label: "Zugfahrten im Testbetrieb" }
    ],

    steckbrief: [
      { merkmal: "Auftraggeber", inhalt: "Schweizerische Eidgenossenschaft; Bauherrin (Tunnelerstellerin): AlpTransit Gotthard AG (ATG); Betreiberin: SBB [1]" },
      { merkmal: "Umfang", inhalt: "Zwei Einspurröhren von je 57 km zwischen Erstfeld (Uri) und Bodio (Tessin); fünf Teilabschnitte mit drei Zwischenangriffen [1][10]" },
      { merkmal: "Organisation", inhalt: "ATG baut und testet; BAV beaufsichtigt, schreibt NEAT-Standberichte und erteilt Bewilligungen; NEAT-Aufsichtsdelegation des Parlaments als Oberaufsicht; je Teilabschnitt eine eigene Arbeitsgemeinschaft; rund 2.600 Beschäftigte am Bau [1][5][11][19]" },
      { merkmal: "Vorgehen", inhalt: "Klassisch, Phase für Phase (Wasserfallmodell – Einordnung der Projektgruppe); zu jedem Bauabschnitt eigene Prüfschritte wie im V-Modell" },
      { merkmal: "Zeitraum", inhalt: "Finanzierung 1998, Hauptvortrieb ab 1999, Übergabe an die SBB am 01.06.2016, Fahrplanbetrieb ab 11.12.2016 [1][4]" },
      { merkmal: "Budget", inhalt: "Rund 12,2 Mrd. CHF für den Basistunnel [10]. NEAT gesamt: Prognose 17,65 Mrd. CHF bei einem Kreditrahmen von 19,1 Mrd. CHF (Preisstand 1998) [9]; gegenüber der Schätzung von 1998 stieg die Kostenprognose der ATG um 51 % [4]" },
      { merkmal: "Ergebnis", inhalt: "Kapazität bis zu 260 Güterzüge und 65 Personenzüge pro Tag [1]; Reisende pro Tag von 9.000 (2015) auf 16.400 (2025) [18]" }
    ],

    vergleich: {
      vorgehen: "klassisch, Phase für Phase (Wasserfall)",
      einordnung: "Einordnung der Projektgruppe; die Beteiligten benennen ihre Methoden nicht so",
      einfuehrung: "Testbetrieb (ATG) → Übergabe → Probebetrieb (SBB) → Fahrplanbetrieb ab 11.12.2016",
      methoden: ["M-30", "M-27", "M-17", "M-24", "M-19"],
      ergebnis: "57 km Tunnel; Reisende pro Tag von 9.000 (2015) auf 16.400 (2025)"
    },

    zeitstrahl: {
      von: "1997-07", bis: "2017-06",
      phasen: [
        { name: "Finanzierung", von: "1998-01", bis: "1999-01", typ: "planung" },
        { name: "Hauptvortrieb (Rohbau)", von: "1999-01", bis: "2011-03-23", typ: "umsetzung" },
        { name: "Ausbau & Bahntechnik (geschätzt)", von: "2010-01", bis: "2015-10-01", typ: "umsetzung", zeile: 1, geschaetzt: true },
        { name: "Testbetrieb", von: "2015-10-01", bis: "2016-05-31", typ: "test" },
        { name: "Probebetrieb", von: "2016-06-01", bis: "2016-12-11", typ: "test" },
        { name: "Betrieb", von: "2016-12-11", bis: "2017-06", typ: "betrieb" }
      ],
      meilensteine: [
        { datum: "1998-06", anzeige: "1998", titel: "Finanzierung gesichert", text: "Das Volk stimmt der Finanzierung der NEAT zu [1]." },
        { datum: "1999-06", anzeige: "1999", titel: "Hauptvortrieb beginnt", text: "Beginn des Hauptvortriebs nach gesicherter Finanzierung [1]." },
        { datum: "2002-06", anzeige: "2002", titel: "Erste Tunnelbohrmaschine", text: "Die erste Tunnelbohrmaschine ist im Einsatz [1]." },
        { datum: "2003-06", anzeige: "2003", titel: "Termin verschoben", text: "Wegen ungünstigen Gesteins bei Bodio und Faido wird die Inbetriebnahme von 2014 auf 2015 verschoben [6]." },
        { datum: "2010-05", anzeige: "03–07/2010", titel: "Stillstand", text: "Eine Tunnelbohrmaschine steht nach einem Felseinbruch von März bis Juli 2010 still [14]." },
        { datum: "2010-10-15", anzeige: "15.10.2010", titel: "Hauptdurchschlag Oströhre", text: "Hauptdurchschlag in der Oströhre, 30 km vom Nordportal [12]." },
        { datum: "2011-03-23", anzeige: "23.03.2011", titel: "Hauptdurchschlag Weströhre", text: "Auch die zweite Röhre ist durchgehend gebohrt [13]." },
        { datum: "2012-06-13", anzeige: "13.06.2012", titel: "Design Freeze", text: "BAV, SBB und ATG vereinbaren: keine späten Änderungen mehr [2]." },
        { datum: "2015-10-01", anzeige: "01.10.2015", titel: "Testbetrieb startet", text: "Start nach Freigabe durch das BAV, geleitet von der ATG [15]." },
        { datum: "2015-11-08", anzeige: "08.11.2015", titel: "Testzug mit 275 km/h", text: "Der gemietete ICE-S aus Deutschland fährt mit 275 km/h; Höchstwert im Testbetrieb: 276 km/h [16][4]." },
        { datum: "2016-06-01", anzeige: "01.06.2016", titel: "Eröffnung und Übergabe", text: "Die ATG übergibt den Tunnel an die SBB; danach Probebetrieb [4]." },
        { datum: "2016-12-11", anzeige: "11.12.2016", titel: "Fahrplanbetrieb", text: "Der Tunnel ist im regulären Fahrplan [4]." }
      ],
      hinweis: "Phasenbänder schematisch nach dem Gantt-Diagramm der Fallstudie; der Zeitraum für Ausbau und Bahntechnik ist dort geschätzt, weil die Quellen kein genaues Anfangs- und Enddatum nennen."
    },

    video: {
      titel: "Hauptdurchschlag Gotthard-Basistunnel 2010.10.15",
      beschreibung: "Video der AlpTransit Gotthard AG zum Hauptdurchschlag am 15.10.2010",
      dauer: "2:16",
      quelle: "YouTube-Kanal „Alptransit Gotthard“",
      videoUrl: "https://www.youtube.com/watch?v=woKLxa0NudA",
      lokaleDatei: "",
      weitereQuelle: { text: "Video „Hauptdurchschlag Faido-Sedrun 15. Oktober 2010“ im Alptransit-Portal des Schweizerischen Bundesarchivs", url: "https://www.alptransit-portal.ch/de/medien/file/1765" }
    },

    sollIst: {
      hinweis: "Bewertung aus der Fallstudie („Plan gegen Ist“), gemessen am Zieldreieck aus Termin, Kosten und Leistung.",
      zeilen: [
        { kriterium: "Termin", soll: "Prognose seit 2012: Dezember 2016 (Prognose 2001: 2013, Prognose 2003: 2015) [3][5][6]", ist: "Übergabe am 01.06.2016 laut Aufsichtsdelegation „termingerecht“, Fahrplanbetrieb am 11.12.2016 „zeitgerecht“ [4]", bewertung: "erreicht", stufe: "erreicht" },
        { kriterium: "Kosten", soll: "Kreditrahmen der NEAT: 19,1 Mrd. CHF (Preisstand 1998); Kostenschätzung der ATG von 1998 [9][4]", ist: "NEAT-Prognose 17,65 Mrd. CHF, also unter dem Kreditrahmen [9]; Kostenprognose der ATG 51 % über der Schätzung von 1998 [4]", bewertung: "hängt von der Bezugsgröße ab", stufe: "teilweise" },
        { kriterium: "Leistung", soll: "57 km Tunnel, betriebsbereit und geprüft", ist: "57 km, geprüft im Test- und Probebetrieb; anfangs fehlten einige nicht sicherheitsrelevante Funktionen, etwa beim Tunnelfunk [4]", bewertung: "erreicht", stufe: "erreicht" },
        { kriterium: "Nutzen", soll: "In der Fallstudie kein Sollwert genannt", ist: "Reisende pro Tag im Basistunnel von 9.000 (2015) auf 16.400 (2025) [18]", bewertung: "erreicht", stufe: "erreicht" }
      ],
      fazit: "Beim Gotthard kommt es darauf an, womit verglichen wird. Gemessen am Kreditrahmen von 19,1 Mrd. CHF (Preisstand 1998) blieb die NEAT mit einer Prognose von 17,65 Mrd. CHF darunter [9]. Gemessen an der Schätzung von 1998 stieg die Kostenprognose der ATG um 51 % [4]. Beide Aussagen stimmen, sie messen gegen unterschiedliche Zahlen. Auch der Termin stand nicht von Anfang an: 2001 rechnete man mit 2013, 2003 mit 2015 – unter anderem, weil ungünstiges Gestein bei Bodio und Faido eine Verschiebung erzwang. Erst die Prognose von 2012 nannte Dezember 2016 [5][6][3]."
    },

    erfolgsfaktorenIntro: "Die Fallstudie ordnet das Vorgehen klassischen Methoden zu. Die folgenden Punkte fassen zusammen, was dort als Methode und Werkzeug erkennbar ist.",
    erfolgsfaktoren: [
      { titel: "Phase für Phase mit Nachweis", text: "Der Testbetrieb musste alle Nachweise für die Betriebsbewilligung liefern; erst danach durfte der Probebetrieb beginnen [4]." },
      { titel: "Prüfen wie im V-Modell", text: "Rund 3.500 Zugfahrten im Testbetrieb (geplant waren rund 5.000), Testzug mit bis zu 276 km/h, danach über 5.000 kommerzielle Fahrten im Probebetrieb [4][15][16]." },
      { titel: "Risiken in Geld bewertet", text: "Neben der Kostenprognose lief ein eigenes Risikopotenzial mit: Ende 2004 rund 1,1 Mrd. CHF, 2006 rund 1,4 Mrd. CHF; dazu ein eigener Verpflichtungskredit für Reserven [7][8][3]." },
      { titel: "Unabhängige Aufsicht", text: "Regelmäßige NEAT-Standberichte des BAV; die Aufsichtsdelegation des Parlaments bewertete sie jedes Jahr [3][4][5]." },
      { titel: "Vergleichbare Zahlen", text: "Alle Kosten wurden auf den Preisstand 1998 bezogen, die Teuerung getrennt ausgewiesen [9]." },
      { titel: "Klare Pakete, parallel gebaut", text: "Fünf Teilabschnitte mit drei Zwischenangriffen, jeder von einer eigenen Arbeitsgemeinschaft gebaut; weil an mehreren Stellen gleichzeitig gegraben wurde, verkürzte sich die Bauzeit [10][11]." },
      { titel: "Design Freeze", text: "Ab dem 13.06.2012 sollten keine späten Änderungen mehr hinzukommen [2]." }
    ],

    lernen: [
      "Geben Sie die nächste Phase erst frei, wenn die vorige ihre Ergebnisse nachgewiesen hat.",
      "Bewerten Sie Risiken in Geld und führen Sie dieses Risikopotenzial neben der Kostenprognose – so werden spätere Mehrkosten planbar.",
      "Stoppen Sie Änderungen rechtzeitig: Ein Design Freeze schützt den Termin.",
      "Teilen Sie Großes in Pakete mit eigener Verantwortung, damit parallel gearbeitet werden kann.",
      "Testen Sie vor dem Start gründlich – beim Gotthard waren es Tausende Testfahrten, bevor der erste Fahrgast kam."
    ],

    quellenHinweis: "Stand der Quellen laut Fallstudie: 08.12.2026. Die Zuordnung zu Methoden (Wasserfall, V-Modell, PRINCE2-ähnliche Aufsicht) ist eine Einordnung der Projektgruppe.",
    quellen: [
      { nr: 1, text: "Schweizer Bundesverwaltung: Faktenblatt „Der Gotthard-Basistunnel“.", url: "https://www.newsd.admin.ch/newsd/message/attachments/39641.pdf" },
      { nr: 2, text: "Eidgenössische Finanzkontrolle: Prüfung der Informatik des Gotthard-Basistunnels, Bericht 16201 (betrifft nur die IT-Sicherheit).", url: "https://efk.admin.ch/wp-content/uploads/publikationen/berichte/sicherheit_und_umwelt/verkehr_und_umwelt/16201/16201be.pdf" },
      { nr: 3, text: "NEAT-Aufsichtsdelegation: Oberaufsicht über den Bau der Neat im Jahre 2012.", url: "https://www.parlament.ch/centers/documents/de/jahresbericht-nad-2012-d.pdf" },
      { nr: 4, text: "NEAT-Aufsichtsdelegation: Bericht vom 26.04.2017 (Oberaufsicht 2016).", url: "https://www.parlament.ch/centers/documents/de/bericht-nad-2017-04-26-d.pdf" },
      { nr: 5, text: "Parlamentsdienste: Medienmitteilung zum 11. NEAT-Standbericht, 03.10.2001.", url: "https://www.parlament.ch/press-releases/Pages/2001/mm_2001-10-03_000_01.aspx" },
      { nr: 6, text: "Bundesamt für Verkehr: NEAT-Standbericht 2003, Medienmitteilung.", url: "https://www.presseportal.ch/de/pm/100001260/100467239" },
      { nr: 7, text: "Bundesamt für Verkehr: Erster NEAT-Basistunnel vor dem Durchstich (Standbericht Ende 2004).", url: "https://www.admin.ch/gov/de/start/dokumentation/medienmitteilungen.msg-id-888.html" },
      { nr: 8, text: "NZZ: „Neat könnte 24 Milliarden kosten“ (2006).", url: "https://www.nzz.ch/newzzESLG75D3-12-ld.377889" },
      { nr: 9, text: "swissinfo/Keystone-SDA: „Bund senkt Kostenprognose für NEAT um 250 Millionen Franken“.", url: "https://www.swissinfo.ch/ger/bund-senkt-kostenprognose-fuer-neat-um-250-millionen-franken/43089710" },
      { nr: 10, text: "Amberg Engineering: Referenz „AlpTransit, Gotthard-Basistunnel“.", url: "https://ambergengineering.com/fileadmin/user_upload/amberg-engineering/projects/gbt/Ref_Gotthard-Basistunnel_de.pdf" },
      { nr: 11, text: "Railway Technology: „Gotthard Base Tunnel“.", url: "https://www.railway-technology.com/features/gotthard-base-tunnel/" },
      { nr: 12, text: "Schweizer Bundesrat: Medienmitteilung zum Hauptdurchschlag, 15.10.2010.", url: "https://www.admin.ch/gov/en/start/documentation/media-releases.msg-id-35644.html" },
      { nr: 13, text: "Herrenknecht AG: Referenz „Gotthard Base Tunnel“.", url: "https://herrenknecht.com/en/references/referencesdetail/gotthard-base-tunnel" },
      { nr: 14, text: "Herrenknecht AG: Pressemitteilung „World record along the entire route“.", url: "https://herrenknecht.com/en/newsroom/pressreleasedetail/world-record-along-the-entire-route" },
      { nr: 15, text: "Moneycab: „Start des Testbetriebs im Gotthard-Basistunnel“ (16.10.2015, gibt eine Mitteilung der ATG wieder).", url: "https://www.moneycab.com/schweiz/start-des-testbetriebs-im-gotthard-basistunnel/amp/" },
      { nr: 16, text: "Deutsche Bahn: Themendienst Gotthard (27.05.2016).", url: "https://www.deutschebahn.com/resource/blob/265808/97b510d46d039421ee458ac002ab9aed/20160527_themendienst_gotthard-data.pdf" },
      { nr: 17, text: "AlpTransit Gotthard AG / Projekt Gottardo 2016: Schlussbericht.", url: "https://www.alptransit-portal.ch/Storages/User/Meilensteine/Pin_051/Dokumente_051/Gottardo_2016_Schlussbericht_deutsch.pdf" },
      { nr: 18, text: "SBB: „Gotthard-Basistunnel – zehn Jahre schnellere Verbindungen für die Reisenden und effizienterer Güterverkehr“.", url: "https://news.sbb.ch/de/019e72ae-25de-7db5-9dcc-a87bb7d034bb/gotthard-basistunnel-zehn-jahre-schnellere-verbindungen-fuer-die-reisenden-und-effizienterer-gueterverkehr" },
      { nr: 19, text: "Faktenblatt „Zahlen und Fakten zum Gotthard-Basistunnel“ (Herausgeber nicht geprüft).", url: "http://www.multivu.com/players/de/7988951-opening-gotthard-base-tunnel-longest-train/docs/de-facts-and-figures-1161769489.pdf" },
      { nr: 20, text: "ingenieur.de: „Sein Weg führt mit dem Kopf durch den Berg“ (15.10.2010).", url: "https://www.ingenieur.de/technik/fachbereiche/bau/sein-weg-fuehrt-kopf-berg/" }
    ]
  },


  /* ======================================================================
     OBI – Omnichannel-Plattform
     Quelle: Fallstudie „Neue Omnichannel-Plattform bei OBI“
     (Abrufstand 08.12.2026)
     ====================================================================== */
  {
    id: "obi",
    datei: "projekt-obi.html",
    name: "OBI Omnichannel-Plattform",
    kurzname: "OBI",
    branche: "Handel & E-Commerce",
    brancheGruppe: "Handel & E-Commerce",
    zeitraum: "2022–2024",
    budget: "ca. 16 Mio. € (hergeleitet)",
    ergebnis: { vor: "1 % → ", start: 1, zahl: 100, nach: " %", label: "der Besucher schrittweise auf die neue Plattform umgestellt" },
    groesse: "Konzern, rund 40.000 Mitarbeitende",
    kurzGesagt: "OBI hat 2022 bis 2024 seinen über zehn Jahre alten Onlineshop durch eine moderne, modulare Plattform ersetzt, die Onlineshop, App, Märkte und fremde Händler (Marktplatz) verbindet.",

    ausgangslage: {
      absaetze: [
        "OBI betrieb eine monolithische Omnichannel-Plattform auf Basis von SAP Hybris und Microsoft AX 2012. Daraus ergaben sich nach Angaben des Unternehmens mehrere Probleme:"
      ],
      punkte: [
        { titel: "Veraltete, stark angepasste Technik", text: "Die Hybris-Plattform war rund 14 Jahre im Einsatz und vielfach individuell angepasst. Innovationen und Time-to-Market wurden immer langsamer [4]." },
        { titel: "Neue Geschäftsziele nicht abbildbar", text: "OBI wollte ein Online-Marktplatz für Haus und Garten werden, offen für Händler, Dienstleister und Handwerker, und das Franchise-Modell unterstützen [4][6]." },
        { titel: "Kleines Team", text: "Das Digital-Commerce-Technikteam von OBI ist nicht groß. Die neue Plattform sollte seinen Aufwand nicht erhöhen [4]." },
        { titel: "Markt", text: "Im Baumarkthandel ist der Onlineanteil gering, aber Kunden informieren sich zunehmend vorab online und bestellen dann z. B. per Click & Collect [4]. OBI will online wachsen und Online- und Filialgeschäft enger verzahnen [1]." }
      ],
      nachsatz: "Wichtig für das Projektmanagement: Das Projekt war Teil einer umfassenden IT-Erneuerung, zu der u. a. der Wechsel des ERP-Systems zu Microsoft Dynamics 365 und ein selbst entwickeltes CRM gehörten [4]."
    },

    ziele: [
      { dimension: "Kunde", ziel: "Einheitliches Einkaufserlebnis über alle Kanäle (Web, App, Markt); Lieferung, Click & Collect (Abholung innerhalb von zwei Stunden), Bestellung im Markt [1][7]" },
      { dimension: "Sortiment / Geschäftsmodell", ziel: "Marktplatz für Drittanbieter, Unterstützung der Franchise-Märkte [4][6]" },
      { dimension: "Technik", ziel: "Modulare, API-basierte Plattform statt Monolith; Teams sollen Funktionen unabhängig bauen, testen und ausliefern können [1][7]" },
      { dimension: "Organisation", ziel: "Kürzere Entwicklungszyklen; die Plattform darf das kleine Team nicht zusätzlich belasten [4][7]" },
      { dimension: "Wirtschaft", ziel: "Höhere Conversion Rate, Wachstum im Onlinegeschäft, Grundlage für schnelle Expansion in weitere Länder [1][7]" }
    ],

    bild: {
      datei: "img/obi.svg",
      alt: "Illustration: Onlineshop, App und Markt verbunden (Click & Collect)",
      motiv: "Onlineshop, App und Markt verbunden – Click & Collect (Illustration)",
      nachweis: { urheber: "Eigene Illustration der Projektgruppe", lizenz: "", quelle: "ohne Markenlogos", quelleUrl: "" }
    },

    kennzahlen: [
      { vor: "rund ", zahl: 120, label: "interne und externe Mitarbeitende im Projekt" },
      { zahl: 349, label: "Märkte als eigene Konten auf der Plattform" },
      { zahl: 100, nach: " %", label: "der Besucher in Deutschland umgestellt (Feb. 2024)" },
      { zahl: 2, nach: "×", label: "so schnelle Time-to-Market wie vergleichbare Projekte (laut externem Audit)" }
    ],

    steckbrief: [
      { merkmal: "Unternehmen", inhalt: "OBI Group Holding SE & Co. KGaA (Wermelskirchen), Teil der Tengelmann Gruppe; rund 40.000 Mitarbeitende, 661 Standorte in 10 Ländern, davon 356 in Deutschland; 8,2 Mrd. € Gesamtumsatz im Geschäftsjahr 2024 [5]" },
      { merkmal: "Umfang", inhalt: "Ablösung der monolithischen Plattform (SAP Hybris plus Microsoft AX 2012) durch die modulare Commerce-Plattform VTEX, inklusive Marktplatz für Drittanbieter. Onlineshop, mobile Apps und Märkte auf einer Plattform; 349 Märkte als eigene Konten mit eigenem Bestand, eigenen Preisen und eigener Logistik [1][4][7][8]" },
      { merkmal: "Organisation", inhalt: "Rund 120 interne und externe Mitarbeitende; Gesamtverantwortung CIO Tim Engler; Systemintegrator Mindcurv; über 20 Fachleute des Plattformanbieters VTEX [1][4][8]" },
      { merkmal: "Vorgehen", inhalt: "Agile Umsetzung in interdisziplinären Teams aus IT und Fachbereich [1]; dazu klassische Steuerungselemente wie Plattformauswahl, Vertragsphase und externer Audit. Die Einordnung als „hybrid“ ist eine eigene Einschätzung der Fallstudie, nicht OBIs Wortwahl" },
      { merkmal: "Zeitraum", inhalt: "Entscheidung Okt. 2022 → Entwicklung ab Jan. 2023 → schrittweiser Go-live ab Okt./Nov. 2023 → Deutschland vollständig umgestellt Feb. 2024 → internationaler Rollout ab 2025 geplant [1][4]" },
      { merkmal: "Budget", inhalt: "Ca. 16 Mio. € für die Umsetzung – hergeleitet aus Teamgröße, Dauer und Marktstundensätzen (Spanne 9,4 bis 22,8 Mio. €). OBI veröffentlicht weder Projektkosten noch IT-Budget [9][10][11]" },
      { merkmal: "Ergebnis", inhalt: "Neue Plattform in Deutschland live; Marktplatz mit deutlich größerem Sortiment; höhere Conversion Rate laut CIO (ohne Zahlen); Sonderpreis „Customer Experience“ beim Wettbewerb „CIO des Jahres 2024“ [1][3]" }
    ],

    vergleich: {
      vorgehen: "hybrid: agile Teams, klassische Steuerungselemente",
      einordnung: "eigene Einschätzung der Fallstudie; OBI spricht nur von agilen Methoden",
      einfuehrung: "Traffic-Share: Anteil der Besucher auf der neuen Plattform von 1 % auf 100 %, alte und neue Plattform parallel",
      methoden: ["M-29", "M-10", "M-17", "M-11"],
      ergebnis: "Deutschland seit Feb. 2024 vollständig umgestellt; laut Audit doppelt so schnelle Time-to-Market"
    },

    zeitstrahl: {
      von: "2022-01", bis: "2025-09",
      phasen: [
        { name: "Initiierung / Auswahl", von: "2022-02", bis: "2022-10", typ: "planung" },
        { name: "Vertrag", von: "2022-10", bis: "2023-01", typ: "planung" },
        { name: "Agile Umsetzung", von: "2023-01", bis: "2024-02", typ: "umsetzung" },
        { name: "Rollout (Traffic-Share)", von: "2023-10", bis: "2024-02", typ: "test", zeile: 1 },
        { name: "Abschluss / Ausbau", von: "2024-02", bis: "2025-09", typ: "betrieb" }
      ],
      meilensteine: [
        { datum: "2022-06", anzeige: "2022", titel: "Plattformauswahl", text: "Marktstudie; der Entscheidungsprozess dauert über acht Monate [8]." },
        { datum: "2022-10", anzeige: "Okt. 2022", titel: "Entscheidung", text: "Das Management beschließt die Ablösung; Wahl von VTEX [1]." },
        { datum: "2022-12", anzeige: "Ende 2022", titel: "Vertrag mit Risikoanalyse", text: "Das größte Risiko wird erkannt: der Umstieg der Teams auf die neue Technik. Gegenmaßnahme: Spezialisten des Anbieters in jedem Team [8]." },
        { datum: "2023-01", anzeige: "Jan. 2023", titel: "Start der Entwicklung", text: "Coding beginnt; agile Teams aus IT und Fachbereich [4][1]." },
        { datum: "2023-10", anzeige: "Okt./Nov. 2023", titel: "Go-live mit 1 %", text: "1 % der Besucher nutzt die neue Plattform, alte und neue laufen parallel. Go-live laut [4] im Oktober, laut [1] ab November 2023." },
        { datum: "2024-02", anzeige: "Feb. 2024", titel: "Deutschland 100 %", text: "Der alte Shop ist für Deutschland abgelöst [4]." },
        { datum: "2024-10", anzeige: "Okt./Nov. 2024", titel: "Auszeichnung", text: "Sonderpreis „Customer Experience“ beim Wettbewerb „CIO des Jahres 2024“ [1][3]." },
        { datum: "2025-03", anzeige: "ab 2025", titel: "International (geplant)", text: "Rollout in weitere OBI-Länder geplant; ob er umgesetzt wurde, ist in den Quellen nicht belegt [1]." }
      ],
      hinweis: "Phasenbänder schematisch, an den Daten der Fallstudie ausgerichtet."
    },

    video: null,

    sollIst: {
      hinweis: "Soll-Ist-Vergleich aus der Fallstudie. Vorab: OBI hat weder Ist-Kosten noch einen geplanten Endtermin veröffentlicht, und es gibt keine Kennzahlen in Prozent.",
      zeilen: [
        { kriterium: "Altplattform ablösen", soll: "Hybris/AX-Monolith ersetzen", ist: "Deutschland seit Feb. 2024 vollständig auf VTEX [4]", bewertung: "erreicht (DE)", stufe: "erreicht" },
        { kriterium: "Marktplatz", soll: "Drittanbieter integrieren", ist: "Marktplatz live, deutlich größeres Sortiment [1][6]", bewertung: "erreicht", stufe: "erreicht" },
        { kriterium: "Omnichannel / Franchise", soll: "Märkte und Online auf einer Plattform", ist: "349 Märkte als eigene Konten; Click & Collect in 2 Std. [7][4]", bewertung: "erreicht", stufe: "erreicht" },
        { kriterium: "Schnellere Entwicklung", soll: "Kürzere Time-to-Market", ist: "Laut Audit doppelt so schnell wie vergleichbare Projekte; Teams liefern unabhängig aus [1][7]", bewertung: "erreicht (laut Audit)", stufe: "erreicht" },
        { kriterium: "Zeit", soll: "Nicht veröffentlicht", ist: "Entscheidung Okt. 2022 → Deutschland komplett Feb. 2024 (rund 16 Monate)", bewertung: "nicht bewertbar", stufe: "nicht-bewertbar" },
        { kriterium: "Budget", soll: "Ca. 16 Mio. € (hergeleitet)", ist: "Keine Überschreitung öffentlich bekannt; Ist-Kosten nicht veröffentlicht", bewertung: "nicht bewertbar", stufe: "nicht-bewertbar" },
        { kriterium: "Qualität", soll: "Stabiler Betrieb", ist: "Anfangs Fehler und Funktionslücken, behoben; Audit: robust und skalierbar [1]", bewertung: "erreicht mit Anlaufproblemen", stufe: "teilweise" },
        { kriterium: "Conversion", soll: "Steigern", ist: "Höher laut CIO [1]; während des Rollouts stabil oder besser [8]", bewertung: "erreicht (nicht beziffert)", stufe: "erreicht" },
        { kriterium: "International", soll: "Weitere Länder", ist: "Für 2025 geplant [1]; Umsetzung nicht belegt", bewertung: "offen", stufe: "offen" }
      ],
      fazit: "Das Budget von ca. 16 Mio. € hat OBI nicht veröffentlicht; die Fallstudie hat es aus Teamgröße, Dauer und Marktstundensätzen hergeleitet. Plattformgebühren, weitere Software und die Vorphase sind darin nicht enthalten. Termin- und Kosteneinhaltung lassen sich mangels veröffentlichter Plandaten nicht prüfen. Nach dem Go-live traten Fehler und Funktionslücken auf, die in den Tests nicht aufgefallen waren; sie wurden priorisiert behoben – in einer Phase kurz vor dem wichtigen Frühjahrsgeschäft, die laut CIO für die Teams belastend war [1]. Angaben zu Programmmanagement und Herstellerspezialisten stammen aus Anbieterquellen [7][8]."
    },

    erfolgsfaktoren: [
      { titel: "Standard statt Eigenbau", text: "Eine Plattform, die Marktplatz und Franchise ohne viel Eigenentwicklung abdeckt, schont das kleine Team [4]." },
      { titel: "Risiken früh adressieren", text: "Das Onboarding-Risiko wurde schon im Vertrag erkannt; Herstellerexperten saßen in den Teams [8]." },
      { titel: "Kein Big Bang", text: "Traffic-Share-Rollout und Parallelbetrieb senkten das Risiko eines Fehlstarts deutlich [1][4]." },
      { titel: "Business und IT gemeinsam", text: "Interdisziplinäres Team aus IT und Fachbereich [1]." },
      { titel: "Engagement des Partners", text: "Laut CIO entscheidend, als es zwischenzeitlich Zweifel gab [1]." },
      { titel: "Unabhängige Prüfung", text: "Ein externer Audit schafft Vertrauen bei Management und Stakeholdern [1]." }
    ],

    lernen: [
      "Prüfen Sie Standardsoftware, bevor Sie selbst bauen – besonders, wenn Ihr Team klein ist.",
      "Benennen Sie das größte Risiko schon vor dem Vertragsschluss und vereinbaren Sie die Gegenmaßnahme mit dem Anbieter.",
      "Schalten Sie neue Systeme schrittweise frei und lassen Sie Alt und Neu eine Zeit lang parallel laufen – Tests vor dem Go-live finden nicht alle Fehler.",
      "Legen Sie den Go-live nicht direkt vor Ihr wichtigstes Saisongeschäft.",
      "Überzeugen Sie intern früh und intensiv, wenn Sie einen wenig bekannten Anbieter wählen."
    ],

    quellenHinweis: "Abrufstand laut Fallstudie: 8. Dezember 2026. Angaben des Plattformanbieters ([7], [8]) sind mit Vorsicht zu lesen. Für [11] und [12] nennt die Fallstudie keine Internetadresse.",
    quellen: [
      { nr: 1, text: "Maier, F. (17.10.2024): „CIO des Jahres 2024: Alles machbar – bei Obi“. CIO.de.", url: "https://www.cio.de/article/3700225/alles-machbar-bei-obi-2.html" },
      { nr: 2, text: "Computerwoche (17.10.2024): „Alles machbar – bei Obi“ (Zweitveröffentlichung des Beitrags [1]).", url: "https://www.computerwoche.de/article/3564327/alles-machbar-bei-obi.html" },
      { nr: 3, text: "Schmöl, R. (06.11.2024): „CIO des Jahres 2024 – das sind die Gewinner“. CIO.de.", url: "https://www.cio.de/article/3700666/" },
      { nr: 4, text: "Chillingworth, M. (30.07.2024): „CIO interview – OBI’s Tim Engler replatforms online retail“. diginomica.", url: "https://diginomica.com/cio-interview-obis-tim-engler-replatforms-online-retail" },
      { nr: 5, text: "OBI Group Holding: Unternehmensseite und Pressebereich, „OBI in Zahlen“ (Geschäftsjahr 2024).", url: "https://www.obi.de/corporate/en", url2: "https://www.obi.de/corporate/en/press" },
      { nr: 6, text: "OBI Group Holding: Strategie (Franchise, kuratierter OBI Marktplatz).", url: "https://www.obi.de/corporate/strategie" },
      { nr: 7, text: "VTEX (Pressemitteilung, 08.05.2024): „VTEX supports OBI in unlocking new market potential and accelerating business growth“ (Anbieterangabe).", url: "https://vtex.com/gb-en/press/vtex-obi-unlocking-market-potential" },
      { nr: 8, text: "Business Review (05.06.2024): Bericht zur VTEX-Implementierung bei OBI (Programmmanagement, Teamaufstellung, Rollout); stützt sich auf Angaben von VTEX.", url: "https://business-review.eu/?p=261613" },
      { nr: 9, text: "CIO.de: „OBI Group Holding SE & Co. KGaA – IT-Fakten und IT-Strategie“ (IT-Budget: keine Angabe; rund 400 IT-Mitarbeitende, Stand 30.04.2024).", url: "https://www.cio.de/article/3701077/" },
      { nr: 10, text: "freelancermap (Pressemitteilung, 22.04.2024): „Freelancer-Kompass 2024: Ø-Stundensatz steigt auf 102 Euro“.", url: "https://www.freelancermap.de/media/press_release/PM-Freelancer-Kompass-2024.pdf" },
      { nr: 11, text: "Statistisches Bundesamt (Destatis): Arbeitskosten je geleistete Stunde 2024 (43,40 €), Pressemitteilung vom 30.04.2025, berichtet u. a. von epd/evangelisch.de.", url: "" },
      { nr: 12, text: "VTEX: Earnings Call zum 4. Quartal 2024 (Transkript, 25.02.2025), Aussage zum Umsatzmodell. VTEX Investor Relations.", url: "" },
      { nr: 13, text: "Weber, B.: „Obi radically revamps its IT with Microsoft, Blue Yonder, McKinsey and Vusiongroup“ (Bericht von den EHI TechDays). retail-optimiser.de", url: "https://www.retail-optimiser.de/" }
    ]
  }
];


/* --------------------------------------------------------------------------
   Methoden (17 Methoden aus Abschnitt 8.1, Felder aus dem Excel-Blatt
   „PM-Methoden“)
   --------------------------------------------------------------------------
   id, anker          Excel-ID und Anker auf methodenwelt.html (#m-27)
   name, kurzname     Name aus der Excel / kurzer Name für Kacheln
   phase              Phase für Startseite und Phasenfilter (Abschnitt 8.1)
   projektphase       Text der Excel-Spalte „Projektphase“
   projekte           Projekte mit ✓ in der Excel (IDs wie oben)
   umsetzung          Spalte „Umsetzung im Projekt“, aufgeteilt je Projekt
   Weitere Felder 1:1 aus der Excel. Kernschritte, Quellen, Belegstärke,
   typische Fehler, Rollen und Alternativen werden derzeit nicht angezeigt.
   -------------------------------------------------------------------------- */
var methoden = [
  {
    id: "M-27",
    anker: "m-27",
    name: "Phasen-Gates mit Freigabeentscheidung (Stage-Gate)",
    kurzname: "Phasen-Gates/Stage-Gate",
    phase: "Initiierung",
    typ: "Methode",
    kategorie: "Steuerung",
    kurzbeschreibung: "Das Projekt ist in Phasen geteilt; am Ende jeder Phase entscheidet ein Gremium anhand fester Kriterien, ob es weitergeht.",
    ziel: "Fehlentwicklungen stoppen, bevor viel Geld in die nächste Phase fließt.",
    kernschritte: ["Phasen und Gates festlegen", "Kriterien je Gate definieren (z. B. Risiken bekannt, Tests bestanden)", "Nachweise vorlegen", "Entscheiden: weiter, nacharbeiten oder abbrechen", "Entscheidung dokumentieren"],
    projektphase: "alle Phasen",
    vorgehensmodell: "klassisch, hybrid",
    projektarten: "alle",
    eignungKMU: "ja",
    einfuehrungsaufwand: "niedrig",
    projekte: ["otto", "gotthard", "obi"],
    anzahlProjekte: 3,
    umsetzung: {
      otto: "Erster Meilenstein als Risiko-Gate: Erst wenn alle großen Risiken bekannt und mit Maßnahmen hinterlegt waren, ging es weiter.",
      gotthard: "Der Testbetrieb musste alle Nachweise für die Betriebsbewilligung liefern; erst nach Freigabe durch das BAV begann der Probebetrieb.",
      obi: "Managementbeschluss im Oktober 2022 als formale Freigabe für die Ablösung der alten Plattform.",
    },
    quellen: "T4, G4, G9, B1",
    belegstaerke: "direkt belegt",
    vorteile: ["Klare Entscheidungspunkte", "Abbruch möglich, bevor es teuer wird", "Management bleibt eingebunden"],
    grenzen: ["Warten auf Entscheidungen verzögert", "Gates werden zur Formalie"],
    typischeFehler: ["Gate-Kriterien zu vage", "Gates trotz offener Punkte durchgewunken"],
    rollen: "Lenkungsausschuss bzw. Management, Projektleitung",
    alternativen: ["Laufende Priorisierung ohne feste Gates (agil)", "Meilensteine ohne formale Freigabe"],
    leitfrage: "Hat ein Gate in Ihrem Unternehmen schon einmal ein Projekt gestoppt?",
  },
  {
    id: "M-16",
    anker: "m-16",
    name: "Stakeholdermanagement und Einbindung Betroffener",
    kurzname: "Stakeholdermanagement",
    phase: "Initiierung",
    typ: "Arbeitsweise",
    kategorie: "Kommunikation",
    kurzbeschreibung: "Alle, die vom Projekt betroffen sind oder es beeinflussen (Fachbereiche, Mitarbeitende, Öffentlichkeit), früh informieren und beteiligen.",
    ziel: "Akzeptanz schaffen, Widerstände früh erkennen, Wissen der Betroffenen nutzen.",
    kernschritte: ["Stakeholder identifizieren", "Informations- und Beteiligungsformate wählen", "Früh informieren", "Rückmeldungen aufnehmen", "Ergebnisse sichtbar machen (z. B. Eröffnung)"],
    projektphase: "Initiierung, Abschluss",
    vorgehensmodell: "unabhängig",
    projektarten: "alle",
    eignungKMU: "ja",
    einfuehrungsaufwand: "mittel",
    projekte: ["london", "otto", "kehl", "gotthard", "obi"],
    anzahlProjekte: 5,
    umsetzung: {
      london: "Vereinbarungen mit dem Gewerkschaftsbund TUC; Ausschreibungsplattform „CompeteFor“ öffnete Aufträge für Firmen jeder Größe; zehn öffentliche Meilensteine pro Jahr.",
      otto: "Gremium „FÜP“ (fachübergreifend für Prozesse) band die Fachbereiche ein, dazu Veranstaltungen und Intranet; auch Vertrieb, Marketing und Einkauf stellten auf „mobile first“ um.",
      kehl: "Tramfest mit rund 110.000 Fahrgästen am Eröffnungswochenende; öffentlicher Ratsbeschluss zum Namen der Rheinbrücke.",
      gotthard: "Volksabstimmung 1998 über die Finanzierung der NEAT.",
      obi: "Erhebliche Überzeugungsarbeit im eigenen Haus für einen in Europa kaum bekannten Anbieter; Fachbereiche im interdisziplinären Team.",
    },
    quellen: "O1, T4, K1, G1, B1",
    belegstaerke: "direkt belegt",
    vorteile: ["Akzeptanz", "Weniger Widerstand", "Legitimation"],
    grenzen: ["Kostet Zeit", "Nicht alle Erwartungen erfüllbar"],
    typischeFehler: ["Erst informieren, wenn alles schon entschieden ist"],
    rollen: "Projektleitung, Projektkommunikation, Auftraggeber",
    alternativen: ["Reine Information ohne Beteiligung", "Nur Schlüsselpersonen einbinden"],
    leitfrage: "Wie binden Sie Mitarbeitende, Kunden oder Partner ein, die von Ihrem Projekt betroffen sind?",
  },
  {
    id: "M-30",
    anker: "m-30",
    name: "Klassisches Phasenmodell (Wasserfall)",
    kurzname: "Klassisches Phasenmodell/Wasserfall",
    phase: "Initiierung",
    typ: "Methode",
    kategorie: "Vorgehensmodell",
    kurzbeschreibung: "Phasen laufen nacheinander ab; jede Phase liefert ein Ergebnis, auf dem die nächste aufbaut. Umfang und Ziele stehen am Anfang fest.",
    ziel: "Planbare Umsetzung, wenn die Ziele feststehen und das Ergebnis nur als Ganzes nutzbar ist.",
    kernschritte: ["Anforderungen festlegen", "Planung und Entwurf", "Umsetzung", "Testen", "Einführung und Betrieb"],
    projektphase: "alle Phasen",
    vorgehensmodell: "klassisch",
    projektarten: "Bau, Infrastruktur, regulierte Projekte",
    eignungKMU: "ja",
    einfuehrungsaufwand: "niedrig",
    projekte: ["london", "kehl", "gotthard"],
    anzahlProjekte: 3,
    umsetzung: {
      london: "Fester Umfang und unverrückbarer Termin (Spielbeginn 27.07.2012); Änderungen nur über ein geregeltes Verfahren (Einordnung der Gruppe).",
      kehl: "Rund drei Jahre gemeinsame Studien, Finanzierung gesichert (Dez. 2013), Bau ab 2014, Testfahrten Anfang 2017, Inbetriebnahme April 2017 (aus dem Ablauf abgeleitet).",
      gotthard: "Idee und Planung, Finanzierung 1998, Vortrieb ab 1999, Ausbau und Bahntechnik, Testbetrieb, Übergabe, Probebetrieb, Fahrplanbetrieb; jede Phase baut auf der vorigen auf (Einordnung der Gruppe).",
    },
    quellen: "O1, K1, K2, G1, G4",
    belegstaerke: "abgeleitet",
    vorteile: ["Klare Struktur", "Gut planbar und kontrollierbar", "Passt, wenn nur das fertige Ganze nutzbar ist"],
    grenzen: ["Späte Änderungen sind teuer", "Fehler fallen oft erst beim Testen auf"],
    typischeFehler: ["Anforderungen zu früh als endgültig betrachtet", "Testphase am Ende gekürzt"],
    rollen: "Projektleitung, Auftraggeber, Fachplaner",
    alternativen: ["V-Modell (zu jeder Phase ein Test)", "Spiralmodell (mehrere Runden)", "Agiles oder hybrides Vorgehen"],
    leitfrage: "Bei welchen Ihrer Projekte ist das Ergebnis erst als Ganzes nutzbar?",
  },
  {
    id: "M-26",
    anker: "m-26",
    name: "Agiles Vorgehen in kurzen Zyklen (Scrum o. Ä.)",
    kurzname: "Agiles Vorgehen",
    phase: "Initiierung",
    typ: "Methode",
    kategorie: "Vorgehensmodell",
    kurzbeschreibung: "Arbeit in kurzen, festen Zyklen (Sprints); nach jedem Zyklus gibt es ein nutzbares Ergebnis, der Plan wird laufend angepasst.",
    ziel: "Bei unklaren oder sich ändernden Anforderungen schnell lernen und früh nutzbare Ergebnisse liefern.",
    kernschritte: ["Product Backlog erstellen und priorisieren", "Sprint planen", "Im Sprint umsetzen, täglich abstimmen (Daily Scrum)", "Ergebnis im Sprint Review zeigen", "Zusammenarbeit in der Retrospektive verbessern"],
    projektphase: "Durchführung",
    vorgehensmodell: "agil",
    projektarten: "IT, Software, Produktentwicklung",
    eignungKMU: "ja",
    einfuehrungsaufwand: "mittel",
    projekte: ["otto", "obi"],
    anzahlProjekte: 2,
    umsetzung: {
      otto: "13 Teams in Sprints, tägliches Scrum of Scrums, Sprint-Abschlussmeetings; je Feature Discovery, User Stories und MVP. Statt Product Owner und Scrum Master eine Triade je Team.",
      obi: "Agile Methoden in interdisziplinären Teams; konkrete Scrum-Elemente (Sprintlänge, Rollen, Meetings) sind nicht veröffentlicht.",
    },
    quellen: "T4, B1",
    belegstaerke: "direkt belegt",
    vorteile: ["Früh nutzbare Ergebnisse", "Änderungen jederzeit möglich", "Transparenz durch regelmäßige Reviews"],
    grenzen: ["Ergebnis muss sich in nutzbaren Teilen liefern lassen (passt z. B. nicht für einen Tunnel)", "Gesamttermin und -umfang schwerer zuzusagen", "Braucht erfahrene, selbstorganisierte Teams"],
    typischeFehler: ["Scrum-Begriffe ohne echte Selbstorganisation", "Product Owner ohne Entscheidungsbefugnis", "Retrospektiven fallen weg"],
    rollen: "Product Owner, Scrum Master, Entwicklungsteam",
    alternativen: ["Kanban (ohne feste Sprints)", "Wasserfall- oder V-Modell", "Hybrides Vorgehen: klassische Steuerung, agile Umsetzung"],
    leitfrage: "Welche Ihrer Projekte lassen sich in kleinen, nutzbaren Teilen liefern, und welche nicht?",
  },
  {
    id: "M-29",
    anker: "m-29",
    name: "Hybrides Vorgehen: klassische Steuerung, agile Umsetzung",
    kurzname: "Hybrides Vorgehen",
    phase: "Initiierung",
    typ: "Methode",
    kategorie: "Vorgehensmodell",
    kurzbeschreibung: "Auf Programmebene wird klassisch mit Meilensteinen, Budget und Risiko-Gates gesteuert, in den Teams agil in Sprints gearbeitet.",
    ziel: "Planungssicherheit für das Management und Flexibilität für die Teams verbinden.",
    kernschritte: ["Festlegen, was fix ist (Zeit, Budget) und was variabel (Umfang)", "Programmebene mit Meilensteinen und Risikomanagement aufsetzen", "Teams agil arbeiten lassen", "Ebenen über feste Termine verzahnen (z. B. Scrum of Scrums, Sprint-Demos)", "Ergebnisse regelmäßig gegen die Ziele prüfen"],
    projektphase: "alle Phasen",
    vorgehensmodell: "hybrid",
    projektarten: "IT, Produktentwicklung, Digitalisierung",
    eignungKMU: "ja",
    einfuehrungsaufwand: "mittel",
    projekte: ["otto", "obi"],
    anzahlProjekte: 2,
    umsetzung: {
      otto: "Klassische Programmebene (Kick-off, Risiko-Gate, monatliches Projektmeeting, Gremium FÜP) über 13 agilen Teams; Zeit und Budget fix, Umfang variabel; dafür 2016 beim Deutschen Project Excellence Award der GPM ausgezeichnet.",
      obi: "Agile Teams, dazu klassische Elemente wie Plattformauswahl, Managementbeschluss, Risikoanalyse in der Vertragsphase und externer Audit (Einordnung als hybrid ist eigene Einschätzung).",
    },
    quellen: "T4, T5, B1, B4",
    belegstaerke: "teilweise abgeleitet",
    vorteile: ["Management bekommt feste Termine und Budgets", "Teams behalten Freiheit bei der Umsetzung", "Laut Otto sogar höhere Planungssicherheit"],
    grenzen: ["Zwei Denkweisen müssen zusammenpassen", "Abstimmungsaufwand zwischen den Ebenen"],
    typischeFehler: ["Agile Teams mit klassischen Detailplänen steuern", "Unklar, was fix und was variabel ist"],
    rollen: "Programmmanagement, Projektleitung, Teams, Risikomanager",
    alternativen: ["Rein agil (z. B. skaliertes Scrum)", "Rein klassisch (Wasserfall)"],
    leitfrage: "Was ist in Ihren Projekten fest vorgegeben, und wo dürfen die Teams selbst entscheiden?",
  },
  {
    id: "M-01",
    anker: "m-01",
    name: "Zerlegung in Lose, Abschnitte oder Teilsysteme",
    kurzname: "Zerlegung in Teilsysteme/Projektstrukturplan",
    phase: "Planung",
    typ: "Methode",
    kategorie: "Planung",
    kurzbeschreibung: "Gesamtprojekt in überschaubare, möglichst unabhängige Teile gliedern, die getrennt geplant, vergeben und umgesetzt werden.",
    ziel: "Komplexität reduzieren, Verantwortung klar zuordnen, Teile parallel bearbeiten.",
    kernschritte: ["Gesamtumfang erfassen", "Nach Ort, Funktion oder Ergebnis schneiden", "Schnittstellen zwischen den Teilen festlegen", "Je Teil Verantwortliche, Budget und Termine bestimmen", "Teile im Projektstrukturplan zusammenführen"],
    projektphase: "Planung",
    vorgehensmodell: "unabhängig",
    projektarten: "alle",
    eignungKMU: "ja",
    einfuehrungsaufwand: "niedrig",
    projekte: ["london", "otto", "kehl", "gotthard", "obi"],
    anzahlProjekte: 5,
    umsetzung: {
      london: "Über 1.600 Unternehmen direkt beauftragt; Bauprogramm in Spielstätten, Olympisches Dorf, Medienzentrum und Infrastruktur geteilt; über 100 NEC3-Verträge.",
      otto: "13 Teams; jedes Feature mit eigener Discovery-Phase, User Stories und MVP.",
      kehl: "zwei Bauabschnitte (2,7 km bis Kehl Bahnhof, 1,1 km bis Rathaus), Kosten getrennt nach französischer und deutscher Seite.",
      gotthard: "Projektstrukturplan: Tunnel in fünf Teilabschnitte mit drei Zwischenangriffen geteilt, jeder Abschnitt von einer eigenen Arbeitsgemeinschaft gebaut; Eröffnung als eigenes Projekt mit drei Teilprojekten.",
      obi: "modulare, API-basierte Plattform statt Monolith; Teams bauen, testen und liefern ihre Bausteine unabhängig aus; Suche und Kundenservice als eigene Komponenten angebunden.",
    },
    quellen: "O1, O7, T4, K1, K2, K3, G7, G8, G15, B1, B2, B3",
    belegstaerke: "direkt belegt",
    vorteile: ["Überschaubare Teilaufgaben", "Klare Verantwortung je Teil", "Grundlage für Parallelisierung und Vergabe"],
    grenzen: ["Mehr Schnittstellen, die abgestimmt werden müssen", "Gesamtsicht kann verloren gehen"],
    typischeFehler: ["Schnitt nach Abteilungen statt nach Ergebnis", "Schnittstellen nicht festgelegt"],
    rollen: "Projektleitung, Teilprojektleiter",
    alternativen: ["Gesamtauftrag an einen Generalunternehmer", "Projekt ohne Teilprojekte als Ganzes steuern"],
    leitfrage: "Nach welchen Kriterien teilen Sie Ihre Projekte in Teilprojekte auf?",
  },
  {
    id: "M-02",
    anker: "m-02",
    name: "Meilensteinplanung",
    kurzname: "Meilensteinplanung",
    phase: "Planung",
    typ: "Methode",
    kategorie: "Planung",
    kurzbeschreibung: "Wichtige Zwischenziele mit festem Termin festlegen, an denen der Fortschritt geprüft wird.",
    ziel: "Fortschritt messbar machen, feste Entscheidungspunkte schaffen.",
    kernschritte: ["Prüfbare Ergebnisse als Meilensteine definieren", "Termine und Erfüllungskriterien festlegen", "Im Terminplan/Gantt eintragen", "Erreichen regelmäßig prüfen", "Abweichungen eskalieren"],
    projektphase: "Planung, Durchführung",
    vorgehensmodell: "klassisch, hybrid",
    projektarten: "alle",
    eignungKMU: "ja",
    einfuehrungsaufwand: "niedrig",
    projekte: ["london", "otto", "kehl", "gotthard"],
    anzahlProjekte: 4,
    umsetzung: {
      london: "Jedes Jahr zehn öffentliche Meilensteine; Aquatics Centre am 27.07.2011 fertig, genau ein Jahr vor dem unverrückbaren Spielbeginn am 27.07.2012.",
      otto: "Meilensteine im Kick-off gemeinsam erarbeitet; Proof of Concept Nov. 2013, A/B-Test Jan. 2015, offizieller Launch 09.04.2015.",
      kehl: "Testfahrten Jan./Feb. 2017, Belastungsproben Feb. 2017, Eröffnung 29.04.2017, Rathaus-Abschnitt 23.11.2018 (aus dem Ablauf abgeleitet).",
      gotthard: "Meilensteine u. a. Finanzierung 1998, Hauptdurchschlag 15.10.2010 (Oströhre) und 23.03.2011 (Weströhre), Design Freeze 13.06.2012, Start Testbetrieb 01.10.2015, Übergabe 01.06.2016, Fahrplanbetrieb 11.12.2016.",
    },
    quellen: "O1, T1, T2, T4, T6, K1, K3, G1, G2, G4, G9, G10",
    belegstaerke: "teilweise abgeleitet",
    vorteile: ["Einfacher Überblick für Auftraggeber", "Verzug fällt früh auf", "Sichtbare Zwischenerfolge"],
    grenzen: ["Zeigt nur Zeitpunkte, nicht den Fortschritt dazwischen", "Bei unklaren Anforderungen schwer festzulegen"],
    typischeFehler: ["Meilenstein als Tätigkeit statt als prüfbares Ergebnis", "Zu viele Meilensteine"],
    rollen: "Projektleitung, Auftraggeber",
    alternativen: ["Sprint-Reviews in festen Zyklen (agil)", "Stage-Gate mit Go/No-Go-Entscheidungen", "Detaillierter Netzplan"],
    leitfrage: "Woran erkennen Sie in Ihren Projekten, dass ein Meilenstein wirklich erreicht ist?",
  },
  {
    id: "M-28",
    anker: "m-28",
    name: "Ressourcenplanung",
    kurzname: "Ressourcenplanung",
    phase: "Planung",
    typ: "Methode",
    kategorie: "Planung",
    kurzbeschreibung: "Planen, welches Personal, Material und welche Maschinen das Projekt wann braucht, und Engpässe früh ausgleichen.",
    ziel: "Engpässe vermeiden, Personal und Mittel rechtzeitig sichern.",
    kernschritte: ["Bedarf ermitteln", "Verfügbarkeit klären", "Engpässe erkennen", "Engpässe ausgleichen (verschieben, zukaufen, mieten)", "Plan regelmäßig aktualisieren"],
    projektphase: "Planung, Durchführung",
    vorgehensmodell: "unabhängig",
    projektarten: "alle",
    eignungKMU: "ja",
    einfuehrungsaufwand: "niedrig",
    projekte: ["otto", "gotthard"],
    anzahlProjekte: 2,
    umsetzung: {
      otto: "Ressourcenplanung im Kick-off gemeinsam mit ausgewählten Teammitgliedern erarbeitet.",
      gotthard: "Vier Tunnelbohrmaschinen für rund 85 km; für den Testbetrieb mietete die ATG Lokpersonal und Züge von der SBB und für Tests mit 275 km/h den ICE-S aus Deutschland.",
    },
    quellen: "T4, G9, G10, G13",
    belegstaerke: "direkt belegt",
    vorteile: ["Engpässe werden früh sichtbar", "Realistische Terminplanung"],
    grenzen: ["Aufwendig bei vielen parallelen Projekten", "Schätzungen oft ungenau"],
    typischeFehler: ["Personen zu 100 % verplant", "Planung nur einmal zu Beginn"],
    rollen: "Projektleitung, Linienvorgesetzte, Einkauf",
    alternativen: ["Feste Teams mit stabiler Besetzung (agil)", "Kapazität bei Bedarf extern zukaufen"],
    leitfrage: "Wie verhindern Sie, dass dieselben Personen in zu vielen Projekten gleichzeitig eingeplant sind?",
  },
  {
    id: "M-05",
    anker: "m-05",
    name: "Klare Rollenteilung",
    kurzname: "Klare Rollenteilung",
    phase: "Planung",
    typ: "Arbeitsweise",
    kategorie: "Organisation",
    kurzbeschreibung: "Aufgaben, Befugnisse und Verantwortung aller Beteiligten eindeutig festlegen.",
    ziel: "Doppelarbeit und Verantwortungslücken vermeiden, schnelle Entscheidungen ermöglichen.",
    kernschritte: ["Rollen definieren", "Entscheidungsbefugnisse festlegen", "Verantwortungsmatrix (z. B. RACI) erstellen", "Allen Beteiligten kommunizieren", "Bei Änderungen aktualisieren"],
    projektphase: "Initiierung, Planung",
    vorgehensmodell: "unabhängig",
    projektarten: "alle",
    eignungKMU: "ja",
    einfuehrungsaufwand: "niedrig",
    projekte: ["london", "otto", "gotthard", "obi"],
    anzahlProjekte: 4,
    umsetzung: {
      london: "ODA als Bauherrin mit einem Board aus sieben Mitgliedern; CLM als Delivery Partner; Ausschüsse mit klaren Aufgaben: Audit Committee, Commercial Board (Verträge), Programme Change Board (Änderungen).",
      otto: "Projektleitung und Programm-Management getrennt; je Team eine Triade (Project Lead, Technical Designer, Business Designer) statt Product Owner und Scrum Master; neutrale Risikomanagerin.",
      gotthard: "Eidgenossenschaft als Auftraggeberin, AlpTransit Gotthard AG als Bauherrin, Bundesamt für Verkehr als Aufsicht, NEAT-Aufsichtsdelegation als Oberaufsicht, SBB als Betreiberin.",
      obi: "CIO mit Gesamtverantwortung, Systemintegrator Mindcurv für die Umsetzung, Plattformanbieter VTEX mit Lösungsarchitekten und Programmmanager, McFadyen als unabhängiger Auditor.",
    },
    quellen: "O1, T4, G1, G4, G9, B1, B2, B4",
    belegstaerke: "direkt belegt",
    vorteile: ["Schnelle Entscheidungen", "Klare Ansprechpartner", "Weniger Konflikte"],
    grenzen: ["Starre Rollen können Zusammenarbeit bremsen", "Pflegeaufwand bei Personalwechsel"],
    typischeFehler: ["Rollen nur auf dem Papier", "Verantwortung ohne Entscheidungsbefugnis"],
    rollen: "Auftraggeber, Projektleitung",
    alternativen: ["Selbstorganisierte Teams mit wechselnder Verantwortung", "Projekt in der Linienorganisation ohne eigene Rollen"],
    leitfrage: "Wer darf in Ihren Projekten über Budget- und Terminänderungen entscheiden?",
  },
  {
    id: "M-17",
    anker: "m-17",
    name: "Risikomanagement mit Risikobewertung",
    kurzname: "Risikomanagement",
    phase: "Durchführung",
    typ: "Methode",
    kategorie: "Risiko",
    kurzbeschreibung: "Risiken systematisch erkennen, nach Wahrscheinlichkeit und Auswirkung bewerten und Gegenmaßnahmen festlegen.",
    ziel: "Überraschungen vermeiden, Budget und Termine absichern.",
    kernschritte: ["Risiken sammeln", "Nach Wahrscheinlichkeit und Auswirkung bewerten", "Verantwortliche je Risiko benennen", "Maßnahmen festlegen (vermeiden, verringern, übertragen, akzeptieren)", "Risikoregister regelmäßig aktualisieren"],
    projektphase: "alle Phasen",
    vorgehensmodell: "unabhängig",
    projektarten: "alle",
    eignungKMU: "ja",
    einfuehrungsaufwand: "mittel",
    projekte: ["london", "otto", "gotthard", "obi"],
    anzahlProjekte: 4,
    umsetzung: {
      london: "Risikosteuerung in drei Verteidigungslinien: Linienführung im Alltag, Planungsabteilung überwacht, interne Revision prüft unabhängig; Audit Committee überwacht das Risikomanagement.",
      otto: "Neutrale Risikomanagerin für übergreifende Risiken; Risiko-Gate als erster Meilenstein; riskanteste Aufgaben („Show-Stopper“) zuerst umgesetzt.",
      gotthard: "Risikopotenzial in Geld bewertet und neben der Kostenprognose geführt (Ende 2004 rund 1,1 Mrd. CHF, 2006 rund 1,4 Mrd. CHF); größtes Risiko Geologie, deshalb 2003 Inbetriebnahme von 2014 auf 2015 verschoben.",
      obi: "größtes Risiko (Umstieg der Teams auf die neue Technik) schon in der Vertragsphase erkannt, Gegenmaßnahme eingebettete Herstellerspezialisten; Traffic-Share-Rollout gegen das Big-Bang-Risiko.",
    },
    quellen: "O1, T4, G5, G14, G16, B1, B4",
    belegstaerke: "direkt belegt",
    vorteile: ["Probleme werden vorhersehbar", "Bessere Entscheidungsgrundlage"],
    grenzen: ["Aufwand", "Nicht jedes Risiko ist vorhersehbar"],
    typischeFehler: ["Risikoliste einmal erstellt und nie aktualisiert", "Risiken ohne Verantwortliche"],
    rollen: "Projektleitung, Risikoverantwortliche",
    alternativen: ["Kurze Iterationen, in denen Risiken früh sichtbar werden (agil)", "Pauschale Zeit- und Budgetpuffer"],
    leitfrage: "Wie oft schauen Sie in laufenden Projekten auf Ihre Risikoliste?",
  },
  {
    id: "M-19",
    anker: "m-19",
    name: "Änderungsmanagement mit Freigabestufen",
    kurzname: "Änderungsmanagement",
    phase: "Durchführung",
    typ: "Methode",
    kategorie: "Steuerung",
    kurzbeschreibung: "Jede Änderung am Umfang wird dokumentiert, in ihrer Wirkung auf Kosten und Termine bewertet und von der zuständigen Stelle freigegeben.",
    ziel: "Unkontrolliertes Wachstum des Projektumfangs verhindern.",
    kernschritte: ["Änderungsantrag stellen", "Auswirkung auf Kosten und Termine bewerten", "Freigabe je nach Befugnisstufe", "Plan anpassen", "Änderung dokumentieren"],
    projektphase: "Durchführung",
    vorgehensmodell: "klassisch, hybrid",
    projektarten: "alle",
    eignungKMU: "ja",
    einfuehrungsaufwand: "mittel",
    projekte: ["london", "gotthard"],
    anzahlProjekte: 2,
    umsetzung: {
      london: "Programme Change Board entschied über Änderungswünsche; Änderungen nach NEC3 mit transparenter Kosten- und Terminwirkung.",
      gotthard: "Design Freeze am 13.06.2012: BAV, SBB und ATG vereinbarten, keine späten Änderungen mehr aufzunehmen.",
    },
    quellen: "O1, O7, G2",
    belegstaerke: "direkt belegt",
    vorteile: ["Kosten jeder Änderung transparent", "Budgettreue"],
    grenzen: ["Bürokratie", "Verlangsamt Entscheidungen"],
    typischeFehler: ["Kleine Änderungen „nebenbei“ umsetzen", "Freigabe ohne Kostenbewertung"],
    rollen: "Änderungsgremium (Change Control Board), Projektleitung, Auftraggeber",
    alternativen: ["Priorisiertes Backlog, Änderungen werden laufend neu priorisiert (agil)", "Fester Umfang ohne Änderungen"],
    leitfrage: "Wie gehen Sie mit Änderungswünschen um, die mitten im Projekt kommen?",
  },
  {
    id: "M-22",
    anker: "m-22",
    name: "Regelmäßige Statusberichte und Regelkommunikation",
    kurzname: "Statusberichte und Regelkommunikation",
    phase: "Durchführung",
    typ: "Tool/Instrument",
    kategorie: "Steuerung",
    kurzbeschreibung: "In festen Abständen über Fortschritt, Kosten, Termine und Risiken berichten und feste Termine für Abstimmung und Entscheidungen haben.",
    ziel: "Transparenz für Auftraggeber und Aufsicht.",
    kernschritte: ["Rhythmus und Empfänger festlegen", "Einheitliche Vorlage (z. B. Ampel)", "Daten erheben", "Bericht verteilen und besprechen", "Maßnahmen ableiten"],
    projektphase: "Durchführung",
    vorgehensmodell: "klassisch, hybrid",
    projektarten: "alle",
    eignungKMU: "ja",
    einfuehrungsaufwand: "niedrig",
    projekte: ["london", "otto", "gotthard"],
    anzahlProjekte: 3,
    umsetzung: {
      london: "Jährlich zehn öffentliche Meilensteine und Jahresberichte; Prüfberichte des Rechnungshofs (NAO) zum Stand der Vorbereitungen.",
      otto: "Monatliches Projektmeeting aller Triaden und Führungskräfte; Sprint-Abschlussmeetings mit Ergebnispräsentation sorgten für „keine bösen Überraschungen“.",
      gotthard: "Regelmäßige NEAT-Standberichte des Bundesamts für Verkehr; die Aufsichtsdelegation des Parlaments bewertete sie jedes Jahr.",
    },
    quellen: "O1, O3, T4, G4, G12",
    belegstaerke: "direkt belegt",
    vorteile: ["Alle auf gleichem Stand", "Abweichungen werden sichtbar"],
    grenzen: ["Berichte werden geschönt", "Aufwand"],
    typischeFehler: ["Bericht ohne Konsequenzen", "Zu lang", "Immer alles „grün“"],
    rollen: "Projektleitung, Controlling, Empfänger",
    alternativen: ["Dashboard mit laufend aktuellen Daten", "Sprint-Review", "Kanban-Board"],
    leitfrage: "Welche drei Kennzahlen gehören in jeden Ihrer Statusberichte?",
  },
  {
    id: "M-24",
    anker: "m-24",
    name: "Reserven / Contingency",
    kurzname: "Reserven",
    phase: "Durchführung",
    typ: "Tool/Instrument",
    kategorie: "Risiko",
    kurzbeschreibung: "Ein Teil des Budgets wird für Unvorhergesehenes zurückgehalten und nur nach Regeln freigegeben.",
    ziel: "Risiken abfedern, ohne das Gesamtbudget zu sprengen.",
    kernschritte: ["Reserve aus der Risikoanalyse ableiten", "Getrennt vom Arbeitsbudget führen", "Freigaberegeln festlegen", "Verbrauch dokumentieren", "Nicht benötigte Reserve zurückgeben"],
    projektphase: "Planung, Durchführung",
    vorgehensmodell: "unabhängig",
    projektarten: "alle",
    eignungKMU: "ja",
    einfuehrungsaufwand: "niedrig",
    projekte: ["london", "gotthard"],
    anzahlProjekte: 2,
    umsetzung: {
      london: "Basisbudget 7.095 Mio. £ plus 1.004 Mio. £ Reserve der Geldgeber (Nov. 2007); auf 1 Mrd. £ der verfügbaren Mittel musste die ODA nicht zurückgreifen.",
      gotthard: "Eigener Verpflichtungskredit für Reserven; das Risikopotenzial wurde als Reserve eingeplant.",
    },
    quellen: "O1, G3, G5",
    belegstaerke: "direkt belegt",
    vorteile: ["Puffer gegen Unvorhergesehenes", "Weniger Nachforderungen"],
    grenzen: ["Reserve wird schnell als „freies Geld“ gesehen"],
    typischeFehler: ["Reserve im Arbeitsbudget versteckt", "Verbrauch ohne Regeln"],
    rollen: "Auftraggeber, Controlling",
    alternativen: ["Zeitpuffer statt Budgetreserve", "Umfang kürzen statt Budget erhöhen (agil: festes Budget, variabler Umfang)"],
    leitfrage: "Wer darf bei Ihnen auf die Projektreserve zugreifen?",
  },
  {
    id: "M-03",
    anker: "m-03",
    name: "Parallelisierung von Arbeiten",
    kurzname: "Parallelisierung",
    phase: "Durchführung",
    typ: "Methode",
    kategorie: "Planung",
    kurzbeschreibung: "Arbeiten, die nicht voneinander abhängen, gleichzeitig statt nacheinander ausführen.",
    ziel: "Projektdauer verkürzen.",
    kernschritte: ["Abhängigkeiten zwischen Vorgängen ermitteln (Netzplan)", "Unabhängige Vorgänge identifizieren", "Ressourcen für gleichzeitige Arbeit sichern", "Schnittstellen und Übergaben abstimmen", "Kritischen Pfad überwachen"],
    projektphase: "Planung, Durchführung",
    vorgehensmodell: "unabhängig",
    projektarten: "alle",
    eignungKMU: "eingeschränkt",
    einfuehrungsaufwand: "mittel",
    projekte: ["otto", "kehl", "gotthard"],
    anzahlProjekte: 3,
    umsetzung: {
      otto: "13 Teams arbeiteten parallel in Sprints, abgestimmt im täglichen Scrum of Scrums.",
      kehl: "überlappende Baufelder verkürzten die Bauzeit des zweiten Abschnitts von 30 auf 16 Monate.",
      gotthard: "An mehreren Stellen gleichzeitig gegraben; in fertigen Abschnitten wurde schon ausgebaut, während anderswo noch gebohrt wurde.",
    },
    quellen: "T4, K1, G8",
    belegstaerke: "direkt belegt",
    vorteile: ["Deutlich kürzere Dauer", "Bessere Auslastung"],
    grenzen: ["Braucht gleichzeitig mehr Personal und Geld", "Mehr Koordination", "Fehler in einem Teil können andere treffen"],
    typischeFehler: ["Versteckte Abhängigkeiten übersehen", "Dieselben Personen in mehreren parallelen Aufgaben verplant"],
    rollen: "Projektleitung, Terminplaner, Teilprojektleiter",
    alternativen: ["Aufgaben nacheinander abarbeiten", "Nur auf dem kritischen Pfad überlappen (Fast Tracking)", "Zusätzliche Ressourcen einsetzen (Crashing)"],
    leitfrage: "Welche Arbeiten in Ihren Projekten laufen nacheinander, obwohl sie gleichzeitig laufen könnten?",
  },
  {
    id: "M-11",
    anker: "m-11",
    name: "Integrierte, interdisziplinäre Teams",
    kurzname: "Interdisziplinäre Teams",
    phase: "Durchführung",
    typ: "Arbeitsweise",
    kategorie: "Organisation",
    kurzbeschreibung: "Fachleute aller benötigten Disziplinen arbeiten von Anfang an in einem Team zusammen.",
    ziel: "Abstimmungsschleifen verkürzen, Probleme früh gemeinsam lösen.",
    kernschritte: ["Benötigte Disziplinen bestimmen", "Team gemeinsam besetzen", "Gemeinsames Ziel festlegen", "Eng zusammenarbeiten (Ort, Termine)", "Gemeinsame Verantwortung für das Ergebnis"],
    projektphase: "Planung, Durchführung",
    vorgehensmodell: "agil, hybrid",
    projektarten: "alle",
    eignungKMU: "ja",
    einfuehrungsaufwand: "mittel",
    projekte: ["london", "otto", "obi"],
    anzahlProjekte: 3,
    umsetzung: {
      london: "Integriertes Planungs- und Bauteam aus Architekten, Ingenieuren und Baufirma beim Olympiastadion.",
      otto: "Discovery-Team aus UX-, Visual- und Interaction-Designern, Entwicklern und Produktmanager; Designer und Entwickler arbeiteten von Anfang an zusammen.",
      obi: "interdisziplinäres Team aus IT und Fachbereich, rund 120 interne und externe Mitarbeitende.",
    },
    quellen: "O8, T2, B1",
    belegstaerke: "direkt belegt",
    vorteile: ["Schnellere Entscheidungen", "Weniger Fehler bei Übergaben"],
    grenzen: ["Teammitglieder fehlen in ihrer Abteilung", "Konflikte zwischen Disziplinen"],
    typischeFehler: ["Team nur formal gemischt, Arbeit weiter in Abteilungen", "Team ohne Entscheidungsbefugnis"],
    rollen: "Teamleitung bzw. Product Owner, Fachexperten",
    alternativen: ["Bearbeitung nacheinander in den Abteilungen (Wasserfall)", "Matrixorganisation"],
    leitfrage: "Welche Abteilungen sind bei Ihren Projekten erst spät dabei und sollten früher eingebunden werden?",
  },
  {
    id: "M-04",
    anker: "m-04",
    name: "Tests und Abnahme vor Inbetriebnahme",
    kurzname: "Tests und Abnahme",
    phase: "Abschluss",
    typ: "Methode",
    kategorie: "Qualität",
    kurzbeschreibung: "Ergebnisse vor der Übergabe nach vorher festgelegten Kriterien prüfen und formell abnehmen.",
    ziel: "Fehler vor dem Einsatz finden, Verantwortung für die Übergabe klären.",
    kernschritte: ["Abnahmekriterien früh festlegen", "Testplan erstellen", "Tests durchführen und dokumentieren", "Mängel beheben", "Formelle Abnahme durch den Empfänger"],
    projektphase: "Durchführung, Abschluss",
    vorgehensmodell: "unabhängig",
    projektarten: "alle",
    eignungKMU: "ja",
    einfuehrungsaufwand: "mittel",
    projekte: ["london", "otto", "kehl", "gotthard", "obi"],
    anzahlProjekte: 5,
    umsetzung: {
      london: "Testevents ab Sommer 2011, um die Anlagen vor den Spielen zu prüfen und nachzujustieren.",
      otto: "Proof of Concept prüfte 2013 die Machbarkeit vor dem Projektstart; A/B-Test mit einem Teil der Besucher ab Jan. 2015, Feinschliff danach.",
      kehl: "Testfahrten ohne Fahrgäste ab 10.01.2017, Belastungstests der Brücken mit mehreren Tramzügen (14./15.02.2017), Betriebsgenehmigung vor der Eröffnung.",
      gotthard: "Testbetrieb 01.10.2015 bis Mai 2016 mit rund 3.500 Zugfahrten, Testzug ICE-S mit bis zu 276 km/h; danach Probebetrieb der SBB mit über 5.000 Fahrten; Betriebsbewilligung erst nach allen Nachweisen.",
      obi: "Tests vor dem Go-live; nicht alle Fehler wurden dabei gefunden, sie wurden im Echtbetrieb priorisiert behoben.",
    },
    quellen: "O1, T2, T6, K1, G4, G9, G13, B1",
    belegstaerke: "direkt belegt",
    vorteile: ["Weniger Fehler im Betrieb", "Klare Übergabe", "Nachweis gegenüber dem Auftraggeber"],
    grenzen: ["Kostet Zeit am Projektende", "Nicht jeder Fehler ist testbar"],
    typischeFehler: ["Abnahmekriterien erst am Ende festlegen", "Tests unter Zeitdruck kürzen", "Nur Teile testen"],
    rollen: "Qualitätsverantwortliche, Tester, Auftraggeber/Nutzer",
    alternativen: ["Laufend testen statt nur am Ende", "Pilotbetrieb mit kleiner Nutzergruppe", "Stufenweise Einführung"],
    leitfrage: "Wer legt bei Ihnen die Abnahmekriterien fest, und wann?",
  },
  {
    id: "M-10",
    anker: "m-10",
    name: "Stufenweise Einführung",
    kurzname: "Stufenweise Einführung",
    phase: "Abschluss",
    typ: "Methode",
    kategorie: "Qualität",
    kurzbeschreibung: "Ergebnis zuerst für einen kleinen Kreis oder Teilabschnitt in Betrieb nehmen und dann schrittweise erweitern.",
    ziel: "Risiko eines Totalausfalls senken, aus Rückmeldungen lernen.",
    kernschritte: ["Stufen und Zielgruppen festlegen", "Kriterien für den Übergang zur nächsten Stufe bestimmen", "Erste Stufe starten", "Rückmeldungen auswerten, Fehler beheben", "Nächste Stufe freigeben"],
    projektphase: "Durchführung, Abschluss",
    vorgehensmodell: "agil, hybrid",
    projektarten: "IT, Organisation, Infrastruktur",
    eignungKMU: "ja",
    einfuehrungsaufwand: "mittel",
    projekte: ["london", "otto", "kehl", "gotthard", "obi"],
    anzahlProjekte: 5,
    umsetzung: {
      london: "Testevents vor den Spielen; der Park öffnete danach in zwei Stufen (erster Teil 2013, Rest im Frühjahr 2014).",
      otto: "A/B-Test ab Jan. 2015 nur für einen Teil der Besucher, offizieller Launch am 09.04.2015; dank Continuous Delivery wurde die Umstellung zum „Non-Event“.",
      kehl: "Inbetriebnahme bis Kehl Bahnhof (April 2017), danach Verlängerung bis Rathaus (Nov. 2018).",
      gotthard: "Inbetriebnahme in Stufen: Testbetrieb (ATG) → Übergabe an die SBB → rund sechs Monate Probebetrieb → Fahrplanbetrieb ab 11.12.2016.",
      obi: "Traffic-Share-Rollout – Anteil der Besucher auf der neuen Plattform schrittweise von 1 % auf 100 % (Okt./Nov. 2023 bis Feb. 2024), alte und neue Plattform liefen parallel.",
    },
    quellen: "O1, T1, T6, T7, K1, K3, G4, B1, B2, B3",
    belegstaerke: "direkt belegt",
    vorteile: ["Fehler treffen nur wenige Nutzer", "Frühe Rückmeldungen", "Entspannter Go-live"],
    grenzen: ["Übergangsphase mit altem und neuem System", "Längere Gesamtdauer"],
    typischeFehler: ["Keine Kriterien für die nächste Stufe", "Rückmeldungen werden nicht ausgewertet"],
    rollen: "Projektleitung, Testnutzer, Support",
    alternativen: ["Big-Bang-Umstellung (alles auf einmal)", "Parallelbetrieb alt/neu", "Pilotprojekt"],
    leitfrage: "Bei welchen Ihrer Projekte wäre eine Einführung in Stufen sinnvoll gewesen?",
  },
];
