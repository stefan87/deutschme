import { useState } from "react";
import { createPortal } from "react-dom";
import type { GrammarExcelLesson } from "../data/grammar-a11-module1-import";
import "./GrammarExcelLessonView.css";

type Props = { lesson: GrammarExcelLesson; onBack: () => void; rabbitImage?: string };
const heading = (line: string) => /^(OBJAŠNJENJE|PRAVILO|PRIMERI|ZAPAMTI|JEDNINA:|MNOŽINA:)$/i.test(line.trim());
const keywords = /\b(ICH|DU|ER|SIE|ES|WIR|IHR|LERNEN|MACHEN|SPIELEN|KAUFEN|SAMMELN|ARBEITEN|REDEN|LERN-|MACH-|SPIEL-)\b/g;
function highlight(text: string) {
  return text.split(keywords).map((part,i) => /^(ICH|DU|ER|SIE|ES|WIR|IHR|LERNEN|MACHEN|SPIELEN|KAUFEN|SAMMELN|ARBEITEN|REDEN|LERN-|MACH-|SPIEL-)$/.test(part) ? <strong className="gmexcel-neon" key={i}>{part}</strong> : <span key={i}>{part}</span>);
}
export default function GrammarExcelLessonView({lesson,onBack,rabbitImage}:Props) {
  const [page,setPage] = useState(0);
  const [imageError,setImageError] = useState(false);
  const current = lesson.pages[page];
  const back = () => { if(page>0)setPage(page-1);else onBack(); };
  const next = () => {if(page+1<lesson.pages.length){setPage(page+1);window.scrollTo(0,0);}else onBack();};
  const image = rabbitImage || `${import.meta.env.BASE_URL}deutschly-grammar-standing-rabbit.webp`;
  return <section className="gmexcel-reader">
    <header className="gmexcel-header"><button type="button" onClick={back} aria-label="Nazad">←</button><div><h2>{lesson.title}</h2><small>Strana {page+1} od {lesson.pages.length}</small></div></header>
    <div className="gmexcel-content"><div className="gmexcel-rabbit">{!imageError?<img src={image} alt="Zec nastavnik" onError={()=>setImageError(true)}/>:<span role="img" aria-label="Zec nastavnik">🐰</span>}</div>
      <article className="gmexcel-bubble" aria-live="polite">{current.lines.map((line: string,i: number)=>heading(line)?<h3 key={i}>{line}</h3>:<p key={i}>{highlight(line)}</p>)}</article>
    </div>
    {createPortal(<div className="gmexcel-footer" aria-label="Navigacija gramatičke lekcije"><div className="gmexcel-dots">{lesson.pages.map((p: {number:number;lines:string[]},i: number)=><span key={p.number} className={i===page?"active":""}/>)}</div><button type="button" onClick={next}>{page+1===lesson.pages.length?"Nazad na lekcije ✓":"Sledeća strana →"}</button></div>,document.body)}
  </section>;
}
