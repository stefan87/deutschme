import { useEffect, useState } from "react";
import { grade, PASSING_SCORE } from "../core/engine";
import type { Cursor, Lang, Session } from "../core/types";
import { choose, toCroatian } from "../core/i18n";
import Exercise from "./Exercise";

type Props = {
  session: Session;
  lang: Lang;
  onComplete: (score: number) => void;
  onExit: () => void;
  onRetry: () => void;
  saveError?: string;
  saving?: boolean;
};

export default function UnitAssessment({ session, lang, onComplete, onExit, onRetry, saveError, saving }: Props) {
  const [cursor, setCursor] = useState<Cursor>({ id: session.id, index: 0, correct: 0, earned: 0 });
  const [score, setScore] = useState<number | null>(null);
  const de = lang === "de";
  const t = (sr: string, german: string) => choose(lang, sr, german);
  const localize = (value: string) => lang === "hr" ? toCroatian(value) : value;

  useEffect(() => {
    if (score !== null) return;
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [score]);

  const exit = () => {
    if (score !== null || window.confirm(t(
      "Ako napustiš test, moraš početi iz početka. Da li želiš da napustiš test?",
      "Wenn du den Test verlässt, musst du wieder von vorne beginnen. Test verlassen?",
    ))) onExit();
  };
  return <div className="shell dm-session-fullscreen">
    <div className="main-shell"><main className="main">
      {score === null ? <div className="session">
        <div className="session-head">
          <button type="button" className="secondary" onClick={exit} aria-label={t("Napusti test", "Test verlassen")}>←</button>
          <div><strong>{localize(session.title[de ? 1 : 0])}</strong><small>{cursor.index + 1} / {session.items.length}</small></div>
        </div>
        <Exercise
          key={cursor.index}
          q={session.items[cursor.index]}
          lang={lang}
          cursor={cursor}
          showPoints={false}
          onAnswer={values => setCursor(old => {
            if (old.graded) return old;
            const result = grade(session.items[old.index], values);
            return { ...old, correct: old.correct + Number(result.ok), graded: { ...result, points: 0 } };
          })}
          onNext={() => {
            if (!cursor.graded) return;
            if (cursor.index + 1 < session.items.length) {
              setCursor(old => ({ ...old, index: old.index + 1, graded: undefined }));
            } else {
              const nextScore = Math.floor(cursor.correct * 100 / session.items.length);
              setScore(nextScore);
              onComplete(nextScore);
            }
          }}
        />
      </div> : <article className="card result">
        <h1>{score >= PASSING_SCORE ? t("Test položen!", "Test bestanden!") : t("Pokušaj ponovo", "Versuche es erneut")}</h1>
        <p>{score}% · {t(`Za prolaz je potrebno ${PASSING_SCORE}%.`, `Zum Bestehen sind ${PASSING_SCORE}% erforderlich.`)}</p>
        {saveError && <p role="alert">{saveError}</p>}
        {!saveError && saving && <p role="status">{t("Čuvanje rezultata…", "Fortschritt wird gespeichert…")}</p>}
        <div className="tiles">
          <button type="button" className="primary" onClick={() => { setCursor({ id: session.id, index: 0, correct: 0, earned: 0 }); setScore(null); onRetry(); }}>{t("Pokušaj ponovo", "Erneut versuchen")}</button>
          <button type="button" className="secondary" onClick={onExit}>{t("Nazad na pregled", "Zurück zur Übersicht")}</button>
        </div>
      </article>}
    </main></div>
  </div>;
}
