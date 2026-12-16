import { useState } from "react";
import { grade } from "../core/engine";
import type { Cursor } from "../core/types";
import { a21Sessions } from "../data/a21-sessions";
import { ArrowLeft } from "./icons";
import Exercise from "./Exercise";

type Props = {
  lessonIndex: number;
  onBack: () => void;
  onComplete: (id: string, score: number) => void;
};

const titles = [
  "Telefonski razgovori",
  "Ostavljanje govorne poruke",
  "Pisanje imejla",
  "Kratke poslovne poruke",
  "Internet i pretraga informacija",
  "Online formulari",
  "Dogovaranje preko poruka",
  "Ljubazni zahtevi",
  "Povezivanje rečenica",
  "Pisanje praktične poruke",
];

export default function A21LessonPlayer({ lessonIndex, onBack, onComplete }: Props) {
  const lessonId = `a21-m01-l${String(lessonIndex + 1).padStart(2, "0")}`;
  const lesson = a21Sessions.find(session => session.id === lessonId);
  const [index, setIndex] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [graded, setGraded] = useState<Cursor["graded"]>();
  const [done, setDone] = useState(false);
  const question = lesson?.items[index];
  const cursor: Cursor = {
    id: lessonId,
    index,
    correct,
    earned: 0,
    graded,
  };

  if (!lesson) {
    return <p className="callout" role="alert">Nedostaju zadaci za ovu lekciju.</p>;
  }

  return (
    <section className="a21-player session" aria-label={titles[lessonIndex] || lesson.title[0]}>
      <button type="button" className="secondary" onClick={onBack}>
        <ArrowLeft size={17} /> Nazad na lekcije
      </button>
      <h2>{titles[lessonIndex] || lesson.title[0]}</h2>
      {done ? (
        <div className="card" role="status">
          <h2>Vežba završena!</h2>
          <p>Tačno: {correct}/{lesson.items.length}</p>
          <button
            type="button"
            className="primary"
            onClick={() => onComplete(lesson.id, Math.round(correct * 100 / lesson.items.length))}
          >
            Sačuvaj rezultat i vrati se na lekcije
          </button>
        </div>
      ) : question ? (
        <>
          <strong>Zadatak {index + 1} / {lesson.items.length}</strong>
          <progress className="bar" value={index + 1} max={lesson.items.length} aria-label="Napredak lekcije" />
          <Exercise
            key={question.id}
            q={question}
            lang="sr"
            cursor={cursor}
            showPoints={false}
            onAnswer={answers => {
              const result = grade(question, answers);
              setGraded({ ok: result.ok, points: 0, answer: result.answer });
              if (result.ok) setCorrect(value => value + 1);
            }}
            onNext={() => {
              if (index + 1 === lesson.items.length) {
                setDone(true);
                return;
              }
              setIndex(value => value + 1);
              setGraded(undefined);
            }}
          />
        </>
      ) : (
        <p className="callout" role="alert">Nedostaju zadaci za ovu lekciju.</p>
      )}
    </section>
  );
}
