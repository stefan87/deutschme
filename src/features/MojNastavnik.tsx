import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { teacherEntries } from "../data/moj-nastavnik-questions";

const categoryIcons: Record<string, string> = {
  "Gramatika": "listen-osnovni-glagoli.webp",
  "Česte greške": "listen-osnovno-formiranje-recenica.webp",
  "Članovi i množina": "listen-abeceda-izgovor.webp",
  "Vokabular": "dm-icon-vocabulary.webp",
  "Reči i značenja": "dm-icon-vocabulary.webp",
  "Svakodnevica": "dm-icon-house.webp",
  "Izgovor": "listen-abeceda-izgovor.webp",
};
const categories = [...new Set(teacherEntries.map(entry => entry.category))];
export default function MojNastavnik() {
  const [section, setSection] = useState<string | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [query, setQuery] = useState("");
  const current = selected === null ? null : teacherEntries[selected];
  const active = section;
  const questions = useMemo(() => teacherEntries.map((entry, index) => ({ entry, index }))
    .filter(({entry}) => section !== null && entry.category === section && entry.question.toLocaleLowerCase("sr").includes(query.trim().toLocaleLowerCase("sr"))), [section, query]);
  useEffect(() => {
    if (selected === null) return;
    const body = document.body.style.overflow;
    const html = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => { document.body.style.overflow = body; document.documentElement.style.overflow = html; };
  }, [selected]);
  function backToSections() { setSection(null); setQuery(""); setSelected(null); }
  return <section className="dm-teacher-v2">
    <header className="dm-teacher-v2-header">
      {section !== null && <button type="button" className="dm-teacher-v2-back" onClick={backToSections} aria-label="Nazad na oblasti">←</button>}
      <div><small>DEUTSCHLY • MOJ NASTAVNIK</small><h1>{active ?? "Moj nastavnik"}</h1><p>{"Izaberi oblast i pronađi objašnjenje na srpskom sa primerima na nemačkom."}</p></div>
    </header>
    {section === null ? <div className="dm-teacher-v2-categories">
      {categories.map(category => <button type="button" key={category} className="dm-teacher-v2-category" onClick={() => {setSection(category);setQuery("");}}>
        <img src={`${import.meta.env.BASE_URL}icons/${categoryIcons[category] ?? "dm-icon-vocabulary.webp"}`} alt="" />
        <span><strong>{category}</strong></span><b aria-hidden="true">→</b>
      </button>)}
    </div> : <>
      <label className="dm-teacher-v2-search">Pretraži pitanja<input value={query} onChange={e => setQuery(e.target.value)} placeholder="Pronađi pitanje..." /></label>
      <div className="dm-teacher-v2-questions">{questions.map(({entry,index}) => <button type="button" key={index} onClick={() => setSelected(index)}><span>{entry.question}</span><b aria-hidden="true">›</b></button>)}
        {questions.length === 0 && <p>Nema pitanja za ovu pretragu.</p>}
      </div>
    </>}
    {current && createPortal(<section className="dm-teacher-v2-fullscreen" role="dialog" aria-modal="true" aria-labelledby="dm-teacher-answer-title">
      <div className="dm-teacher-v2-answer-inner">
        <header><button type="button" onClick={() => setSelected(null)} aria-label="Nazad na pitanja">←</button><span>MOJ NASTAVNIK</span><button type="button" onClick={() => setSelected(null)} aria-label="Zatvori">✕</button></header>
        <article><small>{current.category}</small><h2 id="dm-teacher-answer-title">{current.question}</h2>
          <h3>Objašnjenje</h3><p>{current.explanation}</p>
          <h3>Primeri na nemačkom</h3><ul>{current.examples.map((example,i) => <li key={i} lang="de">{example}</li>)}</ul>
          <div className="dm-teacher-v2-task"><strong>🐰 Probaj sam</strong><p>{current.practice}</p></div>
        </article>
        <button type="button" className="dm-teacher-v2-done" onClick={() => setSelected(null)}>Nazad na pitanja</button>
      </div>
    </section>, document.body)}
  </section>;
}
