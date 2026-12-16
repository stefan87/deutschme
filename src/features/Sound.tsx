import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "./icons";
import { media } from "../data/content";
import { speechTexts } from "../data/speech";
import type { Lang } from "../core/types";
import { choose } from "../core/i18n";

type Props = {
  clip?: string;
  src?: string;
  text?: string;
  label?: string;
  className?: string;
  lang: Lang;
};

export default function Sound({ clip, src, text, label, className = "", lang }: Props) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const fallbackAttempted = useRef(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [playback, setPlayback] = useState<"idle" | "playing" | "paused">("idle");
  const [source, setSource] = useState<"audio" | "speech" | null>(null);
  const [error, setError] = useState("");
  const speechText = text || (clip ? speechTexts[clip] : "");
  const audioSrc = src || (clip ? media(clip) : undefined);
  const t = (sr: string, de: string) => choose(lang, sr, de);
  const title = label || t("Slušaj nemački", "Deutsch anhören");

  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    const refresh = () => setVoices(window.speechSynthesis.getVoices().filter(v =>
      v.lang.toLowerCase().startsWith("de")
    ));
    refresh();
    window.speechSynthesis.addEventListener("voiceschanged", refresh);
    return () => window.speechSynthesis.removeEventListener("voiceschanged", refresh);
  }, []);

  useEffect(() => {
    setPlayback("idle");
    setSource(null);
    setError("");
    return () => {
      audioRef.current?.pause();
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      utteranceRef.current = null;
    };
  }, [clip, src, text]);

  function speakText() {
    if (!speechText || !("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
      setPlayback("idle");
      setSource(null);
      setError(t("Audio nije dostupan.", "Audio ist nicht verfügbar."));
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(speechText);
    utteranceRef.current = utterance;
    utterance.lang = "de-DE";
    const voice = voices.find(v => /natural|neural|premium|enhanced/i.test(v.name)) || voices[0];
    if (voice) utterance.voice = voice;
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.onstart = () => {
      if (utteranceRef.current !== utterance) return;
      setSource("speech");
      setPlayback("playing");
      setError("");
    };
    utterance.onpause = () => {
      if (utteranceRef.current === utterance) setPlayback("paused");
    };
    utterance.onresume = () => {
      if (utteranceRef.current === utterance) setPlayback("playing");
    };
    utterance.onend = () => {
      if (utteranceRef.current !== utterance) return;
      setPlayback("idle");
      setSource(null);
    };
    utterance.onerror = event => {
      if (utteranceRef.current !== utterance) return;
      setPlayback("idle");
      setSource(null);
      if (event.error !== "canceled" && event.error !== "interrupted") {
        setError(t("Reprodukcija nije uspela. Pokušaj ponovo.", "Wiedergabe fehlgeschlagen. Bitte erneut versuchen."));
      }
    };
    window.speechSynthesis.speak(utterance);
  }

  async function play(restart = false) {
    setError("");
    if (restart) {
      fallbackAttempted.current = false;
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      audioRef.current?.pause();
      if (audioRef.current) audioRef.current.currentTime = 0;
      utteranceRef.current = null;
    }
    if (audioSrc && audioRef.current) {
      try {
        await audioRef.current.play();
        setSource("audio");
        return;
      } catch {
        if (speechText && !fallbackAttempted.current) {
          fallbackAttempted.current = true;
          speakText();
          return;
        }
        setPlayback("idle");
        setSource(null);
        setError(t("Audio nije dostupan.", "Audio ist nicht verfügbar."));
        return;
      }
    }
    speakText();
  }

  async function togglePlayback() {
    if (source === "audio" && audioRef.current) {
      if (audioRef.current.paused) {
        try {
          await audioRef.current.play();
        } catch {
          setPlayback("idle");
          setSource(null);
          setError(t("Audio nije dostupan.", "Audio ist nicht verfügbar."));
        }
      } else {
        audioRef.current.pause();
      }
      return;
    }
    if (source === "speech" && "speechSynthesis" in window) {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      } else if (window.speechSynthesis.speaking) {
        window.speechSynthesis.pause();
      } else {
        await play(true);
      }
      return;
    }
    await play(true);
  }

  return (
    <div className={`sound dm-neon-sound dm-standard-audio-player ${className} ${playback === "playing" ? "is-playing" : ""}`}>
      <div className="dm-neon-audio-player">
        <div className="dm-neon-wave" aria-hidden="true">
          {[0, 1, 2, 3, 4].map(i => <span key={i} />)}
        </div>
        <div className="dm-audio-controls">
          <button
            type="button"
            className="secondary dm-neon-play"
            onClick={() => void togglePlayback()}
            aria-label={playback === "playing"
              ? t("Pauziraj reprodukciju", "Wiedergabe pausieren")
              : playback === "paused"
                ? t("Nastavi reprodukciju", "Wiedergabe fortsetzen")
                : title}
          >
            {playback === "playing" ? <Pause size={24} aria-hidden="true" /> : <Play size={24} aria-hidden="true" />}
          </button>
          <button
            type="button"
            className="secondary dm-neon-replay"
            onClick={() => void play(true)}
            aria-label={t("Ponovi od početka", "Von Anfang an wiederholen")}
            title={t("Ponovi od početka", "Von Anfang an wiederholen")}
          >
            <RotateCcw size={20} aria-hidden="true" />
          </button>
        </div>
        <div className="dm-neon-wave" aria-hidden="true">
          {[0, 1, 2, 3, 4].map(i => <span key={i} />)}
        </div>
      </div>
      <span className="dm-neon-sound-label">
        {playback === "playing"
          ? t("Reprodukcija u toku", "Wiedergabe läuft")
          : playback === "paused"
            ? t("Pauzirano", "Pausiert")
            : title}
      </span>
      {audioSrc && (
        <audio
          ref={audioRef}
          src={audioSrc}
          preload="none"
          onPlay={() => { setSource("audio"); setPlayback("playing"); setError(""); }}
          onPause={() => {
            if (audioRef.current && !audioRef.current.ended && audioRef.current.currentTime > 0) setPlayback("paused");
          }}
          onEnded={() => { setPlayback("idle"); setSource(null); }}
          onError={() => {
            if (speechText) {
              if (!fallbackAttempted.current) {
                fallbackAttempted.current = true;
                speakText();
              }
              return;
            }
            setPlayback("idle");
            setSource(null);
            setError(t("Audio nije dostupan.", "Audio ist nicht verfügbar."));
          }}
          aria-hidden="true"
          style={{ display: "none" }}
        />
      )}
      {error && <small role="alert">{error}</small>}
    </div>
  );
}
