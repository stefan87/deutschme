import type { Question, Session, Kind } from "../core/types";
import { a21Module1, type A21Task } from "./a21-lessons";
import { a21Module2 } from "./a21-module2-lessons";
import { a21Module10 } from "./a21-module10-lessons";
import { a21Module9 } from "./a21-module9-lessons";
import { a21Module8 } from "./a21-module8-lessons";
import { a21Module7 } from "./a21-module7-lessons";
import { a21Module6 } from "./a21-module6-lessons";
import { a21Module5 } from "./a21-module5-lessons";
import { a21Module4 } from "./a21-module4-lessons";
import { a21Module3 } from "./a21-module3-lessons";

const titles = ["Telefonski razgovori","Ostavljanje govorne poruke","Pisanje imejla","Kratke poslovne poruke","Internet i pretraga informacija","Online formulari","Dogovaranje preko poruka","Ljubazni zahtevi","Povezivanje rečenica","Pisanje praktične poruke"];
type Task = (typeof a21Module1)[number] | (typeof a21Module2)[number];
const kindByTaskType: Record<A21Task["type"], Kind> = {
  vocabulary: "flash",
  fill: "fill",
  choice: "choice",
  reorder: "order",
  grammar: "grammar",
  reading: "read",
  listening: "listen",
  translation: "translate",
  reply: "conversation",
  correction: "correct",
};

function quotedPassage(question: string) {
  const match = /^(?:Pročitaj|Lies)[^„“"]*[„"](.+?)[“"]\s*(.*)$/u.exec(question);
  return match ? { text: match[1].trim(), prompt: match[2].trim() } : undefined;
}

export function toA21Question(task: Task): Question {
  const choices = task.options;
  if (["fill","grammar","vocabulary","choice","reading","listening"].includes(task.type)) {
    if (!choices || choices.length !== 4 || !choices.includes(task.answer)) throw new Error(`Invalid options for ${task.id}`);
  }
  const kind = kindByTaskType[task.type];
  const passage = ["reading", "listening"].includes(task.type)
    ? quotedPassage(task.question)
    : undefined;
  const prompt = task.type === "listening"
    ? passage?.prompt || task.question.replace(/^(?:Poslušaj[^:]*|Pročitaj obaveštenje)\s*:\s*/u, "").trim()
    : task.type === "reading"
      ? passage?.prompt || task.question
      : task.question;
  return {
    id: task.id, kind, prompt,
    explain: [task.explanationSr,task.explanationSr],
    accept: task.accept?.length ? task.accept : [task.answer],
    ...(choices ? {options:choices} : {}),
    ...(task.type === "listening" && task.transcriptDe ? {text:task.transcriptDe} : {}),
    ...(task.type === "reading" && passage ? {text:passage.text} : {}),
    ...(kind === "order" ? {tokens:task.answer.replace(/[.!?]$/u, "").split(/\s+/)} : {}),
  };
}
const module1Sessions: Session[] = titles.map((title,i)=>{
 const id=`a21-m01-l${String(i+1).padStart(2,"0")}`;
 const items=a21Module1.filter(t=>t.id.startsWith(id+"-")).map(toA21Question);
 if(items.length!==10)throw new Error(`Expected 10 questions for ${id}`);
 return {id,title:[title,title],type:"lesson",level:"A2.1",intro:["Komunikacija i digitalni život","Kommunikation und digitales Leben"],items};
});

const module2Titles = ["Planiranje putovanja","Rezervisanje prevoza","Promena rezervacije","Putno osiguranje","U hotelu: pitanja i zahtevi","Opis putne rute","Kašnjenja i otkazivanja","Informacije na aerodromu","Putnička iskustva","Pisanje upita za rezervaciju"];
const module2Sessions: Session[] = module2Titles.map((title,i)=>{
  const id=`a21-m02-l${String(i+1).padStart(2,"0")}`;
  const items=a21Module2.filter(t=>t.id.startsWith(id+"-")).map(toA21Question);
  if(items.length!==10)throw new Error(`Expected 10 questions for ${id}`);
  return {id,title:[title,title],type:"lesson",level:"A2.1",intro:["Putovanja i organizacija puta","Reisen und Reiseplanung"],items};
});
const laterModules: Array<{number:number;title:string;lessons:string[];tasks:Task[]}> = [
{number:3,title:"Stanovanje i preseljenje",lessons:["Oglasi za stanove", "Opis stana i lokacije", "Traženje stana", "Razgovor sa stanodavcem", "Ugovor i kućni red – osnovni pojmovi", "Preseljenje i pakovanje", "Nameštaj i opremanje", "Komunalije i računi", "Problemi sa komšijama", "Pisanje poruke stanodavcu"],tasks:a21Module3},
{number:4,title:"Obrazovanje i učenje",lessons:["Školski sistem", "Predmeti i raspored", "Kursevi i obuke", "Učenje jezika", "Strategije učenja", "Prijava na kurs", "Ispiti i rezultati", "Razgovor sa nastavnikom", "Plan učenja", "Opis obrazovnog iskustva"],tasks:a21Module4},
{number:5,title:"Posao i radno iskustvo",lessons:["Oglasi za posao", "Opis radnog iskustva", "Radni zadaci", "Radno vreme i smene", "Kolege i nadređeni", "Radni razgovor", "Prijava za posao", "CV – osnovni elementi", "Razgovor za posao", "Pisanje kratke prijave"],tasks:a21Module5},
{number:6,title:"Administracija i dokumenti",lessons:["Lični dokumenti", "Popunjavanje formulara", "Termin u službi", "Adresa i prijava boravka", "Potvrde i uverenja", "Razgovor na šalteru", "Traženje informacija", "Razumevanje službenog pisma", "Ljubazno traženje pojašnjenja", "Pisanje administrativnog upita"],tasks:a21Module6},
{number:7,title:"Svakodnevne usluge",lessons:["Pošta i slanje paketa", "Banka i račun", "Plaćanje računa", "Telefonski i internet provajder", "Servis i popravka", "Frizer i zakazivanje", "Teretana i članarina", "Reklamacija usluge", "Poređenje ponuda", "Razgovor sa korisničkom podrškom"],tasks:a21Module7},
{number:8,title:"Zdravlje i osiguranje",lessons:["Opis zdravstvenog problema", "Zakazivanje pregleda", "Uput i pregled", "Apoteka i lekovi – osnovni vokabular", "Zdravstveno osiguranje", "Prijava štete", "Hitne situacije", "Saveti za zdravlje", "Razumevanje uputstva", "Pisanje poruke ordinaciji"],tasks:a21Module8},
{number:9,title:"Slobodno vreme i društvo",lessons:["Kulturni događaji", "Sport i rekreacija", "Izleti i aktivnosti", "Udruženja i klubovi", "Dogovaranje u grupi", "Opis događaja", "Preporuka aktivnosti", "Izražavanje želja", "Poređenje mogućnosti", "Organizovanje vikenda"],tasks:a21Module9},
{number:10,title:"Gramatika i komunikativna sigurnost",lessons:["Perfekt – učvršćivanje", "Präteritum sein i haben", "Modalni glagoli u prošlosti", "Komparativ", "Superlativ", "Dativ i akuzativ", "Predlozi mesta i vremena", "Zavisne rečenice sa weil", "Red reči u složenoj rečenici", "A2.1 integrisani zadatak"],tasks:a21Module10}
];
const laterSessions: Session[] = laterModules.flatMap(mod=>mod.lessons.map((title,i)=>{
 const id=`a21-m${String(mod.number).padStart(2,"0")}-l${String(i+1).padStart(2,"0")}`;
 const items=mod.tasks.filter(t=>t.id.startsWith(id+"-")).map(toA21Question);
 if(items.length!==10)throw new Error(`Expected 10 questions for ${id}`);
 return {id,title:[title,title],type:"lesson",level:"A2.1",intro:[mod.title,mod.title],items};
}));
export const a21Sessions: Session[] = [...module1Sessions,...module2Sessions,...laterSessions];
