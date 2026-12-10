import { useState } from "react";
import "./GrammarLevelsShared.css";

export type GrammarLevel = "A1.1" | "A1.2" | "A2.1" | "A2.2" | "B1.1" | "B1.2" | "B2.1" | "B2.2";
export type GrammarLesson = { id: string; title: string; explanation?: string; rule?: string; remember?: string; pronouns?: {word:string;description:string}[]; examples?: {de:string;sr:string;highlight?:string}[] };
export type GrammarModule = { id: string; title: string; lessons: GrammarLesson[] };
type Props = { level: GrammarLevel; modules: GrammarModule[]; onBack: () => void; onComplete?: (lessonId: string) => void; completedIds?: readonly string[]; rabbitImage?: string };

export default function GrammarLevelsShared({ level, modules, onBack, onComplete, completedIds = [], rabbitImage }: Props) {
  const [moduleIndex, setModuleIndex] = useState<number | null>(null);
  const [lessonIndex, setLessonIndex] = useState<number | null>(null);
  const module = moduleIndex === null ? null : modules[moduleIndex];
  const lesson = lessonIndex === null ? null : module?.lessons[lessonIndex];
  const back = () => { if (lessonIndex !== null) setLessonIndex(null); else if (moduleIndex !== null) setModuleIndex(null); else onBack(); };
  return <section className="gmshared" aria-label={`Gramatika ${level}`}>
    <header className="gmshared-head"><button type="button" onClick={back} aria-label="Nazad">←</button><div><h2>{lesson?.title ?? module?.title ?? `Gramatika ${level}`}</h2><small>{lesson ? "Gramatičko objašnjenje" : module ? `${module.lessons.length} lekcija` : `${modules.length} modula`}</small></div></header>
    {!module && <div className="gmshared-grid">{modules.map((m,i) => <button type="button" className="gmshared-card" key={m.id} onClick={() => {setModuleIndex(i);setLessonIndex(null);}}><span className="gmshared-num">{i+1}</span><strong>{m.title}</strong><small>{m.lessons.filter(l => completedIds.includes(l.id)).length} / {m.lessons.length} završeno</small><span className="gmshared-arrow">›</span></button>)}</div>}
    {module && !lesson && <div className="gmshared-list">{module.lessons.map((l,i) => <button type="button" key={l.id} onClick={() => setLessonIndex(i)}><span className="gmshared-num">{i+1}</span><span><strong>{l.title}</strong><small>{completedIds.includes(l.id) ? "Završeno" : "Nezapočeto"}</small></span><span>›</span></button>)}</div>}
    {lesson && <><div className="gmshared-teacher">{rabbitImage && <img src={rabbitImage} alt="" />}<article><h3>OBJAŠNJENJE</h3><p>{lesson.explanation || "Sadržaj ove lekcije je u pripremi."}</p>{!!lesson.pronouns?.length && <ul className="gmshared-pronouns">{lesson.pronouns.map((item,i)=><li key={i}><strong>{item.word}</strong><span> – {item.description}</span></li>)}</ul>}{lesson.rule && <><h3>PRAVILO</h3><p>{lesson.rule}</p></>}{!!lesson.examples?.length && <><h3>PRIMERI</h3>{lesson.examples.map((e,i) => <p key={i}><strong>{e.highlight && e.de.startsWith(e.highlight) ? <><span className="gmshared-neon">{e.highlight}</span>{e.de.slice(e.highlight.length)}</> : e.de}</strong><br/>{e.sr}</p>)}</>}{lesson.remember && <><h3>ZAPAMTI</h3><p>{lesson.remember}</p></>}</article></div>{onComplete && lesson.explanation && <button className="gmshared-complete" type="button" onClick={() => {onComplete(lesson.id);setLessonIndex(null);}}>Završio sam lekciju ✓</button>}</>}
  </section>;
}
