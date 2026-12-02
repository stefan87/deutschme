import { useEffect, useRef, useState } from "react";
import { Check, LockKeyhole, Play, Trophy, X } from "./icons";
import "./LearningAdventureMap.css";

export const WORLD_IDS = ["A1.1", "A1.2", "A2.1", "A2.2", "B1", "B2"] as const;
export type WorldId = typeof WORLD_IDS[number];
export type MapLesson = { id: string; title: string; description: string; score?: number; date?: string; unlocked: boolean };
const worlds = [
  { id: WORLD_IDS[0], sr: "Zelena šuma", de: "Grüner Wald", art: "forest", x: 16, y: 73 },
  { id: WORLD_IDS[1], sr: "Vodopadi i mostovi", de: "Wasserfälle und Brücken", art: "falls", x: 50, y: 73 },
  { id: WORLD_IDS[2], sr: "Planinska oblast", de: "Bergwelt", art: "mountain", x: 83, y: 73 },
  { id: WORLD_IDS[3], sr: "Snežno kraljevstvo", de: "Schneekönigreich", art: "snow", x: 83, y: 29 },
  { id: WORLD_IDS[4], sr: "Čarobni zamak", de: "Zauberschloss", art: "castle", x: 50, y: 29 },
  { id: WORLD_IDS[5], sr: "Kraljevstvo znanja", de: "Königreich des Wissens", art: "kingdom", x: 16, y: 29 },
] as const;
const done = (lesson: MapLesson) => (lesson.score ?? 0) >= 80;
const canVisit = (items: readonly MapLesson[]) => items.some(item => item.unlocked);
const asset = (name: string) => `${import.meta.env.BASE_URL}${name}`;
const chapterCount = (length: number) => Math.max(1, Math.ceil(length / 15));
function chapterOf(index: number, length: number) {
  const count = chapterCount(length);
  return Math.min(count - 1, Math.floor(index * count / Math.max(1, length)));
}
type Point = { x: number; y: number };
function route(points: Point[]) {
  return points.map((b, i) => {
    if (!i) return `M ${10*b.x} ${10*b.y}`;
    const a = points[i-1];
    const horizontal = Math.abs(b.x-a.x) > Math.abs(b.y-a.y);
    const midX = 5*(a.x+b.x), midY = 5*(a.y+b.y);
    return horizontal ? `C ${midX} ${10*a.y} ${midX} ${10*b.y} ${10*b.x} ${10*b.y}`
      : `C ${10*a.x} ${midY} ${10*b.x} ${midY} ${10*b.x} ${10*b.y}`;
  }).join(" ");
}
function Trail({ points }: { points: Point[] }) {
  const d = route(points);
  return <svg className="dm69-trail" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
    <path d={d} className="dm69-trail-shadow"/><path d={d} className="dm69-trail-light"/>
  </svg>;
}
function Checkpoint({ lesson, current, point, number, onSelect, label }: {
  lesson: MapLesson; current: boolean; point: Point; number: number; onSelect: () => void; label: string;
}) {
  return <button type="button" className={`dm69-node ${done(lesson) ? "is-done" : current ? "is-current" : lesson.unlocked ? "is-open" : "is-locked"}`}
    style={{left:`${point.x}%`, top:`${point.y}%`}} onClick={onSelect} aria-label={`${number}. ${lesson.title}, ${label}`} aria-current={current ? "step" : undefined}>
    {!lesson.unlocked ? <LockKeyhole size={17} aria-hidden="true"/> : done(lesson) ? <Check size={19} aria-hidden="true"/> : current ? <Play size={16} aria-hidden="true"/> : number}
    {done(lesson) && <small>{lesson.score}%</small>}
  </button>;
}
export default function LearningAdventureMap({ world, onWorldChange, lessonsByWorld, activeLessonId, onOpenLesson, onClose, german = false }: {
  world: WorldId | null; onWorldChange: (world: WorldId | null) => void;
  lessonsByWorld: Partial<Record<WorldId, readonly MapLesson[]>>;
  activeLessonId?: string; onOpenLesson: (id: string) => void; onClose: () => void; german?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const back = useRef<HTMLButtonElement>(null);
  const selectedRef = useRef<HTMLElement | null>(null);
  const cardClose = useRef<HTMLButtonElement>(null);
  const [chapter, setChapter] = useState<number | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const t = (sr: string, de: string) => german ? de : sr;
  const area = worlds.find(item => item.id === world);
  const all = world ? lessonsByWorld[world] ?? [] : [];
  const currentOf = (items: readonly MapLesson[]) => items.find(x => x.id === activeLessonId && x.unlocked && !done(x)) ?? items.find(x => x.unlocked && !done(x));
  const current = currentOf(all);
  const currentWorld = worlds.find(w => (lessonsByWorld[w.id] ?? []).some(x => x.id === activeLessonId && x.unlocked && !done(x)))
    ?? worlds.find(w => currentOf(lessonsByWorld[w.id] ?? []));
  const completed = all.filter(done).length;
  const latest = all.filter(x => done(x) && x.date && Number.isFinite(Date.parse(x.date))).sort((a,b) => Date.parse(b.date!) - Date.parse(a.date!))[0];
  const counts = chapterCount(all.length);
  const defaultChapter = current ? chapterOf(all.indexOf(current), all.length) : completed === all.length && completed ? counts-1 : 0;
  const page = chapter ?? defaultChapter;
  const first = Math.ceil(page * all.length / counts);
  const visible = all.slice(first, Math.ceil((page+1) * all.length / counts));
  const selectedLesson = all.find(x => x.id === selected);
  const points = visible.map((_, i): Point => {
    const row = Math.floor(i / 4), col = i % 4;
    return { x: [14, 38, 62, 86][row % 2 ? 3-col : col], y: 83 - row*19 + (col % 2 ? -2 : 2) };
  });
  const goal = { x: 88, y: 11 };
  const position = points[visible.findIndex(x => x.id === current?.id)];
  const percent = all.length ? Math.floor(completed*100/all.length) : 0;
  const label = (x: MapLesson) => !x.unlocked ? t("Zaključano", "Gesperrt") : done(x) ? t("Završeno", "Abgeschlossen") : x.id === current?.id ? t("Trenutna lekcija", "Aktuelle Lektion") : t("Dostupno", "Verfügbar");
  useEffect(() => {
    const el = dialog.current;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const root = document.documentElement;
    const overflow = root.style.overflow;
    if (el && !el.open) el.showModal();
    root.style.overflow = "hidden";
    return () => { el?.close(); root.style.overflow = overflow; if (previous?.isConnected) previous.focus(); };
  }, []);
  useEffect(() => { back.current?.focus(); }, [world]);
  useEffect(() => { if (selected) cardClose.current?.focus(); }, [selected]);
  function dismissCard() { setSelected(null); selectedRef.current?.focus(); }
  function changeWorld(id: WorldId | null) { setSelected(null); setChapter(null); onWorldChange(id); }
  const art = area?.art === "forest" ? "deutschly-forest-world-69.webp" : area ? `deutschly-world-${area.art}.jpg` : "";
  return <dialog ref={dialog} className="dm69-dialog" aria-labelledby="dm69-title" onCancel={event => {
    event.preventDefault(); if (selected) dismissCard(); else if (world) changeWorld(null); else onClose();
  }}>
    <header className="dm69-header">
      <button ref={back} type="button" onClick={() => world ? changeWorld(null) : onClose()} aria-label={world ? t("Nazad na glavnu mapu", "Zur Weltkarte") : t("Zatvori mapu", "Karte schließen")}>
        {world ? "←" : <X size={21}/>} <span>{world ? t("Svetovi", "Welten") : t("Zatvori", "Schließen")}</span>
      </button>
      <div><small>DEUTSCHLY · {area?.id ?? t("AVANTURA", "ABENTEUER")}</small><h2 id="dm69-title">{area ? t(area.sr, area.de) : t("Tvoj svet učenja", "Deine Lernwelt")}</h2></div>
      {area && <div className="dm69-stats" aria-live="polite"><strong>{percent}%</strong><small>{completed} {t("završeno", "fertig")} · {all.length-completed} {t("preostalo", "übrig")}</small></div>}
    </header>
    <div className="dm69-stage" style={art ? {backgroundImage:`linear-gradient(180deg,#06162e20,#03112680), url(${asset(art)})`} : undefined}>
      {!area ? <>
        <Trail points={worlds.map(w => ({x:w.x,y:w.y}))}/>
        {worlds.map(w => {
          const items = lessonsByWorld[w.id] ?? [];
          const enabled = canVisit(items);
          return <div key={w.id} className="dm69-portal" style={{left:`${w.x}%`,top:`${w.y}%`}}>
            <button type="button" className={currentWorld?.id === w.id ? "is-current" : ""} disabled={!enabled}
              style={{backgroundImage:`linear-gradient(180deg,transparent,#0311269e),url(${asset(`deutschly-world-${w.art}.jpg`)})`}}
              aria-label={`${w.id} ${t(w.sr,w.de)}${!enabled ? ' · '+t('Zaključano', 'Gesperrt') : ''}`} onClick={() => changeWorld(w.id)}>
              {enabled ? w.id : <><LockKeyhole size={14} aria-hidden="true"/>{w.id}</>}
            </button>
            <strong>{t(w.sr,w.de)}</strong><small>{items.length ? `${Math.floor(100*items.filter(done).length/items.length)}%` : t("U pripremi", "In Vorbereitung")}</small>
          </div>;
        })}
      </> : <>
        <Trail points={page === counts-1 ? [...points,goal] : points}/>
        {visible.map((lesson,i) => <Checkpoint key={lesson.id} lesson={lesson} current={lesson.id === current?.id} point={points[i]} number={first+i+1}
          label={label(lesson)} onSelect={() => { selectedRef.current = document.activeElement as HTMLElement; setSelected(lesson.id); }}/>) }
        {position && <img className="dm69-rabbit" src={asset("deutschly-map-rabbit.png")} alt="" style={{left:`${position.x}%`,top:`${position.y}%`}}/>}
        {!!all.length && page === counts-1 && <div className={`dm69-goal ${completed === all.length ? "is-won" : ""}`} style={{left:`${goal.x}%`,top:`${goal.y}%`}}>
          <Trophy size={22} aria-hidden="true"/><span>{completed === all.length ? t("Svet završen", "Welt abgeschlossen") : t("Cilj", "Ziel")}</span>
        </div>}
        {selectedLesson && <section className="dm69-pop" aria-labelledby="dm69-lesson-title">
          <button type="button" ref={cardClose} className="dm69-dismiss" onClick={dismissCard} aria-label={t("Zatvori detalje", "Details schließen")}><X size={18}/></button>
          <small>{label(selectedLesson)}</small><h3 id="dm69-lesson-title">{selectedLesson.title}</h3><p>{selectedLesson.description}</p>
          <p>{t("Najbolji sačuvani rezultat", "Bestes gespeichertes Ergebnis")}: <strong>{selectedLesson.score === undefined ? t("Nema rezultata", "Kein Ergebnis") : `${selectedLesson.score}%`}</strong></p>
          {selectedLesson.unlocked ? <button type="button" className="dm69-start" onClick={() => onOpenLesson(selectedLesson.id)}>{done(selectedLesson) ? t("Ponovi lekciju", "Lektion wiederholen") : t("Započni lekciju", "Lektion starten")}</button>
            : <p>{t("Ispuni postojeći uslov otključavanja da nastaviš.", "Erfülle die Freischaltbedingung, um fortzufahren.")}</p>}
        </section>}
      </>}
    </div>
    {area && <footer className="dm69-footer">
      <div><button type="button" disabled={page === 0} onClick={() => { setSelected(null); setChapter(page-1); }} aria-label={t("Prethodna deonica", "Vorheriger Abschnitt")}>←</button>
        <span>{t("Deonica", "Abschnitt")} {page+1}/{counts}</span>
        <button type="button" disabled={page+1 === counts} onClick={() => { setSelected(null); setChapter(page+1); }} aria-label={t("Sledeća deonica", "Nächster Abschnitt")}>→</button></div>
      <button type="button" onClick={() => { setSelected(null); setChapter(null); }}>{t("Moj položaj", "Meine Position")}</button>
      {(current || latest) && <p>{current && <span>{t("Sledeća", "Als Nächstes")}: {current.title}</span>}{latest && <span>{t("Poslednja završena", "Zuletzt abgeschlossen")}: {latest.title}</span>}</p>}
    </footer>}
  </dialog>;
}
