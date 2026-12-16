import { useState } from "react";
import QuickExampleSound from "./QuickExampleSound";
import { ArrowRight } from "./icons";
import { choose } from "../core/i18n";
import type { Lang, Session } from "../core/types";

export default function Listening({
  lang,
  sessions,
  onOpen,
  results,
}: {
  lang: Lang;
  sessions: Session[];
  onOpen: (session: Session) => void;
  results: Record<string, unknown>;
}) {
  const t = (sr: string, de: string) => choose(lang, sr, de);
  const [showExample, setShowExample] = useState(false);
  const [showAllListening, setShowAllListening] = useState(false);
  const total = sessions.length;
  const completed = sessions.filter(session => Object.prototype.hasOwnProperty.call(results, session.id)).length;
  const percent = total ? Math.round(completed * 100 / total) : 0;



  // Same 3D PNG icon names used by Grammar.
 const icons = [
  "listen-abeceda-izgovor",
  "listen-pozdravi-predstavljanje",
  "listen-brojevi",
  "listen-drzave-nacionalnosti",
  "listen-licni-podaci",
  "listen-porodica",
  "listen-osnovni-glagoli",
  "listen-dani-meseci",
  "listen-hrana-pice",
  "listen-osnovno-formiranje-recenica",
];

  return (
    <section className="dm-listening">
      <div className="dm-listening-hero dm-listening-banner">
        <img
          className="dm-listening-banner-image"
src={`${import.meta.env.BASE_URL}deutschly-listening-rabbit-trimmed.webp`}
          alt=""
          aria-hidden="true"
        />
        <div className="dm-listening-banner-fade" aria-hidden="true" />
        <div className="dm-listening-banner-copy">
<h2>
  {t("Vežbaj nemačko", "Deutsch üben")}
  <br />
  <span>{t("slušanje", "Hören")}</span>
</h2>         
        </div>
      </div>

      <div className="dm-vocab-progress dm-vocab-progress-premium dm-listening-progress-card">
        <div className="dm-vocab-premium-trophy" aria-hidden="true">
          <img src={`${import.meta.env.BASE_URL}deutschly-vocabulary-trophy-D.webp`} alt="" />
        </div>
        <div className="dm-vocab-premium-stats">
          <div className="dm-vocab-premium-stats-top"><span>{t("Tvoj napredak", "Dein Fortschritt")}</span><strong>{percent}%</strong></div>
          <div className="dm-vocab-premium-track" role="progressbar" aria-label={t("Završene teme slušanja", "Abgeschlossene Hörthemen")} aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}>
            <div className="dm-vocab-premium-fill" style={{ width: `${percent}%` }} />
          </div>
          <p>{t("Završio si", "Abgeschlossen:")} {completed} {t("od", "von")} {total} {t("tema", "Themen")}</p>
        </div>
      </div>

      <div className="dm-listening-heading">
        <h2>{t("Izaberi temu", "Thema auswählen")}</h2>
        <button
  type="button"
  className="dm-listening-example-btn"
  onClick={() => setShowExample(v => !v)}
  aria-expanded={showExample}
>
  <span>
    {showExample
      ? t("Sakrij primer", "Beispiel ausblenden")
      : t("Brzi primer", "Kurzes Beispiel")}
  </span>
  <ArrowRight size={16} aria-hidden="true" />
</button>
      </div>

      {showExample && (
        <div className="dm-listening-example">
          <strong>{t("Poslušaj primer", "Beispiel anhören")}</strong>
   <QuickExampleSound lang={lang} />
        </div>
      )}

      <div className="dm-listening-topics">
{(showAllListening ? sessions : sessions.slice(0, 6)).map((session, index) => (
          <button
            type="button"
            className="dm-listening-topic"
            key={session.id}
            onClick={() => onOpen(session)}
          >
            <span className="dm-listening-topic-icon" aria-hidden="true">
              <img
src={`${import.meta.env.BASE_URL}icons/${icons[index % icons.length]}.webp`}
                alt=""
                loading="lazy"
              />
            </span>
            <strong>{session.title[lang === "de" ? 1 : 0]}</strong>
            <small className="dm-practice-level">{session.level} · {session.items.length} {t("zadataka", "Aufgaben")}</small>
            <span className="dm-listening-topic-arrow" aria-hidden="true"><ArrowRight size={17} /></span>
          </button>
        ))}
      </div>
{sessions.length > 6 && (
  <div className="dm-category-more-row">
    <button
      type="button"
      className="dm-category-more-btn"
      onClick={() => setShowAllListening(v => !v)}
      aria-expanded={showAllListening}
    >
      {showAllListening ? t("Manje", "Weniger") : t("Sve kategorije", "Alle Kategorien")}
      <ArrowRight size={16} aria-hidden="true" />
    </button>
  </div>
)}
      {sessions.length === 0 && (
        <p className="callout">{t("Trenutno nema vežbi slušanja.", "Derzeit keine Hörübungen verfügbar.")}</p>
      )}

      <div className="dm-listening-note">🔊 {t(
        "Snimak možeš pustiti više puta. Provera odgovora ostaje ista kao ranije.",
        "Du kannst die Aufnahme mehrmals anhören. Die Antwortprüfung bleibt unverändert.",
      )}</div>
    </section>
  );
}
