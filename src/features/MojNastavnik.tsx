import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { teacherEntries } from "../data/moj-nastavnik-questions";
import { teacherExcelEntries } from "../data/moj-nastavnik-excel";
const allTeacherEntries = [...teacherEntries, ...teacherExcelEntries];
const popular = ["Koja je razlika između sein i haben?", "Kada koristim akuzativ?", "Kako se kaže „nemam vremena“?", "Zašto ide glagol na kraj rečenice?", "Kako formirati pitanje?", "Šta znače die, der i das?", "Kako se koriste modalni glagoli?", "Kako napraviti množinu?"];
const norm = (s: string) => s.toLocaleLowerCase("sr").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[„“?.,!]/g, "").trim();
export default function MojNastavnik() {
const [query,setQuery] = useState("");
const [searched,setSearched] = useState(false);
const [selected,setSelected] = useState<number|null>(null);
const [openQuestion,setOpenQuestion] = useState<string|null>(null);
const current = selected === null ? null : allTeacherEntries[selected];
const matches = useMemo(() => { const q=norm(query); if(!q)return []; const words=q.split(/\s+/).filter(w=>w.length>2); return allTeacherEntries.map((entry,index)=>({entry,index,text:norm(entry.question + " " + entry.explanation)})).filter(({text})=>text.includes(q)||(words.length>0&&words.every(w=>text.includes(w)))).slice(0,24); },[query]);
useEffect(()=>{if(openQuestion===null)return;const b=document.body.style.overflow,h=document.documentElement.style.overflow;document.body.style.overflow="hidden";document.documentElement.style.overflow="hidden";return()=>{document.body.style.overflow=b;document.documentElement.style.overflow=h;};},[openQuestion]);
function ask(value=query){const q=value.trim();setQuery(q);setSearched(Boolean(q));if(!q)return;const index=allTeacherEntries.findIndex(e=>norm(e.question)===norm(q));if(index>=0){setSelected(index);setOpenQuestion(allTeacherEntries[index].question);}}
return <section className="dm-mnt">
<style>{`
.dm-mnt-rabbit-answer{display:flex;align-items:flex-start;gap:12px;margin:18px 0;padding:12px;background:#072b4a;border:1px solid #1bbbe9;border-radius:18px;color:#e9faff}
.dm-mnt-rabbit-answer img{width:90px;max-width:28%;height:auto;object-fit:contain;flex-shrink:0}
.dm-mnt-speech{flex:1;min-width:0;background:#0b3b60;border:1px solid #2bbce6;border-radius:15px;padding:15px;color:#f2fbff;font-family:var(--dm-font,"Nunito",sans-serif)}
.dm-mnt-speech strong{font-size:18px;color:#78e5ff}.dm-mnt-speech p{margin:10px 0 0;line-height:1.6;white-space:pre-line}
.dm-teacher-v2-fullscreen .dm-teacher-v2-answer-inner{font-family:var(--dm-font,"Nunito",sans-serif)}
@media(max-width:420px){.dm-mnt-rabbit-answer{gap:7px;padding:8px}.dm-mnt-rabbit-answer img{width:65px}.dm-mnt-speech{padding:10px}}

.dm-mnt{max-width:1050px;margin:0 auto;padding:14px 12px 120px;color:#e8f7ff;font-family:var(--dm-font,"Nunito",sans-serif);background:transparent}
.dm-mnt *{box-sizing:border-box;font-family:var(--dm-font,"Nunito",sans-serif)}
.dm-mnt-head{padding:22px 22px 18px 27%;background:transparent;border:0;border-radius:0;box-shadow:none;min-height:218px}
.dm-mnt-head h1{font-size:clamp(25px,5vw,39px);line-height:1.15;color:#f3fbff;text-shadow:0 0 13px #00cfff70;margin:0 0 14px;font-weight:800}
.dm-mnt-head p{font-size:clamp(13px,2vw,17px);line-height:1.5;color:#c9eaff;margin:0 0 16px}
.dm-mnt-head ul{padding:0;margin:0;list-style:none;display:grid;gap:9px;color:#e3f6ff;font-size:14px}
.dm-mnt-head li:before{content:'✓';display:inline-grid;place-items:center;margin-right:10px;width:23px;height:23px;border-radius:50%;background:#16a77d;color:white;font-weight:bold}
.dm-mnt-search{display:flex;gap:10px;padding:0;background:transparent;border:0;border-radius:0;margin-top:12px;box-shadow:none}
.dm-mnt-field{flex:1;display:flex;align-items:center;gap:10px;min-width:0;background:#041c30;border:1px solid #1687c3;border-radius:12px;padding:0 13px}
.dm-mnt-field:focus-within{outline:2px solid #00cfff}
.dm-mnt-field span{font-size:21px}
.dm-mnt .dm-mnt-field input:not([type="radio"]):not([type="checkbox"]){box-sizing:border-box;width:100%;min-width:0;min-height:50px;background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important;outline:0;color:#f1fbff;font:inherit;font-size:15px;padding:0!important}
.dm-mnt-field input::placeholder{color:#9fc2d6;opacity:1}
.dm-mnt-ask{border:1px solid #16b9ed;border-radius:12px;background:linear-gradient(140deg,#0578c8,#00b9ef);color:white;font:inherit;font-weight:800;padding:0 23px;cursor:pointer}
.dm-mnt-ask:focus-visible,.dm-mnt-card:focus-visible{outline:3px solid #8ceaff;outline-offset:2px}
.dm-mnt h2{font-size:clamp(21px,3vw,27px);margin:30px 4px 18px;color:#effbff;text-shadow:0 0 12px #00cfff50}
.dm-mnt-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
.dm-mnt-card{min-height:68px;display:flex;align-items:center;justify-content:space-between;gap:8px;text-align:left;padding:10px 13px;border:1px solid #158ac3;border-radius:16px;background:linear-gradient(140deg,#08355d,#06243f);color:#ecfaff;font:inherit;font-size:15px;line-height:1.45;box-shadow:inset 0 1px #6ad6ff26,0 5px 15px #00162b50;cursor:pointer}
.dm-mnt-card:hover{border-color:#158ac3;background:linear-gradient(140deg,#08355d,#06243f);box-shadow:inset 0 1px #6ad6ff26,0 5px 15px #00162b50}
.dm-mnt-card b{font-size:24px;color:#44d8ff}
.dm-mnt-empty{color:#b6d8e8;padding:12px}
@media(max-width:700px){.dm-mnt{padding:8px 8px 115px}.dm-mnt-head{padding:22px 14px 18px 27%;min-height:230px}.dm-mnt-head ul{font-size:12px}.dm-mnt-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.dm-mnt-card{min-height:72px;padding:10px;font-size:14px}.dm-mnt-search{padding:0;gap:7px}.dm-mnt-field{padding:0 8px}.dm-mnt-field input{font-size:13px}.dm-mnt-ask{padding:0 13px}}
@media(max-width:360px){.dm-mnt-head{padding-left:18px}.dm-mnt-grid{grid-template-columns:1fr}.dm-mnt-field span{display:none}}
`}</style>
<header className="dm-mnt-head"><h1>🎓 Moj nastavnik</h1><p>Postavi pitanje o nemačkom jeziku i pronađi jasno, stručno objašnjenje!</p><ul><li>Pitanja za nivoe A1–B2</li><li>Detaljna objašnjenja</li><li>Primeri iz prakse</li></ul></header>
<form className="dm-mnt-search" onSubmit={e=>{e.preventDefault();ask();}}><label className="dm-mnt-field"><span aria-hidden="true">💬</span><input aria-label="Pitanje za nastavnika" value={query} onChange={e=>{setQuery(e.target.value);setSearched(false);}} placeholder="Napiši svoje pitanje..." /></label><button type="submit" className="dm-mnt-ask">➤ Pitaj</button></form>
<h2>💡 {searched ? "Pronađena pitanja" : "Popularna pitanja"}</h2>
<div className="dm-mnt-grid">{searched ? matches.map(({entry,index})=><button type="button" key={index} className="dm-mnt-card" onClick={()=>{setSelected(index);setOpenQuestion(entry.question);}}><span>{entry.question}</span><b aria-hidden="true">›</b></button>) : popular.map((q,index)=><button type="button" key={index} className="dm-mnt-card" onClick={()=>{const index=allTeacherEntries.findIndex(e=>norm(e.question)===norm(q));setSelected(index>=0?index:null);setOpenQuestion(q);}}><span>{q}</span><b aria-hidden="true">›</b></button>)}</div>
{searched&&matches.length===0&&<p role="status" className="dm-mnt-empty">Nema odgovarajućeg pitanja u postojećoj bazi. Probaj kraći izraz.</p>}
    {openQuestion && createPortal(<section className="dm-teacher-v2-fullscreen" role="dialog" aria-modal="true" aria-labelledby="dm-teacher-answer-title">
      <div className="dm-teacher-v2-answer-inner">
        <header><button type="button" onClick={() => setOpenQuestion(null)} aria-label="Nazad na pitanja">←</button><span>MOJ NASTAVNIK</span><button type="button" onClick={() => setOpenQuestion(null)} aria-label="Zatvori">✕</button></header>
        <article><small>{current?.category ?? "POPULARNO PITANJE"}</small><h2 id="dm-teacher-answer-title">{openQuestion}</h2>
          <div className="dm-mnt-rabbit-answer"><img src={`${import.meta.env.BASE_URL}deutschly-grammar-standing-rabbit.webp`} alt="DeutschMe zec nastavnik" /><div className="dm-mnt-speech"><strong>🐰 Objašnjenje</strong><p>{current?.explanation ?? "Za ovo popularno pitanje još nije dodat odgovor u bazi nastavnika."}</p></div></div>
          {current && current.examples.length > 0 && <><h3>Primeri na nemačkom</h3><ul>{current.examples.map((example,i) => <li key={i} lang="de">{example}</li>)}</ul></>}
          {current && current.practice && <div className="dm-teacher-v2-task"><strong>🐰 Probaj sam</strong><p>{current.practice}</p></div>}
        </article>
        <button type="button" className="dm-teacher-v2-done" onClick={() => setOpenQuestion(null)}>Nazad na pitanja</button>
      </div>
    </section>, document.body)}
</section>;
}
