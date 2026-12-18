import { useState } from "react";
import { createPortal } from "react-dom";
import type { Lang } from "../core/types";
import { toCroatian } from "../core/i18n";
import type { GrammarExcelLesson } from "../data/grammar-a11-module1-import";
import "./GrammarExcelLessonView.css";

type Props = { lesson: GrammarExcelLesson; lang?: Lang; onBack: () => void; onFinish?: () => void; rabbitImage?: string };

const heading = (line: string) => /^(OBJAŠNJENJE|PRAVILO|PRIMERI|ZAPAMTI|JEDNINA:?|MNOŽINA:?)$/i.test(line.trim());

// A1.2: only forms that illustrate the grammar of the current module.
// This list is deliberately scoped by module ID, rather than painting every German word.
// Gramatički oblici se određuju prema sadržaju lekcije, ne prema broju modula.
// Book 10 (2).xlsx ima drugačiji redosled modula od prethodne pretpostavke.
const grammarWords = [
  "und","oder","aber","denn","sondern","weil","dass","wenn","obwohl",
  "nicht","kein","keine","keinen","keinem","keiner","keines",
  "kann","kannst","können","könnt","muss","musst","müssen","müsst",
  "darf","darfst","dürfen","dürft","will","willst","wollen","wollt",
  "soll","sollst","sollen","sollt","möchte","möchtest","möchten",
  "bin","bist","ist","sind","seid","habe","hast","hat","haben","habt",
  "werde","wirst","wird","werden","könnte","würde","hätte","wäre",
  "lerne","lernst","lernt","lernen","mache","machst","macht","machen",
  "komme","kommst","kommt","kommen","wohne","wohnst","wohnt","wohnen",
  "gehe","gehst","geht","gehen","sehe","siehst","sieht","sehen",
  "gebe","gibst","gibt","geben","nehme","nimmst","nimmt","nehmen",
  "fahre","fährst","fährt","fahren","lese","liest","lesen",
  "spreche","sprichst","spricht","sprechen","esse","isst","essen",
  "arbeite","arbeitest","arbeitet","arbeiten","kaufe","kaufst","kauft","kaufen",
  "den","dem","der","des","einen","einem","einer","eines",
  "mich","dich","sich","mir","dir","ihm","ihr","uns","euch","ihnen",
  "auf","an","mit","ab","ein","zu","seit","nach","vor","bei","für","ohne"
];
// Shared verb vocabulary for all imported grammar levels (A1.1–B2.2).
// Explicit German forms only: avoids colouring Serbian translations and ordinary nouns.
const regularVerbs = [
  "malen", "singen", "warten", "üben", "spielen", "kochen", "zeichnen", "hören",
  "arbeiten", "lernen", "machen", "wohnen", "kaufen", "fragen", "sagen", "zeigen",
  "brauchen", "suchen", "besuchen", "bezahlen", "bestellen", "buchen", "reisen",
  "leben", "lieben", "lachen", "tanzen", "feiern", "telefonieren", "studieren",
  "reservieren", "organisieren", "planen", "öffnen", "rechnen", "reden", "antworten",
  "erklären", "erzählen", "meinen", "glauben", "hoffen", "passen", "kosten",
  "dauern", "ändern", "schicken", "holen", "legen", "stellen", "setzen",
  "benutzen", "nutzen", "prüfen", "lösen", "wiederholen", "fühlen", "füllen",
  "putzen", "duschen", "räumen", "packen", "parken", "wechseln", "sparen",
  "verdienen", "mieten", "vermieten", "heiraten", "gratulieren", "fehlen",
  "gehören", "schmecken", "drucken", "drücken", "klicken", "speichern", "löschen",
  "markieren", "korrigieren", "reparieren", "trainieren", "probieren", "informieren",
  "diskutieren", "funktionieren", "passieren", "akzeptieren", "kontrollieren",
  "verschieben", "vorbereiten", "mitteilen", "ausfüllen", "abholen", "aufmachen",
  "zumachen", "anmelden", "abmelden", "einkaufen", "aufräumen", "aufhören",
  "mitmachen", "zuhören", "vorstellen", "ausmachen", "einpacken", "auspacken"
];
const irregularVerbForms = [
  "male", "malst", "malt", "singst", "singt", "sang", "sangen", "gesungen",
  "wartest", "wartet", "gewartet", "übst", "übt", "geübt", "spielst", "spielt", "gespielt",
  "koche", "kochst", "kocht", "gekocht", "zeichne", "zeichnest", "zeichnet", "gezeichnet",
  "höre", "hörst", "hört", "gehört", "arbeite", "arbeitest", "arbeitet", "gearbeitet",
  "bist", "bin", "ist", "sind", "seid", "war", "waren", "gewesen",
  "habe", "hast", "hat", "habt", "haben", "hatte", "hatten", "gehabt",
  "gehe", "gehst", "geht", "ging", "gingen", "gegangen",
  "komme", "kommst", "kommt", "kam", "kamen", "gekommen",
  "sehe", "siehst", "sieht", "sah", "sahen", "gesehen",
  "spreche", "sprichst", "spricht", "sprach", "sprachen", "gesprochen",
  "esse", "isst", "aß", "aßen", "gegessen", "trinke", "trinkst", "trinkt", "getrunken",
  "lese", "liest", "las", "lasen", "gelesen", "schreibe", "schreibst", "schreibt", "geschrieben",
  "fahre", "fährst", "fährt", "fuhr", "fuhren", "gefahren",
  "laufe", "läufst", "läuft", "lief", "liefen", "gelaufen",
  "schlafe", "schläfst", "schläft", "schlief", "geschlafen",
  "nehme", "nimmst", "nimmt", "nahm", "genommen",
  "gebe", "gibst", "gibt", "gab", "gegeben",
  "helfe", "hilfst", "hilft", "half", "geholfen",
  "finde", "findest", "findet", "fand", "gefunden",
  "denke", "denkst", "denkt", "dachte", "gedacht",
  "bringe", "bringst", "bringt", "brachte", "gebracht",
  "kenne", "kennst", "kennt", "kannte", "gekannt",
  "weiß", "weißt", "wissen", "wusste", "gewusst",
  "bleibe", "bleibst", "bleibt", "blieb", "geblieben",
  "werde", "wirst", "wird", "wurde", "wurden", "geworden",
  "stehe", "stehst", "steht", "stand", "gestanden",
  "liege", "liegst", "liegt", "lag", "gelegen",
  "sitze", "sitzt", "saß", "gesessen",
  "halte", "hältst", "hält", "hielt", "gehalten",
  "treffe", "triffst", "trifft", "traf", "getroffen",
  "beginne", "beginnst", "beginnt", "begann", "begonnen",
  "verstehe", "verstehst", "versteht", "verstanden",
  "vergesse", "vergisst", "vergessen", "vergaß",
  "bekomme", "bekommst", "bekommt", "bekommen",
  "kann", "kannst", "können", "könnt", "konnte", "konnten",
  "muss", "musst", "müssen", "müsst", "musste", "mussten",
  "darf", "darfst", "dürfen", "dürft", "durfte", "durften",
  "soll", "sollst", "sollen", "sollt", "sollte", "sollten",
  "will", "willst", "wollen", "wollt", "wollte", "wollten",
  "mag", "magst", "mögen", "mögt", "mochte", "möchte", "möchtest", "möchten",
  "würde", "würdest", "würden", "hätte", "hättest", "hätten", "wäre", "wärst", "wären"
];
function regularForms(infinitive: string): string[] {
  const stem = infinitive.endsWith("en") ? infinitive.slice(0,-2) : infinitive.slice(0,-1);
  const insertE = /(?:[dt]|chn|ffn)$/.test(stem);
  const pluralStem = infinitive.endsWith("eln") ? stem + "n" : infinitive;
  return [infinitive, stem + "e", stem + (insertE ? "est" : "st"),
    stem + (insertE ? "et" : "t"), pluralStem, stem + (insertE ? "et" : "t")];
}
const grammarWordSet = new Set([
  ...grammarWords, ...irregularVerbForms,
  ...regularVerbs.flatMap(regularForms)
].map(w => w.toLocaleLowerCase("de-DE")));
const germanWord = /[\p{L}]+/gu;
export function markGerman(text: string) {
  const nodes: React.ReactNode[] = [];
  let pos = 0;
  for (const match of text.matchAll(germanWord)) {
    const word = match[0];
    const start = match.index ?? 0;
    if (start > pos) nodes.push(text.slice(pos,start));
    nodes.push(grammarWordSet.has(word.toLocaleLowerCase("de-DE"))
      ? <strong className="gmexcel-neon" key={start}>{word}</strong> : word);
    pos = start + word.length;
  }
  if (pos < text.length) nodes.push(text.slice(pos));
  return nodes;
}
function renderLine(line: string, localize: (value: string) => string) {
  // Excel uses an en dash, but both dash styles are supported.
  const divider = /\s+[–—]\s+/.exec(line);
  if (divider && divider.index !== undefined) {
    const german = line.slice(0,divider.index);
    const serbian = line.slice(divider.index + divider[0].length);
    return <>{markGerman(german)}<span>{divider[0]}{localize(serbian)}</span></>;
  }
  return localize(line);
}
export default function GrammarExcelLessonView({ lesson, lang = "sr", onBack, onFinish, rabbitImage }: Props) {
  const localize = (value: string) => lang === "hr" ? toCroatian(value) : value;
  const [page, setPage] = useState(0);
  const [imageError, setImageError] = useState(false);
  const current = lesson.pages[page];
  const back = () => { onBack(); };
  const next = () => { if (page + 1 < lesson.pages.length) { setPage(page + 1); window.scrollTo(0, 0); } else (onFinish ?? onBack)(); };
  const image = rabbitImage || `${import.meta.env.BASE_URL}deutschly-grammar-standing-rabbit.webp`;
  return <section className="gmexcel-reader">
    <header className="gmexcel-header"><button type="button" onClick={back} aria-label={localize("Nazad")}>←</button><div><h2>{localize(lesson.title)}</h2><small>{localize("Strana")} {page + 1} {localize("od")} {lesson.pages.length}</small></div></header>
    <div className="gmexcel-content"><div className="gmexcel-rabbit">{!imageError ? <img src={image} alt={localize("Zec nastavnik")} onError={() => setImageError(true)} /> : <span role="img" aria-label={localize("Zec nastavnik")}>🐰</span>}</div>
      <article className="gmexcel-bubble" aria-live="polite">{current.lines.map((line: string, i: number) => heading(line) ? <h3 key={i}>{localize(line)}</h3> : <p key={i}>{renderLine(line, localize)}</p>)}</article>
    </div>
    {createPortal(<div className="gmexcel-footer" aria-label={localize("Navigacija gramatičke lekcije")}><div className="gmexcel-dots">{lesson.pages.map((p: { number: number; lines: string[] }, i: number) => <span key={p.number} className={i === page ? "active" : ""} />)}</div><div className="gmexcel-actions"><button type="button" className="gmexcel-prev" onClick={() => {setPage(v => Math.max(0,v-1));window.scrollTo(0,0);}} disabled={page === 0}>← {localize("Prethodna strana")}</button><button type="button" className="gmexcel-next" onClick={next}>{page + 1 === lesson.pages.length ? `${localize("Nazad na lekcije")} ✓` : `${localize("Sledeća strana")} →`}</button></div></div>, document.body)}
  </section>;
}
