import { useEffect, useRef } from "react";
import { X } from "./icons";

type Props = {
  levels: readonly string[];
  currentLevel: string;
  getProgress: (level: string) => number;
  onClose: () => void;
  onChooseLevel: (level: string) => void;
  german?: boolean;
};

export default function LearningAdventureMap({ levels, currentLevel, getProgress, onClose, onChooseLevel, german = false }: Props) {
  const currentRef = useRef<HTMLButtonElement>(null);
  const activeIndex = Math.max(0, levels.indexOf(currentLevel));
  useEffect(() => {
    currentRef.current?.scrollIntoView({ block: "center", behavior: "instant" });
  }, [currentLevel]);
  useEffect(() => {
    function onKey(e: KeyboardEvent) { if (e.key === "Escape") onClose(); }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="dm-adventure-overlay" role="dialog" aria-modal="true" aria-label={german ? "Deine Lernkarte" : "Tvoja mapa učenja"}>
      <header className="dm-adventure-head">
        <button type="button" onClick={onClose} aria-label={german ? "Schließen" : "Zatvori mapu"}><X size={22} /></button>
        <strong>{german ? "Dein Lernweg" : "Tvoja mapa učenja"}</strong>
        <span>{currentLevel}</span>
      </header>
      <div className="dm-adventure-scroll">
        <div className="dm-adventure-scene" style={{ backgroundImage: `url(${import.meta.env.BASE_URL}deutschly-learning-adventure-map.png)` }}>
          {levels.map((l, i) => {
            // Image path goes from bottom to top. Keep six or more stops spaced along it.
            const y = 91 - (i * 79 / Math.max(1, levels.length - 1));
            const x = [54, 37, 68, 65, 43, 74, 66, 78][i % 8];
            const percent = Math.max(0, Math.min(100, getProgress(l)));
            const isCurrent = i === activeIndex;
            const isComplete = percent === 100;
            const isFuture = i > activeIndex;
            return (
              <button
                key={l}
                type="button"
                ref={isCurrent ? currentRef : undefined}
                className={`dm-adventure-stop ${isCurrent ? "current" : isComplete ? "complete" : "future"}`}
                style={{ left: `${x}%`, top: `${y}%` }}
                onClick={() => { if (!isFuture) onChooseLevel(l); }}
                disabled={isFuture}
                aria-label={`${l}, ${percent}%${isCurrent ? (german ? ", aktueller Abschnitt" : ", trenutni nivo") : ""}`}
              >
                {isCurrent && <img className="dm-adventure-rabbit" src={`${import.meta.env.BASE_URL}deutschly-map-rabbit.png`} alt="" />}
                <span className="dm-adventure-badge">{isComplete ? "✓ " : isFuture ? "🔒 " : ""}{l}</span>
                {isCurrent && <small>{german ? "DU BIST HIER" : "TI SI OVDE"}</small>}
              </button>
            );
          })}
          <div className="dm-adventure-finish" aria-hidden="true">🏆</div>
        </div>
      </div>
    </div>
  );
}
