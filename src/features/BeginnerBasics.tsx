import { useState } from "react";
import { createPortal } from "react-dom";

import { grade, PASSING_SCORE } from "../core/engine";
import type { Cursor, Lang, Question, Study, Word } from "../core/types";
import { toCroatian } from "../core/i18n";
import Exercise from "./Exercise";
import PronounceText from "./PronounceText";


type Pair = { de: string; sr: string; visual?: string; note?: string };
type Unit = { id: string; title: string; description: string; pairs: Pair[] };
const units: Unit[] = [
  { id: "pronouns", title: "Lične zamenice", description: "Ich, du, er, sie, es, wir, ihr, sie / Sie", pairs: [
    {de:"ich",sr:"ja",visual:"🙋",note:"Ich bin Stefan."},
    {de:"du",sr:"ti",visual:"👉",note:"Du bist hier."},
    {de:"er",sr:"on",visual:"👤",note:"Er heißt Max."},
    {de:"sie",sr:"ona",visual:"👤",note:"Sie heißt Mia."},
    {de:"es",sr:"ono",visual:"🧸",note:"Es ist klein."},
    {de:"wir",sr:"mi",visual:"👥",note:"Wir lernen Deutsch."},
    {de:"ihr",sr:"vi (neformalno, množina)",visual:"👥",note:"Ihr lernt Deutsch."},
    {de:"sie (Plural)",sr:"oni / one",visual:"👥",note:"Sie lernen Deutsch."},
    {de:"Sie (höflich)",sr:"Vi (formalno)",visual:"🤝",note:"Wie heißen Sie?"}
  ]},
  { id:"numbers",title:"Brojevi 0–20",description:"Broji i poveži broj sa nemačkom rečju",pairs:[
    ...["null","eins","zwei","drei","vier","fünf","sechs","sieben","acht","neun","zehn","elf","zwölf","dreizehn","vierzehn","fünfzehn","sechzehn","siebzehn","achtzehn","neunzehn","zwanzig"].map((de,i)=>({de,sr:String(i),visual:"🔢"}))
  ]},
  { id:"colors",title:"Boje",description:"Prepoznaj boje i nauči osnovne nazive",pairs:[
    {de:"rot",sr:"crvena",visual:"🔴"},{de:"blau",sr:"plava",visual:"🔵"},
    {de:"grün",sr:"zelena",visual:"🟢"},{de:"gelb",sr:"žuta",visual:"🟡"},
    {de:"schwarz",sr:"crna",visual:"⚫"},{de:"weiß",sr:"bela",visual:"⚪"},
    {de:"orange",sr:"narandžasta",visual:"🟠"},{de:"lila",sr:"ljubičasta",visual:"🟣"},
    {de:"braun",sr:"braon",visual:"🟤"}
  ]},
  { id:"objects",title:"Osnovni pojmovi",description:"Uči imenice sa članovima der, die i das",pairs:[
    {de:"der Apfel",sr:"jabuka",visual:"🍎"},{de:"die Banane",sr:"banana",visual:"🍌"},
    {de:"das Brot",sr:"hleb",visual:"🍞"},{de:"das Haus",sr:"kuća",visual:"🏠"},
    {de:"das Auto",sr:"automobil",visual:"🚗"},{de:"der Hund",sr:"pas",visual:"🐕"},
    {de:"die Katze",sr:"mačka",visual:"🐈"},{de:"das Buch",sr:"knjiga",visual:"📖"},
    {de:"der Ball",sr:"lopta",visual:"⚽"},{de:"die Uhr",sr:"sat",visual:"⌚"},
    {de:"die Blume",sr:"cvet",visual:"🌷"},{de:"das Wasser",sr:"voda",visual:"💧"}
  ]}
];

function scramble<T>(items:T[], seed:number):T[]{
  const copy=[...items];let x=seed+104729;
 for(let i=copy.length-1;i>0;i--){x=(Math.imul(x,1664525)+1013904223)>>>0; const j=x%(i+1);[copy[i],copy[j]]=[copy[j],copy[i]]}
 return copy;
}
function asWord(pair: Pair, id: string): Word {
  return {
    id,
    de: pair.de,
    sr: pair.sr,
    plural: "",
    visual: pair.visual || "📘",
    example: pair.note || "",
    audio: "",
  };
}
// Plays pronunciation on demand, including on mobile browsers that require a tap.
function Pronounce({ text }: { text: string }) {
  const spoken = text.replace(/\s*\([^)]*\)/g, "").trim();
  return <PronounceText className="dm-basics-pronounce-btn" text={spoken} lang="sr" />;
}

export type BasicsRecord=Record<string,{score:number;date:string}>;
export default function BeginnerBasics({
  lang,
  state,
  onComplete,
  initialUnitId,
  embedded = false,
}: {
  lang: Lang;
  state: Study;
  onComplete: (unitId: string, score: number) => void;
  initialUnitId?: string;
  embedded?: boolean;
}) {
 const completed:BasicsRecord=state.basics||{};
 const localize = (text: string) => lang === "hr" ? toCroatian(text) : text;
 const [unitIndex, setUnitIndex] = useState(() => {
   const found = units.findIndex(u => u.id === initialUnitId);
  return found >= 0 ? found : 0;
});  const [stage,setStage]=useState<"study"|"match"|"quiz"|"done">("study");
  const [card,setCard]=useState(0);
  const [index,setIndex]=useState(0);
 const [correct,setCorrect]=useState(0);
 const [graded,setGraded]=useState<Cursor["graded"]>();
 const unit=units[unitIndex];
 const quiz=unit.pairs.map((pair,i)=>({pair,i}));
 const question=quiz[index];
 const choices=scramble([question.pair,...scramble(unit.pairs.filter(x=>x!==question.pair),index+unitIndex*77).slice(0,3)],index+unitIndex*301);
 const done=completed[unit.id];
 const canAdvance = Math.round(correct * 100 / quiz.length) >= PASSING_SCORE;
 const quizQuestion: Question = {
 id: `basics-${unit.id}-quiz-${index}`,
 kind: unit.id === "objects" ? "image" : "flash",
 prompt: unit.id === "objects"
   ? "Koja nemačka reč odgovara slici?"
   : `Kako se na nemačkom kaže: ${question.pair.sr}?`,
 explain: [
   `Tačan odgovor: ${question.pair.de}`,
   `Richtige Antwort: ${question.pair.de}`,
 ],
 options: choices.map(choice => choice.de),
 accept: [question.pair.de],
 ...(unit.id === "objects" ? { word: asWord(question.pair, `basics-${unit.id}-${index}`) } : {}),
 };
 const matchQuestion: Question = {
 id: `basics-${unit.id}-match`,
 kind: "match",
 prompt: "Poveži četiri slike sa nemačkim rečima.",
 explain: ["Tačno poveži sve slike i reči.", "Ordne alle Bilder und Wörter richtig zu."],
 pairs: unit.pairs.slice(0, 4).map((pair, i) => asWord(pair, `basics-${unit.id}-pair-${i}`)),
 };
 const currentQuestion = stage === "match" ? matchQuestion : quizQuestion;
 const cursor: Cursor = {
 id: `basics-${unit.id}-${stage}`,
 index: stage === "quiz" ? index : 0,
 correct,
 earned: 0,
 graded,
 };
 function chooseUnit(i:number){
 setUnitIndex(i);
 setStage("study");
 setCard(0);
 setIndex(0);
 setCorrect(0);
 setGraded(undefined);
 }
 function checkAnswer(answers: string[]) {
 const result = grade(currentQuestion, answers);
 setGraded({ ok: result.ok, points: 0, answer: result.answer });
 if (stage === "quiz" && result.ok) setCorrect(value => value + 1);
 }
 function next() {
 if (!graded) return;
 if (stage === "match") {
   setStage("quiz");
   setGraded(undefined);
 } else if (index + 1 === quiz.length) {
   const score = Math.round(correct * 100 / quiz.length);
   onComplete(unit.id, score);
   setStage("done");
 } else {
   setIndex(index + 1);
   setGraded(undefined);
 }
 }

const fullscreen = stage === "match" || stage === "quiz" || stage === "done";
const content = <section
  className={`card dm-basics-root dm-basics-stage-${stage} ${embedded ? "dm-basics-embedded" : ""} ${stage === "quiz" ? "dm-basics-neon-quiz" : ""} ${fullscreen ? "dm-basics-fullscreen" : ""}`}
  style={{ maxWidth: 780, margin: "0 auto" }}
>
        {fullscreen && (
  <div className="dm-basics-quiz-topbar">
    <button
      type="button"
      className="dm-basics-quiz-close"
      aria-label={localize("Zatvori proveru znanja")}
      onClick={() => {
        setStage("study");
        setGraded(undefined);
      }}
    >
      ✕
    </button>
    <strong>{localize("Proveri znanje")}</strong>
  </div>
)}

{!embedded && (
  <>
    <span className="eyebrow">{localize("A1.1 · PRVI KORACI")}</span>
    <h2>Deutsch von Anfang an</h2>
    <p>{localize("Uči osnovne reči, zatim proveri znanje. Završene celine možeš ponavljati bez gubitka rezultata.")}</p>
    <div className="tiles" style={{margin:"16px 0"}}>
      {units.map((u,i) => (
        <button key={u.id} type="button" className={`tile ${unitIndex===i ? "selected" : ""}`} onClick={()=>chooseUnit(i)}>
          {localize(u.title)} {completed[u.id] ? `✓ ${completed[u.id].score}%` : ""}
        </button>
      ))}
    </div>
  </>
)}
{!embedded && (
  <>
    <h2>{localize(unit.title)}</h2>
    <p className="muted">{localize(unit.description)}</p>
  </>
)}
  {stage==="study"&&<>
    <div className="picture" style={{minHeight:125}}><span style={{fontSize:60}} aria-hidden="true">{unit.pairs[card].visual||"📘"}</span></div>
    <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:12,flexWrap:"wrap",marginTop:16}}><h2 lang="de" style={{margin:0}}>{unit.pairs[card].de}</h2><Pronounce text={unit.pairs[card].de}/></div>
    <p style={{textAlign:"center",fontSize:20}} lang={lang}>{localize(unit.pairs[card].sr)}</p>
    {unit.pairs[card].note&&<div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8}}><p lang="de">{unit.pairs[card].note}</p><Pronounce text={unit.pairs[card].note}/></div>}
    <div className="line" style={{marginTop:18}}><button type="button" className="secondary" disabled={card===0} onClick={()=>setCard(card-1)}>← {localize("Prethodna")}</button><span>{card+1}/{unit.pairs.length}</span><button type="button"   className="secondary dm-basics-cyan-action" disabled={card===unit.pairs.length-1}
                                                                                                                                                                                                              onClick={()=>setCard(card+1)}>{localize("Sledeća")} →</button></div>
    <button type="button" className="primary dm-basics-study-start" style={{marginTop:16}} onClick={()=>{setStage(unit.id==="objects"||unit.id==="colors"?"match":"quiz");setIndex(0);setCorrect(0);setGraded(undefined)}}>{localize("Proveri znanje")}</button>
  </>}
  {(stage==="match"||stage==="quiz")&&<>
    {stage==="quiz"&&<>
      <p className="eyebrow">{localize("PITANJE")} {index+1}/{quiz.length}</p>
      <progress className="bar dm-basics-quiz-progress" value={index} max={quiz.length}       aria-label={localize("Napredak testa")}/>
    </>}
    <Exercise
      key={currentQuestion.id}
      q={currentQuestion}
      lang={lang}
      cursor={cursor}
      showPoints={false}
      onAnswer={checkAnswer}
      onNext={next}
    />
  </>}
  {stage==="done"&&<><h2>{canAdvance?"Sehr gut! 🎉":localize("Pokušaj ponovo")}</h2><p>{localize("Rezultat")}: {Math.round(correct*100/quiz.length)}%</p><p>{canAdvance?localize("Rezultat je sačuvan u tvom profilu. Ponovljeni test ne donosi duple šargarepice."):localize(`Za prolaz je potrebno najmanje ${PASSING_SCORE}%. Sledeća celina ostaje zaključana.`)}</p><button className="primary" type="button" onClick={()=>{if(canAdvance)chooseUnit((unitIndex+1)%units.length);else{setStage(unit.id==="objects"||unit.id==="colors"?"match":"quiz");setIndex(0);setCorrect(0);setGraded(undefined)}}}>{canAdvance?localize("Sledeća celina")+" →":localize("Ponovi celinu")}</button></>}
  {done&&stage!=="done"&&<p className="muted">{localize("Najbolji prethodni rezultat")}: {done.score}%</p>}
</section>;
return fullscreen ? createPortal(content, document.body) : content;
}
