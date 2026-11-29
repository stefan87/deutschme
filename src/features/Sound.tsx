import { useEffect, useRef, useState } from "react";
import { Volume2 } from "./icons";
import { media } from "../data/content";
import { speechTexts } from "../data/speech";
import type { Lang } from "../core/types";
import { choose } from "../core/i18n";

export default function Sound({ clip, lang }: { clip: string; lang: Lang }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [speaking, setSpeaking] = useState(false);
  const [error, setError] = useState("");
  const text = speechTexts[clip];
  const t = (sr: string, de: string) => choose(lang, sr, de);

  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    const refresh = () => setVoices(window.speechSynthesis.getVoices().filter(v =>
      v.lang.toLowerCase().startsWith("de")
    ));
    refresh();
    window.speechSynthesis.addEventListener("voiceschanged", refresh);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", refresh);
      window.speechSynthesis.cancel();
    };
  }, []);

  useEffect(() => {
    setSpeaking(false);
    setError("");
    return () => {
      audioRef.current?.pause();
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      utteranceRef.current = null;
    };
  }, [clip]);

  async function playMp3() {
    const audio = audioRef.current;
    if (!audio) {
      setSpeaking(false);
      setError(t("Audio nije dostupan.", "Audio ist nicht verfügbar."));
      return;
    }
    try {
      audio.pause();
      audio.currentTime = 0;
      await audio.play();
      setError("");
    } catch {
      setSpeaking(false);
      setError(t("Audio nije dostupan.", "Audio ist nicht verfügbar."));
    }
  }

  function speak() {
    setError("");
    setSpeaking(false);
    audioRef.current?.pause();
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    if (!("speechSynthesis" in window) || !text || voices.length === 0) {
      void playMp3();
      return;
    }
    const voice = voices.find(v => /natural|neural|premium|enhanced/i.test(v.name)) || voices[0];
    const utterance = new SpeechSynthesisUtterance(text);
    utteranceRef.current = utterance;
    utterance.lang = "de-DE";
    utterance.voice = voice;
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => {
      if (utteranceRef.current === utterance) setSpeaking(false);
    };
    utterance.onerror = event => {
      if (utteranceRef.current !== utterance) return;
      setSpeaking(false);
      if (event.error !== "canceled" && event.error !== "interrupted") {
        void playMp3();
      }
    };
    window.speechSynthesis.speak(utterance);
  }

  return (
    <div className="sound dm-neon-sound">
      <div className={`dm-neon-audio-player ${speaking ? "is-playing" : ""}`}>
        <div className="dm-neon-wave" aria-hidden="true">
          {[0, 1, 2, 3, 4].map(i => <span key={i} />)}
        </div>
        <button type="button" className="secondary dm-neon-play" onClick={speak}
          aria-label={speaking ? t("Ponovi izgovor", "Erneut abspielen") : t("Slušaj nemački", "Deutsch anhören")}>
          <Volume2 size={27} aria-hidden="true" />
        </button>
        <div className="dm-neon-wave" aria-hidden="true">
          {[0, 1, 2, 3, 4].map(i => <span key={i} />)}
        </div>
      </div>
      <span className="dm-neon-sound-label">
        {speaking ? t("Reprodukcija u toku", "Wiedergabe läuft") : t("Slušaj nemački", "Deutsch anhören")}
      </span>
      <audio ref={audioRef} src={media(clip)} preload="none"
        onPlay={() => setSpeaking(true)}
        onPause={() => setSpeaking(false)}
        onEnded={() => setSpeaking(false)}
        onError={() => {
          setSpeaking(false);
          setError(t("Audio nije dostupan.", "Audio ist nicht verfügbar."));
        }}
        aria-hidden="true" style={{ display: "none" }} />
      {error && <small role="alert">{error}</small>}
    </div>
  );
}
