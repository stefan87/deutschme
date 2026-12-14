import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { teacherEntries } from "../data/moj-nastavnik-questions";

const popular = [
  "Koja je razlika između sein i haben?",
  "Kada koristim akuzativ?",
  "Kako se kaže „nemam vremena“?",
  "Zašto ide glagol na kraj rečenice?",
  "Kako formirati pitanje?",
  "Šta znače die, der i das?",
  "Kako se koriste modalni glagoli?",
  "Kako napraviti množinu?",
];
const normalize = (text: string) => text.toLocaleLowerCase("sr").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[„“?.,!]/g, "").trim();

export default function MojNastavnik() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<number | null>(null);
  const [searched, setSearched] = useState(false);
  const current = selected === null ? null : teacherEntries[selected];
  const matches = useMemo(() => {
    const q = normalize(query);
    if (!q) return [];
    const words = q.split(/\s+/).filter(w => w.length > 2);
    return teacherEntries.map((entry, index) => ({ entry, index, text: normalize(entry.question) }))
      .filter(({ text }) => text.includes(q) || (words.length > 0 && words.every(word => text.includes(word))))
      .slice(0, 20);
  }, [query]);
  useEffect(() => {
    if (selected === null) return;
    const oldBody = document.body.style.overflow;
    const oldHtml = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => { document.body.style.overflow = oldBody; document.documentElement.style.overflow = oldHtml; };
  }, [selected]);
  function ask(text = query) {
    const q = text.trim();
    setQuery(q);
    setSearched(Boolean(q));
    if (!q) return;
    const exact = teacherEntries.findIndex(entry => normalize(entry.question) === normalize(q));
    if (exact >= 0) setSelected(exact);
  }
  return <section className="dm-myteacher">
    <style>{`
      .dm-myteacher{max-width:1100px;margin:0 auto;padding:12px 12px 36px;color:#101d4e;font-family:inherit}
      .dm-myteacher *{box-sizing:border-box}
      .dm-myteacher-hero{position:relative;overflow:hidden;border-radius:24px 24px 0 0;min-height:235px;background:linear-gradient(120deg,#9bd0ff 0%,#dce9ff 44%,#eef0ff 100%);display:flex;align-items:center;justify-content:flex-end;padding:30px 5%}
      .dm-myteacher-hero:before{content:"";position:absolute;left:-70px;bottom:-100px;width:340px;height:340px;border-radius:50%;background:conic-gradient(#202e45 0 33%,#d32c37 33% 66%,#ffd43b 66%);opacity:.95;filter:blur(1px)}
      .dm-myteacher-hero:after{content:"🇩🇪";position:absolute;left:12%;top:25%;font-size:100px;transform:rotate(-12deg);filter:drop-shadow(0 10px 15px #173f6d55)}
      .dm-myteacher-copy{position:relative;z-index:1;width:52%;min-width:260px}
      .dm-myteacher-copy h1{font-size:clamp(30px,4vw,48px);line-height:1.1;color:#09124b;margin:0 0 14px;font-weight:800}
      .dm-myteacher-copy p{font-size:clamp(15px,1.8vw,20px);line-height:1.5;margin:0 0 16px;color:#111b48}
      .dm-myteacher-copy ul{list-style:none;margin:0;padding:0;display:grid;gap:8px;font-size:15px}
      .dm-myteacher-copy li:before{content:"✓";display:inline-grid;place-items:center;margin-right:12px;background:#39b64a;color:white;border-radius:50%;width:23px;height:23px;font-weight:bold}
      .dm-myteacher-search{display:flex;gap:12px;align-items:stretch;padding:18px 20px;border:1px solid #d7ddf3;background:linear-gradient(#fff,#f7f8ff);border-radius:22px;box-shadow:0 12px 25px #182b6a16;margin-top:-4px;position:relative;z-index:2}
      .dm-myteacher-inputwrap{flex:1;display:flex;align-items:center;gap:12px;border:1px solid #d9def0;background:white;border-radius:14px;padding:0 16px;min-width:0}
      .dm-myteacher-inputwrap span{font-size:24px}
      .dm-myteacher-inputwrap input{font:inherit;color:#111b48;width:100%;border:0;outline:none;background:transparent;min-height:60px;min-width:0}
      .dm-myteacher-inputwrap:focus-within{outline:2px solid #3987ee}
      .dm-myteacher-ask{border:0;border-radius:14px;background:#ffcc32;color:#091449;padding:0 24px;font:inherit;font-weight:750;cursor:pointer;min-height:60px}
      .dm-myteacher-ask:hover{background:#ffdb65}
      .dm-myteacher h2{font-size:24px;margin:32px 8px 20px;color:#102d55}
      .dm-myteacher-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
      .dm-myteacher-question{display:flex;justify-content:space-between;align-items:center;text-align:left;gap:8px;padding:18px 15px;min-height:88px;border:1px solid #d7ddf5;border-radius:16px;background:linear-gradient(145deg,#fff,#f7f8ff);color:#11163d;font:inherit;cursor:pointer}
      .dm-myteacher-question:hover,.dm-myteacher-question:focus-visible{border-color:#458af0;box-shadow:0 3px 12px #2360b022}
      .dm-myteacher-question b{font-size:25px;font-weight:500}
      .dm-myteacher-empty{margin:12px 8px;color:#4d5473}
      @media(max-width:700px){.dm-myteacher-hero{min-height:230px;padding:24px 16px}.dm-myteacher-hero:before{left:-170px}.dm-myteacher-hero:after{left:1%;top:34%;font-size:62px}.dm-myteacher-copy{width:76%;min-width:0}.dm-myteacher-copy h1{font-size:29px}.dm-myteacher-copy p{font-size:14px}.dm-myteacher-copy ul{font-size:12px}.dm-myteacher-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.dm-myteacher-search{padding:12px;gap:8px}.dm-myteacher-ask{padding:0 12px}.dm-myteacher-inputwrap{padding:0 9px}.dm-myteacher-inputwrap input{font-size:13px}}
      @media(max-width:380px){.dm-myteacher-grid{grid-template-columns:1fr}.dm-myteacher-copy{width:82%}.dm-myteacher-hero:after{opacity:.35}.dm-myteacher-inputwrap span{display:none}}
    `}</style>
    <div className="dm-myteacher-hero"><div className="dm-myteacher-copy"><h1>🎓 Moj nastavnik</h1><p>Postavi pitanje o nemačkom jeziku i pronađi jasno, stručno objašnjenje!</p><ul><li>Pitanja za nivoe A1–B2</li><li>Detaljna objašnjenja</li><li>Primeri iz prakse</li></ul></div></div>
    <form className="dm-myteacher-search" onSubmit={e => {e.preventDefault();ask();}}><label className="dm-myteacher-inputwrap"><span aria-hidden="true">💬</span><input aria-label="Pitanje za nastavnika" value={query} onChange={e => {setQuery(e.target.value);setSearched(false);}} placeholder="Napiši svoje pitanje... npr. Kada koristim haben?" /></label><button className="dm-myteacher-ask" type="submit">➤ Pitaj</button></form>
    <h2>💡 {searched ? "Pronađena pitanja" : "Popularna pitanja"}</h2>
    <div className="dm-myteacher-grid">{searched ? matches.map(({entry,index}) => <button type="button" className="dm-myteacher-question" key={index} onClick={() => setSelected(index)}><span>{entry.question}</span><b aria-hidden="true">›</b></button>) : popular.map((question,index) => <button type="button" className="dm-myteacher-question" key={index} onClick={() => ask(question)}><span>{question}</span><b aria-hidden="true">›</b></button>)}</div>
    {searched && matches.length === 0 && <p className="dm-myteacher-empty" role="status">Nema odgovarajućeg pitanja u postojećoj bazi. Probaj kraći izraz ili drugu formulaciju.</p>}
    {current && createPortal(<section className="dm-teacher-v2-fullscreen" role="dialog" aria-modal="true" aria-labelledby="dm-teacher-answer-title"><div className="dm-teacher-v2-answer-inner"><header><button type="button" onClick={() => setSelected(null)} aria-label="Nazad na pitanja">←</button><span>MOJ NASTAVNIK</span><button type="button" onClick={() => setSelected(null)} aria-label="Zatvori">✕</button></header><article><small>{current.category}</small><h2 id="dm-teacher-answer-title">{current.question}</h2><h3>Objašnjenje</h3><p>{current.explanation}</p><h3>Primeri na nemačkom</h3><ul>{current.examples.map((example,i) => <li key={i} lang="de">{example}</li>)}</ul><div className="dm-teacher-v2-task"><strong>🐰 Probaj sam</strong><p>{current.practice}</p></div></article><button type="button" className="dm-teacher-v2-done" onClick={() => setSelected(null)}>Nazad na pitanja</button></div></section>,document.body)}
  </section>;
}
