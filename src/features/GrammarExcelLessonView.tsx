import { useState } from "react";
import { createPortal } from "react-dom";
import type { GrammarExcelLesson } from "../data/grammar-a11-module1-import";
import "./GrammarExcelLessonView.css";

type Props = { lesson: GrammarExcelLesson; onBack: () => void; rabbitImage?: string };

const heading = (line: string) => /^(OBJAŠNJENJE|PRAVILO|PRIMERI|ZAPAMTI|JEDNINA:?|MNOŽINA:?)$/i.test(line.trim());

// A1.2: only forms that illustrate the grammar of the current module.
// This list is deliberately scoped by module ID, rather than painting every German word.
const patterns: Record<number, RegExp> = {
  1: /\b(?:den|einen|keinen|meinen|deinen|seinen|ihren|unseren|euren|mich|dich|ihn|sie|es|uns|euch|durch|für|gegen|ohne|um)\b/gi,
  2: /\b(?:kann|kannst|können|könnt|muss|musst|müssen|müsst|darf|darfst|dürfen|dürft|will|willst|wollen|wollt|soll|sollst|sollen|sollt|mag|magst|mögen|mögt|möchte|möchtest|möchten|möchtet)\b/gi,
  3: /\b(?:nicht|kein|keine|keinen|keinem|keiner|keines|sondern)\b/gi,
  4: /\b(?:aufstehen|aufgestanden|anrufen|angerufen|einkaufen|eingekauft|mitkommen|mitgekommen|abholen|abgeholt|auf|an|ein|mit|ab)\b/gi,
  5: /\b(?:mich|dich|sich|uns|euch|mir|dir|freuen|beeilen|ausruhen|interessieren|waschen|anziehen)\b/gi,
  6: /\b(?:komm|kommt|kommen|warte|wartet|warten|mach|macht|machen|sei|seid|seien|bitte|nicht)\b/gi,
  7: /\b(?:um|am|im|von|bis|ab|seit|vor|nach|montags|dienstags|morgens|abends)\b/gi,
  8: /\b(?:in|auf|an|neben|unter|über|vor|hinter|zwischen|bei|dem|der|den|das)\b/gi,
  9: /\b(?:fährst|fährt|schläfst|schläft|trägst|trägt|gibst|gibt|nimmst|nimmt|sprichst|spricht|isst|liest|siehst|sieht)\b/gi,
  10: /\b(?:und|oder|aber|denn|sondern|weil)\b/gi,
};

function moduleNumber(id: string): number | null {
  const match = /grammar-A1\.2-m(\d{2})-l\d{2}/.exec(id);
  return match ? Number(match[1]) : null;
}
function highlightGerman(text: string, module: number | null) {
  const regex = module === null ? null : patterns[module];
  if (!regex) return text;
  regex.lastIndex = 0;
  const parts: React.ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    parts.push(<strong className="gmexcel-neon" key={`${match.index}-${parts.length}`}>{match[0]}</strong>);
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts.length ? parts : text;
}
function renderLine(line: string, module: number | null) {
  // Only highlight the German side of translated examples. The Serbian translation remains white.
  const divider = line.indexOf(" — ");
  if (divider !== -1) return <>{highlightGerman(line.slice(0, divider), module)}<span> — {line.slice(divider + 3)}</span></>;
  // Lines without a translation are kept intact; do not guess which words are German.
  return line;
}

export default function GrammarExcelLessonView({ lesson, onBack, rabbitImage }: Props) {
  const [page, setPage] = useState(0);
  const [imageError, setImageError] = useState(false);
  const current = lesson.pages[page];
  const module = moduleNumber(lesson.id);
  const back = () => { if (page > 0) setPage(page - 1); else onBack(); };
  const next = () => { if (page + 1 < lesson.pages.length) { setPage(page + 1); window.scrollTo(0, 0); } else onBack(); };
  const image = rabbitImage || `${import.meta.env.BASE_URL}deutschly-grammar-standing-rabbit.webp`;
  return <section className="gmexcel-reader">
    <header className="gmexcel-header"><button type="button" onClick={back} aria-label="Nazad">←</button><div><h2>{lesson.title}</h2><small>Strana {page + 1} od {lesson.pages.length}</small></div></header>
    <div className="gmexcel-content"><div className="gmexcel-rabbit">{!imageError ? <img src={image} alt="Zec nastavnik" onError={() => setImageError(true)} /> : <span role="img" aria-label="Zec nastavnik">🐰</span>}</div>
      <article className="gmexcel-bubble" aria-live="polite">{current.lines.map((line: string, i: number) => heading(line) ? <h3 key={i}>{line}</h3> : <p key={i}>{renderLine(line, module)}</p>)}</article>
    </div>
    {createPortal(<div className="gmexcel-footer" aria-label="Navigacija gramatičke lekcije"><div className="gmexcel-dots">{lesson.pages.map((p: { number: number; lines: string[] }, i: number) => <span key={p.number} className={i === page ? "active" : ""} />)}</div><button type="button" onClick={next}>{page + 1 === lesson.pages.length ? "Nazad na lekcije ✓" : "Sledeća strana →"}</button></div>, document.body)}
  </section>;
}
