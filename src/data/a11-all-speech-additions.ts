import { a11Module02Speech } from "./a11-module2-speech-additions";
import { a11Module03Speech } from "./a11-module3-speech-additions";
import { a11Module04Speech } from "./a11-module4-speech-additions";
import { a11Module05Speech } from "./a11-module5-speech-additions";
import { a11Module06Speech } from "./a11-module6-speech-additions";
import { a11Module07Speech } from "./a11-module7-speech-additions";
import { a11Module08Speech } from "./a11-module8-speech-additions";
import { a11Module09Speech } from "./a11-module9-speech-additions";
import { a11Module10Speech } from "./a11-module10-speech-additions";

export const a11AdditionalSpeech: Record<string,string> = {
  ...a11Module02Speech,
  ...a11Module03Speech,
  ...a11Module04Speech,
  ...a11Module05Speech,
  ...a11Module06Speech,
  ...a11Module07Speech,
  ...a11Module08Speech,
  ...a11Module09Speech,
  ...a11Module10Speech,
};
