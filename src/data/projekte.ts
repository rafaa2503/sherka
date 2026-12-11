import type { Sprache } from "../lib/sprache";

/* Die echten Referenzen. Nur Prüfpunkte, die stimmen. Was Raffa noch
   bestätigen muss, steht in BESTAETIGEN (npm run startklar listet es).
   Reihenfolge: zuerst die Betriebe aus der Region, kamil-energy zuletzt. */

export type Projekt = {
  domain: string;
  url: string;
  bild: string;
  bildBreite: number;
  bildHoehe: number;
  /* Wem die Domain gehört. Stand laut Raffa: bledi und die Zahnarztpraxis
     laufen über Sherka, takabul und kamil auf den Kunden. */
  domainBei: "kunde" | "sherka";
  /* bledi-bienne.ch sendet X-Frame-Options: SAMEORIGIN und lässt sich nicht
     einbetten. Dort gibt es nur den Link. */
  einbettbar: boolean;
  /* Was für eine Seite es ist, in Raffas Worten. */
  text: Record<Sprache, { was: string }>;
  /* Echte Kundenstimme, gekürzt. FR ist das Original. Liegt schriftlich vor. */
  stimme?: Record<Sprache, string>;
  stimmeVon?: Record<Sprache, string>;
};

export const projekte: Projekt[] = [
  {
    domain: "bledi-bienne.ch",
    url: "https://bledi-bienne.ch",
    bild: "/shots/bledi-bienne.ch.webp",
    bildBreite: 1240,
    bildHoehe: 775,
    domainBei: "sherka",
    einbettbar: false,
    text: {
      de: { was: "Marokkanisches Restaurant in Biel" },
      fr: { was: "Restaurant marocain à Bienne" },
    },
    stimme: {
      de: "Ich bekomme regelmässig Komplimente von meinen Kunden für die Seite. Ich empfehle Sherka sehr.",
      fr: "Je reçois régulièrement des compliments de la part de mes clients. Je recommande vivement Sherka.",
    },
    stimmeVon: { de: "Bledi, Biel", fr: "Bledi, Bienne" },
  },
  {
    domain: "teemarclub.com",
    url: "https://teemarclub.com",
    bild: "/shots/teemarclub.com.webp",
    bildBreite: 1240,
    bildHoehe: 775,
    domainBei: "kunde",
    einbettbar: false,
    text: {
      de: { was: "Frauen-Club mit Shop und Abo" },
      fr: { was: "Club de femmes avec boutique et abonnement" },
    },
  },
  {
    domain: "bern-zahnarzt-team.ch",
    url: "https://bern-zahnarzt-team.ch",
    bild: "/shots/bern-zahnarzt-team.ch.webp",
    bildBreite: 1240,
    bildHoehe: 775,
    domainBei: "sherka",
    einbettbar: true,
    text: {
      de: { was: "Zahnarztpraxis in Bern" },
      fr: { was: "Cabinet dentaire à Berne" },
    },
  },
  {
    domain: "takabul.ch",
    url: "https://takabul.ch",
    bild: "/shots/takabul.ch.webp",
    bildBreite: 1240,
    bildHoehe: 775,
    domainBei: "kunde",
    einbettbar: true,
    text: {
      de: { was: "Event-Seite mit Ticketshop" },
      fr: { was: "Site événementiel avec billetterie en ligne" },
    },
  },
  {
    domain: "kamil-energy.ch",
    url: "https://kamil-energy.ch",
    bild: "/shots/kamil-energy.ch.webp",
    bildBreite: 1240,
    bildHoehe: 775,
    domainBei: "kunde",
    einbettbar: true,
    text: {
      de: { was: "Handels-Website für ein Schweizer Unternehmen" },
      fr: { was: "Site pour une entreprise de négoce suisse" },
    },
  },
];

/** Aussagen, die Raffa vor dem Livegang bestätigen muss. */
export const BESTAETIGEN = [
  "bern-zahnarzt-team.ch: Sind die Öffnungszeiten im Code für Google ausgezeichnet (Rich-Results-Test)?",
  "Alle Kunden: schriftliche Freigabe für Name, Bild und Live-Ansicht.",
];
