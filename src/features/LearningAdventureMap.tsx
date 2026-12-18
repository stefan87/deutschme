import { useEffect, useRef, useState } from "react";
import { Check, LockKeyhole, Play, Trophy, X } from "./icons";
import { PASSING_SCORE } from "../core/engine";
import { choose } from "../core/i18n";
import type { Lang } from "../core/types";
import "./LearningAdventureMap.css";

export const WORLD_IDS = ["A1.1", "A1.2", "A2.1", "A2.2", "B1", "B2"] as const;
export type WorldId = typeof WORLD_IDS[number];
export type MapLesson = {
  id: string;
  title: string;
  description: string;
  score?: number;
  date?: string;
  unlocked: boolean;
};
type Props = {
  world: WorldId | null;
  onWorldChange: (world: WorldId | null) => void;
  lessonsByWorld: Partial<Record<WorldId, readonly MapLesson[]>>;
  activeLessonId?: string;
  onOpenLesson: (id: string) => void;
  onClose: () => void;
  lang?: Lang;
  german?: boolean;
  carrotsTotal?: number; // existing Study.xp, optional; never fabricate points
  onHome?: () => void;
};
const worlds = [
  { id: "A1.1", sr: "Zelena šuma", de: "Grüner Wald", art: "forest", x: 17, y: 72 },
  { id: "A1.2", sr: "Vodopadi i mostovi", de: "Wasserfälle & Brücken", art: "falls", x: 50, y: 72 },
  { id: "A2.1", sr: "Planinska oblast", de: "Bergwelt", art: "mountain", x: 83, y: 72 },
  { id: "A2.2", sr: "Snežno kraljevstvo", de: "Schneekönigreich", art: "snow", x: 83, y: 28 },
  { id: "B1", sr: "Čarobni zamak", de: "Zauberschloss", art: "castle", x: 50, y: 28 },
  { id: "B2", sr: "Kraljevstvo znanja", de: "Königreich des Wissens", art: "kingdom", x: 17, y: 28 },
] as const;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const passed = (x: MapLesson) => typeof x.score === "number" && x.score >= PASSING_SCORE;
const asset = (name: string) => `${import.meta.env.BASE_URL}${name}`;
const chapters = (n: number) => Math.max(1, Math.ceil(n / 12));
function sectionOf(i: number, length: number) { return Math.min(chapters(length) - 1, Math.floor(i * chapters(length) / Math.max(1, length))); }
type Point = { x: number; y: number };
const CHECKPOINTS: Point[] = [
  { x: 10, y: 80 }, { x: 27, y: 66 }, { x: 45, y: 76 }, { x: 65, y: 63 },
  { x: 86, y: 72 }, { x: 77, y: 46 }, { x: 56, y: 53 }, { x: 37, y: 42 },
  { x: 15, y: 50 }, { x: 19, y: 23 }, { x: 42, y: 28 }, { x: 67, y: 19 },
];
function curve(points: Point[]) {
  return points.map((p, i) => {
    if (!i) return `M ${p.x * 10} ${p.y * 10}`;
    const prev = points[i - 1];
    const mx = (prev.x + p.x) * 5;
    return `C ${mx} ${prev.y * 10}, ${mx} ${p.y * 10}, ${p.x * 10} ${p.y * 10}`;
  }).join(" ");
}
function GlowingTrail({ points, complete }: { points: Point[]; complete: number }) {
  const d = curve(points);
  return <svg className="dm70-trail" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
    <path className="dm70-trail-base" d={d} />
    <path className="dm70-trail-dashes" d={d} />
    {complete > 0 && <path className="dm70-trail-done" d={d} pathLength={100} strokeDasharray={`${100 * complete / Math.max(1, points.length - 1)} 100`} />}
  </svg>;
}
function Checkpoint({ lesson, index, point, isCurrent, onSelect, lang }: {
  lesson: MapLesson; index: number; point: Point; isCurrent: boolean; onSelect: () => void; lang: Lang;
}) {
  const finished = passed(lesson);
  const t = (sr: string, de: string) => choose(lang, sr, de);
  const status = !lesson.unlocked ? t("Zaključano", "Gesperrt") : finished ? t("Završeno", "Abgeschlossen") : isCurrent ? t("Trenutna", "Aktuell") : t("Dostupno", "Verfügbar");
  return <button type="button" className={`dm70-checkpoint ${finished ? "is-done" : isCurrent ? "is-current" : lesson.unlocked ? "is-open" : "is-locked"}`}
    style={{ left: `${point.x}%`, top: `${point.y}%` }} onClick={onSelect}
    aria-label={`${index + 1}. ${lesson.title}, ${status}${lesson.score !== undefined ? `, ${lesson.score}%` : ""}`} aria-current={isCurrent ? "step" : undefined}>
    <span className="dm70-platform" aria-hidden="true">
      <span className="dm70-platform-inner">{!lesson.unlocked ? <LockKeyhole size={20} /> : finished ? <Check size={26} /> : isCurrent ? <Play size={22} /> : index + 1}</span>
    </span>
    <span className="dm70-stars" aria-hidden="true">{finished ? "★★★" : "✦ ✦ ✦"}</span>
    <span className="dm70-node-title">{index + 1}. {lesson.title}</span>
    <span className="dm70-node-score">{lesson.score !== undefined ? `${lesson.score}%` : status}</span>
  </button>;
}
export default function LearningAdventureMap({ world, onWorldChange, lessonsByWorld, activeLessonId, onOpenLesson, onClose, lang: providedLang, german = false, carrotsTotal, onHome }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const selectedButton = useRef<HTMLElement | null>(null);
  const popClose = useRef<HTMLButtonElement>(null);
  const pointerMap = useRef(new Map<number, { x: number; y: number }>());
  const previousPinch = useRef<number | null>(null);
  const dragged = useRef(false);
  const [chapter, setChapter] = useState<number | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [mobile, setMobile] = useState(() => window.matchMedia("(max-width:700px)").matches);
  const lang = providedLang ?? (german ? "de" : "sr");
  const t = (sr: string, de: string) => choose(lang, sr, de);
  const area = worlds.find(x => x.id === world);
  const all = world ? lessonsByWorld[world] ?? [] : [];
  const completed = all.filter(passed).length;
  const percent = all.length ? Math.round(completed * 100 / all.length) : 0;
  const current = all.find(x => x.id === activeLessonId && x.unlocked && !passed(x)) ?? all.find(x => x.unlocked && !passed(x));
  const sectionCount = chapters(all.length);
  const currentChapter = current ? sectionOf(all.indexOf(current), all.length) : completed === all.length && completed ? sectionCount - 1 : 0;
  const section = chapter ?? currentChapter;
  const first = Math.ceil(section * all.length / sectionCount);
  const visible = all.slice(first, Math.ceil((section + 1) * all.length / sectionCount));
  const points = CHECKPOINTS.slice(0, visible.length);
  const currentPoint = points[visible.findIndex(x => x.id === current?.id)];
  const selectedLesson = all.find(x => x.id === selected);
  const currentWorld = worlds.find(w => (lessonsByWorld[w.id] ?? []).some(x => x.id === activeLessonId && x.unlocked && !passed(x)))
    ?? worlds.find(w => (lessonsByWorld[w.id] ?? []).some(x => x.unlocked && !passed(x)));
  const goal = { x: 86, y: 11 };
  const stageImage = area ? area.id === "A1.1" ? "deutschly-forest-world-69.webp" : `deutschly-world-${area.art}.jpg` : "";
  const carrotText = carrotsTotal === undefined ? "—" : `${carrotsTotal}`;
  const status = (x: MapLesson) => !x.unlocked ? t("Zaključano", "Gesperrt") : passed(x) ? t("Završeno", "Abgeschlossen") : x.id === current?.id ? t("Trenutna lekcija", "Aktuelle Lektion") : t("Dostupno", "Verfügbar");
  useEffect(() => {
    const el = dialogRef.current;
    lastFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    if (el && !el.open) el.showModal();
    const mq = window.matchMedia("(max-width:700px)");
    const update = () => { setMobile(mq.matches); setZoom(1); setPan({ x: 0, y: 0 }); };
    mq.addEventListener("change", update);
    return () => { mq.removeEventListener("change", update); el?.close(); document.documentElement.style.overflow = previous; lastFocus.current?.focus(); };
  }, []);
  useEffect(() => { if (selected) popClose.current?.focus(); }, [selected]);
  function closePopup() { setSelected(null); selectedButton.current?.focus(); }
  function switchWorld(next: WorldId | null) { setSelected(null); setChapter(null); setZoom(1); setPan({x:0,y:0}); onWorldChange(next); }
  function reset() { setSelected(null); setChapter(null); setZoom(1); setPan({x:0,y:0}); }
  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (!mobile) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pointerMap.current.set(e.pointerId, { x:e.clientX, y:e.clientY }); dragged.current = false;
  }
  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!mobile || !pointerMap.current.has(e.pointerId)) return;
    const old = pointerMap.current.get(e.pointerId)!;
    pointerMap.current.set(e.pointerId, {x:e.clientX,y:e.clientY});
    const dx=e.clientX-old.x,dy=e.clientY-old.y;
    if(Math.abs(dx)+Math.abs(dy)>2)dragged.current=true;
    const p=[...pointerMap.current.values()];
    if(p.length===2){const distance=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);
      if(previousPinch.current!==null) setZoom(z=>clamp(z*distance/previousPinch.current!,1,2.5));
      previousPinch.current=distance;
    } else if(p.length===1){setPan(pos=>({x:clamp(pos.x+dx,-360,360),y:clamp(pos.y+dy,-360,360)}));}
  }
  function onPointerEnd(e: React.PointerEvent<HTMLDivElement>) {pointerMap.current.delete(e.pointerId);previousPinch.current=null;}
  const rewardRemaining = all.length - completed;
  return <dialog ref={dialogRef} className="dm70-dialog" aria-labelledby="dm70-title" onCancel={e => {
    e.preventDefault(); if(selected)closePopup(); else if(world)switchWorld(null); else onClose();
  }}>
    <header className="dm70-header">
      <button type="button" className="dm70-back" onClick={() => world ? switchWorld(null) : onClose()} aria-label={world ? t("Nazad na glavnu mapu","Zur Weltkarte") : t("Zatvori","Schließen")}>←</button>
      <div className="dm70-heading"><span>DEUTSCHLY</span><h1 id="dm70-title">{t("Tvoj svet učenja","Deine Lernwelt")}</h1></div>
      <div className="dm70-header-actions"><strong>{world ?? "A1–B2"} {area ? t(area.sr,area.de) : ""}</strong>{onHome && <button type="button" onClick={onHome}>{t("Početna","Start")}</button>}</div>
    </header>
    {area && <section className="dm70-summary" aria-label={t("Napredak sveta","Weltfortschritt")}>
      <div className="dm70-summary-icon" aria-hidden="true">🌲</div>
      <div className="dm70-summary-main"><h2>{area.id} · {t(area.sr,area.de)}</h2><p>{area.id === "A1.1" ? t("Savladaj osnove nemačkog kroz avanturu u šumi!","Lerne die Grundlagen mit einem Abenteuer im Wald!") : t("Nastavi svoju avanturu učenja nemačkog.","Setze dein Deutsch-Abenteuer fort.")}</p>
        <div className="dm70-progress"><span style={{width:`${percent}%`}} /></div>
      </div>
      <div className="dm70-summary-values"><strong>{percent}%</strong><small>{completed}/{all.length} {t("lekcija","Lektionen")}</small><small>🥕 {carrotText}</small></div>
    </section>}
    <div className="dm70-map-viewport" onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerEnd} onPointerCancel={onPointerEnd}>
      <div className="dm70-map-canvas" style={{transform:`translate(${pan.x}px,${pan.y}px) scale(${zoom})`}}>
        {stageImage && <div className="dm70-scenery" style={{backgroundImage:`linear-gradient(180deg,#0411271a,#04112755),url(${asset(stageImage)})`}} aria-hidden="true" />}
        {!area ? <>
          <GlowingTrail points={worlds.map(w=>({x:w.x,y:w.y}))} complete={0}/>
          {worlds.map(w=>{const items=lessonsByWorld[w.id]??[];const available=items.some(x=>x.unlocked);
            return <button type="button" key={w.id} className={`dm70-world-portal ${currentWorld?.id===w.id?"is-current":""}`} disabled={!available}
              style={{left:`${w.x}%`,top:`${w.y}%`,backgroundImage:`linear-gradient(180deg,#051b2a44,#06142edb),url(${asset(`deutschly-world-${w.art}.jpg`)})`}}
              onClick={()=>{ if (!dragged.current) switchWorld(w.id); }} aria-label={`${w.id} ${t(w.sr,w.de)}${!available?" · "+t("Zaključano","Gesperrt"):""}`}>
              <strong>{available?w.id:<><LockKeyhole size={15}/> {w.id}</>}</strong><span>{t(w.sr,w.de)}</span><small>{items.length?`${Math.round(100*items.filter(passed).length/items.length)}%`:t("U pripremi","In Vorbereitung")}</small>
            </button>;
          })}
        </> : <>
          <GlowingTrail points={section===sectionCount-1?[...points,goal]:points} complete={visible.filter(passed).length}/>
          {visible.map((lesson,i)=><Checkpoint key={lesson.id} lesson={lesson} index={first+i} point={points[i]} isCurrent={lesson.id===current?.id}
            onSelect={() => { if (dragged.current) return; selectedButton.current = document.activeElement as HTMLElement; setSelected(lesson.id); }} lang={lang} />)}
          {currentPoint && <div className="dm70-rabbit-position" style={{left:`${currentPoint.x}%`,top:`${currentPoint.y}%`}}>
            <img src={asset("deutschly-map-rabbit.webp")} alt=""/><span>{t("Odlično! Nastavi dalje!","Super! Weiter so!")}</span>
          </div>}
          {section===sectionCount-1 && !!all.length && <div className={`dm70-treasure ${completed===all.length?"is-unlocked":""}`} style={{left:`${goal.x}%`,top:`${goal.y}%`}} aria-label={t("Završni izazov","Abschlussaufgabe")}><Trophy size={32}/><span>{t("Završni izazov","Finale")}</span></div>}
        </>}
      </div>
    </div>
    {area && <footer className="dm70-footer">
      <div className="dm70-footer-stat"><strong>🥕 {carrotText}</strong><small>{t("Ukupno šargarepica","Karotten gesamt")}</small></div>
      <div className="dm70-footer-controls"><button type="button" disabled={section===0} onClick={()=>{setChapter(section-1);setSelected(null);}}>‹</button><span>{t("Deonica","Abschnitt")} {section+1}/{sectionCount}</span><button type="button" disabled={section===sectionCount-1} onClick={()=>{setChapter(section+1);setSelected(null);}}>›</button></div>
      <div className="dm70-footer-stat"><strong>{completed}/{all.length}</strong><small>{t("Završene lekcije","Fertige Lektionen")}</small></div>
      <button type="button" className="dm70-footer-return" onClick={()=>switchWorld(null)}>{t("← Glavna mapa","← Weltkarte")}</button>
      <div className="dm70-footer-stat"><strong>{rewardRemaining}</strong><small>{t("Do završnog cilja","Bis zum Ziel")}</small></div>
    </footer>}
    {area && mobile && <div className="dm70-zoom"><button type="button" onClick={()=>setZoom(z=>clamp(z+.2,1,2.5))}>+</button><button type="button" onClick={reset}>{t("Reset","Reset")}</button><button type="button" onClick={()=>setZoom(z=>clamp(z-.2,1,2.5))}>−</button></div>}
    {selectedLesson && <section className="dm70-popup" aria-labelledby="dm70-lesson-title">
      <button ref={popClose} className="dm70-popup-close" type="button" onClick={closePopup} aria-label={t("Zatvori detalje","Details schließen")}><X size={19}/></button>
      <span>{status(selectedLesson)}</span><h2 id="dm70-lesson-title">{selectedLesson.title}</h2><p>{selectedLesson.description}</p>
      <p>{t("Najbolji rezultat","Bestes Ergebnis")}: <strong>{selectedLesson.score===undefined?t("Nema rezultata","Kein Ergebnis"):`${selectedLesson.score}%`}</strong></p>
      {selectedLesson.unlocked ? <button type="button" className="dm70-popup-action" onClick={()=>onOpenLesson(selectedLesson.id)}>{passed(selectedLesson)?t("Ponovi lekciju","Lektion wiederholen"):t("Započni lekciju","Lektion starten")}</button>
        : <p>{t("Lekcija je zaključana. Ispuni prethodni uslov.","Lektion gesperrt. Erfülle die Voraussetzung.")}</p>}
    </section>}
  </dialog>;
}
