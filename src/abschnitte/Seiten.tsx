import { STARTPFAD, useSprache } from "../lib/sprache";
import { BLEDI, UEBER } from "../inhalt/seiten";
import { projekte } from "../data/projekte";
import { pfadVon } from "../lib/kopf";
import { PORTRAET_DA, PORTRAET_560, PORTRAET_1120 } from "../data/portraet";
import { Schlicht } from "./Recht";
import "./Seiten.css";

/* Zusatzseiten: vorgerendert, ohne JavaScript. Nur über Fuss und Beispiele
   verlinkt, nicht im Hauptmenü. */

function Punkte({ titel, punkte }: { titel: string; punkte: { gross: string; text: string }[] }) {
  return (
    <section className="seite-punkte">
      <h2>{titel}</h2>
      <ul>
        {punkte.map((p) => (
          <li key={p.gross}>
            <strong>{p.gross}</strong> <span className="leise">{p.text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Handlung({ text, zweit }: { text: string; zweit?: { href: string; text: string; extern?: boolean } }) {
  const { sprache } = useSprache();
  return (
    <p className="seite-handlung">
      <a className="knopf knopf-voll" href={`${STARTPFAD[sprache]}#kontakt`}>
        {text}
      </a>
      {zweit && (
        <a
          className="textlink"
          href={zweit.href}
          {...(zweit.extern ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {zweit.text}
        </a>
      )}
    </p>
  );
}

export function SeiteBledi() {
  const { sprache } = useSprache();
  const z = BLEDI[sprache];
  const p = projekte.find((x) => x.domain === "bledi-bienne.ch")!;
  return (
    <Schlicht breit>
      <header className="seite-kopf">
        <h1>{z.titel}</h1>
        <p className="seite-lead">{z.lead}</p>
      </header>

      <div className="seite-bilder">
        <img className="seite-bild" src={p.bild} alt={z.bildAlt} width={p.bildBreite} height={p.bildHoehe} decoding="async" />
        <img
          className="seite-handy"
          src={p.bild.replace(/\.webp$/, "-mobile.webp")}
          alt={z.handyAlt}
          width={275}
          height={597}
          loading="lazy"
          decoding="async"
        />
      </div>

      {p.stimme && p.stimmeVon && (
        <figure className="seite-zitat">
          <blockquote>
            <p>{p.stimme[sprache]}</p>
          </blockquote>
          <figcaption>{p.stimmeVon[sprache]}</figcaption>
        </figure>
      )}

      <Punkte titel={z.punkteTitel} punkte={z.punkte} />
      <Handlung text={z.anfragen} zweit={{ href: p.url, text: z.oeffnen, extern: true }} />
    </Schlicht>
  );
}

export function SeiteUeber() {
  const { sprache } = useSprache();
  const z = UEBER[sprache];
  return (
    <Schlicht breit>
      <header className="seite-kopf">
        <h1>{z.titel}</h1>
      </header>
      <div className={PORTRAET_DA ? "seite-person mit-bild" : "seite-person"}>
        {PORTRAET_DA && (
          <img
            className="seite-portraet"
            src={PORTRAET_560}
            srcSet={`${PORTRAET_560} 560w, ${PORTRAET_1120} 1120w`}
            sizes="(min-width: 760px) 280px, 100vw"
            alt="Rafaa El Sherkasi"
            width={560}
            height={700}
          />
        )}
        <div className="seite-text">
          {z.absaetze.map((a) => (
            <p key={a}>{a}</p>
          ))}
        </div>
      </div>
      <Punkte titel={z.punkteTitel} punkte={z.punkte} />
      <Handlung text={z.anfragen} zweit={{ href: pfadVon("bledi", sprache), text: z.beispiel }} />
    </Schlicht>
  );
}
