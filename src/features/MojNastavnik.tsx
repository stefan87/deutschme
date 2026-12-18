import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { teacherEntries } from "../data/moj-nastavnik-questions";
import { teacherExcelEntries } from "../data/moj-nastavnik-excel";
import type { Lang } from "../core/types";
import { toCroatian } from "../core/i18n";
const allTeacherEntries = [...teacherEntries, ...teacherExcelEntries];
const popularEntries = [
  {
    "category": "Gramatika",
    "question": "Koja je razlika između sein i haben?",
    "explanation": "Sein znači „biti“, a haben znači „imati“. U prezentu: ich bin, du bist, er/sie/es ist; ich habe, du hast, er/sie/es hat. Oba glagola mogu biti pomoćni u Perfektu.",
    "examples": [
      "Ich bin müde. – Umoran sam.",
      "Ich habe Zeit. – Imam vremena."
    ],
    "practice": "Prevedi: Imam knjigu."
  },
  {
    "category": "Gramatika",
    "question": "Kada koristim akuzativ?",
    "explanation": "Akuzativ se često koristi za direktni objekat, odnosno odgovor na „koga?“ ili „šta?“. U muškom rodu der prelazi u den, a ein u einen.",
    "examples": [
      "Ich sehe den Hund. – Vidim psa.",
      "Ich kaufe einen Apfel. – Kupujem jabuku."
    ],
    "practice": "Popuni: Ich sehe ___ Mann."
  },
  {
    "category": "Gramatika",
    "question": "Kako se kaže „nemam vremena“?",
    "explanation": "Kaže se „Ich habe keine Zeit.“ Imenica Zeit je ženskog roda (die Zeit), pa se u ovoj odričnoj konstrukciji koristi keine, a ne nicht.",
    "examples": [
      "Ich habe keine Zeit. – Nemam vremena.",
      "Heute habe ich leider keine Zeit. – Danas, nažalost, nemam vremena."
    ],
    "practice": "Prevedi: Nemam automobil."
  },
  {
    "category": "Gramatika",
    "question": "Zašto ide glagol na kraj rečenice?",
    "explanation": "U zavisnim rečenicama sa veznicima kao što su weil, dass i wenn, promenjeni glagol ide na kraj zavisne rečenice. U glavnoj izjavnoj rečenici obično je na drugom mestu.",
    "examples": [
      "Ich bleibe zu Hause, weil ich krank bin. – Ostajem kod kuće jer sam bolestan."
    ],
    "practice": "Pronađi glagol na kraju zavisne rečenice."
  },
  {
    "category": "Gramatika",
    "question": "Kako formirati pitanje?",
    "explanation": "Za da/ne pitanja promenjeni glagol stoji na prvom mestu. Za W-pitanja prvo dolazi upitna reč, a zatim glagol.",
    "examples": [
      "Lernst du Deutsch? – Učiš li nemački?",
      "Wo wohnst du? – Gde živiš?"
    ],
    "practice": "Pretvori „Du lernst Deutsch.“ u pitanje."
  },
  {
    "category": "Gramatika",
    "question": "Šta znače die, der i das?",
    "explanation": "Der, die i das su određeni članovi u nominativu jednine: der za muški, die za ženski, das za srednji gramatički rod. Rod imenice uči se zajedno sa imenicom.",
    "examples": [
      "der Tisch – sto",
      "die Lampe – lampa",
      "das Buch – knjiga"
    ],
    "practice": "Navedi po jednu imenicu uz svaki član."
  },
  {
    "category": "Gramatika",
    "question": "Kako se koriste modalni glagoli?",
    "explanation": "Modalni glagoli kao können, müssen, dürfen, wollen, sollen i mögen izražavaju mogućnost, obavezu, dozvolu ili želju. U glavnoj rečenici modalni glagol se menja po licu, a drugi glagol obično stoji u infinitivu na kraju.",
    "examples": [
      "Ich kann schwimmen. – Umem da plivam.",
      "Wir müssen lernen. – Moramo da učimo."
    ],
    "practice": "Prevedi: Moram da radim."
  },
  {
    "category": "Gramatika",
    "question": "Kako napraviti množinu?",
    "explanation": "Nemačke imenice nemaju jedan univerzalan nastavak za množinu. Mogu dobiti -e, -er, -n/-en, -s ili ostati bez nastavka; nekad se menja i samoglasnik. U množini je određeni član die.",
    "examples": [
      "das Kind → die Kinder",
      "die Frau → die Frauen",
      "der Tisch → die Tische"
    ],
    "practice": "Napravi množinu: das Buch."
  }
];
const norm = (s: string) => s.toLocaleLowerCase("sr").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[„“?.,!]/g, "").trim();
function questionIcon(question: string) {
 const text = norm(question);
 if (text.includes("razlika")) return "💬";
 if (text.includes("akuzativ")) return "📖";
 if (text.includes("vremena")) return "🕒";
 if (text.includes("reci")) return "🗓️";
 if (text.includes("pitanje")) return "✏️";
 if (text.includes("die der") || text.includes("clan")) return "⭐";
 if (text.includes("modalni")) return "⚙️";
 if (text.includes("mnozinu")) return "🔤";
 return "💡";
}
export default function MojNastavnik({ lang = "sr" }: { lang?: Lang }) {
const localize = (value: string) => lang === "hr" ? toCroatian(value) : value;
const [query,setQuery] = useState("");
const [selectedEntry,setSelectedEntry] = useState<(typeof allTeacherEntries)[number] | null>(null);
const current = selectedEntry;
const normalizedQuery = norm(query);
const matches = useMemo(() => {
 if (!normalizedQuery) return [];
 const terms = normalizedQuery.split(/\s+/).filter(Boolean);
 return allTeacherEntries.map((entry,index) => ({entry,index,text:norm(localize(entry.question))}))
  .filter(({text}) => terms.every(term => text.includes(term)))
  .sort((a,b) => Number(b.text.startsWith(normalizedQuery))-Number(a.text.startsWith(normalizedQuery)) || a.index-b.index);
},[normalizedQuery, lang]);
const [showAll,setShowAll] = useState(false);
const [openQuestion,setOpenQuestion] = useState<string|null>(null);
function openEntry(entry: (typeof allTeacherEntries)[number]) {setSelectedEntry(entry);setOpenQuestion(entry.question);}
useEffect(()=>{if(openQuestion===null)return;const b=document.body.style.overflow,h=document.documentElement.style.overflow;document.body.style.overflow="hidden";document.documentElement.style.overflow="hidden";return()=>{document.body.style.overflow=b;document.documentElement.style.overflow=h;};},[openQuestion]);
function ask(){if(!normalizedQuery)return;const exact=matches.find(({entry})=>norm(entry.question)===normalizedQuery);if(exact)openEntry(exact.entry);else if(matches.length===1)openEntry(matches[0].entry);else setShowAll(true);}
return <section className="dm-mnt">
<style>{`
.dm-mnt-rabbit-answer{display:flex;align-items:flex-start;gap:12px;margin:18px 0;padding:12px;background:#072b4a;border:1px solid #1bbbe9;border-radius:18px;color:#e9faff}
.dm-mnt-rabbit-answer img{width:90px;max-width:28%;height:auto;object-fit:contain;flex-shrink:0}
.dm-mnt-speech{flex:1;min-width:0;background:#0b3b60;border:1px solid #2bbce6;border-radius:15px;padding:15px;color:#f2fbff;font-family:var(--dm-font,"Nunito",sans-serif)}
.dm-mnt-speech strong{font-size:18px;color:#78e5ff}.dm-mnt-speech p{margin:10px 0 0;line-height:1.6;white-space:pre-line}
.dm-teacher-v2-fullscreen .dm-teacher-v2-answer-inner{font-family:var(--dm-font,"Nunito",sans-serif)}
@media(max-width:420px){.dm-mnt-rabbit-answer{gap:7px;padding:8px}.dm-mnt-rabbit-answer img{width:65px}.dm-mnt-speech{padding:10px}}

.dm-mnt{max-width:1050px;margin:0 auto;padding:0 12px 120px;color:#e8f7ff;font-family:var(--dm-font,"Nunito",sans-serif);background:transparent}
.dm-mnt *{box-sizing:border-box;font-family:var(--dm-font,"Nunito",sans-serif)}
.dm-mnt-head{display:flex;flex-direction:column;align-items:center;text-align:center;padding:0 12px 16px;background:transparent;border:0;border-radius:0;box-shadow:none}
.dm-mnt-hero-art{position:relative;isolation:isolate;width:140px;height:80px;margin:0 auto 2px;display:grid;place-items:end center}
.dm-mnt-hero-art:before{content:"";position:absolute;inset:8px 20px 0;border:2px solid #11d8ff;border-radius:50%;background:radial-gradient(ellipse,#087cfb70 0%,#006eff20 48%,transparent 72%);box-shadow:0 0 12px #00cfff,inset 0 0 18px #00cfff75}
.dm-mnt-hero-art:after{content:"";position:absolute;inset:0 8px -2px;border:3px solid transparent;border-top-color:#148cff;border-left-color:#00cfff;border-right-color:#00cfff;border-radius:50%;transform:rotate(-7deg);filter:drop-shadow(0 0 7px #00aaff)}
.dm-mnt-hero-art img{position:relative;width:96px;height:54px;object-fit:contain;filter:drop-shadow(0 0 10px #00bfff)}
.dm-mnt-hero-bulb{position:absolute;z-index:1;top:-4px;font-size:40px;line-height:1;text-shadow:0 0 10px #fff36b,0 0 22px #ffcb20}
.dm-mnt-head h1{position:relative;font-size:clamp(29px,7.4vw,40px);line-height:1.12;color:#fff;text-shadow:0 1px 0 #d8f6ff,0 0 5px #fff,0 0 12px #138cff,0 0 24px #087eff,0 0 38px #005dff;margin:0 0 13px;font-weight:950;letter-spacing:-.025em}
.dm-mnt-head h1:after{content:"";position:absolute;left:50%;bottom:-8px;width:min(86vw,460px);height:3px;transform:translateX(-50%);background:linear-gradient(90deg,transparent,#00d7ff 14%,#58e8ff 50%,#00d7ff 86%,transparent);box-shadow:0 0 8px #00d7ff,0 0 18px #008cff}
.dm-mnt-head p{max-width:590px;font-size:clamp(13px,2.4vw,16px);line-height:1.45;color:#c9eaff;margin:0 auto 15px}
.dm-mnt-head ul{width:min(100%,520px);padding:0;margin:0;list-style:none;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;color:#e3f6ff}
.dm-mnt-head li{min-width:0;display:flex;align-items:center;justify-content:center;gap:6px;padding:7px 8px;border:1px solid #1c9ec7;border-radius:999px;background:linear-gradient(145deg,#082d4a,#06243e);box-shadow:inset 0 1px #7ceaff20;color:#d9f6ff;font-size:clamp(9px,2.5vw,12px);line-height:1.2}
.dm-mnt-head li:before{content:'✓';flex:0 0 17px;display:inline-grid;place-items:center;width:17px;height:17px;border-radius:50%;background:#16a77d;color:white;font-size:11px;font-weight:bold}
.dm-mnt-search{display:flex;gap:9px;max-width:760px;margin:0 auto;padding:0;background:transparent;border:0;border-radius:0;box-shadow:none}
.dm-mnt-field{flex:1;display:flex;align-items:center;gap:10px;min-width:0;background:#041c30;border:2px solid #13c8f2;border-radius:999px;padding:0 14px;box-shadow:0 0 11px #00cfff55,inset 0 0 12px #00cfff15}
.dm-mnt-field:focus-within{outline:2px solid #8ceaff;outline-offset:2px}
.dm-mnt-field span{font-size:21px}
.dm-mnt .dm-mnt-field input:not([type="radio"]):not([type="checkbox"]){box-sizing:border-box;width:100%;min-width:0;min-height:50px;background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important;outline:0;color:#f1fbff;font:inherit;font-size:16px!important;padding:0!important}
.dm-mnt-field input::placeholder{color:#9fc2d6;opacity:1}
.dm-mnt-ask{min-width:91px;border:1px solid #43ddff;border-radius:999px;background:linear-gradient(140deg,#0578c8,#00b9ef);color:white;font:inherit;font-weight:900;padding:0 20px;box-shadow:0 0 12px #00cfff70;cursor:pointer}
.dm-mnt-ask:focus-visible,.dm-mnt-card:focus-visible{outline:3px solid #8ceaff;outline-offset:2px}
.dm-mnt h2{display:flex;align-items:center;gap:10px;font-size:clamp(20px,4.5vw,26px);margin:23px 4px 13px;color:#effbff;text-shadow:0 0 12px #00cfff50}
.dm-mnt-popular-icon{width:37px;height:37px;flex:0 0 37px;display:grid;place-items:center;border:1px solid #f5c546;border-radius:50%;background:#322c13;color:#ffd84d;font-size:19px;box-shadow:0 0 12px #ffc92862}
.dm-mnt-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.dm-mnt-card{min-width:0;min-height:76px;display:flex;align-items:center;justify-content:space-between;gap:8px;text-align:left;padding:10px 12px;border:1px solid #158ac3;border-radius:16px;background:linear-gradient(140deg,#08355d,#06243f);color:#ecfaff;font:inherit;font-size:14px;line-height:1.35;box-shadow:inset 0 1px #6ad6ff26,0 5px 15px #00162b50;cursor:pointer}
.dm-mnt-card:hover{border-color:#20c5f0;background:linear-gradient(140deg,#0a3b66,#072b4a);box-shadow:inset 0 1px #6ad6ff35,0 5px 15px #00162b50}
.dm-mnt-card-main{min-width:0;display:flex;align-items:center;gap:9px}
.dm-mnt-card-main>span:last-child{min-width:0}
.dm-mnt-card-icon{width:34px;height:34px;flex:0 0 34px;display:grid;place-items:center;border:1px solid #1e76a5;border-radius:11px;background:#082a49;font-size:18px}
.dm-mnt-card b{width:27px;height:27px;flex:0 0 27px;display:grid;place-items:center;border:1px solid #1d86b1;border-radius:50%;background:#082c49;font-size:22px;line-height:1;color:#44d8ff}
.dm-mnt-empty{color:#b6d8e8;padding:12px}
@media(max-width:700px){.dm-mnt{padding:0 8px 115px}.dm-mnt-card{min-height:72px;padding:9px;font-size:13px}.dm-mnt-search{gap:7px}.dm-mnt-field{padding:0 10px}.dm-mnt-ask{min-width:76px;padding:0 13px}}
@media(max-width:360px){.dm-mnt-head{padding-left:5px;padding-right:5px}.dm-mnt-head ul{gap:5px}.dm-mnt-head li{padding:6px 4px;font-size:9px}.dm-mnt-grid{grid-template-columns:1fr}.dm-mnt-field>span{display:none}.dm-mnt-card{font-size:14px}}

.dm-teacher-v2-fullscreen{position:fixed!important;inset:0!important;z-index:2147483000!important;overflow-y:auto!important;overscroll-behavior:contain;background:linear-gradient(155deg,#0b3563,#071e3e 40%,#06172f);color:#f6fbff;padding:calc(14px + env(safe-area-inset-top,0px)) 14px calc(25px + env(safe-area-inset-bottom,0px));font-family:var(--dm-font,"Nunito",sans-serif)}
.dm-teacher-v2-answer-inner{width:min(100%,680px);margin:auto}
.dm-teacher-v2-answer-inner>header{display:flex;align-items:center;justify-content:space-between;gap:10px;color:#8ceaff;font-weight:900}
.dm-teacher-v2-answer-inner>header button{width:44px;height:44px;border-radius:50%;border:1px solid #39dcff;background:#082d48;color:white;font-size:22px;cursor:pointer}
.dm-teacher-v2-answer-inner article{margin:20px 0;line-height:1.55}
.dm-teacher-v2-answer-inner article>small{color:#65dfff;font-weight:800}
.dm-teacher-v2-answer-inner article>h2{font-size:clamp(23px,5vw,32px);color:#fff;margin:10px 0 18px}
.dm-teacher-v2-answer-inner article>h3{color:#8ceaff;margin:22px 0 10px}
.dm-teacher-v2-answer-inner li{margin:8px 0}
.dm-teacher-v2-task{border:1px solid #278ab9;background:#0a3152;padding:16px;border-radius:17px;margin-top:20px}
.dm-teacher-v2-done{display:block;width:100%;min-height:52px;border:1px solid #ffcc57;border-radius:999px;background:linear-gradient(110deg,#ffb900,#ff7b18);color:#fff;font-weight:800;cursor:pointer}
.dm-mnt-more{display:block;margin:18px auto;padding:13px 22px;border:1px solid #19b9e7;border-radius:12px;background:#06395c;color:white;font-weight:800;cursor:pointer}

/* Answer screen: same compact, rounded card language as grammar lessons */
.dm-teacher-v2-fullscreen{background:linear-gradient(165deg,#0e315a 0%,#081e3d 55%,#07152f 100%)!important}
.dm-teacher-v2-answer-inner{max-width:680px}
.dm-teacher-v2-answer-inner article>small{display:block;margin:26px 0 8px;font-size:14px;color:#83e7fa}
.dm-teacher-v2-answer-inner article>h2{font-weight:900;letter-spacing:-.025em;line-height:1.25;margin:0 0 20px}
.dm-teacher-v2-answer-inner .dm-mnt-rabbit-answer{display:grid;grid-template-columns:100px minmax(0,1fr);align-items:center;gap:10px;margin:20px 0 24px;padding:13px;background:#082b49;border:1px solid #17c7ed;border-radius:20px;box-shadow:none}
.dm-teacher-v2-answer-inner .dm-mnt-rabbit-answer img{display:block;width:100%;max-width:100%;height:auto;object-fit:contain}
.dm-teacher-v2-answer-inner .dm-mnt-speech{padding:17px 16px;background:#103c60;border:1px solid #1bbbe9;border-radius:17px;min-width:0}
.dm-teacher-v2-answer-inner .dm-mnt-speech strong{display:block;color:#85e6ff;font-size:19px;font-weight:800}
.dm-teacher-v2-answer-inner .dm-mnt-speech p{margin:12px 0 0;font-size:16px;line-height:1.75;overflow-wrap:anywhere}
.dm-teacher-v2-answer-inner article>h3{font-size:17px;color:#83e7fa;margin:25px 0 13px}
.dm-teacher-v2-answer-inner article>ul{list-style:none;margin:0 0 24px;padding:0;display:grid;gap:12px}
.dm-teacher-v2-answer-inner article>ul li{font-size:16px;line-height:1.65;margin:0;overflow-wrap:anywhere}
.dm-teacher-v2-answer-inner .dm-teacher-v2-task{background:#10395b;border:1px solid #1a9fce;border-radius:19px;padding:19px 20px;margin:24px 0 22px}
.dm-teacher-v2-answer-inner .dm-teacher-v2-task strong{font-size:17px;color:#f2faff}
.dm-teacher-v2-answer-inner .dm-teacher-v2-task p{margin:8px 0 0;line-height:1.6}
.dm-teacher-v2-answer-inner .dm-teacher-v2-done{margin:12px 0 22px;font-family:var(--dm-font,"Nunito",sans-serif);font-size:17px}
@media(max-width:480px){.dm-teacher-v2-fullscreen{padding-left:15px;padding-right:15px}.dm-teacher-v2-answer-inner .dm-mnt-rabbit-answer{grid-template-columns:100px minmax(0,1fr);padding:11px;gap:9px}.dm-teacher-v2-answer-inner .dm-mnt-speech{padding:13px 12px}.dm-teacher-v2-answer-inner .dm-mnt-speech p{font-size:15px;line-height:1.65}.dm-teacher-v2-answer-inner .dm-mnt-speech strong{font-size:17px}}
@media(max-width:350px){.dm-teacher-v2-answer-inner .dm-mnt-rabbit-answer{grid-template-columns:70px minmax(0,1fr)}}
`}</style>
<header className="dm-mnt-head"><div className="dm-mnt-hero-art" aria-hidden="true"><span className="dm-mnt-hero-bulb">💡</span><img src={`${import.meta.env.BASE_URL}deutschme-grammar-3d-book.webp`} alt="" /></div><h1>{localize("Moj nastavnik")}</h1><p>{localize("Postavi pitanje o nemačkom jeziku i pronađi jasno, stručno objašnjenje!")}</p><ul><li>{localize("Pitanja za nivoe A1–B2")}</li><li>{localize("Detaljna objašnjenja")}</li><li>{localize("Primeri iz prakse")}</li></ul></header>
<form className="dm-mnt-search" onSubmit={e=>{e.preventDefault();ask();}}><label className="dm-mnt-field"><span aria-hidden="true">💬</span><input aria-label={localize("Pitanje za nastavnika")} value={query} onChange={e=>{setQuery(e.target.value);setShowAll(false);}} placeholder={localize("Napiši svoje pitanje...")} /></label><button type="submit" className="dm-mnt-ask">➤ {localize("Pitaj")}</button></form>
  <h2><span className="dm-mnt-popular-icon" aria-hidden="true">💡</span><span>{normalizedQuery ? `${localize("Pronađena pitanja")} (${matches.length})` : localize("Popularna pitanja")}</span></h2>
  {normalizedQuery && <p className="dm-mnt-empty" role="status">{localize("Predlozi se ažuriraju dok kucaš. Klikni na pitanje da otvoriš objašnjenje.")}</p>}
  <div className="dm-mnt-grid">{normalizedQuery ? (showAll ? matches : matches.slice(0,12)).map(({entry,index})=><button type="button" key={`result-${index}`} className="dm-mnt-card" onClick={()=>openEntry(entry)}><span className="dm-mnt-card-main"><span className="dm-mnt-card-icon" aria-hidden="true">{questionIcon(entry.question)}</span><span>{localize(entry.question)}</span></span><b aria-hidden="true">›</b></button>) : popularEntries.map((entry,index)=><button type="button" key={`popular-${index}`} className="dm-mnt-card" onClick={()=>openEntry(entry)}><span className="dm-mnt-card-main"><span className="dm-mnt-card-icon" aria-hidden="true">{questionIcon(entry.question)}</span><span>{localize(entry.question)}</span></span><b aria-hidden="true">›</b></button>)}</div>
  {normalizedQuery && !showAll && matches.length>12 && <button type="button" className="dm-mnt-more" onClick={()=>setShowAll(true)}>{localize("Prikaži sva pitanja")} ({matches.length})</button>}
  {normalizedQuery && matches.length===0 && <p role="status" className="dm-mnt-empty">{localize("Nema pitanja koja sadrže uneti izraz. Probaj kraću reč.")}</p>}
    {openQuestion && createPortal(<section className="dm-teacher-v2-fullscreen" role="dialog" aria-modal="true" aria-labelledby="dm-teacher-answer-title">
      <div className="dm-teacher-v2-answer-inner">
        <header><button type="button" onClick={() => setOpenQuestion(null)} aria-label={localize("Nazad na pitanja")}>←</button><span>{localize("MOJ NASTAVNIK")}</span><button type="button" onClick={() => setOpenQuestion(null)} aria-label={localize("Zatvori")}>✕</button></header>
        <main className="dm-teacher-answer-scroll"><article><small>{localize(current?.category ?? "Gramatika")}</small><h2 id="dm-teacher-answer-title">{localize(openQuestion)}</h2>
          <div className="dm-mnt-rabbit-answer gmshared-teacher"><img src={`${import.meta.env.BASE_URL}deutschly-grammar-standing-rabbit.webp`} alt={localize("DeutschMe zec nastavnik")} /><div className="dm-mnt-speech"><strong>{localize("OBJAŠNJENJE")}</strong><p>{localize(current?.explanation ?? "Za ovo popularno pitanje još nije dodat odgovor u bazi nastavnika.")}</p></div></div>
          {current && current.examples.length > 0 && <><h3>{localize("Primeri na nemačkom")}</h3><ul>{current.examples.map((example,i) => <li key={i} lang="de">{localize(example)}</li>)}</ul></>}
          {current && current.practice && <div className="dm-teacher-v2-task"><strong>🐰 {localize("Probaj sam")}</strong><p>{localize(current.practice)}</p></div>}
        </article></main>
        <footer className="dm-teacher-answer-footer"><button type="button" className="dm-teacher-v2-done" onClick={() => setOpenQuestion(null)}>{localize("Nazad na pitanja")}</button></footer>
      </div>
    </section>, document.body)}
</section>;
}
