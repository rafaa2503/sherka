import type { Sprache } from "../lib/sprache";

/* Zusatzseiten, nur über Fuss und Beispiele erreichbar: eine Fallstudie pro
   Kunde mit Freigabe und die Seite über Sherka. Nur belegbare Aussagen:
   was man auf der Kundenseite selbst sehen kann, und echte Zitate. */

export type Fallstudie = {
  titel: string;
  lead: string;
  beschreibung: string;
  bildAlt: string;
  handyAlt: string;
  punkteTitel: string;
  punkte: { gross: string; text: string }[];
  oeffnen: string;
  anfragen: string;
};

export const BLEDI: Record<Sprache, Fallstudie> = {
  de: {
    titel: "Bledi, Biel",
    lead: "Ein marokkanisches Restaurant. Die Seite hat eine Aufgabe: Gäste sollen bestellen oder vorbeikommen.",
    beschreibung: "Wie wir die Website für das marokkanische Restaurant Bledi in Biel gebaut haben: Bestellen mit einem Tipp, die ganze Karte online, drei Sprachen, gebaut fürs Handy.",
    bildAlt: "Startseite von bledi-bienne.ch auf dem Computer",
    handyAlt: "Startseite von bledi-bienne.ch auf dem Handy",
    punkteTitel: "Was die Seite macht",
    punkte: [
      { gross: "Bestellen mit einem Tipp.", text: "«Jetzt bestellen» führt direkt zu Uber Eats und steht oben auf jeder Seite." },
      { gross: "Auf dem Handy alles griffbereit.", text: "Unten eine feste Leiste: Anrufen, Route, Menü, Jetzt bestellen." },
      { gross: "Die ganze Karte auf der Seite.", text: "Tajines, Couscous, Sandwiches und Getränke, ohne PDF zum Herunterladen." },
      { gross: "Brunch und Freitags-Couscous mit eigenem Platz.", text: "Neun Brunch-Varianten mit Preis, das Couscous am Freitag als eigener Abschnitt." },
      { gross: "Drei Sprachen.", text: "Deutsch, Französisch und Englisch, für Biel und für Gäste von auswärts." },
    ],
    oeffnen: "bledi-bienne.ch öffnen",
    anfragen: "Erstgespräch anfragen",
  },
  fr: {
    titel: "Bledi, Bienne",
    lead: "Un restaurant marocain. Le site a une mission : que les clients commandent ou passent sur place.",
    beschreibung: "Comment nous avons créé le site du restaurant marocain Bledi à Bienne : commander en un geste, trois langues, pensé pour le mobile.",
    bildAlt: "Page d'accueil de bledi-bienne.ch sur ordinateur",
    handyAlt: "Page d'accueil de bledi-bienne.ch sur mobile",
    punkteTitel: "Ce que fait le site",
    punkte: [
      { gross: "Commander en un geste.", text: "« Commander » mène directement à Uber Eats et se trouve en haut de chaque page." },
      { gross: "Tout sous la main sur mobile.", text: "En bas, une barre fixe : appeler, itinéraire, menu, commander." },
      { gross: "Toute la carte sur le site.", text: "Tajines, couscous, sandwiches et boissons, sans PDF à télécharger." },
      { gross: "Le brunch et le couscous du vendredi bien en vue.", text: "Neuf formules de brunch avec leur prix, et le couscous du vendredi dans sa propre rubrique." },
      { gross: "Trois langues.", text: "Allemand, français et anglais, pour Bienne et pour les visiteurs." },
    ],
    oeffnen: "Ouvrir bledi-bienne.ch",
    anfragen: "Demander un rendez-vous",
  },
};

export type Ueber = {
  titel: string;
  beschreibung: string;
  absaetze: string[];
  punkteTitel: string;
  punkte: { gross: string; text: string }[];
  anfragen: string;
  beispiel: string;
};

export const UEBER: Record<Sprache, Ueber> = {
  de: {
    titel: "Wer hinter Sherka steht.",
    beschreibung: "Sherka ist das Webstudio von Rafaa El Sherkasi in Biel/Bienne. Websites für Betriebe in der ganzen Schweiz, gebaut und betreut aus einer Hand.",
    absaetze: [
      "Sherka ist das Webstudio von Rafaa El Sherkasi. Wir bauen Websites für Betriebe in der ganzen Schweiz, ohne Baukasten, und betreuen sie danach selbst.",
      "Wer bei uns anruft, spricht mit der Person, die die Seite gebaut hat. Vom ersten Gespräch bis lange nach dem Start.",
    ],
    punkteTitel: "Was Sie von uns erwarten können",
    punkte: [
      { gross: "Eine Ansprechperson.", text: "Keine Weiterleitung, kein Ticket. Sie schreiben, wir antworten innert eines Werktags." },
      { gross: "Sie bleiben unabhängig.", text: "Texte, Bilder und Preise ändern Sie selbst, wenn Sie möchten." },
      { gross: "Wir kümmern uns um den Rest.", text: "Hosting, Technik und Änderungen, die Sie nicht selbst machen wollen." },
    ],
    anfragen: "Erstgespräch anfragen",
    beispiel: "Ein Beispiel ansehen: Bledi, Biel",
  },
  fr: {
    titel: "Qui se cache derrière Sherka.",
    beschreibung: "Sherka est l'atelier web de Rafaa El Sherkasi à Bienne. Des sites internet pour les entreprises de toute la Suisse, créés et entretenus par la même personne.",
    absaetze: [
      "Sherka est l'atelier web de Rafaa El Sherkasi. Nous créons des sites internet pour les entreprises de toute la Suisse, sans outil de construction en kit, et nous les entretenons ensuite nous-mêmes.",
      "Quand vous nous appelez, vous parlez à la personne qui a créé votre site. Du premier rendez-vous jusqu'à bien après la mise en ligne.",
    ],
    punkteTitel: "Ce que vous pouvez attendre de nous",
    punkte: [
      { gross: "Un seul interlocuteur.", text: "Pas de transfert, pas de ticket. Vous écrivez, nous répondons dans un délai d'un jour ouvrable." },
      { gross: "Vous restez indépendant.", text: "Textes, images et prix : vous les modifiez vous-même si vous le souhaitez." },
      { gross: "Nous nous occupons du reste.", text: "Hébergement, technique et modifications que vous ne voulez pas faire vous-même." },
    ],
    anfragen: "Demander un rendez-vous",
    beispiel: "Voir un exemple : Bledi, Bienne",
  },
};
