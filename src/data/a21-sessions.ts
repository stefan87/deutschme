import type { Question, Session, Kind } from "../core/types";
import { a21Module1 } from "./a21-lessons";

const titles = [
  "Telefonski razgovori", "Ostavljanje govorne poruke", "Pisanje imejla",
  "Kratke poslovne poruke", "Internet i pretraga informacija", "Online formulari",
  "Dogovaranje preko poruka", "Ljubazni zahtevi", "Povezivanje rečenica",
  "Pisanje praktične poruke",
];

type SourceTask = (typeof a21Module1)[number];
const toQuestion = (task: SourceTask): Question => {
  const choices = task.options?.filter(Boolean);
  // Do not use listen without an audio file: display the transcript as a reading task.
  const kind: Kind = choices?.length
    ? "grammar"
    : task.type === "reorder" ? "order"
    : task.type === "translation" ? "translate"
    : task.type === "correction" ? "correct" : "fill";
  const prompt = task.type === "listening" && task.transcriptDe
    ? `${task.transcriptDe}\n\n${task.question}`
    : task.question;
  return {
    id: task.id,
    kind,
    prompt,
    explain: [task.explanationSr, task.explanationSr],
    accept: [task.answer],
    ...(choices?.length ? {options: choices} : {}),
    ...(kind === "order" ? {tokens: task.answer.replace(/[.!?]$/u, "").split(/\s+/)} : {}),
  };
};
export const a21Sessions: Session[] = titles.map((title, i) => {
  const id = `a21-m01-l${String(i + 1).padStart(2,"0")}`;
  return {
    id,
    title: [title,title],
    type: "lesson",
    level: "A2.1",
    intro: ["Komunikacija i digitalni život", "Kommunikation und digitales Leben"],
    items: a21Module1.filter(t => t.id.startsWith(id + "-")).map(toQuestion),
  };
});
