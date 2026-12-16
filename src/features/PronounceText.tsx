import Sound from "./Sound";
import type { Lang } from "../core/types";

export default function PronounceText({ text, lang = "sr" }: { text: string; lang?: Lang }) {
  return (
    <Sound
      className="dm-pronounce-player"
      text={text}
      lang={lang}
    />
  );
}
