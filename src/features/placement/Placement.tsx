import {useState} from 'react';
import {ArrowRight,Check,GraduationCap} from '../icons';
import type {LevelId} from '../../core/types';
import {evaluatePlacement,placementItems,placementLevels,type PlacementResult} from './assessment';
import type { Lang } from '../../core/types';
import { toCroatian } from '../../core/i18n';
export default function Placement({onDone,lang="sr"}:{onDone:(r:PlacementResult)=>void;lang?:Lang}){
 const localize=(text:string)=>lang==="hr"?toCroatian(text):text;
 const [stage,setStage]=useState<'intro'|'self'|'test'|'result'>('intro');
 const [self,setSelf]=useState<LevelId>('A1.1');const [index,setIndex]=useState(0);
 const [answers,setAnswers]=useState<(number|null)[]>(Array(placementItems.length).fill(null));
 const [result,setResult]=useState<PlacementResult|null>(null);
 const [showReview,setShowReview]=useState(false);
 const item=placementItems[index];const chosen=answers[index];
 return <div className="welcome"><aside className="welcome-art"><h1>DeutschMe</h1><div><span className="eyebrow">DEIN STARTPUNKT</span><h1>Finde dein Niveau.</h1><p>{localize("Pronađi svoj sledeći korak u učenju nemačkog.")}</p></div><p>{localize("24 pitanja")} · A1.1 {localize("do")} B1.2</p></aside><section className="welcome-main placement">
 {stage==='intro'&&<><span className="eyebrow">{localize("01 / PROCENA ZNANJA")}</span><h2>{localize("Hajde da otkrijemo koliko već znaš.")}</h2><p>{localize("Kratak test iz gramatike i vokabulara predložiće ti početni nivo. Rezultat je orijentacioni, nije zvaničan CEFR ispit.")}</p><button className="primary" onClick={()=>setStage('self')}>{localize("Započni test znanja")} <ArrowRight size={18}/></button><button className="quiet" onClick={()=>{const r=evaluatePlacement([], 'A1.1');onDone(r)}}>{localize("Preskoči test i kreni od A1.1")}</button></>}
 {stage==='self'&&<><span className="eyebrow">{localize("02 / SAMOPROCENA")}</span><h2>{localize("Koji je tvoj trenutni nivo nemačkog?")}</h2><p>{localize("Izaberi nivo koji misliš da imaš. Test će nezavisno proveriti tvoje odgovore.")}</p><div className="choices">{placementLevels.map(l=><button className={self===l?'choice selected':'choice'} aria-pressed={self===l} key={l} onClick={()=>setSelf(l)}>{l}</button>)}</div><button className="primary" onClick={()=>setStage('test')}>{localize("Nastavi na test")} <ArrowRight size={18}/></button></>}
 {stage==='test'&&<><span className="eyebrow">{localize("03 / TEST ZNANJA")}</span><div className="line"><b>{localize("Pitanje")} {index+1} / {placementItems.length}</b><span className="chip">{item.level}</span></div><progress className="bar" value={index+1} max={placementItems.length}/><h2 lang="de">{item.prompt}</h2><div className="choices">{item.options.map((option,i)=><button type="button" key={i} aria-pressed={chosen===i} className={chosen===i?'choice selected':'choice'} onClick={()=>setAnswers(a=>a.map((v,j)=>j===index?i:v))}>{option}</button>)}</div><p className="muted">{localize("Odgovori se ne ocenjuju dok ne završiš test.")}</p><div className="line"><button className="secondary" onClick={()=>setIndex(Math.max(0,index-1))} disabled={index===0}>{localize("Nazad")}</button><button className="primary" disabled={chosen===null} onClick={()=>{if(index<placementItems.length-1)setIndex(index+1);else{setResult(evaluatePlacement(answers,self));setStage('result')}}}>{index===placementItems.length-1?localize('Prikaži rezultat'):localize('Sledeće pitanje')} <ArrowRight size={18}/></button></div></>}
{stage === 'result' && result && <>
   <span className="eyebrow"><Check size={17}/> {localize("04 / REZULTAT")}</span>
   <h2>{localize("Predloženi nivo")}: {result.recommended}</h2>
   <p>{localize("Samoprocena")}: {result.self}. {localize("Preporuka je zasnovana na odgovorenim pitanjima iz četiri oblasti.")}</p>
   <div className="level-grid">
     {placementLevels.map(l => <div className="card level" key={l}>
       <strong>{l}</strong>
       <b>{result.scores[l]}%</b>
       <progress className="bar" max={100} value={result.scores[l]}/>
     </div>)}
   </div>
   <p className="callout">
     {result.recommended === 'A1.1'
       ? localize('Možeš odmah započeti A1.1 lekcije.')
       : localize('Tvoj rezultat ukazuje na viši nivo. Dostupne lekcije A1.2–A2.2 sada možeš pregledati i otvoriti prema planu. Test ne označava lekcije kao završene.')}
   </p>
   <button type="button" className="secondary" aria-expanded={showReview}
     onClick={() => setShowReview(v => !v)}>
     {showReview ? localize('Sakrij odgovore') : localize('Pregledaj svoje odgovore')}
   </button>
  {showReview && (
  <div className="dm-placement-review">
    {placementItems.map((reviewItem, i) => {
      const selectedIndex = answers[i];
      const isCorrect = selectedIndex === reviewItem.correct;
      const correctText = reviewItem.options[reviewItem.correct] || "";
      return (
        <article key={i} className="card dm-placement-review-card">
          <small className="muted">{localize("Pitanje")} {i + 1} / {placementItems.length} · {reviewItem.level}</small>
          <p lang="de" className="dm-placement-review-prompt">{reviewItem.prompt}</p>
          <div className="dm-placement-review-choices">
            {reviewItem.options.map((option, optionIndex) => {
              const correct = optionIndex === reviewItem.correct;
              const wrong = optionIndex === selectedIndex && !correct;
              return (
                <div
                  key={`${i}-${optionIndex}`}
                  className={`dm-placement-review-choice ${correct ? "dm-placement-correct" : wrong ? "dm-placement-wrong" : ""}`}
                >
                  {option}
                </div>
              );
            })}
          </div>
          <div className={`feedback ${isCorrect ? "ok" : "miss"}`} role="status">
            {isCorrect ? (
              <strong>{localize("Tačno!")}</strong>
            ) : (
              <strong>
                {localize("Nije tačno. Tačan odgovor je")} {" "}
                <span className="dm-placement-correct-text">{correctText}</span>
                {/[.!?]$/.test(correctText.trim()) ? "" : "."}
              </strong>
            )}
          </div>
        </article>
      );
    })}
  </div>
)}

   <button className="primary" onClick={() => onDone(result)}>
     <GraduationCap size={18}/> {localize("Nastavi na podešavanje profila")}
   </button>
 </>}
 </section></div>
}
