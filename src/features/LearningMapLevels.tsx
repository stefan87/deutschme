import { useState } from "react";
import "./LearningMapLevels.css";

type Level = "A1" | "A2" | "B1" | "B2";
type Module = { title: string; icon: string; subtitle: string };
const levels: Level[] = ["A1", "A2", "B1", "B2"];
const modules: Record<Level, Module[]> = {
  A1: [
    {title:"Prvi modul",icon:"deutschme-map-a11-seedling.webp",subtitle:"Početak učenja"},
    {title:"Drugi modul",icon:"deutschme-map-a12-plant.webp",subtitle:"Nastavak učenja"},
  ],
  A2: [
    {title:"Obnavljanje osnova",icon:"📘",subtitle:"Utvrđivanje A1"},
    {title:"Svakodnevni razgovori",icon:"🎧",subtitle:"Razumevanje"},
    {title:"Putovanja i grad",icon:"🌍",subtitle:"Snalaženje"},
    {title:"Posao i obaveze",icon:"🏠",subtitle:"Praktični nemački"},
    {title:"Planovi i iskustva",icon:"🧩",subtitle:"Duže rečenice"},
    {title:"Provera znanja",icon:"⭐",subtitle:"Završni test"},
  ],
  B1: [
    {title:"Samostalni razgovor",icon:"📘",subtitle:"Izražavanje mišljenja"},
    {title:"Razumevanje sadržaja",icon:"🎧",subtitle:"Slušanje"},
    {title:"Društvo i kultura",icon:"🌍",subtitle:"Svakodnevne teme"},
    {title:"Posao i obrazovanje",icon:"🏠",subtitle:"Komunikacija"},
    {title:"Argumentacija",icon:"🧩",subtitle:"Povezivanje ideja"},
    {title:"Provera znanja",icon:"⭐",subtitle:"Završni test"},
  ],
  B2: [
    {title:"Napredna komunikacija",icon:"📘",subtitle:"Tečne rečenice"},
    {title:"Složeno slušanje",icon:"🎧",subtitle:"Detaljno razumevanje"},
    {title:"Aktuelne teme",icon:"🌍",subtitle:"Diskusije"},
    {title:"Profesionalni jezik",icon:"🏠",subtitle:"Formalna komunikacija"},
    {title:"Izražavanje stavova",icon:"🧩",subtitle:"Argumenti"},
    {title:"Provera znanja",icon:"⭐",subtitle:"Završni test"},
  ],
};

type Props = {
  /** Index završenih modula po nivou, 0-6; povezati sa stvarnim napretkom. */
  completed?: Partial<Record<Level, number>>;
  onOpenModule?: (level: Level, index: number) => void;
  onBack?: () => void;
  activeModulePercent?: number;
  sublessons?: { id: string; title: string; image?: string; subtitle?: string }[];
  onOpenSublesson?: (id: string) => void;
};
export default function LearningMapLevels({completed = {},onOpenModule,onBack,sublessons=[],onOpenSublesson,activeModulePercent}:Props) {
  const [level,setLevel] = useState<Level|null>(null);
  const [blocked,setBlocked] = useState<number|null>(null);
  const [openedModule,setOpenedModule] = useState<number|null>(null);
  const [notice,setNotice] = useState("");
  const progressKnown = completed[level ?? "A1"] !== undefined;
  const moduleCount = modules[level ?? "A1"].length;
  const done = Math.max(0,Math.min(moduleCount,Math.floor(completed[level ?? "A1"] ?? 0)));
  const current = Math.min(done,moduleCount-1);
  const selectModule = (index:number) => {
    if(index>current) {
      setBlocked(index);
      setNotice(`Prvo završi ${level}.${current+1} da bi otključao ${level}.${index+1}.`);
      return;
    }
    setBlocked(null);setNotice("");
    if (level === "A1" && index === 0) return;
    setOpenedModule(index);
    onOpenModule?.(level!,index);

  };
  return <section className="lm-page">
    <header className="lm-header">
      {<button type="button" onClick={()=>{if(openedModule!==null){setOpenedModule(null);setNotice("")}else if(level){setLevel(null);setNotice("");setBlocked(null)}else onBack?.()}} aria-label={openedModule!==null ? "Nazad na module" : level ? "Nazad na nivoe" : "Nazad na pregled"}>←</button>}
      <div><span>DEUTSCHME • MAPA UČENJA</span><h1>{openedModule!==null ? `${level}.${openedModule+1}` : level ? `Nivo ${level}` : "Mapa učenja"}</h1><p>{openedModule!==null ? modules[level!][openedModule].title : level ? "Izaberi modul i nastavi učenje" : "Izaberi svoj nivo nemačkog"}</p></div>
    </header>
    {openedModule!==null && level ? <div className="lm-sublesson-screen">
      <h2>Podlekcije · {level}.{openedModule+1}</h2>
      {sublessons.length ? <div className="lm-sublesson-list">{sublessons.map(item => <button type="button" key={item.id} onClick={() => onOpenSublesson?.(item.id)} disabled={!onOpenSublesson}>
        {item.image ? <img src={item.image} alt="" /> : <span className="lm-sublesson-fallback" aria-hidden="true">📘</span>}
        <span><strong>{item.title}</strong><small>{item.subtitle ?? "Podlekcija"}</small></span>
        <span className="lm-sublesson-go" aria-hidden="true">›</span>
      </button>)}</div> : <p className="lm-sublesson-empty">Postojeće podlekcije A1.1 još nisu povezane. Kada ih povežemo, automatski će se prikazati ovde sa svojim slikama levo.</p>}
    </div> : !level ? <div className="lm-levels">
      {levels.map((l,i)=>{
        const active=i===0;
        const known=completed.A1 !== undefined;
        const percent=known?Math.round(Math.max(0,Math.min(6,completed.A1!))/6*100):null;
        return <button type="button" className={`lm-level ${active?"lm-level-active":"lm-level-locked"}`} key={l}
          onClick={()=>{if(active){setLevel(l);setNotice("");setBlocked(null)}else{setNotice(`Prvo završi ${levels[i-1]} da otključaš ${l}.`)}}}
          aria-label={`${l}${active?", u toku":", zaključano"}`}>
          <span className="lm-level-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7" /></svg></span>
          <span className="lm-level-icon-ring"><span className="lm-level-icon" aria-hidden="true">{["🌱","📚","🎒","🏆"][i]}</span></span>
          <strong>{l}</strong>
          {active?<span className="lm-level-status">{percent===null?"U toku":`${percent}% završeno`}</span>
            :<><span className="lm-level-lock">🔒 Zaključano</span><small>Dovrši {levels[i-1]} da otključaš</small></>}
        </button>
      })}
    </div> : <>
      <div className="lm-progress"><span aria-hidden="true">🏆</span><div><div className="lm-progress-top"><span>Tvoj napredak</span><small>{progressKnown ? `${done} / ${moduleCount} modula` : "Napredak još nije povezan"}</small></div><div className="lm-progress-row"><strong>{progressKnown ? `${Math.round(done/moduleCount*100)}%` : "—"}</strong><div className="lm-track"><div style={{width:progressKnown?`${done/moduleCount*100}%`:"0%"}} /></div></div></div></div>
      <div className={`lm-modules ${level === "A1" ? "lm-two-modules" : ""}`}>
        {modules[level].map((m,i)=>{
          const locked=i>current;const active=i===current;const pct=i<done?100:0;
          return <button type="button" key={i} className={`lm-module ${i<2?"lm-featured":""} ${active?"lm-active":""} ${locked?"lm-locked":""} ${blocked===i?"lm-blurred":""}`} onClick={()=>selectModule(i)} disabled={level === "A1" && i === 1} aria-label={`${level}.${i+1} ${m.title}${locked?", zaključano":""}`}>
            <span className="lm-module-icon-wrap">
              {m.icon.endsWith(".webp") ? <img className="lm-module-icon-img" src={`${import.meta.env.BASE_URL}${m.icon}`} alt="" aria-hidden="true" /> : <span className="lm-module-icon" aria-hidden="true">{m.icon}</span>}
            </span><span className="lm-module-text"><strong>{level}.{i+1}{i>1?` · ${m.title}`:""}</strong>{level !== "A1" && <small>{active && activeModulePercent !== undefined ? `${Math.round(Math.max(0,Math.min(100,activeModulePercent)))}% završeno` : i<2 ? m.title : locked ? "Zaključano" : "Modul"}</small>}{i<2&&<span className="lm-mini-track"><i style={{width:`${pct}%`}} /></span>}</span><span className={`lm-module-arrow ${locked?"lm-module-padlock":""}`} aria-hidden="true">{locked?"🔒":<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>}</span>
          </button>
        })}
      </div>
      {level === "A1" && (
        <div className="lm-sublesson-screen">
          <h2>Podlekcije · A1.1</h2>
          <div className="lm-sublesson-list">
            {sublessons.map((item) => (
              <button type="button" key={item.id} onClick={() => onOpenSublesson?.(item.id)} disabled={!onOpenSublesson}>
                {item.image ? <img src={item.image} alt="" /> : <span className="lm-sublesson-fallback" aria-hidden="true">📘</span>}
                <span><strong>{item.title}</strong><small>{item.subtitle ?? "Podlekcija"}</small></span>
                <span className="lm-sublesson-go" aria-hidden="true">›</span>
              </button>
            ))}
          </div>
        </div>
      )}
      {notice&&<p className="lm-notice" role="status">{notice}</p>}
    </>}
    {!level && notice && <p className="lm-notice" role="status">{notice}</p>}
  </section>;
}
