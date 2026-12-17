import type { GrammarExcelLesson } from "./grammar-a11-module1-import";
import type { Session } from "../core/types";

type GrammarModule = {
  id: string;
  title: string;
  lessons: GrammarExcelLesson[];
};

type GrammarPoint = {
  description: string;
  examples: (term: string) => string[];
  reminder: string;
};

const grammarPoints: GrammarPoint[] = [
  {
    description: "Zavisne rečenice sa „weil“ i „dass“",
    examples: (term) => [
      `Ich erkläre, warum der Begriff „${term}“ wichtig ist. — Objašnjavam zašto je pojam „${term}“ važan.`,
      `Weil der Begriff „${term}“ wichtig ist, berücksichtigen wir ihn. — Pošto je pojam „${term}“ važan, uzimamo ga u obzir.`,
    ],
    reminder: "U zavisnoj rečenici sa „weil“ ili „dass“ konjugovani glagol stoji na kraju.",
  },
  {
    description: "Suprotnost sa „obwohl“ i „trotzdem“",
    examples: (term) => [
      `Obwohl der Begriff „${term}“ schwierig ist, lässt er sich erklären. — Iako je pojam „${term}“ težak, može se objasniti.`,
      `Der Begriff „${term}“ ist schwierig. Trotzdem lässt er sich erklären. — Pojam „${term}“ je težak. Ipak, može se objasniti.`,
    ],
    reminder: "Posle „obwohl“ glagol ide na kraj zavisne rečenice; „trotzdem“ u glavnoj rečenici zauzima prvo mesto, pa glagol dolazi odmah iza njega.",
  },
  {
    description: "Uslovne rečenice sa „wenn“ i „falls“",
    examples: (term) => [
      `Wenn der Begriff „${term}“ unbekannt ist, erkläre ich ihn zuerst. — Ako je pojam „${term}“ nepoznat, prvo ću ga objasniti.`,
      `Falls der Begriff „${term}“ unklar bleibt, fragen wir nach. — Ako pojam „${term}“ ostane nejasan, postavićemo dodatno pitanje.`,
    ],
    reminder: "U zavisnoj rečenici sa „wenn“ ili „falls“ konjugovani glagol stoji na kraju.",
  },
  {
    description: "Izražavanje cilja sa „damit“ i „um ... zu“",
    examples: (term) => [
      `Ich erkläre den Begriff „${term}“, damit alle ihn verstehen. — Objašnjavam pojam „${term}“ kako bi ga svi razumeli.`,
      `Ich nehme mir Zeit, um den Begriff „${term}“ zu erklären. — Odvajam vreme da objasnim pojam „${term}“.`,
    ],
    reminder: "„Damit“ uvodi zavisnu rečenicu sa glagolom na kraju; „um ... zu“ se koristi kada je vršilac obe radnje isti.",
  },
  {
    description: "Pasiv u prezentu i preteritu",
    examples: (term) => [
      `Der Begriff „${term}“ wird im Gespräch erklärt. — Pojam „${term}“ se objašnjava u razgovoru.`,
      `Die Bedeutung des Begriffs wurde an einem Beispiel erklärt. — Značenje pojma objašnjeno je na primeru.`,
    ],
    reminder: "Pasiv radnje se gradi pomoću „werden“ i participa II; u preteritu se koristi oblik „wurde/wurden“.",
  },
  {
    description: "Konjunktiv II za učtive molbe i predloge",
    examples: (term) => [
      `Könnten Sie die Bedeutung des Begriffs „${term}“ erklären? — Da li biste mogli da objasnite značenje pojma „${term}“?`,
      `An deiner Stelle würde ich ein Beispiel zum Begriff „${term}“ nennen. — Na tvom mestu naveo bih primer za pojam „${term}“.`,
    ],
    reminder: "Konjunktiv II oblika „könnte“ i „würde“ koristi se za učtive molbe, predloge i hipotetičke situacije.",
  },
  {
    description: "Relativne rečenice",
    examples: (term) => [
      `Der Begriff „${term}“, der im Gespräch vorkommt, wird genauer erklärt. — Pojam „${term}“, koji se pojavljuje u razgovoru, detaljnije se objašnjava.`,
      `Das Beispiel, das den Begriff erklärt, ist hilfreich. — Primer koji objašnjava pojam je koristan.`,
    ],
    reminder: "Relativna zamenica se slaže sa imenicom u rodu i broju; padež zavisi od njene funkcije u relativnoj rečenici.",
  },
  {
    description: "Infinitiv sa „zu“",
    examples: (term) => [
      `Es ist wichtig, die Bedeutung des Begriffs „${term}“ zu verstehen. — Važno je razumeti značenje pojma „${term}“.`,
      `Wir versuchen, den Begriff „${term}“ im Kontext zu erklären. — Pokušavamo da objasnimo pojam „${term}“ u kontekstu.`,
    ],
    reminder: "U mnogim konstrukcijama iza izraza kao što su „es ist wichtig“ i glagola „versuchen“ koristi se infinitiv sa „zu“.",
  },
  {
    description: "Perfekt i Präteritum u pripovedanju",
    examples: (term) => [
      `Wir haben den Begriff „${term}“ erklärt. — Objasnili smo pojam „${term}“.`,
      `Die Lehrerin erklärte den Begriff anhand eines Beispiels. — Nastavnica je objasnila pojam pomoću primera.`,
    ],
    reminder: "Perfekt se često koristi u razgovoru; Präteritum je čest u pisanom pripovedanju i uz „sein“, „haben“ i modalne glagole.",
  },
  {
    description: "Indirektni govor i zavisne rečenice",
    examples: (term) => [
      `Die Lehrerin sagt, der Begriff sei wichtig. — Nastavnica kaže da je pojam važan.`,
      `Sie berichtet, dass der Begriff im Text vorkommt. — Ona izveštava da se pojam pojavljuje u tekstu.`,
    ],
    reminder: "Konjunktiv I se koristi za prenošenje tuđih reči; u rečenici sa „dass“ konjugovani glagol stoji na kraju.",
  },
];

export function repairB1GrammarModules(
  modules: GrammarModule[],
  sessions: Session[],
  rotation = 0,
): GrammarModule[] {
  return modules.map((module, moduleIndex) => ({
    ...module,
    lessons: module.lessons.map((lesson, lessonIndex) => {
      const session = sessions[moduleIndex * 10 + lessonIndex];
      const term = session?.items[0]?.accept?.[0] ?? "der Begriff";
      const point = grammarPoints[(moduleIndex + lessonIndex + rotation) % grammarPoints.length];
      const examples = point.examples(term);
      return {
        ...lesson,
        description: point.description,
        pages: [
          { number: 1, lines: ["OBJAŠNJENJE", point.description] },
          { number: 2, lines: ["PRIMERI", ...examples] },
          { number: 3, lines: ["ZAPAMTI", point.reminder] },
        ],
      };
    }),
  }));
}
