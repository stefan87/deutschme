import { useState } from "react";
import { useScrollFocus } from "../hooks/useScrollFocus";
import { ArrowLeft, ArrowRight } from "./icons";
import { createPortal } from "react-dom";
import "./GrammarLevelsShared.css";
import { grammarA11ExcelModules } from "../data/grammar-a11-excel";
import GrammarExcelLessonView, { markGerman } from "./GrammarExcelLessonView";
import { grammarA12Modules } from "../data/grammar-a12-import";
import { grammarA21Modules } from "../data/grammar-a21-import";
import { grammarA22Modules } from "../data/grammar-a22-import";
import { grammarB11Modules } from "../data/grammar-b11-import";
import { grammarB12Modules } from "../data/grammar-b12-import";
import { toCroatian } from "../core/i18n";
import type { Lang } from "../core/types";
export type GrammarLevel = "A1.1" | "A1.2" | "A2.1" | "A2.2" | "B1.1" | "B1.2" | "B2.1" | "B2.2";
type Pronoun = {word:string;description:string};
type Example = {de:string;sr:string;highlight?:string};
export type GrammarLesson = {id:string;title:string;explanation?:string;rule?:string;remember?:string;pronouns?:Pronoun[];pluralPronouns?:Pronoun[];examples?:Example[]};
export type GrammarModule = {id:string;title:string;lessons:GrammarLesson[]};
type Props = {level:GrammarLevel;modules:GrammarModule[];onBack:()=>void;onComplete?:(id:string)=>void;completedIds?:readonly string[];rabbitImage?:string;headerTarget?:()=>HTMLElement|null;titleTarget?:()=>HTMLElement|null;lang?:Lang};
export default function GrammarLevelsShared({level,modules,onBack,onComplete,completedIds=[],rabbitImage,headerTarget,titleTarget,lang="sr"}:Props){
 const localize=(text:string)=>lang==="hr"?toCroatian(text):text;
 const scrollFocus=useScrollFocus();
 const [moduleIndex,setModuleIndex]=useState<number|null>(null);
 const [lessonIndex,setLessonIndex]=useState<number|null>(null);
 const [page,setPage]=useState(0);
 const [rabbitMissing,setRabbitMissing]=useState(false);
 const [confirmLearned,setConfirmLearned]=useState(false);
 const progressKey = `deutschme-grammar-learned-${level}`;
 const startedKey = `deutschme-grammar-started-${level}`;
 const [initialStarted]=useState(()=>{
   try {
     const data:unknown=JSON.parse(localStorage.getItem(startedKey)||"[]");
     if(!Array.isArray(data) || !data.every((id:unknown):id is string=>typeof id==="string")) return {ids:[] as string[],error:true};
     return {ids:data,error:false};
   } catch {return {ids:[] as string[],error:true};}
 });
 const [startedIds,setStartedIds]=useState(initialStarted.ids);
 const [storageError,setStorageError]=useState(initialStarted.error);
 const [savedLearned,setSavedLearned]=useState<string[]>(()=>{
   try {const data=JSON.parse(localStorage.getItem(progressKey)||"[]");return Array.isArray(data)?data.filter((id):id is string=>typeof id==="string"):[];}catch{return [];}
 });
 const learnedIds=new Set([...completedIds,...savedLearned]);
 const leaveLesson=()=>{setConfirmLearned(false);setLessonIndex(null);setPage(0);scrollFocus.restore();};
 const confirmChoice=(yes:boolean)=>{
   if(yes && moduleIndex!==null && lessonIndex!==null){
     const id=displayModules[moduleIndex]?.lessons[lessonIndex]?.id;
     if(id){
       const next=Array.from(new Set([...savedLearned,id]));
       try {localStorage.setItem(progressKey,JSON.stringify(next));}catch{setStorageError(true);}
       setSavedLearned(next);
       onComplete?.(id);
     }
   }
   leaveLesson();
 };
 const displayModules = level === "A1.1" ? grammarA11ExcelModules : level === "A2.1" ? grammarA21Modules : level === "A2.2" ? grammarA22Modules : level === "B1.1" ? grammarB11Modules : level === "B1.2" ? grammarB12Modules : level === "A1.2" ? grammarA12Modules : modules;
 const startLesson=(id:string)=>{
   if(startedIds.includes(id)) return;
   const next=[...startedIds,id];
   if(!storageError){
     try {localStorage.setItem(startedKey,JSON.stringify(next));} catch {setStorageError(true);}
   }
   setStartedIds(next);
 };
 const module=moduleIndex===null?null:displayModules[moduleIndex];
 const lesson=lessonIndex===null?null:modules[moduleIndex??0]?.lessons[lessonIndex];
 const importedLesson = level === "A2.2" && moduleIndex !== null && lessonIndex !== null ? grammarA22Modules[moduleIndex]?.lessons[lessonIndex] : level === "A2.1" && moduleIndex !== null && lessonIndex !== null ? grammarA21Modules[moduleIndex]?.lessons[lessonIndex] : level === "B1.1" && moduleIndex !== null && lessonIndex !== null ? grammarB11Modules[moduleIndex]?.lessons[lessonIndex] : level === "B1.2" && moduleIndex !== null && lessonIndex !== null ? grammarB12Modules[moduleIndex]?.lessons[lessonIndex] : level === "A1.2" && moduleIndex !== null && lessonIndex !== null ? grammarA12Modules[moduleIndex]?.lessons[lessonIndex] : level === "A1.1" && moduleIndex !== null && lessonIndex !== null ? grammarA11ExcelModules[moduleIndex]?.lessons[lessonIndex] : null;
 const paged=!!lesson && (Boolean(lesson.pronouns?.length) || (level === "A1.1" && moduleIndex === 0 && lessonIndex === 0));
 const pageCount=paged?4:1;
 const back=()=>{if(lessonIndex!==null){setLessonIndex(null);setPage(0);scrollFocus.restore();}else if(moduleIndex!==null){setModuleIndex(null);scrollFocus.restore();}else onBack();};
 const headerTitle=localize(lesson?.title??module?.title??`Gramatika ${level}`);
 const grammarHeader=headerTarget?.();
 const grammarTitle=titleTarget?.();
 const pronouns=(items:Pronoun[]) => <ul className="gmshared-pronouns">{items.map((x,i)=><li key={i}>• <strong>{x.word}</strong> – {localize(x.description)}</li>)}</ul>;
 const examples=(items:Example[]) => items.map((e,i)=><p className="gmshared-example" key={i}>• <strong>{e.highlight && e.de.startsWith(e.highlight)?<><span className="gmshared-neon">{e.highlight}</span>{markGerman(e.de.slice(e.highlight.length))}</>:markGerman(e.de)}</strong> — {localize(e.sr)}</p>);
 const image=rabbitImage || `${import.meta.env.BASE_URL}deutschly-grammar-standing-rabbit.webp`;
 return  <section className={`gmshared ${lesson?"gmshared-reading":""}`} aria-label={localize(`Gramatika ${level}`)}>
 {storageError && <p role="alert">{localize("Napredak u gramatici nije moguće sačuvati u ovom pregledaču.")}</p>}
 {!importedLesson && <>
   {grammarHeader && createPortal(<button type="button" className="gmshared-top-back" onClick={back} aria-label={localize("Nazad")}><ArrowLeft size={22} aria-hidden="true" /></button>,grammarHeader)}
   {grammarTitle && createPortal(<h1 className="gmshared-top-title">{headerTitle}</h1>,grammarTitle)}
 </>}
 {!module&&<div className="gmshared-grid">{displayModules.map((m,i)=>{
   const count=m.lessons.filter(x=>learnedIds.has(x.id)).length;
   const status=count===m.lessons.length && count>0?"Završeno":m.lessons.some(x=>learnedIds.has(x.id)||startedIds.includes(x.id))?"U toku":"Nezapočeto";
   return <button className="gmshared-card" type="button" key={m.id} onClick={(event)=>{scrollFocus.save(event.currentTarget);setModuleIndex(i);setLessonIndex(null);setPage(0);}}><span className="gmshared-status" role="img" aria-label={localize(status)}>{status==="Završeno"?"✅":status==="U toku"?"🕜":"⌛"}</span><strong>{localize(m.title)}</strong><small>{count} / {m.lessons.length} {localize("završeno")}</small><span className="gmshared-arrow" aria-hidden="true"><ArrowRight size={17} /></span></button>;
 })}</div>}
 {module&&lessonIndex===null&&<div className="gmshared-list">{module.lessons.map((x,i)=>{
   const status=learnedIds.has(x.id)?"Naučeno":startedIds.includes(x.id)?"U toku":"Nezapočeto";
   return <button type="button" key={x.id} className={learnedIds.has(x.id)?"gm-lesson-learned":""} onClick={(event)=>{scrollFocus.save(event.currentTarget);startLesson(x.id);setLessonIndex(i);setPage(0);}}><span className="gmshared-status" aria-hidden="true">{status==="Naučeno"?"✅":status==="U toku"?"🕜":"⌛"}</span><strong>{localize(x.title)}</strong><small>{localize(status)}{status==="Naučeno"?" ✓":""}</small><span className="gmshared-arrow" aria-hidden="true"><ArrowRight size={17} /></span></button>;
 })}</div>}
 {importedLesson ? <GrammarExcelLessonView key={importedLesson.id} lesson={importedLesson} lang={lang} onBack={leaveLesson} onFinish={()=>setConfirmLearned(true)} rabbitImage={image}/> : lesson&&<><div className="gmshared-teacher"><div className="gmshared-rabbit">{!rabbitMissing?<img src={image} alt={localize("Zec nastavnik")} onError={()=>setRabbitMissing(true)}/>:<span role="img" aria-label={localize("Zec nastavnik")}>🐰</span>}</div><article aria-live="polite">
 {(!paged||page===0)&&<><h3>{localize("OBJAŠNJENJE")}</h3><p>{localize(lesson.explanation||"Sadržaj ove lekcije je u pripremi.")}</p></>}
 {paged&&page===1&&<><h3>{localize("JEDNINA")}</h3>{pronouns(lesson.pronouns||[])}<h3>{localize("MNOŽINA")}</h3>{pronouns(lesson.pluralPronouns||[])}<p>{localize("Učtivo")} <span className="gmshared-neon">Sie</span> {localize("piše se velikim početnim slovom.")}</p></>}
 {(!paged||page===2)&&<>{lesson.rule&&<><h3>{localize("PRAVILO")}</h3><p>{localize(lesson.rule)}</p></>}{lesson.remember&&<><h3>{localize("ZAPAMTI")}</h3><p>{localize(lesson.remember)}</p></>}</>}
 {(!paged||page===3)&&!!lesson.examples?.length&&<><h3>{localize("PRIMERI")}</h3>{examples(lesson.examples)}</>}
 </article></div>
 {paged&&createPortal(<div className="gmshared-bottom"><div className="gmshared-counter" aria-label={localize(`Strana ${page+1} od 4`)}>{[0,1,2,3].map(n=><span key={n} className={n===page?"active":""}/>)}</div>{page<3?<button type="button" className="gmshared-complete" onClick={()=>{setPage(x=>Math.min(3,x+1));window.scrollTo({top:0,behavior:"auto"});}}>{localize("Sledeća strana")} →</button>:<button type="button" className="gmshared-complete" onClick={()=>setConfirmLearned(true)}>{localize("Nazad na lekcije")}</button>}</div>,document.body)}
 {!paged&&<button className="gmshared-complete" type="button" onClick={()=>setConfirmLearned(true)}>{localize("Nazad na lekcije")}</button>}
 </>}
 {confirmLearned && createPortal(<div className="gm-learn-overlay" role="presentation"><div className="gm-learn-dialog" role="dialog" aria-modal="true" aria-labelledby="gm-learn-question"><div className="gm-learn-icon" aria-hidden="true">✓</div><div className="gm-learn-eyebrow">{localize("NAPREDAK U GRAMATICI")}</div><h2 id="gm-learn-question">{localize("Da li želiš da označiš ovu lekciju kao naučenu?")}</h2><p className="gm-learn-subtitle">{localize("Ako izabereš Da, lekcija će biti označena zelenom bojom. Možeš joj se vratiti kad god poželiš.")}</p><div className="gm-learn-actions"><button type="button" className="gm-learn-no" onClick={()=>confirmChoice(false)}>{localize("Ne")}</button><button type="button" className="gm-learn-yes" onClick={()=>confirmChoice(true)}>{localize("Da")}</button></div></div></div>,document.body)}
 </section>;
}
