import GrammarLevelsShared, { type GrammarLevel, type GrammarModule } from "./GrammarLevelsShared";
import { grammarLevelModules } from "../data/grammar-level-modules";
import { grammarA21Modules } from "../data/grammar-a21-import";
import { grammarA22Modules } from "../data/grammar-a22-import";
import { grammarB11Modules } from "../data/grammar-b11-import";
import { grammarB12Modules } from "../data/grammar-b12-import";
type Props={level:GrammarLevel;onBack:()=>void;rabbitImage?:string;headerTarget?:()=>HTMLElement|null;titleTarget?:()=>HTMLElement|null};
export default function GrammarLevelScreen({level,onBack,rabbitImage,headerTarget,titleTarget}:Props){
  const modules = level === "A2.1" ? grammarA21Modules : level === "A2.2" ? grammarA22Modules : level === "B1.1" ? grammarB11Modules : level === "B1.2" ? grammarB12Modules : grammarLevelModules[level];
  if(!modules) return <section><h2>Gramatika {level}</h2><p>Ovaj nivo je u pripremi.</p><button type="button" onClick={onBack}>Nazad</button></section>;
  return <GrammarLevelsShared level={level} modules={modules as GrammarModule[]} onBack={onBack} rabbitImage={rabbitImage} headerTarget={headerTarget} titleTarget={titleTarget}/>;
}
