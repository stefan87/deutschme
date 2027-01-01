import { grade } from "../core/engine";
import CarrotConfetti from "./CarrotConfetti";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { ArrowRight, AudioLines, MessageCircle } from "./icons";
import { shuffle } from "../data/content";
import { choose, taskNames, toCroatian } from "../core/i18n";
import type { Cursor, Lang, Question } from "../core/types";
import Sound from "./Sound";
import PronounceText from "./PronounceText";

export { default as Sound } from "./Sound";

export function Visual({ value }: { value: string }) {
  return <span className="visual" aria-hidden="true">{value}</span>;
}

export default function Exercise({
  q: sourceQuestion, lang, cursor, onAnswer, onNext, showPoints = true, playPrompt = false, defaultDialogueOptions = false, isVocabularyQuiz = false, children,
}: {
  q: Question;
  lang: Lang;
  cursor: Cursor;
  onAnswer: (items: string[]) => void;
  onNext: () => void;
  showPoints?: boolean;
  playPrompt?: boolean;
  defaultDialogueOptions?: boolean;
  isVocabularyQuiz?: boolean;
  children?: ReactNode;
}) {
  const de = lang === "de";
  const t = (sr: string, german: string) => choose(lang, sr, german);
  const localize = (value: string) => lang === "hr" ? toCroatian(value) : value;
  const q = sourceQuestion;
  const [text, setText] = useState("");
  const [single, setSingle] = useState("");
  const [many, setMany] = useState<string[]>([]);
  const [placed, setPlaced] = useState<number[]>([]);
  const [typeMode, setTypeMode] = useState(defaultDialogueOptions && ["conversation", "dialog"].includes(q.kind));
  const [drag, setDrag] = useState<number | null>(null);
  const [hintShown, setHintShown] = useState(false);
  const [optionSalt] = useState(() => `${q.id}:${Math.random().toString(36).slice(2)}`);
  const disabled = !!cursor.graded;
  const feedbackRef = useRef<HTMLDivElement>(null);
  const actionRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const feedback = feedbackRef.current;
    const action = actionRef.current;
    if (!disabled || !feedback || !action || !feedback.closest("form.dm-fixed-action-exercise")) return;
    if (feedback.getBoundingClientRect().bottom > action.getBoundingClientRect().top - 12) {
      feedback.scrollIntoView({ block: "end", behavior: "auto" });
    }
  }, [disabled]);
  const isDialogue = ["conversation", "dialog"].includes(q.kind);
  const isAssistedTranslation = q.kind === "translate";
  const expected = q.accept?.[0] || "";
  const wordTiles = isAssistedTranslation
    ? expected.replace(/[.!?]+$/u, "").split(/\s+/).filter(Boolean)
    : [];
const tokens = typeMode && isAssistedTranslation
  ? []
  : q.options?.length
    ? []
    : shuffle(q.tokens || wordTiles, q.id);
  const isWrite =
  !!q.rubric ||
q.kind === "write" ||
  (q.kind === "translate" && (!isAssistedTranslation || typeMode)) ||
    q.kind === "correct" ||
  (isDialogue && (!q.options?.length || !typeMode));
  const target = q.pairs?.length || q.questions?.length || tokens.length;
  const valid = isWrite
    ? !!text.trim()
    : q.pairs || q.questions
      ? many.filter(Boolean).length === target
      : tokens.length
        ? placed.length === target
        : !!single;
  const update = (index: number, value: string) =>
    setMany(old => {
      const copy = [...old];
      copy[index] = value;
      return copy;
    });
  const add = (i: number) =>
    setPlaced(old => disabled || old.includes(i) ? old : [...old, i]);
  const answers = () => isWrite
    ? [text]
    : q.pairs || q.questions
      ? many
      : tokens.length
        ? [placed.map(i => tokens[i]).join(" ")]
        : [single];
  const feedbackValue = answers().filter(Boolean).join(" · ");
  const sameAnswer = (a: string, b: string) =>
    a.normalize("NFC").toLocaleLowerCase("de").trim()
      .replace(/[\s.!?]+$/u, "").replace(/\s+/g, " ") ===
    b.normalize("NFC").toLocaleLowerCase("de").trim()
      .replace(/[\s.!?]+$/u, "").replace(/\s+/g, " ");


  const feedbackBox = (value: string) => (
    <span
      lang="de"
      className={`dm-answer-feedback-box ${cursor.graded?.ok ? "ok" : "miss"}`}
      style={{
        display: "inline-block",
        borderRadius: 8,
        padding: "4px 10px",
        margin: "0 4px",
        fontWeight: 800,
        overflowWrap: "anywhere",
        maxWidth: "100%",
      }}
    >
      {value}
    </span>
  );

  const isSerbianPrompt = !!q.rubric || q.id.startsWith("basics-") || ["translate", "order", "flash", "listen"].includes(q.kind) ||
    (q.id.startsWith("a22-") && !/^(?:Ich |Wir |Sie |Der |Die |Das |Bitte |Kunde:)/.test(q.prompt));
  const listeningText = q.text || expected || q.prompt;
  const listeningWordCount = listeningText.match(/[\p{L}\p{N}]+(?:[-’'][\p{L}\p{N}]+)*/gu)?.length ?? 0;
  const rawPrompt = q.kind === "listen"
    ? t(
        listeningWordCount > 1 ? "Koju rečenicu čuješ?" : "Koju reč čuješ?",
        listeningWordCount > 1 ? "Welchen Satz hörst du?" : "Welches Wort hörst du?",
      )
    : de && ["translate", "order"].includes(q.kind) ? "" : isSerbianPrompt ? localize(q.prompt) : q.prompt;
  const readingParts = q.kind === "read" && !q.text ? rawPrompt.split(/\r?\n/u, 2) : [];
  const readingText = q.text || (readingParts.length > 1 ? readingParts[0] : "");
  const promptSource = readingParts.length > 1 ? readingParts[1] : rawPrompt;
  const prompt = promptSource.replace(/^Welcher bestimmte Artikel passt im Nominativ\?\s*/i, "");
  const pronunciationText = (() => {
    const answer = cursor.graded?.answer?.trim();
    if (!answer) return "";
    if (q.questions || q.pairs) return "";
    if (q.kind === "flash") return q.word?.de || q.accept?.[0] || "";
    if (q.kind === "read") return "";
    if (["fill", "grammar"].includes(q.kind)) {
      return q.prompt.replace(/_{3,}/g, answer);
    }
    if (["translate", "order", "correct", "conversation", "dialog", "listen", "image", "choice"].includes(q.kind)) {
      return answer;
    }
    return "";
  })();
  const hintText = isAssistedTranslation
    ? t(
        `Prva reč: ${expected.split(/\s+/)[0] || "?"}. Obrati pažnju na položaj glagola.`,
        `Erstes Wort: ${expected.split(/\s+/)[0] || "?"}. Achte auf die Verbposition.`,
      )
    : t("Pročitaj pitanje još jednom. Obrati pažnju na glagol i ključne reči.", "Lies die Frage noch einmal. Achte auf das Verb und die Schlüsselwörter.");

  function playSuccessTone() {
    try {
      const AudioContextClass = window.AudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      const now = ctx.currentTime;
      [660, 880].forEach((frequency, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const start = now + index * 0.11;
        osc.type = "sine";
        osc.frequency.setValueAtTime(frequency, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.055, start + 0.018);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.17);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.18);
      });
      window.setTimeout(() => { void ctx.close().catch(() => {}); }, 550);
    } catch { /* No sound support: visual feedback still works. */ }
  }

  return (


    <form
  className={`exercise card dm-neon-learning dm-fixed-action-exercise ${isVocabularyQuiz ? "dm-vocabulary-quiz-question" : ""} ${q.kind === "listen" ? "dm-neon-listening" : ""}`}
      data-kind={q.kind}
        onSubmit={(e) => {
        e.preventDefault();
        if (disabled) {
          onNext();
        } else if (valid) {
          const response = answers();
          if (grade(q, response).ok) playSuccessTone();
          onAnswer(response);
        }
      }}
    >
      <div className="dm-exercise-content">
      {!isVocabularyQuiz && <span className="eyebrow">
        <AudioLines size={15} /> {t("ZADATAK", "AUFGABE")} {cursor.index + 1}
      </span>}
      {!isVocabularyQuiz && <h2>{t(taskNames[q.kind][0], taskNames[q.kind][1])}</h2>}
      {de && q.kind === "translate" && (
        <p>Formuliere diesen Satz auf Deutsch. Die Vorlage ist auf Serbisch.</p>
      )}
{prompt && !(q.kind === "listen" && prompt.trim() === "Was hörst du?") && (
(q.kind === "listen" || ["translate", "order", "image", "correct", "conversation", "dialog", "grammar", "fill", "choice", "flash", "read", "match"].includes(q.kind) || !!q.options || /_{3,}/.test(prompt)) ? (    <div className="dm-rabbit-question">
      <img
        className="dm-rabbit-question-image"
        src={`${import.meta.env.BASE_URL}${!cursor.graded ? "deutschly-rabbit-question.webp" : cursor.graded.ok ? "deutschly-tacan-palac-zastavica-optimized.webp" : "deutschly-no-no-uskladjen-optimized.webp"}`}
        alt=""
        aria-hidden="true"
      />
      <div
        className="dm-rabbit-question-bubble"
        lang={playPrompt || !isSerbianPrompt ? "de" : lang}
      >
        {prompt}
      </div>
    </div>
  ) : (
    <div
      className={`prompt ${["conversation", "dialog"].includes(q.kind) ? "bubble" : ""}`}
lang={isSerbianPrompt ? lang : "de"}
    >
      {["conversation", "dialog"].includes(q.kind) && (
        <MessageCircle size={19} />
      )}{" "}
      { /_{3,}/.test(prompt)
        ? prompt.split(/(_{3,})/g).map((part, i) =>
            /^_{3,}$/.test(part) ? (
              <span key={i}>
                {disabled && feedbackValue ? feedbackBox(feedbackValue) : part}
              </span>
            ) : <span key={i}>{part}</span>
          )
        : prompt}
    </div>
  )
)}


      {de && q.kind === "translate" && <div className="prompt" lang="sr">{q.prompt}</div>}
      {de && q.kind === "order" && (
        <details><summary>Hinweis auf Serbisch</summary><p lang="sr">{q.prompt}</p></details>
      )}
      {q.kind === "image" && q.word && (
        <div className="picture"><Visual value={q.word.visual} /></div>
      )}
      {(q.kind === "listen" || q.audio || (q.kind === "flash" && q.word) || (playPrompt && isDialogue && q.prompt)) && (
        <Sound
          clip={q.audio || (q.kind === "flash" ? q.word?.audio : undefined)}
          text={q.kind === "listen" ? q.text : q.kind === "flash" ? q.word?.de : playPrompt && isDialogue ? q.prompt : undefined}
          lang={lang}
        />
      )}
      {q.kind === "flash" && de && !isVocabularyQuiz && <p>Wähle die serbische Bedeutung.</p>}
      {q.kind === "flash" && lang === "hr" && !isVocabularyQuiz && <p>{localize("Odaberi hrvatsko značenje.")}</p>}
      {readingText && (q.kind !== "listen" || disabled) && <blockquote lang="de">{readingText}</blockquote>}
      {q.rubric && (
        <div className="callout" lang={lang}>
          <strong>{localize("Procena pisanog odgovora")}</strong>
          <p>
            {q.rubric.minWords}–{q.rubric.maxWords} {localize("reči")}; {localize("obavezni izrazi")}:{" "}
            {q.rubric.requiredTerms.join(", ")}.
          </p>
          <p>{localize(q.rubric.criteria.join(" "))}</p>
        </div>
      )}

      <fieldset disabled={disabled}>
          {q.questions?.map((sub, i) => {
            const chosen = many[i] || "";
            const isCorrect = sameAnswer(chosen, sub.answer);
            return (
              <div key={`${sub.prompt}-${i}`} className="dm-reading-question">
                <span lang="de">{sub.prompt}</span>
                <div className="choices dm-answer-choices">
                  {shuffle(sub.options, `${optionSalt}:${i}`).map(value => {
                    const correctOption = sameAnswer(value, sub.answer);
                    const selectedOption = chosen === value;
                    const resultClass = disabled
                      ? correctOption ? "dm-answer-correct" : selectedOption ? "dm-answer-wrong" : ""
                      : selectedOption ? "selected" : "";
                    return (
                      <button
                        key={value}
                        type="button"
                        className={`choice ${resultClass}`}
                        aria-pressed={selectedOption}
                        onClick={() => update(i, value)}
                      >
                        <span className="dm-neon-choice-label">{value}</span>
                      </button>
                    );
                  })}
                </div>
                {disabled && (
                  <div className={`dm-reading-answer ${isCorrect ? "ok" : "miss"}`} role="status">
                    <span lang="de" className="dm-reading-answer-box">{chosen}</span>
                    <span>{isCorrect ? t("Tačno!", "Richtig!") : t("Nije tačno.", "Nicht richtig.")}</span>
                    {!isCorrect && (
                      <span>
                        {t("Tačan odgovor:", "Richtige Antwort:")} <strong lang="de">{sub.answer}</strong>
                      </span>
                    )}
                  </div>
                )}
              </div>
            );
          })}

        {q.pairs?.map((w, i) => (
          <div className="selectrow match" key={w.id}>
            <Visual value={w.visual} />
            <label className="sr-only" htmlFor={`match-${q.id}-${i}`}>
              {t("Slika", "Bild")} {i + 1}
            </label>
            <select
              id={`match-${q.id}-${i}`}
              value={many[i] || ""}
              onChange={e => update(i, e.target.value)}
            >
              <option value="">{t("Poveži sa slikom", "Bild zuordnen")}</option>
              {shuffle(q.pairs!.map(y => y.de), `${optionSalt}:pairs`).map(v => <option key={v} lang="de">{v}</option>)}
            </select>
            <PronounceText text={w.de} lang={lang} />
          </div>
        ))}
        {!!tokens.length && (
          <>
            <p className="muted">
              {t(
                "Klikni ili prevuci reči u polje ispod. Klik na ubačenu reč je vraća.",
                "Klicke oder ziehe Wörter ins Feld. Erneut klicken, um ein Wort zu entfernen.",
              )}
            </p>
            <div
              className="tilebox"
              aria-label={t("Tvoja rečenica", "Dein Satz")}
              onDragOver={e => e.preventDefault()}
              onDrop={e => { e.preventDefault(); if (drag !== null) add(drag); setDrag(null); }}
            >
              {placed.map(i => (
                <button type="button" className="tile" key={i}
                  onClick={() => setPlaced(old => old.filter(k => k !== i))}>
                  {tokens[i]}
                </button>
              ))}
            </div>
            <div className="tilebank">
              {tokens.map((v, i) => !placed.includes(i) && (
                <button type="button" className="tile" key={i} draggable={!disabled}
                  onDragStart={e => { e.dataTransfer.setData("text/plain", v); setDrag(i); }}
                  onClick={() => add(i)}>{v}</button>
              ))}
            </div>
          </>
        )}

        {isAssistedTranslation && !disabled && (
          <button type="button" className="quiet"
            onClick={() => { setTypeMode(old => !old); setText(""); setPlaced([]); }}>
            {typeMode
              ? t("Pomoć: složi reči", "Hilfe: Wörter ordnen")
              : t("Želim da napišem samostalno", "Ich möchte selbst schreiben")}
          </button>
        )}
        {isAssistedTranslation && !disabled && !hintShown && (
          <button type="button" className="quiet" onClick={() => setHintShown(true)}>
            {t("💡 Treba mi nagoveštaj", "💡 Ich brauche einen Tipp")}
          </button>
        )}
        {hintShown && !disabled && (
          <p className="callout" role="status">{hintText}</p>
        )}
      {isDialogue && q.options?.length && !disabled && (
  <button type="button" className="quiet"
    onClick={() => {
      setTypeMode(old => !old);
      setText("");
      setSingle("");
      setPlaced([]);
    }}>
    {typeMode
      ? t("Upiši svoj odgovor", "Antwort selbst schreiben")
      : t("Prikaži ponuđene odgovore", "Antwortoptionen anzeigen")}
  </button>
)}
        {isWrite ? (
          <>
            <label className="inputlabel" htmlFor="reply">{t("Tvoj odgovor", "Deine Antwort")}</label>
            {q.rubric ? (
              <textarea
                className="dm-essay-input"
                id="reply"
                value={text}
                maxLength={2000}
                lang="de"
                onChange={e => setText(e.target.value)}
                placeholder="…"
              />
            ) : (
              <input autoComplete="off" autoCapitalize="sentences" lang="de"
                id="reply" value={text} maxLength={240}
                onChange={e => setText(e.target.value)} placeholder="…" />
            )}
            <div className="tilebank special">
              {["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü"].map(c => (
                <button type="button" key={c} className="tile" onClick={() => setText(old => old + c)}>{c}</button>
              ))}
            </div>
          </>
        ) : null}
      </fieldset>
      {q.options && !isWrite && !tokens.length && !q.questions && !q.pairs && (
        <div className="choices dm-answer-choices">
          {shuffle(q.options, `${optionSalt}:choices`).map(sourceValue => {
            const v = lang === "hr" && q.kind === "flash" ? localize(sourceValue) : sourceValue;
            const correctOption = grade(q, [sourceValue]).ok;
            const chosenOption = single === sourceValue;
            const resultClass = disabled
              ? correctOption ? "dm-answer-correct" : chosenOption ? "dm-answer-wrong" : ""
              : chosenOption ? "selected" : "";
            return disabled ? (
              <div key={v} className={`choice ${resultClass}`}>
                <span className="dm-neon-choice-label">{v}</span>
                {correctOption && pronunciationText && (
                  <span className="dm-answer-sound">
                    <PronounceText text={pronunciationText} lang={lang} />
                  </span>
                )}
              </div>
            ) : (
              <button
                key={v}
                type="button"
                className={`choice ${resultClass}`}
                aria-pressed={chosenOption}
                onClick={() => setSingle(sourceValue)}
><span className="dm-neon-choice-label">{v}</span></button>            );
          })}
        </div>
      )}
      {children}
      <CarrotConfetti active={!!cursor.graded?.ok} />
      {disabled && (
          <div ref={feedbackRef} className={`dm-neon-result ${cursor.graded?.ok ? "ok" : "miss"}`} role="status">
            <div className="dm-neon-result-reward">
              <span className="dm-neon-result-trophy" aria-hidden="true">{cursor.graded?.ok ? "🥕" : "💡"}</span>
              {showPoints && (
                <span
                  className="dm-neon-result-points"
                  aria-label={cursor.graded?.points ? t(`+${cursor.graded.points} šargarepica`, `+${cursor.graded.points} Karotten`) : undefined}
                >
                  {cursor.graded?.points
                    ? `+${cursor.graded.points}`
                    : cursor.graded?.ok
                      ? t("Već osvojeno", "Bereits erhalten")
                      : ""}
                </span>
              )}
            </div>
            <div className="dm-neon-result-copy">
              <strong>{cursor.graded?.ok ? t("Tačno!", "Richtig!") : t("Nije tačno", "Nicht richtig")}</strong>
              <span lang={q.kind === "flash" ? lang : "de"}>{q.kind === "flash" ? localize(cursor.graded?.answer ?? "") : cursor.graded?.answer}</span>
              <small>{localize(q.explain[de ? 1 : 0])}</small>
            </div>
          </div>
      )}

      </div>

      <button ref={actionRef} type="submit" className="primary exercise-action dm-neon-next" disabled={!disabled && !valid}>
        {disabled
          ? t("Sledeći zadatak", "Nächste Aufgabe")
          : t("Proveri odgovor", "Antwort prüfen")}
        <ArrowRight size={18} />
      </button>
    </form>
  );
}
