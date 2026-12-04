import { useEffect, useRef, useState } from "react";
import { useSprache } from "../lib/sprache";
import { fuelle } from "../lib/typo";
import { MAIL, TELEFON, TELEFON_ROH, whatsappLink } from "../lib/kontakt";
import { setzeName, useBetrieb } from "../lib/betrieb";
import { FORMULAR_AUS, MAIL_MUSTER, sendeAnfrage, telGueltig } from "../lib/formular";
import { IconMail, IconPhone, IconWhatsapp } from "./Icons";
import "./Kontakt.css";

/* Kontakt: WhatsApp und Telefon zuerst, daneben eine Anfrage mit einer
   Frage pro Bildschirm. Zuerst Antippen (Kacheln), dann Freitext, zuletzt
   Name und E-Mail oder Telefon. Pflicht sind nur: worum es geht, der Name,
   und E-Mail ODER Telefon. Jeder Schritt wird geprüft, bevor es weitergeht. */

const SCHRITTE = ["anliegen", "zeit", "betrieb", "text", "name", "erreichbar"] as const;
const GESAMT = SCHRITTE.length;

type Fehler = Partial<Record<"anliegen" | "name" | "erreichbar" | "email" | "telefon", string>>;
type Zustand = "bereit" | "sendet" | "fertig" | "fehler" | "zuviele";

export function Kontakt() {
  const { t, sprache } = useSprache();
  const k = t.kontakt;
  const { name: betriebStore } = useBetrieb();

  const [anliegen, setAnliegen] = useState("");
  const [zeit, setZeit] = useState("");
  const [text, setText] = useState("");
  const [person, setPerson] = useState("");
  const [email, setEmail] = useState("");
  const [telefon, setTelefon] = useState("");
  const [fehler, setFehler] = useState<Fehler>({});
  const [zustand, setZustand] = useState<Zustand>("bereit");
  const geoeffnet = useRef(0);
  const form = useRef<HTMLFormElement>(null);
  const erfolg = useRef<HTMLDivElement>(null);
  const zumFehler = useRef(false);
  const frage = useRef<HTMLDivElement>(null);
  const [schritt, setSchritt] = useState(0);
  const [richtung, setRichtung] = useState<1 | -1>(1);
  const bewegt = useRef(false);
  const warte = useRef(0);
  const art = SCHRITTE[schritt];

  useEffect(() => {
    geoeffnet.current = Date.now();
  }, []);

  useEffect(() => {
    if (zustand === "fertig") erfolg.current?.focus();
  }, [zustand]);

  useEffect(() => {
    if (!zumFehler.current) return;
    zumFehler.current = false;
    const ziel = form.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
    ziel?.focus();
  }, [fehler]);

  const betrieb = betriebStore.trim();
  const vorname = person.trim().split(/\s+/)[0] ?? "";
  const istText = art === "betrieb" || art === "text" || art === "name";
  const leerOptional = (art === "betrieb" && !betrieb) || (art === "text" && !text.trim());

  // Nach jedem Schrittwechsel den Fokus auf die neue Frage setzen, aber erst,
  // wenn der Besucher selbst geklickt hat (sonst springt die Seite beim Laden).
  useEffect(() => {
    if (!bewegt.current) return;
    const el = frage.current?.querySelector<HTMLElement>("input, textarea, [aria-pressed='true'], .lauf-titel");
    el?.focus({ preventScroll: true });
  }, [schritt]);

  useEffect(() => () => window.clearTimeout(warte.current), []);

  function geheZu(ziel: number) {
    window.clearTimeout(warte.current);
    bewegt.current = true;
    setRichtung(ziel > schritt ? 1 : -1);
    setSchritt(Math.max(0, Math.min(GESAMT - 1, ziel)));
  }

  // Kurz warten, damit man die gewählte Kachel noch aufleuchten sieht.
  function spaeter(f: () => void) {
    window.clearTimeout(warte.current);
    warte.current = window.setTimeout(f, 260);
  }

  function weiter() {
    if (art === "name") {
      if (person.trim().length < 2) {
        setFehler((alt) => ({ ...alt, name: k.pflichtName }));
        return;
      }
    }
    geheZu(schritt + 1);
  }

  function zurueck() {
    geheZu(schritt - 1);
  }

  function pruefe(): Fehler {
    const f: Fehler = {};
    if (!anliegen) f.anliegen = k.pflichtAnliegen;
    if (person.trim().length < 2) f.name = k.pflichtName;
    const m = email.trim();
    const tel = telefon.trim();
    if (!m && !tel) f.erreichbar = k.pflichtErreichbar;
    if (m && !MAIL_MUSTER.test(m)) f.email = k.falscheMail;
    if (tel && !telGueltig(tel)) f.telefon = k.falschesTel;
    return f;
  }

  // Beim Verlassen nur das eigene Feld prüfen, nicht alles auf einmal anzeigen.
  function pruefeFeld(feld: keyof Fehler) {
    const alle = pruefe();
    setFehler((alt) => {
      const neu = { ...alt, [feld]: alle[feld] };
      if (feld === "email" || feld === "telefon") neu.erreichbar = alt.erreichbar ? alle.erreichbar : undefined;
      return neu;
    });
  }

  function leere(feld: keyof Fehler) {
    setFehler((alt) => ({ ...alt, [feld]: undefined, ...(feld === "email" || feld === "telefon" ? { erreichbar: undefined } : {}) }));
  }

  async function senden(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (art !== "erreichbar") {
      weiter();
      return;
    }
    if (zustand === "sendet") return;
    const f = pruefe();
    const anzahl = Object.values(f).filter(Boolean).length;
    setFehler(f);
    if (anzahl > 0) {
      if (f.anliegen) geheZu(0);
      else if (f.name) geheZu(SCHRITTE.indexOf("name"));
      else zumFehler.current = true;
      return;
    }
    if (FORMULAR_AUS) {
      setZustand("fehler");
      return;
    }
    setZustand("sendet");
    const daten = new FormData(e.currentTarget);
    const r = await sendeAnfrage({
      anliegen,
      betrieb,
      zeitrahmen: zeit,
      text: text.trim(),
      name: person.trim(),
      email: email.trim(),
      telefon: telefon.trim(),
      sprache,
      firma: String(daten.get("firma") ?? ""),
      dauerMs: Date.now() - geoeffnet.current,
    });
    if (r.ok) setZustand("fertig");
    else if (r.art === "zuviele") setZustand("zuviele");
    else if (r.art === "feld") {
      const neu: Fehler = {};
      for (const feld of Object.keys(r.felder)) {
        if (feld === "anliegen") neu.anliegen = k.pflichtAnliegen;
        else if (feld === "name") neu.name = k.pflichtName;
        else if (feld === "email") neu.email = k.falscheMail;
        else if (feld === "telefon") neu.telefon = k.falschesTel;
        else neu.erreichbar = k.pflichtErreichbar;
      }
      setFehler(neu);
      if (neu.anliegen) geheZu(0);
      else if (neu.name) geheZu(SCHRITTE.indexOf("name"));
      else zumFehler.current = true;
      setZustand("bereit");
    } else setZustand("fehler");
  }

  const waText = fuelle(k.whatsappText, { betrieb: betrieb || k.whatsappOhne });
  const titel = betrieb ? fuelle(k.titelMitName, { name: betrieb }) : k.titel;

  return (
    <section className="sektion kontakt-sektion" id="kontakt" aria-labelledby="kontakt-titel">
      <div className="shell kontakt">
        <div className="stapel kontakt-links">
          <h2 id="kontakt-titel">{titel}</h2>
          <p className="leise kontakt-text">{k.text}</p>
          <ul className="kanaele">
            <li>
              <a className="kanal" href={whatsappLink(waText)} target="_blank" rel="noopener noreferrer">
                <IconWhatsapp />
                <span>
                  <span className="kanal-art">{k.whatsapp}</span>
                  <span className="kanal-wert mono">{TELEFON}</span>
                </span>
              </a>
            </li>
            <li>
              <a className="kanal" href={`tel:+${TELEFON_ROH}`}>
                <IconPhone />
                <span>
                  <span className="kanal-art">{k.telefon}</span>
                  <span className="kanal-wert mono">{TELEFON}</span>
                </span>
              </a>
            </li>
            <li>
              <a className="kanal" href={`mailto:${MAIL}`}>
                <IconMail />
                <span>
                  <span className="kanal-art">{k.mail}</span>
                  <span className="kanal-wert">{MAIL}</span>
                </span>
              </a>
            </li>
          </ul>
        </div>

        {zustand === "fertig" ? (
          <div className="anfrage-erfolg" tabIndex={-1} ref={erfolg} role="status">
            <h3>{k.erfolgTitel}</h3>
            <p>{fuelle(k.erfolgText, { name: vorname })}</p>
            <a className="textlink" href={whatsappLink(waText)} target="_blank" rel="noopener noreferrer">
              {k.erfolgEilig}
            </a>
          </div>
        ) : (
          <form className="anfrage" ref={form} onSubmit={senden} noValidate>
            <div className="lauf-kopf">
              <div
                className="lauf-balken"
                role="progressbar"
                aria-valuemin={1}
                aria-valuemax={GESAMT}
                aria-valuenow={schritt + 1}
                aria-label={fuelle(k.schrittVon, { n: schritt + 1, gesamt: GESAMT })}
              >
                <span style={{ "--anteil": (schritt + 1) / GESAMT } as React.CSSProperties} />
              </div>
              <span className="lauf-zahl mono" aria-hidden="true">
                {schritt + 1}/{GESAMT}
              </span>
            </div>

            <div key={schritt} className={`lauf-frage ${richtung > 0 ? "rein-vor" : "rein-zurueck"}`} ref={frage}>
              {art === "anliegen" && (
                <Kacheln
                  frage={k.anliegenLabel}
                  optionen={k.anliegen}
                  wert={anliegen}
                  waehle={(w) => {
                    setAnliegen(w);
                    leere("anliegen");
                    spaeter(weiter);
                  }}
                  fehler={fehler.anliegen}
                />
              )}

              {art === "zeit" && (
                <Kacheln
                  frage={k.zeitLabel}
                  hinweis={k.freiwillig}
                  optionen={k.zeit}
                  wert={zeit}
                  waehle={(w) => {
                    setZeit(w);
                    spaeter(weiter);
                  }}
                />
              )}

              {art === "betrieb" && (
                <Feld id="a-betrieb" label={k.betriebLabel} hinweis={k.freiwillig} gross wert={betriebStore} setze={setzeName} autoComplete="organization" />
              )}

              {art === "text" && (
                <div className="feld feld-gross">
                  <label htmlFor="a-text">
                    {k.textLabel} <span className="lauf-freiwillig">{k.freiwillig}</span>
                  </label>
                  <textarea
                    id="a-text"
                    rows={3}
                    maxLength={1500}
                    placeholder={k.textPlatzhalter}
                    value={text}
                    aria-describedby="a-text-hinweis"
                    onInput={(e) => setText((e.target as HTMLTextAreaElement).value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        weiter();
                      }
                    }}
                  />
                  <p className="feld-hinweis" id="a-text-hinweis">
                    {k.textHinweis}
                  </p>
                </div>
              )}

              {art === "name" && (
                <Feld
                  id="a-name"
                  label={k.nameFrage}
                  gross
                  wert={person}
                  setze={(w) => {
                    setPerson(w);
                    leere("name");
                  }}
                  autoComplete="name"
                  fehler={fehler.name}
                />
              )}

              {art === "erreichbar" && (
                <fieldset className="erreichbar" aria-describedby="a-erreichbar-hinweis">
                  <legend className="lauf-titel">{vorname ? fuelle(k.erreichbarFrageMitName, { name: vorname }) : k.erreichbarFrage}</legend>
                  <div className="anfrage-paar">
                    <Feld
                      id="a-mail"
                      label={k.mailLabel}
                      typ="email"
                      modus="email"
                      wert={email}
                      setze={(w) => {
                        setEmail(w);
                        leere("email");
                      }}
                      beimVerlassen={() => pruefeFeld("email")}
                      autoComplete="email"
                      fehler={fehler.email}
                      gruppenFehler={!!fehler.erreichbar}
                    />
                    <Feld
                      id="a-tel"
                      label={k.telLabel}
                      typ="tel"
                      modus="tel"
                      wert={telefon}
                      setze={(w) => {
                        setTelefon(w);
                        leere("telefon");
                      }}
                      beimVerlassen={() => pruefeFeld("telefon")}
                      autoComplete="tel"
                      fehler={fehler.telefon}
                      gruppenFehler={!!fehler.erreichbar}
                    />
                  </div>
                  <p className={fehler.erreichbar ? "feld-fehler" : "feld-hinweis"} id="a-erreichbar-hinweis">
                    {fehler.erreichbar ?? k.erreichbarHinweis}
                  </p>
                </fieldset>
              )}
            </div>

            {/* Honeypot: für Menschen unsichtbar, für Screenreader ausgeblendet. */}
            <div className="honeypot" aria-hidden="true">
              <label htmlFor="a-firma">Firma</label>
              <input id="a-firma" name="firma" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="lauf-fuss">
              {schritt > 0 ? (
                <button type="button" className="lauf-zurueck" onClick={zurueck}>
                  {k.zurueck}
                </button>
              ) : (
                <span />
              )}
              <div className="lauf-vor">
                {art === "zeit" && (
                  <button type="button" className="lauf-zurueck" onClick={weiter}>
                    {k.ueberspringen}
                  </button>
                )}
                {istText && (
                  <>
                    <span className="lauf-enter leise">{k.enterHinweis}</span>
                    <button className="knopf knopf-voll" type="submit">
                      {leerOptional ? k.ueberspringen : k.weiter}
                    </button>
                  </>
                )}
                {art === "erreichbar" && (
                  <button className="knopf knopf-voll" type="submit" disabled={zustand === "sendet"}>
                    {zustand === "sendet" ? k.sendet : k.senden}
                  </button>
                )}
              </div>
            </div>

            {art === "erreichbar" && <p className="leise anfrage-hinweis">{k.datenschutzHinweis}</p>}

            {(zustand === "fehler" || zustand === "zuviele") && (
              <div className="anfrage-fehler" role="alert">
                <p>
                  <strong>{k.fehlerTitel}</strong>
                </p>
                <p className="leise">{FORMULAR_AUS ? k.aus : zustand === "zuviele" ? k.zuViele : k.fehlerText}</p>
                <p className="anfrage-alternativen">
                  <a className="textlink" href={`tel:+${TELEFON_ROH}`}>
                    {TELEFON}
                  </a>
                  <a className="textlink" href={whatsappLink(waText)} target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </a>
                  <a className="textlink" href={`mailto:${MAIL}`}>
                    {MAIL}
                  </a>
                </p>
              </div>
            )}
          </form>
        )}
      </div>
    </section>
  );
}

/* Grosse Antwort-Kacheln. Antippen wählt und geht weiter. Auf dem Computer
   wählen auch die Tasten 1 bis 4. */
function Kacheln({
  frage,
  hinweis,
  optionen,
  wert,
  waehle,
  fehler,
}: {
  frage: string;
  hinweis?: string;
  optionen: { wert: string; text: string }[];
  wert: string;
  waehle: (v: string) => void;
  fehler?: string;
}) {
  useEffect(() => {
    function taste(e: KeyboardEvent) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const ziel = e.target as HTMLElement;
      if (ziel.closest("input, textarea")) return;
      if (!ziel.closest(".anfrage") && document.activeElement !== document.body) return;
      const i = Number(e.key) - 1;
      if (i >= 0 && i < optionen.length) {
        e.preventDefault();
        waehle(optionen[i].wert);
      }
    }
    window.addEventListener("keydown", taste);
    return () => window.removeEventListener("keydown", taste);
  });
  return (
    <div className="kacheln-gruppe" role="group" aria-labelledby="lauf-titel">
      <h3 className="lauf-titel" id="lauf-titel" tabIndex={-1}>
        {frage} {hinweis && <span className="lauf-freiwillig">{hinweis}</span>}
      </h3>
      <div className="kacheln">
        {optionen.map((o, i) => (
          <button
            type="button"
            key={o.wert}
            className="antwort"
            aria-pressed={wert === o.wert}
            onClick={() => waehle(o.wert)}
          >
            <span className="antwort-taste mono" aria-hidden="true">
              {i + 1}
            </span>
            <span>{o.text}</span>
          </button>
        ))}
      </div>
      {fehler && <p className="feld-fehler">{fehler}</p>}
    </div>
  );
}

function Feld({
  id,
  label,
  gross,
  hinweis,
  typ = "text",
  modus,
  wert,
  setze,
  beimVerlassen,
  autoComplete,
  fehler,
  gruppenFehler,
}: {
  id: string;
  label: string;
  gross?: boolean;
  hinweis?: string;
  typ?: string;
  modus?: "email" | "tel";
  wert: string;
  setze: (v: string) => void;
  beimVerlassen?: () => void;
  autoComplete?: string;
  fehler?: string;
  gruppenFehler?: boolean;
}) {
  const beschrieben = [fehler ? `${id}-fehler` : "", gruppenFehler ? "a-erreichbar-hinweis" : ""].filter(Boolean).join(" ");
  return (
    <div className={gross ? "feld feld-gross" : "feld"}>
      <label htmlFor={id}>
        {label} {hinweis && <span className={gross ? "lauf-freiwillig" : "leise"}>{hinweis}</span>}
      </label>
      <input
        id={id}
        type={typ}
        inputMode={modus}
        value={wert}
        autoComplete={autoComplete}
        enterKeyHint="next"
        aria-invalid={fehler || gruppenFehler ? true : undefined}
        aria-describedby={beschrieben || undefined}
        onInput={(e) => setze((e.target as HTMLInputElement).value)}
        onBlur={beimVerlassen}
      />
      {fehler && (
        <p className="feld-fehler" id={`${id}-fehler`}>
          {fehler}
        </p>
      )}
    </div>
  );
}
