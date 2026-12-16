import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Mic, Square, ArrowLeft, ArrowRight } from "./icons";
import { choose } from "../core/i18n";
import type { Lang } from "../core/types";
import { scenes } from "../data/scenes";
import { extraSceneDialogues } from "../data/germany-extra-dialogues";
type SpeakingTopic = {
  icon: string;
  sr: string;
  de: string;
  prompts: string[];
};

const topicGroups = [
  { icon: "👋", sr: "Predstavljanje", de: "Vorstellung", sceneIds: [10], extras: ["Guten Tag! Ich heiße Alex und ich wohne in München."] },
  { icon: "☕", sr: "U kafiću", de: "Im Café", sceneIds: [11], extras: ["Die Rechnung, bitte. Vielen Dank!"] },
  { icon: "🛍️", sr: "Kupovina", de: "Einkaufen", sceneIds: [4], extras: ["Ich suche eine Jacke."] },
  { icon: "🧭", sr: "Snalaženje", de: "Orientierung", sceneIds: [12, 13], extras: [] },
  { icon: "💼", sr: "Na poslu", de: "Bei der Arbeit", sceneIds: [2, 3], extras: [] },
  { icon: "🏠", sr: "Svakodnevica", de: "Alltag", sceneIds: [0, 1, 5, 6, 7, 8, 9], extras: [] },
];
const speakingIconFiles = [
  "dm-speaking-predstavljanje.webp",
  "dm-speaking-u-kaficu.webp",
  "dm-speaking-kupovina.webp",
  "dm-speaking-snalazenje.webp",
  "dm-speaking-na-poslu.webp",
  "dm-speaking-svakodnevica.webp",
];
const topics: SpeakingTopic[] = topicGroups.map(group => {
  const sentences: string[] = [...group.extras];
  for (const sceneId of group.sceneIds) {
    const scene = scenes[sceneId];
    if (!scene) continue;
    sentences.push(...scene.slice(2));
    for (const [question, answer] of extraSceneDialogues[sceneId] || []) {
      sentences.push(question, answer);
    }
  }
  return {
    icon: group.icon,
    sr: group.sr,
    de: group.de,
    prompts: [...new Set(sentences.map(s => s.trim()).filter(Boolean))],
  };
});

export default function Speaking({ lang, userId }: { lang: Lang; userId?: string }) {
  const t = (sr: string, de: string) => choose(lang, sr, de);
  const rec = useRef<MediaRecorder | null>(null);
  const stream = useRef<MediaStream | null>(null);
  const alive = useRef(true);
  const timer = useRef<number | undefined>(undefined);
  const url = useRef("");
  const [mode, setMode] = useState<"idle" | "waiting" | "recording">("idle");
  const [audio, setAudio] = useState("");
  const [error, setError] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const speechToken = useRef(0);
  const [topicIndex, setTopicIndex] = useState<number | null>(null);
  const [showAllSpeaking, setShowAllSpeaking] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const topic = topicIndex === null ? null : topics[topicIndex];
  const phrase = topic?.prompts[phraseIndex] || "";
  // Stable per-user keys. Local to this browser, not a cloud sync.
  const storageKey = `deutschme-speaking-mastered-v1:${userId || "guest"}`;
  const [mastered, setMastered] = useState<string[]>([]);
  const [progressError, setProgressError] = useState(false);
  const totalPhrases = new Set(topics.flatMap(item => item.prompts)).size;
  const allPhrases = new Set(topics.flatMap(item => item.prompts));
  const masteredCount = mastered.filter(item => allPhrases.has(item)).length;
  const percent = totalPhrases ? Math.round(masteredCount * 100 / totalPhrases) : 0;
  const masteredCurrent = Boolean(phrase && mastered.includes(phrase));
  useEffect(() => {
    try {
      const parsed: unknown = JSON.parse(localStorage.getItem(storageKey) || "[]");
      setMastered(Array.isArray(parsed) ? [...new Set(parsed.filter((item): item is string => typeof item === "string"))] : []);
      setProgressError(false);
    } catch { setMastered([]); setProgressError(true); }
  }, [storageKey]);
  function markMastered() {
    if (!phrase || masteredCurrent) return;
    const next = [...mastered, phrase];
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setMastered(next);
      setProgressError(false);
    } catch { setProgressError(true); }
  }


  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      window.clearTimeout(timer.current);
      if (rec.current?.state === "recording") rec.current.stop();
      stream.current?.getTracks().forEach(track => track.stop());
      if (url.current) URL.revokeObjectURL(url.current);
    };
  }, []);

    useEffect(() => {
      if (topicIndex === null) return;
      const previousBody = document.body.style.overflow;
      const previousHtml = document.documentElement.style.overflow;
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = previousBody;
        document.documentElement.style.overflow = previousHtml;
        window.speechSynthesis?.cancel();
      };
    }, [topicIndex]);
    function stopSpeech() {
      speechToken.current += 1;
      if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
    function sayPhrase() {
      if (!phrase || typeof window === "undefined" || !("speechSynthesis" in window)) return;
      stopSpeech();
      const token = speechToken.current;
      const utterance = new SpeechSynthesisUtterance(phrase);
      utterance.lang = "de-DE";
      utterance.rate = 0.88;
      utterance.onstart = () => { if (speechToken.current === token) setIsSpeaking(true); };
      const finish = () => { if (speechToken.current === token) setIsSpeaking(false); };
      utterance.onend = finish;
      utterance.onerror = finish;
      window.speechSynthesis.speak(utterance);
    }
    function closePractice() {
      if (mode !== "idle") return;
      stopSpeech();
      clearAudio();
      setTopicIndex(null);
    }
  function clearAudio() {
    if (url.current) URL.revokeObjectURL(url.current);
    url.current = "";
    setAudio("");
    setError(false);
  }
  function openTopic(index: number) {
    if (mode !== "idle") return;
    stopSpeech();
    clearAudio();
    setPhraseIndex(0);
    setTopicIndex(index);
  }
  function changePhrase(next: number) {
    if (!topic || mode !== "idle") return;
    stopSpeech();
    clearAudio();
    setPhraseIndex(Math.max(0, Math.min(next, topic.prompts.length - 1)));
  }
  async function start() {
    if (mode !== "idle") return;
    setError(false);
    clearAudio();
    setMode("waiting");
    try {
      if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
        throw new Error("Recording not supported");
      }
      const mic = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!alive.current) {
        mic.getTracks().forEach(track => track.stop());
        return;
      }
      stream.current = mic;
      const recorder = new MediaRecorder(mic);
      rec.current = recorder;
      const chunks: BlobPart[] = [];
      recorder.ondataavailable = event => { if (event.data.size) chunks.push(event.data); };
      recorder.onstop = () => {
        window.clearTimeout(timer.current);
        mic.getTracks().forEach(track => track.stop());
        stream.current = null;
        if (!alive.current) return;
        if (chunks.length) {
          url.current = URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType }));
          setAudio(url.current);
        }
        setMode("idle");
      };
      recorder.start();
      setMode("recording");
      timer.current = window.setTimeout(() => {
        if (recorder.state === "recording") recorder.stop();
      }, 30000);
    } catch {
      stream.current?.getTracks().forEach(track => track.stop());
      stream.current = null;
      if (alive.current) { setMode("idle"); setError(true); }
    }
  }

    if (topic !== null) {
      return createPortal(
        <section className="dm-speaking-fullscreen" role="dialog" aria-modal="true" aria-label={t("Vežba govora", "Sprechübung")}>
          <div className="dm-speaking-fullscreen-inner">
            <header className="dm-speaking-fullscreen-head">
              <button type="button" className="dm-speaking-close" onClick={closePractice} disabled={mode !== "idle"} aria-label={t("Nazad na situacije", "Zurück zu den Situationen")}><span aria-hidden="true">✕</span></button>
              <div className="dm-speaking-fullscreen-heading"><strong>{t(topic.sr, topic.de)}</strong><small>{phraseIndex + 1} / {topic.prompts.length}</small></div>
            </header>
            <progress className="bar dm-speaking-progress" value={phraseIndex + 1} max={topic.prompts.length} aria-label={t("Napredak vežbe", "Übungsfortschritt")}/>
            <p className="dm-speaking-instruction">{t("Poslušaj zeca, pa ponovi rečenicu:", "Höre dem Hasen zu und sprich nach:")}</p>
            <div className="dm-speaking-rabbit-row">
              <button type="button" className="dm-speaking-rabbit" onClick={sayPhrase} aria-label={t("Zec izgovara rečenicu", "Hase spricht den Satz")}>
                <img src={`${import.meta.env.BASE_URL}deutschly-rabbit.webp`} alt=""/>
              </button>
              <div className="dm-speaking-phrase" lang="de">
                <strong>{phrase}</strong>

              </div>
            </div>
            <button type="button" className={`dm-speaking-play-main ${isSpeaking ? "is-speaking" : ""}`} onClick={() => isSpeaking ? stopSpeech() : sayPhrase()} aria-label={isSpeaking ? t("Zaustavi izgovor", "Aussprache stoppen") : t("Pusti izgovor", "Aussprache abspielen")}>
              <span className="dm-speaking-equalizer" aria-hidden="true">{[0,1,2,3,4].map(n => <i key={n} />)}</span>
              <span className="dm-speaking-play-circle" aria-hidden="true">{isSpeaking ? "■" : "▶"}</span>
              <span className="dm-speaking-equalizer dm-speaking-equalizer-warm" aria-hidden="true">{[0,1,2,3,4].map(n => <i key={n} />)}</span>
            </button>
            <div className="dm-speaking-bottom">
              <div className="dm-speak-pager">
                <button type="button" className="secondary" disabled={phraseIndex === 0 || mode !== "idle"} onClick={() => changePhrase(phraseIndex - 1)}><ArrowLeft size={17}/>{t("Prethodna", "Zurück")}</button>
                <button type="button" className="primary" disabled={mode !== "idle"} onClick={() => phraseIndex === topic.prompts.length - 1 ? closePractice() : changePhrase(phraseIndex + 1)}>{phraseIndex === topic.prompts.length - 1 ? t("Završi", "Fertig") : t("Sledeća", "Weiter")}<ArrowRight size={17}/></button>
              </div>
              <button type="button" className={mode === "recording" ? "secondary dm-speak-record" : "primary dm-speak-record"} disabled={mode === "waiting"} onClick={() => mode === "recording" ? rec.current?.stop() : void start()}>
                {mode === "recording" ? <Square size={18}/> : <Mic size={18}/>}
                {mode === "recording" ? t("Zaustavi snimanje", "Aufnahme stoppen") : mode === "waiting" ? t("Čeka se mikrofon", "Mikrofonfreigabe ausstehend") : t("Snimi izgovor", "Aussprache aufnehmen")}
              </button>
              {mode === "recording" && <p className="dm-speak-recording" role="status">● {t("Snimanje je u toku (najviše 30 sekundi)", "Aufnahme läuft (maximal 30 Sekunden)")}</p>}
              {error && <p role="alert" className="callout">{t("Mikrofon nije dostupan. Proveri dozvolu i koristi HTTPS ili localhost.", "Mikrofon nicht verfügbar. Prüfe die Freigabe und verwende HTTPS oder localhost.")}</p>}
              {audio && <div className="dm-speak-playback"><strong>{t("Poslušaj svoj snimak", "Deine Aufnahme anhören")}</strong><audio controls src={audio} aria-label={t("Tvoj snimak", "Deine Aufnahme")}/></div>}
              <button type="button" className="dm-speaking-mastered-button" disabled={masteredCurrent || mode !== "idle"} onClick={markMastered}>
                {masteredCurrent ? t("✓ Savladano", "✓ Gelernt") : t("✓ Savladao sam", "✓ Habe ich gelernt")}
              </button>
              {progressError && <small role="alert">{t("Napredak nije moguće sačuvati u ovom browseru.", "Fortschritt kann in diesem Browser nicht gespeichert werden.")}</small>}
              <small className="dm-speaking-privacy">{t("Snimak ostaje samo u ovom tabu. Nema automatskog ocenjivanja.", "Die Aufnahme bleibt nur in diesem Tab. Keine automatische Bewertung.")}</small>
            </div>
          </div>
        </section>, document.body
      );
    }
  return <section className="dm-speak">
    <>
     <div className="dm-speak-hero dm-speak-banner">
  <img
    className="dm-speak-banner-image"
src={`${import.meta.env.BASE_URL}deutschly-speaking-aligned.webp`}
    alt=""
    aria-hidden="true"
  />
  <div className="dm-speak-banner-fade" aria-hidden="true" />
  <div className="dm-speak-banner-copy">
<h2>
    {t("Vežbaj nemački", "Übe Deutsch")}
  <br />
  <span className="dm-speak-green-word">{t("govor", "Sprechen")}</span>
</h2>    
  </div>
</div>
      <div className="dm-vocab-progress dm-vocab-progress-premium dm-speaking-progress-card">
        <div className="dm-vocab-premium-trophy" aria-hidden="true">
          <img src={`${import.meta.env.BASE_URL}deutschly-vocabulary-trophy-D.webp`} alt="" />
        </div>
        <div className="dm-vocab-premium-stats">
          <div className="dm-vocab-premium-stats-top"><span>{t("Tvoj napredak", "Dein Fortschritt")}</span><strong>{percent}%</strong></div>
          <div className="dm-vocab-premium-track" role="progressbar" aria-label={t("Savladane rečenice", "Gelernte Sätze")} aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}>
            <div className="dm-vocab-premium-fill" style={{ width: `${percent}%` }} />
          </div>
          <p>{t("Savladao si", "Du hast")} {masteredCount} {t("od", "von")} {totalPhrases} {t("rečenica", "Sätzen")}</p>
        </div>
      </div>
      <div className="dm-speak-section-head"><h2>{t("Izaberi situaciju", "Situation auswählen")}</h2></div>
      <div className="dm-speak-topics">
        {(showAllSpeaking ? topics : topics.slice(0, 6)).map((item, index) =>
 <button type="button" key={item.sr} className="dm-speak-topic" onClick={() => openTopic(index)}>
<span className="dm-speak-topic-icon" aria-hidden="true">
  <img
    src={`${import.meta.env.BASE_URL}icons/${speakingIconFiles[index]}`}
    alt=""
    loading={index < 3 ? "eager" : "lazy"}
    decoding="async"
    style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
  />
</span>
          <strong>{t(item.sr, item.de)}</strong>
          <span className="dm-speak-topic-arrow" aria-hidden="true">
  <ArrowRight size={17} />
</span>  
        </button>)}
      </div>
      {topics.length > 6 && (
  <div className="dm-category-more-row">
    <button
      type="button"
      className="dm-category-more-btn"
      onClick={() => setShowAllSpeaking(v => !v)}
      aria-expanded={showAllSpeaking}
    >
      {showAllSpeaking ? t("Manje", "Weniger") : t("Sve kategorije", "Alle Kategorien")}
      <ArrowRight size={16} aria-hidden="true" />
    </button>
  </div>
)}

      <div className="dm-speak-note">🎧 {t("Izgovor možeš slušati više puta pre snimanja.", "Du kannst die Aussprache vor der Aufnahme beliebig oft anhören.")}</div>
          </>
  </section>;
}
