import { useState } from "react";
import { choose } from "../core/i18n";
import type { Lang } from "../core/types";
import { Volume2 } from "./icons";

export default function PronounceText({
  text,
  lang = "sr",
  className = "secondary",
}: {
  text: string;
  lang?: Lang;
  className?: string;
}) {
  const [error, setError] = useState("");
  const t = (sr: string, de: string) => choose(lang, sr, de);

  function play() {
    setError("");
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
      setError(t("Izgovor nije podržan na ovom uređaju.", "Die Aussprache wird auf diesem Gerät nicht unterstützt."));
      return;
    }
    const content = text.trim();
    if (!content) {
      setError(t("Nema teksta za izgovor.", "Kein Text zur Aussprache vorhanden."));
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(content);
      utterance.lang = "de-DE";
      utterance.rate = 0.85;
      const voices = window.speechSynthesis.getVoices().filter(
        voice => voice.lang.toLowerCase().startsWith("de"),
      );
      utterance.voice = voices.find(voice =>
        /natural|neural|premium|enhanced/i.test(voice.name),
      ) || voices[0] || null;
      utterance.onerror = event => {
        if (event.error !== "canceled" && event.error !== "interrupted") {
          setError(t("Zvuk trenutno nije dostupan.", "Der Ton ist derzeit nicht verfügbar."));
        }
      };
      window.speechSynthesis.speak(utterance);
    } catch {
      setError(t("Izgovor nije uspeo.", "Die Aussprache ist fehlgeschlagen."));
    }
  }

  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
      <button
        type="button"
        className={className}
        onClick={play}
        aria-label={`${t("Poslušaj nemački izgovor", "Deutsche Aussprache anhören")}: ${text}`}
        title={t("Poslušaj izgovor", "Aussprache anhören")}
        style={{ minWidth: 44, minHeight: 44, padding: 8 }}
      >
        <Volume2 size={18} aria-hidden="true" />
      </button>
      {error && <small role="alert">{error}</small>}
    </span>
  );
}
