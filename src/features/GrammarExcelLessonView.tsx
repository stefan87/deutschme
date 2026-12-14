import { useState } from "react";
import { createPortal } from "react-dom";
import type { GrammarExcelLesson } from "../data/grammar-a11-module1-import";
import "./GrammarExcelLessonView.css";

type Props = { lesson: GrammarExcelLesson; onBack: () => void; onFinish?: () => void; rabbitImage?: string };

const heading = (line: string) => /^(OBJAŠNJENJE|PRAVILO|PRIMERI|ZAPAMTI|JEDNINA:?|MNOŽINA:?)$/i.test(line.trim());

// A1.2: only forms that illustrate the grammar of the current module.
// This list is deliberately scoped by module ID, rather than painting every German word.
// Gramatički oblici se određuju prema sadržaju lekcije, ne prema broju modula.
// Book 10 (2).xlsx ima drugačiji redosled modula od prethodne pretpostavke.
const grammarWords = [
  "und","oder","aber","denn","sondern","weil","dass","wenn","obwohl",
  "nicht","kein","keine","keinen","keinem","keiner","keines",
  "kann","kannst","können","könnt","muss","musst","müssen","müsst",
  "darf","darfst","dürfen","dürft","will","willst","wollen","wollt",
  "soll","sollst","sollen","sollt","möchte","möchtest","möchten",
  "bin","bist","ist","sind","seid","habe","hast","hat","haben","habt",
  "werde","wirst","wird","werden","könnte","würde","hätte","wäre",
  "lerne","lernst","lernt","lernen","mache","machst","macht","machen",
  "komme","kommst","kommt","kommen","wohne","wohnst","wohnt","wohnen",
  "gehe","gehst","geht","gehen","sehe","siehst","sieht","sehen",
  "gebe","gibst","gibt","geben","nehme","nimmst","nimmt","nehmen",
  "fahre","fährst","fährt","fahren","lese","liest","lesen",
  "spreche","sprichst","spricht","sprechen","esse","isst","essen",
  "arbeite","arbeitest","arbeitet","arbeiten","kaufe","kaufst","kauft","kaufen",
  "den","dem","der","des","einen","einem","einer","eines",
  "mich","dich","sich","mir","dir","ihm","ihr","uns","euch","ihnen",
  "auf","an","mit","ab","ein","zu","seit","nach","vor","bei","für","ohne"
];
const grammarWordSet = new Set(grammarWords.map(w => w.toLocaleLowerCase("de-DE")));
const germanWord = /[\p{L}]+/gu;
function markGerman(text: string) {
  const nodes: React.ReactNode[] = [];
  let pos = 0;
  for (const match of text.matchAll(germanWord)) {
    const word = match[0];
    const start = match.index ?? 0;
    if (start > pos) nodes.push(text.slice(pos,start));
    nodes.push(grammarWordSet.has(word.toLocaleLowerCase("de-DE"))
      ? <strong className="gmexcel-neon" key={start}>{word}</strong> : word);
    pos = start + word.length;
  }
  if (pos < text.length) nodes.push(text.slice(pos));
  return nodes;
}
function renderLine(line: string) {
  // Excel uses an en dash, but both dash styles are supported.
  const divider = /\s+[–—]\s+/.exec(line);
  if (divider && divider.index !== undefined) {
    const german = line.slice(0,divider.index);
    const serbian = line.slice(divider.index + divider[0].length);
    return <>{markGerman(german)}<span>{divider[0]}{serbian}</span></>;
  }
  return line;
}
export default function GrammarExcelLessonView({ lesson, onBack, onFinish, rabbitImage }: Props) {
  const [page, setPage] = useState(0);
  const [imageError, setImageError] = useState(false);
  const current = lesson.pages[page];
  const back = () => { onBack(); };
  const next = () => { if (page + 1 < lesson.pages.length) { setPage(page + 1); window.scrollTo(0, 0); } else (onFinish ?? onBack)(); };
  const image = rabbitImage || `${import.meta.env.BASE_URL}deutschly-grammar-standing-rabbit.webp`;
  return <section className="gmexcel-reader">
    <header className="gmexcel-header"><button type="button" onClick={back} aria-label="Nazad">←</button><div><h2>{lesson.title}</h2><small>Strana {page + 1} od {lesson.pages.length}</small></div></header>
    <div className="gmexcel-content"><div className="gmexcel-rabbit">{!imageError ? <img src={image} alt="Zec nastavnik" onError={() => setImageError(true)} /> : <span role="img" aria-label="Zec nastavnik">🐰</span>}</div>
      <article className="gmexcel-bubble" aria-live="polite">{current.lines.map((line: string, i: number) => heading(line) ? <h3 key={i}>{line}</h3> : <p key={i}>{renderLine(line)}</p>)}</article>
    </div>
    {createPortal(<div className="gmexcel-footer" aria-label="Navigacija gramatičke lekcije"><div className="gmexcel-dots">{lesson.pages.map((p: { number: number; lines: string[] }, i: number) => <span key={p.number} className={i === page ? "active" : ""} />)}</div><div className="gmexcel-actions"><button type="button" className="gmexcel-prev" onClick={() => {setPage(v => Math.max(0,v-1));window.scrollTo(0,0);}} disabled={page === 0}>← Prethodna strana</button><button type="button" className="gmexcel-next" onClick={next}>{page + 1 === lesson.pages.length ? "Nazad na lekcije ✓" : "Sledeća strana →"}</button></div></div>, document.body)}
  </section>;
}
