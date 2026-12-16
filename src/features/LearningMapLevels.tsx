import GrammarLevelScreen from "./GrammarLevelScreen";
import { useScrollFocus } from "../hooks/useScrollFocus";
import type { GrammarLevel } from "./GrammarLevelsShared";
import { useState, useLayoutEffect, useRef, type CSSProperties } from "react";
import { b21ModuleTitles, b22ModuleTitles } from "../data/b21-module1-sessions";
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
    {title:"A2.1",icon:"deutschme-a21-icon.webp",subtitle:"Prvi deo A2"},
    {title:"A2.2",icon:"deutschme-a22-icon.webp",subtitle:"Drugi deo A2"},
  ],
  B1: [
    {title:"B1.1",icon:"🎯",subtitle:"Prvi deo B1"},
    {title:"B1.2",icon:"🧭",subtitle:"Drugi deo B1"},
  ],
  B2: [
    {title:"B2.1",icon:"💎",subtitle:"Prvi deo B2"},
    {title:"B2.2",icon:"🏅",subtitle:"Drugi deo B2"},
  ],
};

type Props = {
  /** Index završenih modula po nivou, 0-6; povezati sa stvarnim napretkom. */
  completed?: Partial<Record<Level, number>>;
  onOpenModule?: (level: Level, index: number) => void;
  onBack?: () => void;
  activeModulePercent?: number;
  mapStats?: { streak: number; xp: number; awards: number; dailyPercent: number };
  sublessons?: { id: string; title: string; image?: string; subtitle?: string }[];
  a12Sublessons?: { id: string; title: string; image?: string; subtitle?: string }[];
  a21Sublessons?: { id: string; title: string; image?: string; subtitle?: string }[];
  a22Sublessons?: { id: string; title: string; image?: string; subtitle?: string }[];
  b11Sublessons?: { id: string; title: string; image?: string; subtitle?: string }[];
  b12Sublessons?: { id: string; title: string; image?: string; subtitle?: string }[];
  b21Sublessons?: { id: string; title: string; image?: string; subtitle?: string }[];
  b22Sublessons?: { id: string; title: string; image?: string; subtitle?: string }[];
  onOpenSublesson?: (id: string) => void;
  onContinue?: () => void;
  continueLabel?: string;
  continueUnavailableLabel?: string;
};
export default function LearningMapLevels({completed = {},onOpenModule,onBack,sublessons=[],a12Sublessons=[],a21Sublessons=[],a22Sublessons=[],b11Sublessons=[],b12Sublessons=[],b21Sublessons=[],b22Sublessons=[],onOpenSublesson,onContinue,continueLabel="Nastavi učenje",continueUnavailableLabel="Nema dostupnih novih lekcija za tvoj početni nivo.",activeModulePercent,mapStats}:Props) {
  const [level,setLevel] = useState<Level|null>(null);
  const [blocked,setBlocked] = useState<number|null>(null);
  const [openedModule,setOpenedModule] = useState<number|null>(null);
  const [grammarLevel,setGrammarLevel] = useState<GrammarLevel|null>(null);
  const [notice,setNotice] = useState("");
  const [expandedUnit,setExpandedUnit] = useState(-1);
  const unitTreeRef = useRef<HTMLDivElement>(null);
  const scrollFocus = useScrollFocus();
  const pendingUnitScroll = useRef<number | null>(null);
  useLayoutEffect(() => {
    const index = pendingUnitScroll.current;
    if (index === null || expandedUnit !== index) return;
    const tree = unitTreeRef.current;
    if (!tree) return;
    let secondFrame = 0;
    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => {
        const card = tree.querySelectorAll<HTMLElement>(".lm-unit-card")[index];
        const firstLesson = card?.querySelector<HTMLElement>(".lm-sublesson-list button");
        if (firstLesson) {
          scrollFocus.focus(firstLesson, 100);
        }
        pendingUnitScroll.current = null;
      });
    });
    return () => { cancelAnimationFrame(firstFrame); cancelAnimationFrame(secondFrame); };
  }, [expandedUnit]);
  useLayoutEffect(() => {
    const tree = unitTreeRef.current;
    if (!tree) return;
    let frame = 0;
    const updateLine = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const cards = Array.from(tree.querySelectorAll<HTMLElement>(".lm-unit-card"));
        if (!cards.length) return;
        const treeTop = tree.getBoundingClientRect().top;
        const nodeCenter = (card: HTMLElement) => {
          const box = card.getBoundingClientRect();
          return box.top - treeTop + (card.classList.contains("lm-unit-expanded") ? 29 : box.height / 2);
        };
        const first = nodeCenter(cards[0]);
        const last = nodeCenter(cards[cards.length - 1]);
        tree.style.setProperty("--lm-tree-line-top", `${first}px`);
        tree.style.setProperty("--lm-tree-line-height", `${Math.max(0, last - first)}px`);
      });
    };
    const observer = new ResizeObserver(updateLine);
    observer.observe(tree);
    tree.querySelectorAll(".lm-unit-card").forEach(card => observer.observe(card));
    updateLine();
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [level, openedModule, expandedUnit, sublessons.length, a12Sublessons.length, b21Sublessons.length, b22Sublessons.length, grammarLevel]);


  const showingA12 = level === "A1" && openedModule === 1;
  const showingA21 = level === "A2" && (openedModule === null || openedModule === 0);
  const showingA22 = level === "A2" && openedModule === 1;
  const showingB11 = level === "B1" && (openedModule === null || openedModule === 0);
  const showingB12 = level === "B1" && openedModule === 1;
  const showingB21 = level === "B2" && (openedModule === null || openedModule === 0);
  const showingB22 = level === "B2" && openedModule === 1;
  const showingAdvanced = level !== null && level !== "A1" && level !== "A2" && level !== "B1" && level !== "B2";
  const a21TreeLessons = a21Sublessons;
  const treeLessons = showingB22 ? b22Sublessons : showingB21 ? b21Sublessons : showingB12 ? b12Sublessons : showingB11 ? b11Sublessons : showingA22 ? a22Sublessons : showingA21 ? a21TreeLessons : showingAdvanced ? [] : showingA12 ? a12Sublessons : sublessons;
  const treeTitles = showingB22 ? b22ModuleTitles : showingB21 ? b21ModuleTitles : showingB12 ? ["Život u Nemačkoj i integracija","Profesionalna komunikacija","Zdravlje, sistem i osiguranje","Nauka, tehnologija i svakodnevica","Društvo i međuljudski odnosi","Obrazovanje i profesionalno usavršavanje","Statistike, grafikoni i informacije","Mišljenje, argumentacija i debata","Pisanje i razumevanje tekstova","Priprema za B1 ispit"] : showingB11 ? ["Putovanja i iskustva","Porodica, odnosi i zajednica","Stanovanje i društveni život","Rad i karijera","Potrošači i usluge","Mediji i informacije","Životna sredina i održivost","Prošlost, biografije i priče","Kultura, slobodno vreme i put razvoja","Gramatika i komunikacija B1.1"] : showingA22 ? ["Kupovina i potrošačka prava", "Posao i timska saradnja", "Obrazovanje i razvoj", "Finansije i svakodnevna administracija", "Zdravlje i ishrana", "Kultura i mediji", "Odnosi i rešavanje problema", "Priroda i životna sredina", "Pripovedanje i izražavanje mišljenja", "Gramatika i priprema za A2"] : showingA21 ? ["Komunikacija i digitalni život","Putovanja i organizacija puta","Stanovanje i preseljenje","Obrazovanje i učenje","Posao i radno iskustvo","Administracija i dokumenti","Svakodnevne usluge","Zdravlje i osiguranje","Slobodno vreme i društvo","Gramatika i komunikativna sigurnost"] : showingAdvanced ? Array.from({length:10},(_,i)=>`Modul ${i+1}`) : showingA12 ? [
    "Kupovina i odeća", "Hrana i naručivanje", "Grad i snalaženje", "Putovanja i prevoz",
    "Zdravlje i telo", "Vreme i priroda", "Prošlost i iskustva", "Pozivi i društveni život",
    "Stan i svakodnevni problemi", "Ponavljanje i praktične situacije"
  ] : [
    "Upoznavanje i predstavljanje", "Porodica i ljudi", "Zanimanja i posao",
    "Brojevi, vreme i datumi", "Svakodnevni život", "Hrana i piće",
    "Stanovanje i prostorije", "Slobodno vreme i hobiji", "Grad i osnovna mesta",
    "Osnovna komunikacija i ponavljanje"
  ];
  const treeFinished = treeLessons.filter(item => item.subtitle?.includes("Završeno")).length;
  const treePercent = treeLessons.length ? Math.round(treeFinished / treeLessons.length * 100) : 0;
  const visibleModulePercent = showingB21 || showingB22 ? treeFinished : activeModulePercent;
  const progressKnown = completed[level ?? "A1"] !== undefined;
  const moduleCount = modules[level ?? "A1"].length;
  const done = Math.max(0,Math.min(moduleCount,Math.floor(completed[level ?? "A1"] ?? 0)));
  const current = Math.min(done,moduleCount-1);
  const a11Finished = sublessons.filter(item=>item.subtitle?.includes("Završeno")).length;
  const a11Percent = sublessons.length ? Math.round(a11Finished/sublessons.length*100) : 0;
  const selectModule = (index:number) => {
    // A1.1 and A1.2 are selectable tabs, not sequential locked levels.
    if (index === 0 || index === 1) {
      setBlocked(null);
      setNotice("");
      setExpandedUnit(-1);
      setOpenedModule(index);
      if (level) onOpenModule?.(level, index);
      return;
    }
    if (index > current) {
      setBlocked(index);
      setNotice(`Prvo završi ${level}.${current+1} da bi otključao ${level}.${index+1}.`);
      return;
    }
    setBlocked(null);
    setNotice("");
    setExpandedUnit(-1);
    setOpenedModule(index);
    onOpenModule?.(level!, index);
  };
  if(grammarLevel) return <section className="lm-page"><GrammarLevelScreen level={grammarLevel} onBack={()=>{setGrammarLevel(null);scrollFocus.restore();}} /></section>;
  return <section className="lm-page">
    {!level && <>
      <div className="lm-map-banner">
        <img src={`${import.meta.env.BASE_URL}deutschly-mapa-ucenja-banner.webp`} alt="Mapa učenja" decoding="async" />
      </div>
      <button type="button" className="lm-continue" onClick={onContinue} disabled={!onContinue}>
        <span className="lm-continue-play" aria-hidden="true">▶</span>
        <span>{continueLabel}</span>
        <span className="lm-continue-arrow" aria-hidden="true">➜</span>
      </button>
      {!onContinue && <p className="lm-continue-notice">{continueUnavailableLabel}</p>}
    </>}
    {level && <header className={`lm-header ${!level ? "lm-header-home" : ""}`}>
      {level && <button type="button" onClick={()=>{if(openedModule!==null){setOpenedModule(null);setNotice("")}else if(level){setLevel(null);setNotice("");setBlocked(null)}else onBack?.()}} aria-label={openedModule!==null ? "Nazad na module" : level ? "Nazad na nivoe" : "Nazad na pregled"}>←</button>}
      <div><h1>{openedModule!==null ? `${level}.${openedModule+1}` : level ? `Nivo ${level}` : "Mapa učenja"}</h1></div>
    </header>}
    {!level ? <div className="lm-levels">
      {levels.map((l,i)=>{
        const active=i===0;
        const known=completed.A1 !== undefined;
        const percent=active ? Math.round(a11Percent * 0.5) : known ? Math.round(Math.max(0,Math.min(6,completed.A1!))/6*100) : null;
        return <button type="button" className={`lm-level ${i===0?"lm-level-active":"lm-level-ready"}`} key={l}
          onClick={()=>{setLevel(l);setOpenedModule(null);setExpandedUnit(-1);setNotice("");setBlocked(null)}}
          aria-label={`${l}${active?", u toku":", dostupno"}`}>
          <span className={`lm-level-corner ${active ? "lm-level-corner-active" : "lm-level-corner-ready"}`} aria-hidden="true">{active ? <><i />Aktivan</> : "Dostupno"}</span>
          <span className="lm-level-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7" /></svg></span>
          <span className={`lm-level-icon-ring ${active ? "lm-level-icon-progress" : ""}`} style={active ? { "--lm-level-percent": `${percent ?? 0}%` } as CSSProperties : undefined}><span className="lm-level-icon" aria-hidden="true">{["🌱","📚","🎒","🏆"][i]}</span></span>
          <strong>{l}</strong>
          {i===0?<span className="lm-level-status">{percent===null?"U toku":`${percent}% završeno`}</span>
            :<><small>Spremno za pregled</small></>}
        </button>
      })}
    </div> : <>
      {(level === "A1" || level === "A2" || level === "B1") && <button type="button" className="lm-progress lm-grammar-launch dm-grammar-card-v3" onClick={(event)=>{scrollFocus.save(event.currentTarget);setGrammarLevel((`${level}.${openedModule===1?2:1}`) as GrammarLevel);}} aria-label={`Otvori Gramatiku ${level}.${openedModule===1?2:1}`}><img className="lm-grammar-icon" src={`${import.meta.env.BASE_URL}deutschme-grammar-3d-book.webp`} alt="" aria-hidden="true" /><div><div className="lm-progress-top"><span>{`Gramatika ${level}.${openedModule===1?2:1}`}</span><small>10 modula · 100 lekcija</small></div><div className="lm-progress-row"><strong>Otvori gramatiku</strong><span className="lm-grammar-arrow" aria-hidden="true">→</span></div></div></button>}

      <div className={`lm-modules ${"lm-two-modules"}`}>
        {modules[level].map((m,i)=>{
          const locked=false;const active=level === "A1" ? (showingA12 ? i === 1 : i === 0) : (openedModule === null ? i === 0 : i === openedModule);const pct=i<done?100:0;
          return <button type="button" key={i} className={`lm-module ${i<2?"lm-featured":""} ${active?"lm-active":""} ${i < 2 && !active ? "lm-featured-inactive" : ""} ${locked?"lm-locked":""} ${blocked===i?"lm-blurred":""}`} onClick={()=>selectModule(i)} disabled={false} aria-label={`${level}.${i+1} ${m.title}`}>
            <span className="lm-module-icon-wrap">
              {m.icon.endsWith(".webp") ? <img className="lm-module-icon-img" src={`${import.meta.env.BASE_URL}${m.icon}`} alt="" aria-hidden="true" /> : <span className="lm-module-icon" aria-hidden="true">{m.icon}</span>}
            </span><span className="lm-module-text"><strong>{level}.{i+1}{i>1?` · ${m.title}`:""}</strong>{level !== "A1" && <small>{active && visibleModulePercent !== undefined ? `${Math.round(Math.max(0,Math.min(100,visibleModulePercent)))}% završeno` : m.subtitle}</small>}{i<2&&<span className="lm-mini-track"><i style={{width:`${pct}%`}} /></span>}</span><span className={`lm-module-arrow ${locked?"lm-module-padlock":""}`} aria-hidden="true">{locked?"🔒":<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>}</span>
          </button>
        })}
      </div>
      {(level === "A1" || showingA21 || showingA22 || showingB11 || showingB12 || showingB21 || showingB22) && (
          <div ref={unitTreeRef} className={`lm-sublesson-screen lm-a11-units ${expandedUnit >= 0 ? "lm-detail-open" : ""}`}>
            
            
            {Array.from({length:10},(_,unitIndex)=>{
              const items = treeLessons.slice(unitIndex*10,unitIndex*10+10);
              const completedCount = items.filter(item=>item.subtitle?.includes("Završeno")).length;
              const titles = treeTitles;
              const expanded = expandedUnit === unitIndex;
              const statusClass = items.length === 10 && completedCount === 10 ? "lm-unit-complete" : completedCount > 0 || (showingA21 && unitIndex===0) ? "lm-unit-progress" : "lm-unit-idle";
              return <div key={unitIndex} className={`lm-unit-card ${expanded ? "lm-unit-expanded" : "lm-unit-collapsed"} ${statusClass}`}>
                <button type="button" onClick={()=>{ pendingUnitScroll.current = expanded ? null : unitIndex; setExpandedUnit(expanded?-1:unitIndex); }} aria-expanded={expanded} style={{display:"flex",alignItems:"center",gap:12,width:"100%",padding:"18px 16px",background:"transparent",border:0,color:"inherit",textAlign:"left",cursor:"pointer"}}>
                  <span style={{display:"grid",placeItems:"center",minWidth:42,height:42,background:"transparent",border:"none",boxShadow:"none",fontSize:30,lineHeight:1}}>{completedCount === 10 ? "✅" : completedCount > 0 || (showingA12 && items.some(item => item.subtitle?.includes("U toku"))) ? "🕜" : "⌛"}</span>
                  <span style={{flex:1,minWidth:0}}><strong style={{display:"block",fontSize:16}}>{titles[unitIndex]}</strong><small style={{display:"block",marginTop:4,opacity:.7}}>{items.length === 0 ? "Sadržaj u pripremi" : `${completedCount} / ${items.length} završeno`}</small></span>
                  <span aria-hidden="true" style={{fontSize:20,color:"#6be9ff"}}>{expanded?"⌃":"⌄"}</span>
                </button>
                {expanded && <div className="lm-sublesson-list" style={{padding:"0 12px 14px"}}>
                  {(showingA21 || showingA22 || showingB11 || showingB12 || showingB21 || showingB22) && items.length===0 && <p className="lm-sublesson-empty">Lekcije ovog modula još nisu dodate.</p>}
                  {items.map((item,itemIndex)=>{
                    const locked = item.subtitle?.includes("Zaključano") ?? false;
                    const finished = item.subtitle?.includes("Završeno") ?? false;
                    
                    return <button type="button" key={item.id} onClick={()=>{if(!locked)onOpenSublesson?.(item.id)}} disabled={locked||!onOpenSublesson} style={{opacity:locked?.55:1}}>
                      <span className="lm-sublesson-fallback" aria-hidden="true" style={{fontSize:28,background:"transparent",border:"none",boxShadow:"none",padding:0}}>{finished ? "✅" : locked ? "⌛" : showingA12 && !item.subtitle?.includes("U toku") ? "⌛" : "🕜"}</span>
                      <span><strong>{item.title}</strong><small>{item.subtitle ?? "Lekcija"}</small></span>
                      <span className="lm-sublesson-go" aria-hidden="true">{locked?"🔒":"›"}</span>
                    </button>;
                  })}
                </div>}
              </div>;
            })}
            {treeLessons.length>100 && <div className="lm-sublesson-list" style={{marginTop:18}}>
              {treeLessons.slice(100).map(item=>{
                const locked = item.subtitle?.includes("Zaključano") ?? false;
                return <button type="button" key={item.id} disabled={locked||!onOpenSublesson} onClick={()=>onOpenSublesson?.(item.id)}>
                  <span className="lm-sublesson-fallback" aria-hidden="true" style={{fontSize:28,background:"transparent",border:"none",boxShadow:"none",padding:0}}>{item.subtitle?.includes("Završeno") ? "✅" : locked ? "⌛" : "🕜"}</span><span><strong>{item.title}</strong><small>{item.subtitle}</small></span><span className="lm-sublesson-go">{locked?"🔒":"›"}</span>
                </button>;
              })}
            </div>}
          </div>
        )}
      {notice&&<p className="lm-notice" role="status">{notice}</p>}
    </>}
    {!level && notice && <p className="lm-notice" role="status">{notice}</p>}
  </section>;
}
