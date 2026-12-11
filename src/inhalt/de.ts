/* Alle sichtbaren Texte der Seite, Deutsch ist die Quelle.
   Regeln: Schweizer Hochdeutsch (ss statt ß), Sie-Form, keine Gedankenstriche,
   keine Preise (das Thema wird gar nicht angesprochen), kein Ort, keine
   Zweisprachigkeit und keine Anzahl Kundenseiten als Verkaufsargument,
   nichts Erfundenes. {name} und {branche} werden zur Laufzeit ersetzt. */

export const de = {
  meta: {
    titel: "Webdesign Schweiz: Websites, die Kunden bringen | Sherka",
    beschreibung:
      "Wir bauen Websites, die Anfragen bringen, und betreuen sie danach. Texte, Bilder und Preise ändern Sie selbst. Das Erstgespräch ist kostenlos.",
    ogTitel: "Websites, die Kunden bringen, statt nur gut auszusehen.",
  },

  kopf: {
    zumInhalt: "Zum Inhalt springen",
    navLabel: "Hauptnavigation",
    links: {
      arbeiten: "Beispiele",
      vorteile: "Vorteile",
      leistungen: "Leistungen",
      ablauf: "Ablauf",
      faq: "Fragen",
    },
    anfragen: "Erstgespräch",
    themaHell: "Auf helle Darstellung wechseln",
    themaDunkel: "Auf dunkle Darstellung wechseln",
    andereSprache: "Français",
    andereSpracheKurz: "FR",
    menue: "Menü öffnen",
    menueZu: "Menü schliessen",
  },

  hero: {
    titel: "Mehr Kunden. Weniger Aufwand.",
    unter: "Ob jemand anruft, entscheidet sich auf Ihrer Website. Wir bauen sie so, dass er es tut.",
    cta: "Erstgespräch anfragen",
    ctaHinweis: "Kostenlos und unverbindlich.",
    wahlTitel: "Von uns gebaut",
    zeigen: "{domain} im Gerät zeigen",
    laptopAlt: "{domain} auf einem Laptop",
    handyAlt: "{domain} auf einem Handy",
  },

  intro: {
    stark: "Das Telefon klingelt, und Sie haben die Hände voll.",
    rest: "Wer nicht durchkommt, versucht es beim Nächsten. Ihre Seite antwortet, während Sie arbeiten.",
  },

  arbeiten: {
    titel: "Glauben Sie uns nichts. Öffnen Sie die Seiten.",
    oeffnen: "Öffnen",
    zurueck: "Vorheriges Beispiel",
    weiter: "Nächstes Beispiel",
    bildAlt: "Startseite von {domain}",
    fallstudie: "So ist die Seite gebaut",
    fallstudiePfad: "/arbeiten/bledi/",
  },

  vorteile: {
    titel: "Eine Website, die sich für Sie lohnt.",
    kacheln: [
      {
        gross: "Kunden finden Sie, bevor sie die Konkurrenz finden.",
        text: "Wir bauen Ihre Seite so, dass Google Ihr Angebot und Ihre Öffnungszeiten lesen kann.",
      },
      {
        gross: "Anfragen kommen, auch wenn Sie Feierabend haben.",
        text: "Kunden schreiben Ihnen direkt über die Seite, statt es am Telefon zu versuchen.",
      },
      {
        gross: "Um die Technik kümmern wir uns, nicht Sie.",
        text: "Wir halten Ihre Seite aktuell. Texte, Bilder und Preise ändern Sie selbst, wann Sie wollen.",
      },
    ],
  },

  leistungen: {
    titel: "Was wir für Sie machen.",
    liste: [
      {
        was: "Bestellungen online annehmen",
        text: "Ihre Kunden bestellen über Ihre Seite, und Sie sehen alle Bestellungen an einem Ort.",
      },
      {
        was: "Termine und Reservationen",
        text: "Ihre Kunden buchen selbst, auch abends und am Wochenende. Ihr Telefon klingelt weniger.",
      },
      {
        was: "Shop, Tickets und Abos",
        text: "Sie verkaufen direkt über Ihre Seite, mit Zahlung und Übersicht über Ihre Kunden.",
      },
      {
        was: "Inhalte selbst ändern",
        text: "Texte, Bilder und Preise passen Sie selbst an, am Handy oder am Computer.",
      },
      {
        was: "Bei Google gefunden werden",
        text: "Wir richten Ihr Google-Unternehmensprofil ein und melden Ihre Seite bei Google an.",
      },
      {
        was: "Hosting und Betreuung",
        text: "Ihre Seite liegt auf Servern in der Schweiz. Updates und Sicherungen übernehmen wir.",
      },
    ],
  },

  ablauf: {
    titel: "Sie sehen, was Sie bekommen, bevor wir mit der Arbeit beginnen.",
    schritte: [
      { was: "Sie stellen uns Ihr Unternehmen vor.", text: "Daraus bauen wir gemeinsam ein Konzept." },
      { was: "Sie erhalten einen ersten Entwurf.", text: "Sie sagen uns, was Sie daran ändern möchten." },
      { was: "Auf Ihren Wunsch startet dann die Arbeit.", text: "Online geht Ihre Seite erst, wenn Sie einverstanden sind." },
    ],
  },

  /* Wer hinter Sherka steht. In der dritten Person, die Seite spricht als "wir". */
  person: {
    titel: "Wer hinter Sherka steht.",
    text: "Rafaa El Sherkasi, gelernter Informatiker EFZ. Mit ihm reden Sie vom ersten Gespräch an, und er baut Ihre Seite.",
    fotoAlt: "Rafaa El Sherkasi",
  },

  faq: {
    titel: "Von Technik müssen Sie nichts verstehen.",
    liste: [
      {
        frage: "Was muss ich liefern?",
        antwort: "Wir brauchen ein paar Sätze über Ihren Betrieb, Ihre Öffnungszeiten und Fotos, falls Sie welche haben.",
      },
      {
        frage: "Ich habe schon eine Website.",
        antwort: "Dann schauen wir sie gemeinsam an und behalten, was gut ist.",
      },
      {
        frage: "Bin ich danach von Ihnen abhängig?",
        antwort: "Nein, die Internetadresse läuft auf Ihren Namen, oder wir schreiben sie auf Sie um.",
      },
      {
        frage: "Passt das zu meinem Ablauf?",
        antwort: "Erzählen Sie uns im Erstgespräch, wie Sie heute arbeiten. Dann sagen wir Ihnen ehrlich, was sich für Sie lohnt und was nicht.",
      },
      {
        frage: "Was kostet das?",
        antwort: "Das hängt davon ab, was Ihre Seite können muss. Nach dem Erstgespräch erhalten Sie eine feste Offerte. Danach zahlen Sie nur noch das Hosting.",
      },
      {
        frage: "Wer hilft mir, wenn etwas nicht geht?",
        antwort: "Wir. Hosting, Updates und Sicherheit übernehmen wir, und Fragen beantworten wir kostenlos.",
      },
      {
        frage: "Werde ich bei Google gefunden?",
        antwort: "Wir richten Ihre Seite für Google ein und auf Wunsch auch Ihr Google-Unternehmensprofil. Platz eins verspricht Ihnen niemand, der ehrlich ist.",
      },
    ],
  },

  kontakt: {
    titel: "Stellen Sie uns Ihr Unternehmen vor.",
    titelMitName: "Stellen Sie uns {name} vor.",
    text: "Das erste Gespräch ist kostenlos und unverbindlich, und wir antworten innert eines Werktags.",
    whatsapp: "WhatsApp",
    whatsappText: "Grüezi, ich interessiere mich für eine Website für {betrieb}. Hätten Sie Zeit für ein kurzes Erstgespräch?",
    whatsappOhne: "meinen Betrieb",
    telefon: "Telefon",
    mail: "E-Mail",

    anliegenLabel: "Worum geht es?",
    anliegen: [
      { wert: "neu", text: "Neue Website" },
      { wert: "ueberarbeiten", text: "Bestehende Seite überarbeiten" },
      { wert: "anwendung", text: "Werkzeug statt Excel-Listen" },
      { wert: "offen", text: "Weiss ich noch nicht" },
    ],
    betriebLabel: "Wie heisst Ihr Betrieb?",
    zeitLabel: "Wie eilig ist es?",
    zeit: [
      { wert: "bald", text: "So bald wie möglich" },
      { wert: "monate", text: "In den nächsten Monaten" },
      { wert: "umschauen", text: "Ich schaue mich erst um" },
    ],
    textLabel: "Ein paar Stichworte dazu",
    textPlatzhalter: "Zum Beispiel: Coiffeursalon, Termine online, alte Seite ersetzen",
    textHinweis: "Bitte keine Gesundheits- oder Patientendaten.",
    nameLabel: "Ihr Name",
    mailLabel: "E-Mail",
    telLabel: "Telefon",
    erreichbarHinweis: "E-Mail oder Telefon, eines reicht.",
    freiwillig: "Freiwillig",

    senden: "Erstgespräch anfragen",
    sendet: "Wird geschickt",

    erfolgTitel: "Angekommen",
    erfolgText: "Danke, {name}. Wir melden uns innert eines Werktags.",
    erfolgEilig: "Wenn es eilt, schreiben Sie uns auf WhatsApp.",

    fehlerTitel: "Das hat nicht geklappt",
    fehlerText: "Ihre Angaben sind noch da. Versuchen Sie es nochmals, oder erreichen Sie uns direkt:",
    zuViele:
      "Das waren zu viele Versuche in kurzer Zeit. Versuchen Sie es bitte etwas später nochmals, oder schreiben Sie uns per WhatsApp.",
    aus: "In dieser Vorschau ist das Formular abgeschaltet.",

    pflichtAnliegen: "Wählen Sie kurz aus, worum es geht.",
    pflichtName: "Ihr Name fehlt noch.",
    pflichtErreichbar: "Geben Sie eine E-Mail-Adresse oder eine Telefonnummer an.",
    falscheMail: "Diese E-Mail-Adresse stimmt so nicht.",
    falschesTel: "Diese Telefonnummer stimmt so nicht.",
    fehlerAnzahl: "Fehlende Angaben: {n}",

    datenschutzHinweis: "Ihre Angaben nutzen wir nur, um Ihnen zu antworten.",

    schrittVon: "{n} von {gesamt}",
    zurueck: "Zurück",
    weiter: "Weiter",
    ueberspringen: "Überspringen",
    enterHinweis: "oder Enter drücken",
    nameFrage: "Wie heissen Sie?",
    erreichbarFrage: "Wie erreichen wir Sie?",
    erreichbarFrageMitName: "Danke, {name}. Wie erreichen wir Sie?",
  },

  aktionsleiste: {
    label: "Schnellkontakt",
    anrufen: "Anrufen",
    anfragen: "Erstgespräch",
    whatsapp: "WhatsApp",
  },

  fuss: {
    ort: "Biel/Bienne",
    impressum: "Impressum",
    datenschutz: "Datenschutz",
    ueber: "Über uns",
    ueberPfad: "/ueber-uns/",
    impressumPfad: "/impressum/",
    datenschutzPfad: "/datenschutz/",
    instagram: "Instagram",
  },

  nichtGefunden: {
    titel: "Diese Seite gibt es nicht",
    text: "Vielleicht ist der Link veraltet. Hier geht es zur Startseite.",
    zurueck: "Zur Startseite",
  },
};

/* Kein "as const": sonst wären die Sätze Literaltypen und keine Übersetzung
   liesse sich zuweisen. Die Struktur bleibt trotzdem geprüft. */
export type Woerter = typeof de;
