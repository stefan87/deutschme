import { useEffect, useRef, useState } from "react";
import { Volume2 } from "./icons";
import { choose } from "../core/i18n";
import type { Lang } from "../core/types";

// Curated, correct German A1/A2 sentences. No API key or extra dependency.
const examples = [
  "Ich stehe jeden Morgen um sieben Uhr auf.",
  "Meine Mutter kocht heute eine leckere Suppe.",
  "Wo kann ich hier ein Taxi nehmen?",
  "Ich muss heute noch einkaufen gehen.",
  "Mein Bruder spielt sehr gerne Fußball.",
  "Wir wohnen in einer kleinen Wohnung.",
  "Kann ich bitte die Speisekarte sehen?",
  "Ich trinke morgens immer eine Tasse Tee.",
  "Der Supermarkt ist gleich um die Ecke.",
  "Am Sonntag schlafen wir normalerweise länger.",
  "Ich habe gestern einen interessanten Film gesehen.",
  "Meine Kinder gehen jeden Tag zur Schule.",
  "Wie lange dauert die Fahrt nach Hamburg?",
  "Ich brauche einen Termin beim Arzt.",
  "Heute habe ich leider keine Zeit.",
  "Kannst du mir bitte helfen?",
  "Das Restaurant ist heute sehr voll.",
  "Ich möchte gerne ein neues Handy kaufen.",
  "Mein Vater liest jeden Abend eine Zeitung.",
  "Wir fahren nächsten Sommer nach Italien.",
  "Die Kinder spielen draußen im Garten.",
  "Ich habe meinen Schlüssel zu Hause vergessen.",
  "Wann beginnt der Deutschkurs?",
  "Bitte sprechen Sie etwas lauter.",
  "Meine Freundin kommt heute zu Besuch.",
  "Ich suche eine günstige Wohnung in München.",
  "Wie spät ist es jetzt?",
  "Der Bus kommt in fünf Minuten.",
  "Ich esse gerne frisches Obst und Gemüse.",
  "Heute muss ich bis sechs Uhr arbeiten.",
  "Kann ich mit Karte bezahlen?",
  "Das Wetter ist heute kalt und windig.",
  "Wir machen am Wochenende einen Ausflug.",
  "Ich möchte ein Zimmer für zwei Personen reservieren.",
  "Wo finde ich den nächsten Supermarkt?",
  "Mein Sohn lernt gerade Deutsch.",
  "Ich gehe zweimal pro Woche ins Fitnessstudio.",
  "Hast du schon deine Hausaufgaben gemacht?",
  "Bitte schließen Sie die Tür.",
  "Ich habe heute sehr gut geschlafen.",
  "Meine Familie lebt in Serbien.",
  "Wir müssen jetzt schnell nach Hause gehen.",
  "Kannst du das bitte wiederholen?",
  "Ich möchte einen Termin für morgen vereinbaren.",
  "Der Kaffee ist mir leider zu heiß.",
  "Am Abend sehe ich gerne fern.",
  "Meine Tochter malt ein schönes Bild.",
  "Ich fahre jeden Morgen mit der U-Bahn.",
  "Wo kann ich mein Auto parken?",
  "Wir haben heute Gäste zum Abendessen.",
  "Ich interessiere mich für Musik und Sport.",
  "Gestern habe ich meine Freunde getroffen.",
  "Kannst du mir deine Telefonnummer geben?",
  "Ich möchte gerne Deutsch sprechen lernen.",
  "Der Zug hat heute leider Verspätung.",
  "Wir kaufen jeden Samstag auf dem Markt ein.",
  "Meine Frau arbeitet in einem Büro.",
  "Ich habe Hunger und möchte etwas essen.",
  "Entschuldigung, können Sie mir helfen?",
  "Das Geschäft schließt um acht Uhr.",
  "Ich muss morgen früh aufstehen.",
  "Heute Nachmittag gehe ich zum Zahnarzt.",
  "Wir haben eine neue Küche gekauft.",
  "Mein Nachbar ist sehr freundlich.",
  "Wie komme ich am besten zum Flughafen?",
  "Ich möchte gerne einen Kaffee ohne Zucker.",
  "Die Kinder müssen jetzt ins Bett gehen.",
  "Am Freitag treffen wir uns mit Freunden.",
  "Ich habe heute viel zu tun.",
  "Kannst du bitte das Fenster öffnen?",
  "Meine Schwester hat Geburtstag.",
  "Ich lerne neue Wörter mit einer App.",
  "Das Buch liegt auf dem Tisch.",
  "Wir gehen heute Abend ins Kino.",
  "Ich brauche eine neue Jacke für den Winter.",
  "Wann fährt der letzte Zug nach Berlin?",
  "Meine Eltern besuchen uns nächste Woche.",
  "Ich möchte gerne ein Brot und zwei Brötchen.",
  "Der Arzt hat mir ein Medikament verschrieben.",
  "Heute ist mein erster Tag bei der Arbeit.",
  "Ich habe meine Tasche im Bus vergessen.",
  "Kann ich hier kostenlos parken?",
  "Wir machen jeden Abend einen Spaziergang.",
  "Das Essen schmeckt wirklich sehr gut.",
  "Ich muss noch meine E-Mails beantworten.",
  "Wie viel kostet eine Fahrkarte nach Köln?",
  "Meine Freundin spricht drei Sprachen.",
  "Ich habe am Wochenende meine Wohnung geputzt.",
  "Bitte warten Sie einen kleinen Moment.",
  "Morgen wird es wahrscheinlich regnen.",
  "Ich möchte gerne einen Tisch am Fenster.",
  "Die Schule beginnt jeden Morgen um acht Uhr.",
  "Wir besuchen heute unsere Großeltern.",
  "Ich habe keine Milch mehr im Kühlschrank.",
  "Kannst du mir bitte die Adresse schicken?",
  "Mein Sohn spielt mit seinen Freunden im Park.",
  "Ich gehe heute früher nach Hause.",
  "Wir müssen für die Prüfung viel lernen.",
  "Vielen Dank für deine Hilfe!",
  "Ich wünsche dir einen schönen Tag!",
];

function chooseVoice(voices: SpeechSynthesisVoice[]) {
  const german = voices.filter((voice) => /^de([-_]|$)/i.test(voice.lang));
  const priority = (voice: SpeechSynthesisVoice) => {
    const name = voice.name.toLowerCase();
    if (/natural|neural|premium|enhanced/.test(name)) return 0;
    if (/google deutsch|google german|anna|katja|conrad|seraphina|florian/.test(name)) return 1;
    if (!voice.localService) return 2;
    return 3;
  };
  return [...german].sort((a, b) => priority(a) - priority(b))[0] ?? null;
}

export default function QuickExampleSound({ lang }: { lang: Lang }) {
  const [index, setIndex] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState("");
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const lastIndexRef = useRef(-1);
  const mountedRef = useRef(true);
  const t = (sr: string, de: string) => choose(lang, sr, de);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      utteranceRef.current = null;
    };
  }, []);

  function playNew() {
    setError("");
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
      setError(t("Ovaj uređaj ne podržava sintezu govora.", "Dieses Gerät unterstützt keine Sprachausgabe."));
      return;
    }
    const synth = window.speechSynthesis;
    const voice = chooseVoice(synth.getVoices());
    if (!voice) {
      setError(t("Nema nemačkog glasa na uređaju. Instaliraj nemački glas u podešavanjima telefona.", "Keine deutsche Stimme verfügbar. Installiere eine deutsche Stimme in den Geräteeinstellungen."));
      return;
    }

    const next = (lastIndexRef.current + 1 + Math.floor(Math.random() * (examples.length - 1))) % examples.length;
    lastIndexRef.current = next;
    setIndex(next);
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(examples[next]);
    utteranceRef.current = utterance;
    utterance.lang = "de-DE";
    utterance.voice = voice;
    utterance.rate = 0.94;
    utterance.pitch = 1;
    utterance.volume = 1;
    utterance.onstart = () => { if (mountedRef.current && utteranceRef.current === utterance) setPlaying(true); };
    utterance.onend = () => { if (mountedRef.current && utteranceRef.current === utterance) setPlaying(false); };
    utterance.onerror = (event) => {
      if (!mountedRef.current || utteranceRef.current !== utterance) return;
      setPlaying(false);
      if (event.error !== "canceled" && event.error !== "interrupted") {
        setError(t("Reprodukcija nije uspela. Pokušaj ponovo.", "Wiedergabe fehlgeschlagen. Bitte erneut versuchen."));
      }
    };
    setPlaying(false);
    synth.speak(utterance);
  }

  return (
    <div className="dm-quick-audio">
      <div className="dm-quick-audio-row">
        <button type="button" className="secondary dm-neon-play dm-quick-audio-play" onClick={playNew}
          aria-label={t("Pusti novi nemački primer", "Neues deutsches Beispiel anhören")}>
          <Volume2 size={27} aria-hidden="true" />
        </button>
        <span className="dm-quick-audio-label">
          {playing ? t("Reprodukcija u toku", "Wiedergabe läuft") : t("Slušaj nemački", "Deutsch anhören")}
        </span>
      </div>
      {index >= 0 && <p className="dm-quick-audio-transcript" lang="de">{examples[index]}</p>}
      {error && <small role="alert">{error}</small>}
    </div>
  );
}
