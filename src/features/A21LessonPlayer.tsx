import { useMemo, useState } from "react";
import { a21Module1 } from "../data/a21-lessons";

type Task = (typeof a21Module1)[number];
type Props = { lessonIndex: number; onBack: () => void; onComplete: (id: string, score: number) => void };
const titles = ["Telefonski razgovori","Ostavljanje govorne poruke","Pisanje imejla","Kratke poslovne poruke","Internet i pretraga informacija","Online formulari","Dogovaranje preko poruka","Ljubazni zahtevi","Povezivanje rečenica","Pisanje praktične poruke"];
const normalize = (value: string) => value.normalize("NFC").trim().toLocaleLowerCase("de-DE").replace(/[.!?]+$/g, "").replace(/\s+/g," ");
export default function A21LessonPlayer({lessonIndex,onBack,onComplete}:Props){
  const tasks = useMemo(()=>a21Module1.filter(t=>t.id.startsWith(`a21-m01-l${String(lessonIndex+1).padStart(2,"0")}-`)),[lessonIndex]);
  const [index,setIndex]=useState(0);
  const [value,setValue]=useState("");
  const [graded,setGraded]=useState<boolean|null>(null);
  const [correct,setCorrect]=useState(0);
  const [done,setDone]=useState(false);
  const task:Task|undefined=tasks[index];
  const completedId=`a21-m01-l${String(lessonIndex+1).padStart(2,"0")}`;
  function check(){if(!task||!value.trim())return;const ok=normalize(value)===normalize(task.answer);setGraded(ok);if(ok)setCorrect(v=>v+1);}
  function next(){if(index===tasks.length-1){setDone(true);return;}setIndex(v=>v+1);setValue("");setGraded(null);}
  function finish(){onComplete(completedId,Math.round(correct/Math.max(1,tasks.length)*100));onBack();}
  return <section className="a21-player" aria-label={titles[lessonIndex]}>
    <style>{`
      .a21-player{max-width:760px;margin:0 auto;padding:14px 12px 110px;color:#f3fbff;font-family:var(--dm-font,"Nunito",sans-serif)}
      .a21-player *{box-sizing:border-box}.a21-player .a21-back{border:1px solid #258ac4;border-radius:12px;background:#0a2a4d;color:#fff;padding:11px 16px;font:inherit;font-weight:800;cursor:pointer}
      .a21-player h2{font-size:clamp(21px,5vw,29px);margin:18px 0}.a21-player .a21-card{border:1px solid #24bde9;border-radius:20px;background:linear-gradient(140deg,#113e6c,#0a264b);padding:18px;box-shadow:0 8px 25px #00172b77}
      .a21-player .a21-progress{height:8px;background:#061b36;border-radius:10px;overflow:hidden;margin:12px 0 20px}.a21-player .a21-progress span{display:block;height:100%;background:#20d3f9}
      .a21-player .a21-question{display:flex;gap:12px;align-items:flex-start;line-height:1.6;margin:15px 0 20px}.a21-player .a21-question img{width:76px;object-fit:contain;flex:0 0 76px}
      .a21-player .a21-question p{background:#174a74;border:1px solid #2bbce8;border-radius:15px;padding:13px;margin:0;overflow-wrap:anywhere}
      .a21-player .a21-choices{display:grid;gap:9px}.a21-player .a21-choices button{padding:14px;text-align:left;border:1px solid #397bb4;border-radius:13px;background:#10365d;color:#fff;font:inherit;cursor:pointer}.a21-player .a21-choices button[aria-pressed=true]{border-color:#6beaff;background:#1362a0}
      .a21-player input{width:100%;min-height:52px;border:1px solid #39c7ed;border-radius:12px;background:#071e39;color:#fff;padding:12px;font:inherit;font-size:16px}
      .a21-player .a21-feedback{margin:16px 0;padding:15px;border:1px solid #66e9ef;border-radius:13px;background:linear-gradient(135deg,#0a4b57,#092c54);line-height:1.5;color:#cffff8}.a21-player .a21-feedback.ok{border-color:#66e9ef;background:linear-gradient(135deg,#0a4b57,#092c54)}
      .a21-player .a21-next{display:block;width:100%;margin-top:18px;min-height:53px;border:0;border-radius:14px;background:linear-gradient(105deg,#087ed3,#31baf3);color:#fff;font:inherit;font-weight:900;cursor:pointer}.a21-player .a21-next:disabled{opacity:.45;cursor:not-allowed}
      .a21-player .a21-note{font-size:13px;color:#bad8ed;margin:12px 0}
    `}</style>
    <button type="button" className="a21-back" onClick={onBack}>← Nazad na lekcije</button>
    <h2>{titles[lessonIndex]}</h2>
    {done?<div className="a21-card" role="status"><h2>Vežba završena!</h2><p>Tačno: {correct}/{tasks.length}</p><button type="button" className="a21-next" onClick={finish}>Sačuvaj rezultat i vrati se na lekcije</button></div>:
    task?<div className="a21-card"><strong>Zadatak {index+1} / {tasks.length}</strong><div className="a21-progress"><span style={{width:`${(index+1)/tasks.length*100}%`}} /></div>
      <div className="a21-question"><img src={`${import.meta.env.BASE_URL}deutschly-rabbit-question.webp`} alt=""/><p>{task.question}</p></div>
      {task.type==="listening"&&<p className="a21-note">Audio još nije dodat. Transkript: <span lang="de">{task.transcriptDe}</span></p>}
      {task.options?.length?<div className="a21-choices">{task.options.map(opt=><button type="button" key={opt} disabled={graded!==null} aria-pressed={value===opt} onClick={()=>setValue(opt)}>{opt}</button>)}</div>:<label>Odgovor na nemačkom<input autoComplete="off" lang="de" disabled={graded!==null} value={value} onChange={e=>setValue(e.target.value)} placeholder="Upiši odgovor" /></label>}
      {graded!==null&&<div className={`a21-feedback ${graded?"ok":""}`} role="status"><strong>{graded?"Tačno!":"Nije tačno."}</strong><p>Tačan odgovor: {task.answer}</p><p>{task.explanationSr}</p></div>}
      <button type="button" className="a21-next" disabled={graded===null?!value.trim():false} onClick={graded===null?check:next}>{graded===null?"Proveri odgovor":index===tasks.length-1?"Završi lekciju":"Sledeći zadatak"}</button>
    </div>:<p role="alert">Nedostaju zadaci za ovu lekciju.</p>}
  </section>;
}
