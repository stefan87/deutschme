import { useMemo, useState } from "react";

import { teacherEntries as entries } from "../data/moj-nastavnik-questions";

export default function MojNastavnik() {
  const [category, setCategory] = useState("Sve");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<number | null>(null);
  const categories = ["Sve", ...new Set(entries.map(x => x.category))];
  const filtered = useMemo(() => entries.map((entry, index) => ({entry,index})).filter(({entry}) => (category === "Sve" || entry.category === category) && `${entry.question} ${entry.explanation}`.toLocaleLowerCase("sr").includes(query.toLocaleLowerCase("sr"))), [category, query]);
  const current = selected === null ? null : entries[selected];
  return (
    <section className="dm-teacher">
      <header className="dm-teacher-header"><span aria-hidden="true">🐰</span><div><small>DEUTSCHLY</small><h1>Moj nastavnik</h1><p>Izaberi pitanje i nauči uz objašnjenje na srpskom i primere na nemačkom.</p></div></header>
      <label className="dm-teacher-search">Pretraži ponuđena pitanja<input value={query} onChange={e => {setQuery(e.target.value);setSelected(null);}} placeholder="Na primer: Perfekt, der die das..." /></label>
      <div className="dm-teacher-tabs" aria-label="Oblasti">{categories.map(c => <button type="button" key={c} aria-pressed={category === c} onClick={() => {setCategory(c);setSelected(null);}}>{c}</button>)}</div>
      {current ? <article className="dm-teacher-answer"><button type="button" onClick={() => setSelected(null)}>← Sva pitanja</button><small>{current.category}</small><h2>{current.question}</h2><p>{current.explanation}</p><h3>Primeri na nemačkom</h3><ul>{current.examples.map((example,i) => <li key={i} lang="de">{example}</li>)}</ul><div className="dm-teacher-practice"><strong>Probaj sam</strong><p>{current.practice}</p></div></article> : <div className="dm-teacher-grid">{filtered.map(({entry,index}) => <button type="button" key={index} onClick={() => setSelected(index)}><small>{entry.category}</small><strong>{entry.question}</strong><span aria-hidden="true">→</span></button>)}{filtered.length === 0 && <p>Nema ponuđenih pitanja za ovu pretragu. Probaj drugu reč.</p>}</div>}
      <p className="dm-teacher-disclaimer">Odgovori su unapred pripremljeni. Ovo nije AI chat i ne šalje pitanja eksternom servisu.</p>
    </section>
  );
}
