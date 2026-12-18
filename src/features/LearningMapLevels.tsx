import GrammarLevelScreen from "./GrammarLevelScreen";
import { useScrollFocus } from "../hooks/useScrollFocus";
import type { GrammarLevel } from "./GrammarLevelsShared";
import { useState, useLayoutEffect, useRef, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, Award, Check, Hourglass, LockKeyhole } from "./icons";
import { b21ModuleTitles, b22ModuleTitles } from "../data/b21-module1-sessions";
import type { Lang, LevelId } from "../core/types";
import { PASSING_SCORE } from "../core/engine";
import { a1FinalAssessmentId, unitAssessmentId } from "../core/unitAssessment";
import { choose, toCroatian } from "../core/i18n";
import PremiumBadge from "../components/PremiumBadge";
import "./LearningMapLevels.css";

type Level = "A1" | "A2" | "B1" | "B2";
type Module = { title: string; icon: string; subtitle: string };
type Sublesson = { id: string; title: string; image?: string; subtitle?: string; status?: "idle" | "started" | "completed"; completed?: boolean; score?: number };
const hasCompletedLesson = (item: Sublesson) => item.completed === true || item.status === "completed";
export type LearningMapView = { level: Level; module: number; unit: number };
const levels: Level[] = ["A1", "A2", "B1", "B2"];
const levelIcons: Record<Level, string> = {
  A1: "deutschme-main-a1.webp",
  A2: "deutschme-main-a2.webp",
  B1: "deutschme-main-b1.webp",
  B2: "deutschme-main-b2.webp",
};
const topicIcons: Record<string, string[]> = {
  "A1.1": ["phrases", "family", "work", "numbers", "time", "food", "house", "sport", "city", "vocabulary"],
  "A1.2": ["shopping", "food", "city", "travel", "health", "weather", "time", "family", "house", "vocabulary"],
  "A2.1": ["technology", "travel", "house", "school", "work", "objects", "shopping", "health", "sport", "vocabulary"],
  "A2.2": ["shopping", "work", "school", "money", "health", "culture", "family", "nature", "phrases", "vocabulary"],
  "B1.1": ["travel", "family", "house", "work", "shopping", "technology", "nature", "time", "culture", "vocabulary"],
  "B1.2": ["family", "work", "health", "technology", "family", "school", "numbers", "phrases", "vocabulary", "vocabulary"],
  "B2.1": ["work", "phrases", "objects", "money", "nature", "school", "technology", "culture", "travel", "vocabulary"],
  "B2.2": ["school", "culture", "phrases", "school", "technology", "technology", "money", "phrases", "phrases", "vocabulary"],
};
const modules: Record<Level, Module[]> = {
  A1: [
    {title:"Prvi modul",icon:"icons/deutschme-level-a11.webp",subtitle:"Početak učenja"},
    {title:"Drugi modul",icon:"icons/deutschme-level-a12.webp",subtitle:"Nastavak učenja"},
  ],
  A2: [
    {title:"A2.1",icon:"icons/deutschme-level-a21.webp",subtitle:"Prvi deo A2"},
    {title:"A2.2",icon:"icons/deutschme-level-a22.webp",subtitle:"Drugi deo A2"},
  ],
  B1: [
    {title:"B1.1",icon:"icons/deutschme-level-b11.webp",subtitle:"Prvi deo B1"},
    {title:"B1.2",icon:"icons/deutschme-level-b12.webp",subtitle:"Drugi deo B1"},
  ],
  B2: [
    {title:"B2.1",icon:"icons/deutschme-level-b21.webp",subtitle:"Prvi deo B2"},
    {title:"B2.2",icon:"icons/deutschme-level-b22.webp",subtitle:"Drugi deo B2"},
  ],
};

type Props = {
  lang: Lang;
  /** Index završenih modula po nivou, 0-6; povezati sa stvarnim napretkom. */
  completed?: Partial<Record<Level, number>>;
  onOpenModule?: (level: Level, index: number) => void;
  onBack?: () => void;
  activeModulePercent?: number;
  mapStats?: { streak: number; xp: number; awards: number; dailyPercent: number };
  sublessons?: Sublesson[];
  a12Sublessons?: Sublesson[];
  a21Sublessons?: Sublesson[];
  a22Sublessons?: Sublesson[];
  b11Sublessons?: Sublesson[];
  b12Sublessons?: Sublesson[];
  b21Sublessons?: Sublesson[];
  b22Sublessons?: Sublesson[];
  onOpenSublesson?: (id: string, view: LearningMapView) => void;
  onOpenAssessment?: (level: LevelId, unit: number, view: LearningMapView) => void;
  onOpenA1FinalAssessment?: (view: LearningMapView) => void;
  assessmentResults?: Record<string, { score: number }>;
  initialView?: LearningMapView | null;
  headerTarget?: () => HTMLElement | null;
  titleTarget?: () => HTMLElement | null;
  onContinue?: () => void;
  continueLabel?: string;
  continueUnavailableLabel?: string;
};
export default function LearningMapLevels({lang,completed = {},onOpenModule,sublessons=[],a12Sublessons=[],a21Sublessons=[],a22Sublessons=[],b11Sublessons=[],b12Sublessons=[],b21Sublessons=[],b22Sublessons=[],onOpenSublesson,onOpenAssessment,onOpenA1FinalAssessment,assessmentResults={},initialView,headerTarget,titleTarget,onContinue,continueLabel="Nastavi učenje",continueUnavailableLabel="Nema dostupnih novih lekcija za tvoj početni nivo.",activeModulePercent,mapStats}:Props) {
  const t = (sr: string, de: string) => choose(lang, sr, de);
  const localize = (value: string) => lang === "hr" ? toCroatian(value) : value;
  const [level,setLevel] = useState<Level|null>(initialView?.level ?? null);
  const [blocked,setBlocked] = useState<number|null>(null);
  const [openedModule,setOpenedModule] = useState<number|null>(initialView?.module ?? null);
  const [grammarLevel,setGrammarLevel] = useState<GrammarLevel|null>(null);
  const [notice,setNotice] = useState("");
  const [expandedUnit,setExpandedUnit] = useState(initialView?.unit ?? -1);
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
  const showingA12 = level === "A1" && openedModule === 1;
  const showingA21 = level === "A2" && (openedModule === null || openedModule === 0);
  const showingA22 = level === "A2" && openedModule === 1;
  const showingB11 = level === "B1" && (openedModule === null || openedModule === 0);
  const showingB12 = level === "B1" && openedModule === 1;
  const showingB21 = level === "B2" && (openedModule === null || openedModule === 0);
  const showingB22 = level === "B2" && openedModule === 1;
  const showingAdvanced = level !== null && level !== "A1" && level !== "A2" && level !== "B1" && level !== "B2";
  const moduleLessons: Record<Level, [Sublesson[], Sublesson[]]> = {
    A1: [sublessons, a12Sublessons],
    A2: [a21Sublessons, a22Sublessons],
    B1: [b11Sublessons, b12Sublessons],
    B2: [b21Sublessons, b22Sublessons],
  };
  const moduleProgress = (moduleLevel: Level, index: number) => {
    const lessons = moduleLessons[moduleLevel][index];
    const finished = lessons.filter(hasCompletedLesson).length;
    return lessons.length ? Math.round(finished / lessons.length * 100) : 0;
  };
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
  const treeFinished = treeLessons.filter(hasCompletedLesson).length;
  const treePercent = treeLessons.length ? Math.round(treeFinished / treeLessons.length * 100) : 0;
  const activeUnitIndex = Array.from({ length: 10 }, (_, index) =>
    treeLessons.slice(index * 10, index * 10 + 10),
  ).findIndex((items) => items.some((item) => item.status === "started"));
  const firstIncompleteUnitIndex = activeUnitIndex >= 0
    ? activeUnitIndex
    : Array.from({ length: 10 }, (_, index) =>
        treeLessons.slice(index * 10, index * 10 + 10),
      ).findIndex((items) => items.some((item) => !hasCompletedLesson(item)));
  const visibleModulePercent = showingB21 || showingB22 ? treeFinished : activeModulePercent;
  const progressKnown = completed[level ?? "A1"] !== undefined;
  const moduleCount = modules[level ?? "A1"].length;
  const done = Math.max(0,Math.min(moduleCount,Math.floor(completed[level ?? "A1"] ?? 0)));
  const current = Math.min(done,moduleCount-1);
  const a11Finished = sublessons.filter(hasCompletedLesson).length;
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
  if(grammarLevel) return <section className="lm-page lm-grammar-level"><GrammarLevelScreen level={grammarLevel} lang={lang} onBack={()=>{setGrammarLevel(null);scrollFocus.restore();}} headerTarget={headerTarget} titleTarget={titleTarget} /></section>;
  const header = level && <div className="lm-header">
    <button type="button" onClick={()=>{setLevel(null);setOpenedModule(null);setExpandedUnit(-1);setNotice("");setBlocked(null)}} aria-label={localize("Nazad na nivoe")}><ArrowLeft size={22} aria-hidden="true" /></button>
    <h1>{`${level}.${openedModule === 1 ? 2 : 1}`}</h1>
  </div>;
  const target = level ? headerTarget?.() : null;
  const isSublessonLocked = (item: Sublesson) => {
    if (item.subtitle?.includes("Zaključano") || item.subtitle?.includes("Gesperrt")) return true;
    if (hasCompletedLesson(item) || item.status === "started") return false;
    const index = treeLessons.findIndex((lesson) => lesson.id === item.id);
    return index > 0 && !treeLessons.slice(0, index).every(hasCompletedLesson);
  };
  const sublessonContent = (item: Sublesson) => {
    const finished = hasCompletedLesson(item);
    const started = item.status === "started";
    const locked = isSublessonLocked(item);
    const available = !locked && !finished && !started;
    const status = locked
      ? t("Zaključano", "Gesperrt")
      : started
        ? finished
          ? t("Ponavljanje u toku", "Wiederholung läuft")
          : t("U toku", "In Bearbeitung")
        : finished
          ? t("Završeno", "Abgeschlossen")
          : available
            ? t("Sledeća", "Als Nächstes")
            : "";
    const state = locked ? "locked" : started ? "started" : finished ? "completed" : "ready";
    return <>
      <span className={`lm-sublesson-status-icon is-${state}`} data-state={state} aria-hidden="true">
        {locked ? <LockKeyhole size={17} /> : started || available ? <Hourglass size={17} /> : <Check size={18} />}
      </span>
      <span>
        <strong>{item.title}</strong>
        {status && <small className="lm-sublesson-status-text">{status}</small>}
      </span>
      {finished && item.score !== undefined && (
        <span className="lm-sublesson-score" aria-label={`${t("Skor", "Punktzahl")} ${item.score}%`}>
          <Award size={22} aria-hidden="true" />
          <span><small>{t("Skor", "Punktzahl")}</small><b>{item.score}%</b></span>
        </span>
      )}
      <span className="lm-sublesson-go" aria-hidden="true"><ArrowRight size={17} /></span>
    </>;
  };
  return <section className={`lm-page ${level ? `lm-page-detail lm-level-${level.toLowerCase()}` : ""}`}>
    {!level && <>
      <div className="lm-map-banner">
      <img src={`${import.meta.env.BASE_URL}deutschly-mapa-ucenja-rabbit-banner-sharp.webp`} alt="Mapa učenja" fetchPriority="high" decoding="async" />
      </div>
      <button type="button" className="lm-continue" onClick={onContinue} disabled={!onContinue}>
        <span className="lm-continue-play" aria-hidden="true">▶</span>
        <span>{continueLabel}</span>
        <span className="lm-continue-arrow" aria-hidden="true">➜</span>
      </button>
      {!onContinue && <p className="lm-continue-notice">{continueUnavailableLabel}</p>}
    </>}
    {target ? createPortal(header, target) : header}
    {!level ? <div className="lm-levels">
      {levels.map((l,i)=>{
        const active=i===0;
        const known=completed.A1 !== undefined;
        const percent=active ? Math.round(a11Percent * 0.5) : known ? Math.round(Math.max(0,Math.min(6,completed.A1!))/6*100) : null;
        return <button type="button" className={`lm-level ${i===0?"lm-level-active":"lm-level-ready dm-premium-preview"}`} key={l}
          onClick={()=>{setLevel(l);setOpenedModule(null);setExpandedUnit(-1);setNotice("");setBlocked(null)}}
          aria-description={active ? undefined : "Premium"}
          aria-label={`${l}${active?localize(", u toku"):localize(", dostupno")}`}>
          <span className={`lm-level-corner ${active ? "lm-level-corner-active" : "lm-level-corner-ready"}`} aria-hidden="true">{active ? <><i />{localize("Aktivan")}</> : localize("Dostupno")}</span>
          <span className="lm-level-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7" /></svg></span>
          <span className={`lm-level-icon-ring ${active ? "lm-level-icon-progress" : ""}`} style={active ? { "--lm-level-percent": `${percent ?? 0}%` } as CSSProperties : undefined}><img className="lm-level-icon lm-level-icon-img" src={`${import.meta.env.BASE_URL}icons/${levelIcons[l]}`} alt="" aria-hidden="true" /></span>
          {i===0?<span className="lm-level-status">{percent===null?"U toku":`${percent}% završeno`}</span>
            :<PremiumBadge />}
        </button>
      })}
    </div> : <>
      {(level === "A1" || level === "A2" || level === "B1") && <button type="button" className="lm-progress lm-grammar-launch dm-grammar-card-v3" onClick={(event)=>{scrollFocus.save(event.currentTarget);setGrammarLevel((`${level}.${openedModule===1?2:1}`) as GrammarLevel);}} aria-label={`Otvori Gramatiku ${level}.${openedModule===1?2:1}`}><img className="lm-grammar-icon" src={`${import.meta.env.BASE_URL}deutschme-grammar-3d-book.webp`} alt="" aria-hidden="true" /><div><div className="lm-progress-top"><span>{`Gramatika ${level}.${openedModule===1?2:1}`}</span></div><div className="lm-progress-row"><strong>Otvori gramatiku</strong><span className="lm-grammar-arrow" aria-hidden="true">→</span></div></div></button>}

      <div className={`lm-modules ${"lm-two-modules"}`}>
        {modules[level].map((m,i)=>{
          const locked=false;const active=level === "A1" ? (showingA12 ? i === 1 : i === 0) : (openedModule === null ? i === 0 : i === openedModule);const iconPercent=moduleProgress(level,i);const showIconProgress=active||iconPercent>0;
          return <button type="button" key={i} className={`lm-module ${i<2?"lm-featured":""} ${active?"lm-active":""} ${i < 2 && !active ? "lm-featured-inactive" : ""} ${locked?"lm-locked":""} ${blocked===i?"lm-blurred":""}`} onClick={()=>selectModule(i)} disabled={false} aria-label={`${level}.${i+1} ${m.title}`}>
            <span className={`lm-module-icon-wrap lm-level-icon-ring ${showIconProgress ? "lm-level-icon-progress" : ""}`} style={showIconProgress ? { "--lm-level-percent": `${iconPercent}%` } as CSSProperties : undefined}>
              {/\.(png|webp)$/.test(m.icon) ? <img className="lm-module-icon-img" src={`${import.meta.env.BASE_URL}${m.icon}`} alt="" aria-hidden="true" /> : <span className="lm-module-icon" aria-hidden="true">{m.icon}</span>}
            </span><span className="lm-module-text"><strong>{level}.{i+1}{i>1?` · ${localize(m.title)}`:""}</strong>{level !== "A1" && <small>{active && visibleModulePercent !== undefined ? `${Math.round(Math.max(0,Math.min(100,visibleModulePercent)))}% ${localize("završeno")}` : localize(m.subtitle)}</small>}</span><span className={`lm-module-arrow ${locked?"lm-module-padlock":""}`} aria-hidden="true">{locked?"🔒":<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>}</span>
          </button>
        })}
      </div>
      <div className={`lm-level-funnel ${openedModule === 1 ? "from-right" : "from-left"}`} aria-hidden="true">
        <svg viewBox="0 0 100 52" preserveAspectRatio="none">
          <path className="lm-funnel-line" d={openedModule === 1
            ? "M75 1 C75 26 50 25 50 51"
            : "M25 1 C25 26 50 25 50 51"} />
          <circle className="lm-funnel-node" cx={openedModule === 1 ? 75 : 25} cy="1" r="2.4" />
          <circle className="lm-funnel-node" cx="50" cy="51" r="2.4" />
        </svg>
      </div>
      {(level === "A1" || showingA21 || showingA22 || showingB11 || showingB12 || showingB21 || showingB22) && (
          <div ref={unitTreeRef} className={`lm-sublesson-screen lm-a11-units ${expandedUnit >= 0 ? "lm-detail-open" : ""}`}>
            {Array.from({length:10},(_,unitIndex)=>{
              const items = treeLessons.slice(unitIndex*10,unitIndex*10+10);
              const completedCount = items.filter(hasCompletedLesson).length;
              const titles = treeTitles;
              const sublevel = `${level}.${openedModule === 1 ? 2 : 1}`;
              const topicIcon = topicIcons[sublevel]?.[unitIndex] ?? "vocabulary";
              const expanded = expandedUnit === unitIndex;
              const isActiveUnit = unitIndex === firstIncompleteUnitIndex;
              const started = items.some(item => item.status === "started") || isActiveUnit;
              const unitLocked = items.length > 0 && items.every(isSublessonLocked);
              const statusClass = items.length === 10 && completedCount === 10 ? "lm-unit-complete" : started ? "lm-unit-started" : "lm-unit-idle";
              return <div key={unitIndex} className={`lm-unit-card ${expanded ? "lm-unit-expanded" : "lm-unit-collapsed"} ${statusClass} ${isActiveUnit ? "lm-unit-current" : ""} ${unitLocked ? "lm-unit-locked" : ""}`} data-active={isActiveUnit}>
                <button type="button" disabled={unitLocked} onClick={()=>{ pendingUnitScroll.current = expanded ? null : unitIndex; setExpandedUnit(expanded?-1:unitIndex); }} aria-expanded={expanded} style={{display:"flex",alignItems:"center",gap:12,width:"100%",padding:"18px 16px",background:"transparent",border:0,color:"inherit",textAlign:"left",cursor:unitLocked?"not-allowed":"pointer"}}>
                  <img className="lm-topic-art" src={`${import.meta.env.BASE_URL}icons/dm-icon-${topicIcon}.webp`} alt="" aria-hidden="true" loading="lazy" decoding="async" />
                  <span style={{flex:1,minWidth:0}}>
                    <strong style={{display:"block",fontSize:16}}>{localize(titles[unitIndex])}</strong>
                    <span className="lm-unit-summary-meta">
                      {isActiveUnit && <small className="lm-unit-active-badge">{t("AKTIVAN", "AKTIV")}</small>}
                      <small>{completedCount}/{items.length} {t("lekcija", "Lektionen")}</small>
                    </span>
                  </span>
                  <span className="lm-unit-arrow" aria-hidden="true"><ArrowRight size={17} /></span>
                </button>
                {expanded && <div className="lm-sublesson-list" style={{padding:"0 12px 14px"}}>
                  {(showingA21 || showingA22 || showingB11 || showingB12 || showingB21 || showingB22) && items.length===0 && <p className="lm-sublesson-empty">{localize("Lekcije ovog modula još nisu dodate.")}</p>}
                  {items.map(item=>{
                    const locked = isSublessonLocked(item);
                    
                    return <button type="button" key={item.id} aria-label={`${item.title}, ${locked ? t("Zaključano", "Gesperrt") : item.status === "started" ? t("U toku", "In Bearbeitung") : hasCompletedLesson(item) ? `${t("Skor", "Punktzahl")} ${item.score ?? 0}%` : t("Sledeća", "Als Nächstes")}`} onClick={()=>{if(!locked && level)onOpenSublesson?.(item.id,{level,module:openedModule ?? 0,unit:unitIndex})}} disabled={locked||!onOpenSublesson} style={{opacity:locked?.55:1}}>
                      {sublessonContent(item)}
                    </button>;
                  })}
                  {items.length === 10 && (() => {
                    const testLevel = sublevel as LevelId;
                    const savedTestResult = assessmentResults[unitAssessmentId(testLevel, unitIndex)];
                    const testResult = savedTestResult && savedTestResult.score >= PASSING_SCORE ? savedTestResult : undefined;
                    const locked = !items.every(hasCompletedLesson);
                    return <button type="button" className="lm-assessment" disabled={locked || !onOpenAssessment} onClick={() => onOpenAssessment?.(testLevel, unitIndex, {level, module: openedModule ?? 0, unit: unitIndex})}>
                      <span className={`lm-sublesson-status-icon is-${locked ? "locked" : testResult ? "completed" : "ready"}`} aria-hidden="true">{locked ? <LockKeyhole size={17} /> : testResult ? <Check size={18} /> : <Award size={18} />}</span>
                      <span><strong>{t("Test modula", "Modultest")}</strong><small className="lm-sublesson-status-text">{locked ? t("Prvo završi svih 10 lekcija", "Schließe zuerst alle 10 Lektionen ab") : testResult ? `${t("Skor", "Punktzahl")} ${testResult.score}%` : t("25 zadataka", "25 Aufgaben")}</small></span>
                      <span className="lm-sublesson-go" aria-hidden="true"><ArrowRight size={17} /></span>
                    </button>;
                  })()}
                </div>}
              </div>;
            })}
            {level === "A1" && (() => {
              const locked = sublessons.length !== 100 || a12Sublessons.length !== 100 ||
                !sublessons.every(hasCompletedLesson) || !a12Sublessons.every(hasCompletedLesson);
              const savedResult = assessmentResults[a1FinalAssessmentId];
              const result = savedResult && savedResult.score >= PASSING_SCORE ? savedResult : undefined;
              return <div className="lm-sublesson-list lm-final-assessment">
                <button type="button" className="lm-assessment" disabled={locked || !onOpenA1FinalAssessment} onClick={() => onOpenA1FinalAssessment?.({ level, module: openedModule ?? 0, unit: -1 })}>
                  <span className={`lm-sublesson-status-icon is-${locked ? "locked" : result ? "completed" : "ready"}`} aria-hidden="true">{locked ? <LockKeyhole size={17} /> : result ? <Check size={18} /> : <Award size={18} />}</span>
                  <span><strong>{t("Završni A1 test", "A1-Abschlusstest")}</strong><small className="lm-sublesson-status-text">{locked ? t("Završi sve lekcije A1.1 i A1.2", "Schließe alle A1.1- und A1.2-Lektionen ab") : result ? `${t("Skor", "Punktzahl")} ${result.score}%` : t("30 zadataka", "30 Aufgaben")}</small></span>
                  <span className="lm-sublesson-go" aria-hidden="true"><ArrowRight size={17} /></span>
                </button>
              </div>;
            })()}
            {treeLessons.length>100 && <div className="lm-sublesson-list" style={{marginTop:18}}>
              {treeLessons.slice(100).map(item=>{
                const locked = isSublessonLocked(item);
                return <button type="button" key={item.id} aria-label={`${item.title}, ${locked ? t("Zaključano", "Gesperrt") : item.status === "started" ? t("U toku", "In Bearbeitung") : hasCompletedLesson(item) ? `${t("Skor", "Punktzahl")} ${item.score ?? 0}%` : t("Sledeća", "Als Nächstes")}`} disabled={locked||!onOpenSublesson} onClick={()=>{if(level) onOpenSublesson?.(item.id,{level,module:openedModule ?? 0,unit:-1})}}>
                  {sublessonContent(item)}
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
