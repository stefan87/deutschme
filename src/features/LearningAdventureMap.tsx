import { useEffect, useMemo, useRef, useState } from "react";
import { X } from "./icons";
import "./LearningAdventureMap.css";

type Lesson = { id: string; title: string; completed: boolean; unlocked: boolean; progress?: number };
type Props = {
  levels: readonly string[];
  currentLevel: string;
  getProgress: (level: string) => number;
  onClose: () => void;
  onChooseLevel: (level: string) => void;
  lessonsByArea?: Partial<Record<string, Lesson[]>>;
  onOpenLesson?: (lessonId: string) => void;
  german?: boolean;
};
const AREAS = [
  { id: "A1.1", title: "Zelena šuma", de: "Grüner Wald", icon: "🌲", x: 17, y: 72, art: "forest" },
  { id: "A1.2", title: "Vodopadi i mostovi", de: "Wasserfälle & Brücken", icon: "🌊", x: 49, y: 72, art: "falls" },
  { id: "A2.1", title: "Planinska oblast", de: "Bergwelt", icon: "🏔️", x: 81, y: 72, art: "mountain" },
  { id: "A2.2", title: "Snežno kraljevstvo", de: "Schneekönigreich", icon: "❄️", x: 81, y: 28, art: "snow" },
  { id: "B1", title: "Čarobni zamak", de: "Zauberschloss", icon: "🏰", x: 49, y: 28, art: "castle" },
  { id: "B2", title: "Kraljevstvo znanja", de: "Königreich des Wissens", icon: "🏆", x: 17, y: 28, art: "kingdom" },
] as const;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export default function LearningAdventureMap({ levels, currentLevel, getProgress, onClose, onChooseLevel, lessonsByArea = {}, onOpenLesson, german = false }: Props) {
  const [selected, setSelected] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(() => window.matchMedia("(max-width: 700px)").matches);
  const viewport = useRef<HTMLDivElement>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const lastDistance = useRef<number | null>(null);
  const moved = useRef(false);
  const currentIndex = Math.max(0, AREAS.findIndex(a => a.id === currentLevel || (a.id === "B1" && currentLevel.startsWith("B1")) || (a.id === "B2" && currentLevel.startsWith("B2"))));
  const areaStatus = useMemo(() => AREAS.map((area, index) => {
    const matching = levels.filter(l => l === area.id || ((area.id === "B1" || area.id === "B2") && l.startsWith(area.id)));
    const progress = matching.length ? matching.reduce((sum, l) => sum + clamp(Number(getProgress(l)) || 0, 0, 100), 0) / matching.length : 0;
    return { ...area, progress: Math.round(progress), available: matching.length > 0, locked: index > currentIndex, current: index === currentIndex };
  }), [levels, getProgress, currentIndex]);
  const selectedArea = areaStatus.find(a => a.id === selected);
  const lessons = selected ? lessonsByArea[selected] : undefined;

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onEscape = (event: KeyboardEvent) => { if (event.key === "Escape") selected ? setSelected(null) : onClose(); };
    const media = window.matchMedia("(max-width: 700px)");
    const onMedia = () => { setIsMobile(media.matches); setZoom(1); setOffset({ x: 0, y: 0 }); };
    media.addEventListener("change", onMedia);
    document.addEventListener("keydown", onEscape);
    return () => { document.body.style.overflow = previous; document.removeEventListener("keydown", onEscape); media.removeEventListener("change", onMedia); };
  }, [onClose, selected]);

  const reset = () => { setZoom(1); setOffset({ x: 0, y: 0 }); setSelected(null); };
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isMobile) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    moved.current = false;
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isMobile || !pointers.current.has(e.pointerId)) return;
    const old = pointers.current.get(e.pointerId)!;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (Math.abs(e.clientX - old.x) + Math.abs(e.clientY - old.y) > 3) moved.current = true;
    const pts = [...pointers.current.values()];
    if (pts.length === 2) {
      const distance = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      if (lastDistance.current !== null) setZoom(z => clamp(z * distance / lastDistance.current!, 1, 2.5));
      lastDistance.current = distance;
    } else if (pts.length === 1) {
      setOffset(p => ({ x: clamp(p.x + e.clientX - old.x, -400, 400), y: clamp(p.y + e.clientY - old.y, -400, 400) }));
    }
  };
  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    pointers.current.delete(e.pointerId);
    lastDistance.current = null;
  };
  const selectArea = (id: string) => { if (!moved.current) setSelected(id); };

  return <div className="dm-world-overlay" role="dialog" aria-modal="true" aria-label={german ? "Interaktive Lernkarte" : "Interaktivna mapa učenja"}>
    <header className="dm-world-header">
      <button type="button" onClick={onClose} aria-label={german ? "Schließen" : "Zatvori"}><X size={22} /></button>
      <strong>{german ? "Deine Lernwelt" : "Tvoj svet učenja"}</strong>
      <div className="dm-world-tools">
        {isMobile && <><button type="button" onClick={() => setZoom(z => clamp(z - .2, 1, 2.5))} aria-label="Umanji">−</button><button type="button" onClick={() => setZoom(z => clamp(z + .2, 1, 2.5))} aria-label="Uvećaj">+</button></>}
        <button type="button" onClick={reset}>{german ? "Reset" : "Početak"}</button>
      </div>
    </header>
    <div ref={viewport} className="dm-world-viewport" onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}>
      <div className="dm-world-stage" style={{ transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})` }}>
        <div className="dm-world-sky" aria-hidden="true" />
        <svg className="dm-world-path" viewBox="0 0 1000 650" preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id="dm-path-glow"><stop stopColor="#42efff"/><stop offset="1" stopColor="#ffcc65"/></linearGradient></defs>
          <path d="M170 468 C300 520 350 510 490 468 S740 435 810 468 C920 390 880 230 810 182 S590 120 490 182 S280 250 170 182" fill="none" stroke="#003e70" strokeWidth="22" strokeLinecap="round" />
          <path d="M170 468 C300 520 350 510 490 468 S740 435 810 468 C920 390 880 230 810 182 S590 120 490 182 S280 250 170 182" fill="none" stroke="url(#dm-path-glow)" strokeWidth="7" strokeDasharray="13 12" strokeLinecap="round" />
        </svg>
        {areaStatus.map(a => <button key={a.id} type="button" className={`dm-world-zone dm-world-${a.art} ${a.current ? "is-current" : ""} ${a.locked ? "is-locked" : ""}`}
          style={{ left: `${a.x}%`, top: `${a.y}%`, backgroundImage: `url(${import.meta.env.BASE_URL}deutschly-world-${a.art}.jpg)` }} onClick={() => selectArea(a.id)} aria-label={`${a.id}: ${german ? a.de : a.title}, ${a.progress}%`}>
          <span className="dm-world-zone-art" aria-hidden="true">{a.icon}</span>
          {a.current && <img className="dm-world-rabbit" src={`${import.meta.env.BASE_URL}deutschly-map-rabbit.png`} alt="" />}
          <span className="dm-world-zone-name">{a.id}</span>
          <small>{german ? a.de : a.title}</small>
          <span className="dm-world-progress"><span style={{ width: `${a.progress}%` }} /></span>
          <span className="dm-world-percent">{a.progress}% {a.locked ? "🔒" : a.progress === 100 ? "✓" : ""}</span>
        </button>)}
      </div>
    </div>
    {selectedArea && <aside className="dm-world-detail" aria-label={selectedArea.id}>
      <div className="dm-world-detail-title"><strong>{selectedArea.icon} {selectedArea.id}: {german ? selectedArea.de : selectedArea.title}</strong><button type="button" onClick={() => setSelected(null)} aria-label="Zatvori detalje"><X size={18}/></button></div>
      <p>{german ? "Fortschritt" : "Napredak"}: {selectedArea.progress}%</p>
      {lessons?.length ? <div className="dm-world-lessons">{lessons.map((lesson, i) => <button type="button" key={lesson.id} disabled={!lesson.unlocked || !onOpenLesson} onClick={() => onOpenLesson?.(lesson.id)}>
        <span>{lesson.completed ? "✅" : lesson.unlocked ? "🔵" : "🔒"}</span><span>{i + 1}. {lesson.title}</span><small>{lesson.completed ? "100%" : `${clamp(lesson.progress ?? 0, 0, 100)}%`}</small>
      </button>)}</div> : <p className="dm-world-detail-note">{german ? "Die Lektionen werden aus dem Kurs geladen, sobald sie verknüpft sind." : "Lekcije će se prikazati kada povežemo postojeće lekcije kursa sa mapom."}</p>}
      {selectedArea.available && !selectedArea.locked && <button type="button" className="dm-world-open-level" onClick={() => { onChooseLevel(selectedArea.id); onClose(); }}>{german ? "Niveau öffnen" : "Otvori nivo"} →</button>}
      {selectedArea.locked && <p>🔒 {german ? "Noch gesperrt" : "Još zaključano"}</p>}
    </aside>}
  </div>;
}
