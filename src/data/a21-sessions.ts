import type { Question, Session, Kind } from "../core/types";
import { a21Module1 } from "./a21-lessons";

const titles = ["Telefonski razgovori","Ostavljanje govorne poruke","Pisanje imejla","Kratke poslovne poruke","Internet i pretraga informacija","Online formulari","Dogovaranje preko poruka","Ljubazni zahtevi","Povezivanje rečenica","Pisanje praktične poruke"];
type Task = (typeof a21Module1)[number];
export function toA21Question(task: Task): Question {
  const choices = task.options;
  if (["fill","grammar","vocabulary","choice","reading","listening"].includes(task.type)) {
    if (!choices || choices.length !== 4 || !choices.includes(task.answer)) throw new Error(`Invalid options for ${task.id}`);
  }
  const kind: Kind = choices?.length ? "grammar" : task.type === "reorder" ? "order" : task.type === "translation" ? "translate" : task.type === "correction" ? "correct" : "fill";
  const prompt = task.type === "listening" && task.transcriptDe
    ? `Pročitaj transkript (audio još nije dostupan): „${task.transcriptDe}“\n\n${task.question.replace(/^Poslušaj[^:]*:\s*/u, "")}`
    : task.question;
  return {
    id: task.id, kind, prompt,
    explain: [task.explanationSr,task.explanationSr],
    accept: [task.answer],
    ...(choices ? {options:choices} : {}),
    ...(kind === "order" ? {tokens:task.answer.replace(/[.!?]$/u, "").split(/\s+/)} : {}),
  };
}
export const a21Sessions: Session[] = titles.map((title,i)=>{
 const id=`a21-m01-l${String(i+1).padStart(2,"0")}`;
 const items=a21Module1.filter(t=>t.id.startsWith(id+"-")).map(toA21Question);
 if(items.length!==10)throw new Error(`Expected 10 questions for ${id}`);
 return {id,title:[title,title],type:"lesson",level:"A2.1",intro:["Komunikacija i digitalni život","Kommunikation und digitales Leben"],items};
});
