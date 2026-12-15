import type { Question, Session } from "../core/types";

export const b21ModuleTitles = [
  "Posao i tržište rada budućnosti",
  "Komunikacija i liderstvo",
  "Lični razvoj i odluke",
  "Globalizacija i ekonomija",
  "Klima, energija i resursi",
  "Obrazovanje i nauka",
  "Mediji i javno mnjenje",
  "Kultura i identitet",
  "Mobilnost i turizam",
  "Gramatika i stil B2.1",
] as const;

export const b22ModuleTitles = [
  "Obrazovanje, jednakost i društvo",
  "Demokratija i građanska odgovornost",
  "Pregovaranje i rešavanje konflikata",
  "Nauka, istraživanje i etika",
  "Tehnologija, inovacije i budućnost",
  "Medijska kritika i informacije",
  "Ekonomija, etika i održivost",
  "Jezik, stil i akademska komunikacija",
  "Napredna argumentacija i prezentovanje",
  "Priprema za B2 ispit",
] as const;

type ChoiceTask = {
  prompt: string;
  options: string[];
  answer: string;
  explainSr: string;
  explainDe: string;
};

type FillTask = ChoiceTask;

type LessonContent = {
  title: string;
  titleDe: string;
  vocabulary: { term: string; definition: string; options: string[] };
  fill: FillTask;
  situation: ChoiceTask;
  sentence: string;
  grammar: FillTask;
  reading: { text: string; task: ChoiceTask };
  listening: { text: string; task: ChoiceTask };
  translation: { prompt: string; answer: string; alternative: string; explainSr: string; explainDe: string };
  writing: {
    prompt: string;
    sample: string;
    requiredTerms: string[];
    criteria: string[];
  };
  speaking: ChoiceTask;
};

function choiceQuestion(id: string, task: ChoiceTask, kind: "grammar" | "fill" | "read" | "listen" | "conversation"): Question {
  return {
    id,
    kind,
    prompt: task.prompt,
    explain: [task.explainSr, task.explainDe],
    accept: [task.answer],
    options: task.options,
  };
}

function makeSession(content: LessonContent, lessonNumber: number): Session {
  const sessionId = `B2.1-M01-L${String(lessonNumber).padStart(2, "0")}`;
  const questions: Question[] = [
    {
      id: `${sessionId}-Q01`,
      kind: "grammar",
      prompt: `Welcher Begriff bezeichnet ${content.vocabulary.definition}?`,
      explain: [
        `„${content.vocabulary.term}“ ist der passende Fachbegriff für diese Beschreibung.`,
        `„${content.vocabulary.term}“ ist der passende Begriff für diese Beschreibung.`,
      ],
      options: content.vocabulary.options,
      accept: [content.vocabulary.term],
    },
    choiceQuestion(`${sessionId}-Q02`, content.fill, "fill"),
    choiceQuestion(`${sessionId}-Q03`, content.situation, "grammar"),
    {
      id: `${sessionId}-Q04`,
      kind: "order",
      prompt: "Sastavi gramatički ispravnu nemačku rečenicu od ponuđenih reči.",
      explain: [
        "Obrati pažnju na položaj konjugovanog glagola i red reči u zavisnoj rečenici.",
        "Achte auf die Position des konjugierten Verbs und die Wortstellung im Nebensatz.",
      ],
      accept: [content.sentence],
      tokens: content.sentence.split(" "),
    },
    choiceQuestion(`${sessionId}-Q05`, content.grammar, "fill"),
    {
      ...choiceQuestion(`${sessionId}-Q06`, content.reading.task, "read"),
      text: content.reading.text,
    },
    {
      ...choiceQuestion(`${sessionId}-Q07`, content.listening.task, "listen"),
      text: content.listening.text,
    },
    {
      id: `${sessionId}-Q08`,
      kind: "translate",
      prompt: content.translation.prompt,
      explain: [content.translation.explainSr, content.translation.explainDe],
      accept: [content.translation.answer, content.translation.alternative],
    },
    {
      id: `${sessionId}-Q09`,
      kind: "conversation",
      prompt: content.writing.prompt,
      explain: [
        "Odgovor se procenjuje prema dužini, upotrebi traženih izraza, jasnoj strukturi i obrazloženju stava.",
        "Bewertet werden Textlänge, passende Ausdrücke, klare Struktur und die Begründung des Standpunkts.",
      ],
      accept: [content.writing.sample],
      rubric: {
        minWords: 120,
        maxWords: 150,
        requiredTerms: content.writing.requiredTerms,
        criteria: content.writing.criteria,
      },
    },
    choiceQuestion(`${sessionId}-Q10`, content.speaking, "conversation"),
  ];

  return {
    id: sessionId,
    title: [content.title, content.titleDe],
    type: "lesson",
    level: "B2.1",
    intro: ["Posao i tržište rada budućnosti", "Arbeit und der Arbeitsmarkt der Zukunft"],
    items: questions,
  };
}

const module1Lessons: LessonContent[] = [
  {
    title: "Promene na tržištu rada",
    titleDe: "Arbeitsmarkt im Wandel",
    vocabulary: {
      term: "der Strukturwandel",
      definition: "eine grundlegende Veränderung der Wirtschaft und der Arbeitswelt",
      options: ["der Strukturwandel", "die Gehaltserhöhung", "die Probezeit", "der Arbeitsweg"],
    },
    fill: {
      prompt: "Durch die Digitalisierung verändern sich viele ___.",
      answer: "Berufsbilder",
      options: ["Berufsbilder", "Bewerbungsfristen", "Urlaubsanträge", "Arbeitsverträge"],
      explainSr: "Digitalne tehnologije menjaju zadatke i profile zanimanja.",
      explainDe: "Digitale Technologien verändern Tätigkeiten und Berufsbilder.",
    },
    situation: {
      prompt: "Ein Unternehmen führt neue Software ein. Welche Maßnahme hilft den Beschäftigten am meisten?",
      answer: "Gezielte Weiterbildung für die neuen Arbeitsaufgaben.",
      options: [
        "Gezielte Weiterbildung für die neuen Arbeitsaufgaben.",
        "Alle bisherigen Aufgaben ohne Erklärung abschaffen.",
        "Informationen über die Umstellung zurückhalten.",
        "Nur die Arbeitszeiten verlängern.",
      ],
      explainSr: "Obuka pomaže zaposlenima da steknu veštine potrebne za nove zadatke.",
      explainDe: "Weiterbildung vermittelt die Kompetenzen, die für neue Aufgaben nötig sind.",
    },
    sentence: "Unternehmen müssen ihre Beschäftigten weiterqualifizieren, damit sie neue Aufgaben übernehmen können.",
    grammar: {
      prompt: "Dopuni rečenicu pasivom: Viele einfache Arbeitsschritte ___ inzwischen von Software ___.",
      answer: "werden automatisiert",
      options: ["werden automatisiert", "hat automatisiert", "automatisiert werden", "wird automatisieren"],
      explainSr: "Pasiv prezenta gradi se pomoću „werden“ i participa II; glagol stoji na kraju.",
      explainDe: "Das Passiv im Präsens besteht aus „werden“ und Partizip II; das Partizip steht am Ende.",
    },
    reading: {
      text: "In mehreren Branchen verändern digitale Systeme die täglichen Aufgaben. Einige Tätigkeiten verschwinden, während neue entstehen. Eine Studie des Arbeitsinstituts zeigt, dass besonders Beschäftigte mit aktueller Weiterbildung leichter in andere Aufgabenbereiche wechseln.",
      task: {
        prompt: "Welche Schlussfolgerung passt zum Text?",
        answer: "Weiterbildung erleichtert den Wechsel in neue Aufgabenbereiche.",
        options: [
          "Weiterbildung erleichtert den Wechsel in neue Aufgabenbereiche.",
          "Digitale Systeme verändern keine Berufsbilder.",
          "Alle neuen Tätigkeiten setzen ein Studium voraus.",
          "Die Studie empfiehlt längere Arbeitszeiten.",
        ],
        explainSr: "Tekst izričito povezuje dodatnu obuku sa lakšim prelaskom na nove zadatke.",
        explainDe: "Der Text verbindet Weiterbildung ausdrücklich mit einem leichteren Aufgabenwechsel.",
      },
    },
    listening: {
      text: "Die Geschäftsleitung plant, mehrere Abläufe zu digitalisieren. Niemand soll deshalb sofort seine Stelle verlieren. Zunächst werden die Aufgaben analysiert; anschließend bietet das Unternehmen Schulungen für die betroffenen Teams an.",
      task: {
        prompt: "Poslušaj tekst i izaberi najavu rukovodstva.",
        answer: "Die Beschäftigten erhalten zunächst eine Analyse ihrer Aufgaben und passende Schulungen.",
        options: [
          "Die Beschäftigten erhalten zunächst eine Analyse ihrer Aufgaben und passende Schulungen.",
          "Alle Stellen werden sofort gestrichen.",
          "Die Teams müssen die Digitalisierung privat organisieren.",
          "Das Unternehmen beendet sämtliche Schulungen.",
        ],
        explainSr: "U tekstu se navode analiza zadataka i obuke, a ne trenutno ukidanje radnih mesta.",
        explainDe: "Genannt werden eine Aufgabenanalyse und Schulungen, nicht der sofortige Abbau von Stellen.",
      },
    },
    translation: {
      prompt: "Prevedi na nemački: Zbog tehnoloških promena, mnogi zaposleni moraju da prošire svoje stručne kompetencije.",
      answer: "Wegen des technologischen Wandels müssen viele Beschäftigte ihre beruflichen Kompetenzen erweitern.",
      alternative: "Aufgrund des technologischen Wandels müssen viele Beschäftigte ihre beruflichen Kompetenzen erweitern.",
      explainSr: "„Wegen“ i „aufgrund“ uvode razlog; „ihre Kompetenzen erweitern“ znači proširiti svoje kompetencije.",
      explainDe: "„Wegen“ und „aufgrund“ leiten einen Grund ein; „Kompetenzen erweitern“ bedeutet, Fähigkeiten auszubauen.",
    },
    writing: {
      prompt: "Napiši 120–150 reči na nemačkom: objasni kako digitalizacija menja jedno zanimanje i predloži meru koja bi zaposlenima olakšala prilagođavanje.",
      sample: "Der technologische Wandel verändert viele Berufe, aber nicht immer auf dieselbe Weise. In der Verwaltung können digitale Systeme zum Beispiel wiederkehrende Aufgaben übernehmen. Dadurch bleibt den Beschäftigten mehr Zeit für Beratung und komplexe Entscheidungen. Gleichzeitig müssen sie lernen, mit neuen Programmen sicher umzugehen. Unternehmen sollten deshalb frühzeitig erklären, welche Abläufe sich ändern und welche Kompetenzen künftig gebraucht werden. Sinnvoll sind praxisnahe Weiterbildungen, die während der Arbeitszeit stattfinden. Außerdem sollte niemand wegen einer einzelnen fehlenden Fähigkeit sofort als ungeeignet gelten. Wer Erfahrung besitzt und bereit ist, Neues zu lernen, kann auch in einem veränderten Beruf wertvolle Beiträge leisten. Der Strukturwandel bringt Risiken mit sich, eröffnet aber ebenso neue Möglichkeiten. Eine offene Kommunikation verhindert außerdem, dass notwendige Veränderungen überraschend oder ungerecht umgesetzt werden.",
      requiredTerms: ["technologische Wandel", "Kompetenzen", "Weiterbildung"],
      criteria: ["Gliedere den Text in Absätze.", "Nenne mindestens eine Folge und eine konkrete Maßnahme.", "Begründe deinen Vorschlag."],
    },
    speaking: {
      prompt: "Im Teamgespräch fragt eine Kollegin, wie ihr Bereich auf neue digitale Aufgaben reagieren sollte. Welche Antwort ist am konstruktivsten?",
      answer: "Wir sollten zuerst den Schulungsbedarf ermitteln und dann gemeinsam einen realistischen Lernplan vereinbaren.",
      options: [
        "Wir sollten zuerst den Schulungsbedarf ermitteln und dann gemeinsam einen realistischen Lernplan vereinbaren.",
        "Neue Aufgaben gehen uns nichts an.",
        "Am besten warten wir, bis die Geschäftsleitung alle Entscheidungen allein trifft.",
        "Wer etwas nicht sofort kann, sollte den Beruf wechseln.",
      ],
      explainSr: "Odgovor predlaže konkretan, zajednički i realističan sledeći korak.",
      explainDe: "Die Antwort schlägt einen konkreten, gemeinsamen und realistischen nächsten Schritt vor.",
    },
  },
  {
    title: "Novi modeli rada",
    titleDe: "Neue Arbeitsmodelle",
    vocabulary: {
      term: "die Vertrauensarbeitszeit",
      definition: "ein Arbeitsmodell, bei dem Beschäftigte ihre Arbeitszeit eigenverantwortlich organisieren",
      options: ["die Vertrauensarbeitszeit", "die Kündigungsfrist", "die Tarifbindung", "die Schichtzulage"],
    },
    fill: {
      prompt: "Beim Jobsharing teilen sich zwei Beschäftigte eine Stelle und stimmen ihre Aufgaben eng ___.",
      answer: "aufeinander ab",
      options: ["aufeinander ab", "auf die Probe", "zur Verfügung", "in Anspruch"],
      explainSr: "„Aufeinander abstimmen“ znači uskladiti zadatke ili raspored.",
      explainDe: "„Aufeinander abstimmen“ bedeutet, Aufgaben oder Zeiten miteinander zu koordinieren.",
    },
    situation: {
      prompt: "Ein Team möchte eine Vier-Tage-Woche testen. Was sollte vor dem Versuch vereinbart werden?",
      answer: "Wie Aufgaben, Erreichbarkeit und Vertretung organisiert werden.",
      options: [
        "Wie Aufgaben, Erreichbarkeit und Vertretung organisiert werden.",
        "Dass dieselbe Arbeitsmenge ohne jede Planung erledigt wird.",
        "Dass Kundinnen und Kunden keine Informationen erhalten.",
        "Dass Teilzeitkräfte grundsätzlich ausgeschlossen sind.",
      ],
      explainSr: "Model rada zahteva jasan dogovor o obimu posla, dostupnosti i zameni.",
      explainDe: "Das Arbeitsmodell braucht klare Absprachen zu Aufgaben, Erreichbarkeit und Vertretung.",
    },
    sentence: "Obwohl flexible Arbeitsmodelle mehr Freiheit bieten, müssen die Zuständigkeiten eindeutig geregelt sein.",
    grammar: {
      prompt: "Dopuni veznikom: Viele Beschäftigte schätzen Vertrauensarbeitszeit, ___ sie ihren Tag selbst strukturieren können.",
      answer: "weil",
      options: ["weil", "obwohl", "während", "damit"],
      explainSr: "„Weil“ uvodi razlog, a konjugovani glagol u zavisnoj rečenici stoji na kraju.",
      explainDe: "„Weil“ leitet einen Grund ein; das konjugierte Verb steht im Nebensatz am Ende.",
    },
    reading: {
      text: "Ein Beratungsunternehmen erprobt Jobsharing in zwei Abteilungen. Die Beschäftigten teilen sich jeweils eine Vollzeitstelle und dokumentieren ihre Entscheidungen in einem gemeinsamen System. Nach drei Monaten beurteilen sowohl die Teams als auch die Kundschaft die Übergaben als zuverlässig.",
      task: {
        prompt: "Warum funktioniert das Modell laut Text?",
        answer: "Die Beschäftigten dokumentieren Entscheidungen und gestalten die Übergaben sorgfältig.",
        options: [
          "Die Beschäftigten dokumentieren Entscheidungen und gestalten die Übergaben sorgfältig.",
          "Die Kundschaft übernimmt die Aufgaben der Teams.",
          "Die Stellen werden in zwei Vollzeitstellen umgewandelt.",
          "Die Abteilungen verzichten auf gemeinsame Systeme.",
        ],
        explainSr: "Zajednička dokumentacija omogućava pouzdanu predaju posla.",
        explainDe: "Die gemeinsame Dokumentation ermöglicht zuverlässige Übergaben.",
      },
    },
    listening: {
      text: "Wir führen ab September ein neues Arbeitszeitmodell ein. Die Teams legen ihre Kernzeiten gemeinsam fest. Außerhalb dieser Zeiten können die Mitarbeitenden ihren Arbeitstag flexibel planen, sofern Aufgaben und Termine zuverlässig abgedeckt sind.",
      task: {
        prompt: "Poslušaj najavu i odredi uslov za fleksibilno planiranje.",
        answer: "Aufgaben und Termine müssen zuverlässig abgedeckt sein.",
        options: [
          "Aufgaben und Termine müssen zuverlässig abgedeckt sein.",
          "Alle Mitarbeitenden müssen täglich ins Büro kommen.",
          "Die Kernzeiten werden von jeder Person allein festgelegt.",
          "Termine dürfen grundsätzlich nicht eingeplant werden.",
        ],
        explainSr: "Fleksibilnost je uslovljena pouzdanim izvršavanjem zadataka i pokrivanjem termina.",
        explainDe: "Flexibilität setzt voraus, dass Aufgaben und Termine zuverlässig abgedeckt werden.",
      },
    },
    translation: {
      prompt: "Prevedi na nemački: Fleksibilan raspored funkcioniše samo ako su odgovornosti jasno podeljene.",
      answer: "Ein flexibler Zeitplan funktioniert nur, wenn die Zuständigkeiten klar verteilt sind.",
      alternative: "Flexible Arbeitszeiten funktionieren nur, wenn die Verantwortlichkeiten klar verteilt sind.",
      explainSr: "„Nur wenn“ uvodi neophodan uslov, a glagol u zavisnoj rečenici ide na kraj.",
      explainDe: "„Nur wenn“ leitet eine notwendige Bedingung ein; das Verb steht im Nebensatz am Ende.",
    },
    writing: {
      prompt: "Napiši 120–150 reči na nemačkom: proceni prednosti i rizike jednog fleksibilnog modela rada i navedi uslove za njegovo uspešno uvođenje.",
      sample: "Flexible Arbeitsmodelle können die Vereinbarkeit von Beruf und Privatleben verbessern. Bei einer Vier-Tage-Woche haben Beschäftigte beispielsweise einen zusätzlichen freien Tag. Das kann die Erholung fördern und die Motivation erhöhen. Allerdings verschwindet die Arbeit nicht automatisch. Wenn Aufgaben nur auf weniger Tage verteilt werden, kann die Belastung steigen. Deshalb sollte ein Unternehmen zuerst prüfen, welche Tätigkeiten angepasst werden können. Auch klare Kernzeiten und eine verlässliche Vertretung sind wichtig. Beschäftigte müssen wissen, wer für dringende Fragen erreichbar ist. Ein Pilotprojekt mit regelmäßiger Rückmeldung hilft, Probleme früh zu erkennen. Meiner Ansicht nach ist Flexibilität dann erfolgreich, wenn sie nicht nur auf dem Papier besteht, sondern gemeinsam geplant und fair umgesetzt wird. Nur so lässt sich feststellen, ob die neue Regelung langfristig tragfähig ist.",
      requiredTerms: ["flexible Arbeitsmodelle", "Belastung", "Kernzeiten"],
      criteria: ["Stelle mindestens zwei Vorteile und ein Risiko dar.", "Nenne konkrete Bedingungen für die Umsetzung.", "Formuliere eine begründete Einschätzung."],
    },
    speaking: {
      prompt: "Dein Team diskutiert Jobsharing. Eine Kollegin befürchtet, dass Informationen verloren gehen. Wie reagierst du?",
      answer: "Wir könnten gemeinsame Übergabezeiten und eine zentrale Dokumentation vereinbaren, damit alle den gleichen Informationsstand haben.",
      options: [
        "Wir könnten gemeinsame Übergabezeiten und eine zentrale Dokumentation vereinbaren, damit alle den gleichen Informationsstand haben.",
        "Das ist kein Problem, über Zuständigkeiten müssen wir nicht sprechen.",
        "Am besten arbeitet jede Person ohne Kontakt zur anderen.",
        "Jobsharing funktioniert nur, wenn niemand Fragen stellt.",
      ],
      explainSr: "Odgovor uvažava zabrinutost i predlaže praktične mere za kontinuitet rada.",
      explainDe: "Die Antwort nimmt die Sorge ernst und schlägt praktische Maßnahmen für Kontinuität vor.",
    },
  },
  {
    title: "Hibridni i udaljeni rad",
    titleDe: "Hybrides und ortsunabhängiges Arbeiten",
    vocabulary: {
      term: "die Ortsunabhängigkeit",
      definition: "die Möglichkeit, eine berufliche Tätigkeit unabhängig vom Arbeitsort auszuüben",
      options: ["die Ortsunabhängigkeit", "die Anwesenheitspflicht", "die Pendlerpauschale", "die Arbeitsplatzsuche"],
    },
    fill: {
      prompt: "Damit hybride Teams gut zusammenarbeiten, müssen Informationen für alle zugänglich und nachvollziehbar ___.",
      answer: "dokumentiert werden",
      options: ["dokumentiert werden", "zurückgehalten werden", "abgeschafft werden", "zu spät kommen"],
      explainSr: "Pasiv sa modalnim glagolom: „müssen + Partizip II + werden“.",
      explainDe: "Passiv mit Modalverb: „müssen + Partizip II + werden“.",
    },
    situation: {
      prompt: "Ein neues Team arbeitet an drei verschiedenen Orten. Was stärkt den Zusammenhalt am ehesten?",
      answer: "Regelmäßige gemeinsame Besprechungen mit klaren Zielen.",
      options: [
        "Regelmäßige gemeinsame Besprechungen mit klaren Zielen.",
        "Spontane Nachrichten ohne gemeinsame Ablage.",
        "Wichtige Entscheidungen nur im Büro besprechen.",
        "Rückmeldungen ausschließlich am Jahresende geben.",
      ],
      explainSr: "Zajednički termini i jasni ciljevi pomažu udaljenim članovima da ostanu uključeni.",
      explainDe: "Gemeinsame Termine und klare Ziele halten räumlich getrennte Teammitglieder einbezogen.",
    },
    sentence: "Wenn Besprechungen gut vorbereitet sind, können auch zugeschaltete Kolleginnen aktiv mitwirken.",
    grammar: {
      prompt: "Dopuni predlog: Die Entscheidung hängt ___ davon ab, ob alle Teammitglieder erreichbar sind.",
      answer: "unter anderem",
      options: ["unter anderem", "auf keinen Fall", "im Nachhinein", "zur Verfügung"],
      explainSr: "„Unter anderem davon abhängen“ znači zavisiti, između ostalog, od tog faktora.",
      explainDe: "„Unter anderem davon abhängen“ bedeutet, dass dieser Faktor eine Rolle spielt.",
    },
    reading: {
      text: "Eine Versicherungsgesellschaft erlaubt ihren Beschäftigten, zwei Tage pro Woche außerhalb des Büros zu arbeiten. Für vertrauliche Gespräche stehen geschützte Räume bereit. Neue Kolleginnen erhalten zusätzlich eine feste Ansprechperson, damit sie auch aus der Ferne ins Team eingebunden werden.",
      task: {
        prompt: "Welche Maßnahme unterstützt neue Kolleginnen besonders?",
        answer: "Eine feste Ansprechperson begleitet ihre Einarbeitung.",
        options: [
          "Eine feste Ansprechperson begleitet ihre Einarbeitung.",
          "Vertrauliche Gespräche werden vollständig gestrichen.",
          "Neue Kolleginnen dürfen nicht außerhalb des Büros arbeiten.",
          "Die Einarbeitung findet ohne Kontakt zum Team statt.",
        ],
        explainSr: "Tekst navodi stalnu osobu za podršku tokom uvođenja u posao.",
        explainDe: "Der Text nennt eine feste Ansprechperson für die Einarbeitung.",
      },
    },
    listening: {
      text: "Bitte nutzt für Beschlüsse ab sofort das gemeinsame Protokoll. So können auch Kolleginnen und Kollegen, die nicht an der Sitzung teilnehmen, die Entscheidungen nachvollziehen. Persönliche Gespräche mit vertraulichen Inhalten gehören dagegen nicht in das Dokument.",
      task: {
        prompt: "Poslušaj uputstvo i izaberi šta treba uneti u zajednički zapisnik.",
        answer: "Beschlüsse, die auch abwesende Teammitglieder nachvollziehen müssen.",
        options: [
          "Beschlüsse, die auch abwesende Teammitglieder nachvollziehen müssen.",
          "Alle vertraulichen Inhalte persönlicher Gespräche.",
          "Private Nachrichten ohne Bezug zur Arbeit.",
          "Unbestätigte Vermutungen über Kolleginnen.",
        ],
        explainSr: "Zapisnik služi za praćenje odluka, ne za beleženje poverljivih razgovora.",
        explainDe: "Das Protokoll hält Entscheidungen fest, nicht vertrauliche Gespräche.",
      },
    },
    translation: {
      prompt: "Prevedi na nemački: Iako deo tima radi na daljinu, važne odluke moraju biti transparentno dokumentovane.",
      answer: "Obwohl ein Teil des Teams remote arbeitet, müssen wichtige Entscheidungen transparent dokumentiert werden.",
      alternative: "Auch wenn ein Teil des Teams aus der Ferne arbeitet, müssen wichtige Entscheidungen transparent dokumentiert werden.",
      explainSr: "„Obwohl“ i „auch wenn“ uvode suprotnu okolnost; glagol zavisne rečenice ide na kraj.",
      explainDe: "„Obwohl“ und „auch wenn“ leiten einen Gegensatz ein; das Verb steht im Nebensatz am Ende.",
    },
    writing: {
      prompt: "Napiši 120–150 reči na nemačkom: predloži pravila koja bi pomogla hibridnom timu da sarađuje pouzdano i pravedno.",
      sample: "Ein hybrides Team braucht klare Vereinbarungen, damit die Zusammenarbeit nicht vom zufälligen Aufenthaltsort abhängt. Zunächst sollte festgelegt werden, welche Besprechungen eine persönliche Teilnahme erfordern und welche online stattfinden können. Für wichtige Entscheidungen eignet sich ein gemeinsames Protokoll. Dadurch bleiben auch abwesende Personen informiert. Außerdem müssen alle Beschäftigten Zugang zu denselben Unterlagen und technischen Werkzeugen haben. Führungskräfte sollten Ergebnisse bewerten und nicht nur die sichtbare Anwesenheit im Büro. Regelmäßige Gespräche helfen, Schwierigkeiten früh anzusprechen. Gleichzeitig ist es wichtig, Pausen und Grenzen der Erreichbarkeit zu respektieren. Ein solches Regelwerk schafft Transparenz und stärkt das Vertrauen. Es sollte jedoch regelmäßig überprüft werden, denn die Bedürfnisse eines Teams können sich verändern. Solche Vereinbarungen sollten gemeinsam entwickelt und nach einer Testphase angepasst werden, wenn nötig.",
      requiredTerms: ["hybrides Team", "Transparenz", "Erreichbarkeit"],
      criteria: ["Formuliere mindestens drei konkrete Regeln.", "Begründe, wie sie Zusammenarbeit oder Fairness verbessern.", "Nutze passende Konnektoren."],
    },
    speaking: {
      prompt: "Eine Kollegin sagt, dass Beschäftigte im Büro mehr leisten als Kolleginnen im Homeoffice. Wie antwortest du sachlich?",
      answer: "Ich würde die Leistung anhand vereinbarter Ergebnisse beurteilen und nicht allein nach dem Arbeitsort.",
      options: [
        "Ich würde die Leistung anhand vereinbarter Ergebnisse beurteilen und nicht allein nach dem Arbeitsort.",
        "Das stimmt immer; wer zu Hause arbeitet, ist grundsätzlich weniger produktiv.",
        "Über Leistung sollten wir gar nicht sprechen.",
        "Nur die Zahl der Bürotage zeigt zuverlässig die Qualität der Arbeit.",
      ],
      explainSr: "Odgovor odbacuje neosnovanu pretpostavku i predlaže relevantan kriterijum.",
      explainDe: "Die Antwort weist eine pauschale Annahme zurück und nennt ein sachliches Kriterium.",
    },
  },
  {
    title: "Automatizacija zanimanja",
    titleDe: "Automatisierung von Berufen",
    vocabulary: {
      term: "die Automatisierung",
      definition: "die Übertragung wiederkehrender Aufgaben an technische Systeme",
      options: ["die Automatisierung", "die Einarbeitung", "die Mitbestimmung", "die Gehaltsabrechnung"],
    },
    fill: {
      prompt: "Wenn Maschinen Routineaufgaben übernehmen, können Beschäftigte mehr Zeit für komplexe Tätigkeiten ___.",
      answer: "aufwenden",
      options: ["aufwenden", "kündigen", "übertragen", "versäumen"],
      explainSr: "„Zeit für etwas aufwenden“ znači posvetiti vreme nekoj aktivnosti.",
      explainDe: "„Zeit für etwas aufwenden“ bedeutet, Zeit in eine Tätigkeit zu investieren.",
    },
    situation: {
      prompt: "Ein Betrieb führt automatische Lagertechnik ein. Welche Aufgabe sollte vor der Umstellung erledigt werden?",
      answer: "Die Beschäftigten frühzeitig informieren und ihre künftigen Aufgaben planen.",
      options: [
        "Die Beschäftigten frühzeitig informieren und ihre künftigen Aufgaben planen.",
        "Die Technik ohne Sicherheitsprüfung in Betrieb nehmen.",
        "Alle Rückfragen als Widerstand bewerten.",
        "Die Beschäftigten erst nach der Umstellung einbeziehen.",
      ],
      explainSr: "Rana komunikacija i planiranje smanjuju rizik i omogućavaju pripremu zaposlenih.",
      explainDe: "Frühe Information und Planung verringern Risiken und ermöglichen Vorbereitung.",
    },
    sentence: "Je zuverlässiger die Daten sind, desto besser lassen sich automatisierte Abläufe überwachen.",
    grammar: {
      prompt: "Dopuni konstrukciju: Je stärker ein Beruf automatisiert wird, ___ wichtiger werden Beratung und Problemlösung.",
      answer: "desto",
      options: ["desto", "obwohl", "damit", "während"],
      explainSr: "U poređenju „je … desto …“ oba dela stoje u glavnim rečenicama sa glagolom na drugom mestu.",
      explainDe: "Bei „je … desto …“ stehen beide Teile als Hauptsätze mit Verbzweitstellung.",
    },
    reading: {
      text: "Ein Logistikzentrum setzt autonome Fahrzeuge ein, um Waren innerhalb der Halle zu transportieren. Die Beschäftigten kontrollieren nun den Zustand der Anlagen und lösen Störungen. Die Unternehmensleitung hat dafür eine technische Schulung eingerichtet. Die Zahl der Arbeitsplätze blieb zunächst unverändert.",
      task: {
        prompt: "Wie hat sich die Arbeit der Beschäftigten verändert?",
        answer: "Sie überwachen Anlagen und beheben Störungen, statt Waren manuell zu transportieren.",
        options: [
          "Sie überwachen Anlagen und beheben Störungen, statt Waren manuell zu transportieren.",
          "Sie verlieren sofort alle Arbeitsplätze.",
          "Sie übernehmen ausschließlich die Entwicklung der Fahrzeuge.",
          "Sie arbeiten weiterhin ohne technische Systeme.",
        ],
        explainSr: "Opis pokazuje promenu zadataka, ne trenutno ukidanje radnih mesta.",
        explainDe: "Der Text beschreibt veränderte Aufgaben, nicht einen sofortigen Stellenabbau.",
      },
    },
    listening: {
      text: "Das neue System übernimmt künftig die Erfassung standardisierter Bestellungen. Die Mitarbeitenden sollen sich stärker um Sonderfälle und die Beratung unserer Kundschaft kümmern. Für diese Aufgaben beginnt im kommenden Monat eine interne Qualifizierung.",
      task: {
        prompt: "Poslušaj obaveštenje i odaberi koje nove zadatke zaposleni preuzimaju.",
        answer: "Sie bearbeiten Sonderfälle und beraten Kundinnen und Kunden.",
        options: [
          "Sie bearbeiten Sonderfälle und beraten Kundinnen und Kunden.",
          "Sie erfassen weiterhin jede Bestellung manuell.",
          "Sie programmieren allein das gesamte System.",
          "Sie übernehmen keine zusätzlichen Aufgaben.",
        ],
        explainSr: "Automatizacija standardnih narudžbina oslobađa vreme za posebne slučajeve i savetovanje.",
        explainDe: "Die Automatisierung von Standardbestellungen schafft Zeit für Sonderfälle und Beratung.",
      },
    },
    translation: {
      prompt: "Prevedi na nemački: Automatizacija može da zameni pojedinačne zadatke, ali ne i svu stručnu procenu.",
      answer: "Automatisierung kann einzelne Aufgaben ersetzen, aber nicht jede fachliche Einschätzung.",
      alternative: "Die Automatisierung kann einzelne Tätigkeiten ersetzen, jedoch nicht jede fachliche Beurteilung.",
      explainSr: "Suprotni veznik „aber“ povezuje dve tvrdnje; „fachliche Einschätzung“ znači stručna procena.",
      explainDe: "„Aber“ verbindet gegensätzliche Aussagen; „fachliche Einschätzung“ bezeichnet ein professionelles Urteil.",
    },
    writing: {
      prompt: "Napiši 120–150 reči na nemačkom: proceni kako automatizacija može promeniti zadatke u jednoj delatnosti i predloži podršku zaposlenima.",
      sample: "Automatisierung verändert Tätigkeiten, aber ihre Folgen hängen von der jeweiligen Branche ab. In einem Lager können Systeme beispielsweise Waren transportieren und Bestände erfassen. Beschäftigte übernehmen dann häufiger die Überwachung der Technik und die Lösung unerwarteter Probleme. Das verlangt neue Kompetenzen, etwa technisches Verständnis und sorgfältige Kommunikation. Unternehmen sollten ihre Mitarbeitenden deshalb nicht erst nach der Einführung neuer Systeme informieren. Besser ist es, Aufgaben gemeinsam zu analysieren und passende Schulungen anzubieten. Auch ein schrittweiser Übergang kann helfen, Unsicherheiten zu verringern. Entscheidend ist, dass Produktivitätsgewinne nicht ausschließlich dem Betrieb zugutekommen. Wenn Beschäftigte an Verbesserungen beteiligt werden und Entwicklungsmöglichkeiten erhalten, kann Automatisierung die Arbeit sinnvoll ergänzen, statt Menschen lediglich zu ersetzen. Eine regelmäßige Auswertung macht sichtbar, ob die Veränderungen tatsächlich allen Beteiligten nutzen.",
      requiredTerms: ["Automatisierung", "Tätigkeiten", "Schulungen"],
      criteria: ["Beschreibe eine konkrete Veränderung.", "Nenne eine Chance und ein Risiko.", "Begründe eine Unterstützungsmaßnahme."],
    },
    speaking: {
      prompt: "Ein Mitarbeiter befürchtet, dass ein neues System seine Stelle überflüssig macht. Welche Reaktion zeigt Verständnis und bietet einen nächsten Schritt?",
      answer: "Lass uns gemeinsam prüfen, welche Aufgaben sich verändern und welche Schulung dir beim Übergang helfen könnte.",
      options: [
        "Lass uns gemeinsam prüfen, welche Aufgaben sich verändern und welche Schulung dir beim Übergang helfen könnte.",
        "Du brauchst dir keine Gedanken zu machen; wir müssen nichts erklären.",
        "Wer Fragen stellt, verhindert jeden Fortschritt.",
        "Wir entscheiden erst nach der Einführung, ob Unterstützung nötig ist.",
      ],
      explainSr: "Odgovor priznaje zabrinutost i nudi konkretan razgovor o zadacima i obuci.",
      explainDe: "Die Antwort nimmt die Sorge ernst und bietet ein konkretes Gespräch über Aufgaben und Weiterbildung an.",
    },
  },
  {
    title: "Kompetencije budućnosti",
    titleDe: "Zukunftskompetenzen",
    vocabulary: {
      term: "die Problemlösungskompetenz",
      definition: "die Fähigkeit, Schwierigkeiten systematisch zu analysieren und geeignete Lösungen zu entwickeln",
      options: ["die Problemlösungskompetenz", "die Anwesenheitspflicht", "die Lohnabrechnung", "die Betriebszugehörigkeit"],
    },
    fill: {
      prompt: "Wer lebenslang lernt, kann seine Kenntnisse an neue berufliche Anforderungen ___.",
      answer: "anpassen",
      options: ["anpassen", "vermeiden", "kündigen", "verleihen"],
      explainSr: "„Kenntnisse an Anforderungen anpassen“ je prirodna kolokacija.",
      explainDe: "„Kenntnisse an Anforderungen anpassen“ ist eine passende Verbindung.",
    },
    situation: {
      prompt: "Ein Team muss ein Problem lösen, für das es noch keine feste Anleitung gibt. Welche Kompetenz ist besonders gefragt?",
      answer: "Kritisches Denken und die Fähigkeit, gemeinsam verschiedene Lösungen abzuwägen.",
      options: [
        "Kritisches Denken und die Fähigkeit, gemeinsam verschiedene Lösungen abzuwägen.",
        "Möglichst viele Informationen ungeprüft weiterzugeben.",
        "Auf eine Entscheidung zu verzichten, bis alle Risiken ausgeschlossen sind.",
        "Nur bereits bekannte Schritte zu wiederholen.",
      ],
      explainSr: "Situacija traži kritičku procenu, saradnju i izbor između mogućih rešenja.",
      explainDe: "Die Situation verlangt kritische Bewertung, Zusammenarbeit und eine begründete Auswahl.",
    },
    sentence: "Wer fachliches Wissen mit Kommunikationsfähigkeit verbindet, kann Veränderungen konstruktiv begleiten.",
    grammar: {
      prompt: "Dopuni relativnu rečenicu: Eine wichtige Fähigkeit, ___ viele Arbeitgeber achten, ist die Lernbereitschaft.",
      answer: "auf die",
      options: ["auf die", "an der", "mit dem", "für das"],
      explainSr: "Glagol „achten auf“ traži akuzativ; „Fähigkeit“ je ženskog roda.",
      explainDe: "„Achten auf“ verlangt den Akkusativ; „Fähigkeit“ ist feminin.",
    },
    reading: {
      text: "Eine Befragung von Personalverantwortlichen nennt neben Fachwissen auch Selbstorganisation und Kommunikationsfähigkeit als wichtige Kompetenzen. Besonders geschätzt wird die Bereitschaft, Rückmeldungen anzunehmen und neues Wissen anzuwenden. Ein formaler Abschluss bleibt relevant, reicht für sich allein aber nicht immer aus.",
      task: {
        prompt: "Welche Aussage gibt das Ergebnis am besten wieder?",
        answer: "Neben Fachwissen werden übertragbare und soziale Kompetenzen zunehmend berücksichtigt.",
        options: [
          "Neben Fachwissen werden übertragbare und soziale Kompetenzen zunehmend berücksichtigt.",
          "Ein Abschluss ist in allen Berufen bedeutungslos.",
          "Nur Selbstorganisation entscheidet über eine Einstellung.",
          "Rückmeldungen spielen laut Befragung keine Rolle.",
        ],
        explainSr: "Rezultat ističe dodatne kompetencije uz stručna znanja, a ne njihovu zamenu.",
        explainDe: "Die Ergebnisse betonen zusätzliche Kompetenzen neben dem Fachwissen, nicht an dessen Stelle.",
      },
    },
    listening: {
      text: "Für die neue Projektgruppe suchen wir keine Person, die bereits jede Antwort kennt. Wichtig ist vielmehr, dass sie Informationen kritisch prüft, Fragen stellt und ihre Vorschläge verständlich begründet. Erfahrungen mit digitalen Werkzeugen sind hilfreich, aber keine zwingende Voraussetzung.",
      task: {
        prompt: "Poslušaj opis profila i izaberi osobinu koja se najviše naglašava.",
        answer: "Informationen kritisch prüfen und Vorschläge nachvollziehbar begründen.",
        options: [
          "Informationen kritisch prüfen und Vorschläge nachvollziehbar begründen.",
          "Für jede Frage sofort eine endgültige Antwort kennen.",
          "Digitale Werkzeuge ohne Prüfung einsetzen.",
          "Vorschläge machen, ohne sie zu erklären.",
        ],
        explainSr: "U obaveštenju su najvažniji kritičko proveravanje i obrazlaganje predloga.",
        explainDe: "Besonders betont werden kritisches Prüfen und nachvollziehbares Begründen.",
      },
    },
    translation: {
      prompt: "Prevedi na nemački: Zaposleni će morati neprestano da razvijaju stručne i društvene kompetencije.",
      answer: "Beschäftigte werden ihre fachlichen und sozialen Kompetenzen kontinuierlich weiterentwickeln müssen.",
      alternative: "Arbeitnehmende müssen ihre fachlichen und sozialen Kompetenzen fortlaufend ausbauen.",
      explainSr: "U prvoj varijanti modalni glagol „müssen“ stoji na kraju infinitivne konstrukcije.",
      explainDe: "In der ersten Variante steht das Modalverb „müssen“ am Ende der Infinitivkonstruktion.",
    },
    writing: {
      prompt: "Napiši 120–150 reči na nemačkom: izaberi dve kompetencije važne za budući posao i obrazloži kako se mogu razvijati.",
      sample: "Für die Arbeitswelt der Zukunft halte ich Problemlösungskompetenz und Kommunikationsfähigkeit für besonders wichtig. Neue technische und wirtschaftliche Bedingungen entstehen oft schneller, als feste Regeln angepasst werden können. Deshalb müssen Beschäftigte Informationen bewerten und passende Entscheidungen treffen. Gleichzeitig gelingt Veränderung selten ohne Zusammenarbeit. Wer Ideen verständlich erklärt und andere Perspektiven berücksichtigt, kann Konflikte früh erkennen. Beide Kompetenzen lassen sich im Berufsalltag entwickeln. Unternehmen können gemischte Projektgruppen bilden, in denen Mitarbeitende verschiedene Aufgaben übernehmen. Regelmäßiges Feedback hilft, Fortschritte sichtbar zu machen. Auch kurze Weiterbildungen und gemeinsame Fallstudien sind nützlich. Entscheidend ist, dass Lernen nicht als einmalige Maßnahme verstanden wird. Wenn Beschäftigte Zeit zum Üben erhalten, können sie Fachwissen, Selbstständigkeit und soziale Fähigkeiten verbinden. Diese Fähigkeiten sind heute in vielen Branchen zunehmend gefragt.",
      requiredTerms: ["Problemlösungskompetenz", "Kommunikationsfähigkeit", "Weiterbildung"],
      criteria: ["Erkläre die Bedeutung beider Kompetenzen.", "Nenne konkrete Lernmöglichkeiten.", "Begründe deine Auswahl."],
    },
    speaking: {
      prompt: "In einem Bewerbungsgespräch bittet man dich, eine Kompetenz zu nennen, die du weiterentwickeln möchtest. Welche Antwort ist überzeugend?",
      answer: "Ich möchte meine Präsentationsfähigkeit verbessern und übe deshalb, Ergebnisse kürzer und zielgruppengerecht darzustellen.",
      options: [
        "Ich möchte meine Präsentationsfähigkeit verbessern und übe deshalb, Ergebnisse kürzer und zielgruppengerecht darzustellen.",
        "Ich habe keine Kompetenz, an der ich arbeiten könnte.",
        "Ich möchte mich verbessern, aber Rückmeldungen interessieren mich nicht.",
        "Präsentieren ist unwichtig, weil Informationen immer schriftlich vorliegen.",
      ],
      explainSr: "Odgovor navodi konkretan cilj i način na koji kandidat radi na njemu.",
      explainDe: "Die Antwort nennt ein konkretes Entwicklungsziel und eine passende Maßnahme.",
    },
  },
  {
    title: "Promena karijere",
    titleDe: "Berufliche Neuorientierung",
    vocabulary: {
      term: "der Quereinstieg",
      definition: "der Wechsel in ein Berufsfeld, für das man nicht den üblichen Ausbildungsweg durchlaufen hat",
      options: ["der Quereinstieg", "die Gehaltsabrechnung", "die Abwesenheitsnotiz", "der Arbeitsweg"],
    },
    fill: {
      prompt: "Bei einem beruflichen Wechsel lassen sich viele bisher erworbene Fähigkeiten auf neue Aufgaben ___.",
      answer: "übertragen",
      options: ["übertragen", "kündigen", "verzögern", "vermeiden"],
      explainSr: "„Fähigkeiten auf Aufgaben übertragen“ znači primeniti stečene veštine u novom kontekstu.",
      explainDe: "„Fähigkeiten auf Aufgaben übertragen“ bedeutet, vorhandene Kompetenzen in einem neuen Kontext zu nutzen.",
    },
    situation: {
      prompt: "Eine erfahrene Buchhalterin möchte in die Datenanalyse wechseln. Was ist ein sinnvoller erster Schritt?",
      answer: "Ihre übertragbaren Kenntnisse erfassen und gezielt fehlende Fachkenntnisse ergänzen.",
      options: [
        "Ihre übertragbaren Kenntnisse erfassen und gezielt fehlende Fachkenntnisse ergänzen.",
        "Alle bisherigen Berufserfahrungen aus dem Lebenslauf entfernen.",
        "Sich ohne Vorbereitung auf jede Stelle bewerben.",
        "Den Wechsel planen, ohne den Arbeitsmarkt zu prüfen.",
      ],
      explainSr: "Plan treba povezati postojeće kompetencije sa zahtevima novog polja.",
      explainDe: "Die Planung sollte vorhandene Kompetenzen mit den Anforderungen des neuen Feldes verbinden.",
    },
    sentence: "Bevor sie eine neue Laufbahn einschlägt, sollte sie ihre bisherigen Erfahrungen systematisch auswerten.",
    grammar: {
      prompt: "Dopuni infinitivnu konstrukciju: Er entschied sich, ___ beruflich neu zu orientieren.",
      answer: "sich",
      options: ["sich", "ihn", "daran", "damit"],
      explainSr: "Povratni glagol je „sich neu orientieren“; zamenica se nalazi uz infinitiv.",
      explainDe: "Das reflexive Verb lautet „sich neu orientieren“; das Pronomen gehört zum Infinitiv.",
    },
    reading: {
      text: "Nach zwölf Jahren im Einzelhandel wechselte Frau Demir in die Personalentwicklung. Ihre Erfahrung im Umgang mit Kundschaft half ihr, Gespräche sicher zu führen. Für die neue Stelle ergänzte sie Kenntnisse im Arbeitsrecht durch einen berufsbegleitenden Kurs. Der Wechsel dauerte länger als erwartet, wurde aber schrittweise vorbereitet.",
      task: {
        prompt: "Welche zwei Faktoren unterstützten den Wechsel?",
        answer: "Übertragbare Gesprächserfahrung und eine gezielte Weiterbildung.",
        options: [
          "Übertragbare Gesprächserfahrung und eine gezielte Weiterbildung.",
          "Ein sofortiger Wechsel ohne zusätzliche Kenntnisse.",
          "Die Aufgabe ihrer bisherigen Berufserfahrung.",
          "Ein Kurs, der keinen Bezug zur neuen Stelle hatte.",
        ],
        explainSr: "Kandidatkinja je iskoristila prenosivo iskustvo i dopunila znanja relevantnim kursom.",
        explainDe: "Sie nutzte übertragbare Erfahrung und ergänzte ihr Wissen durch einen passenden Kurs.",
      },
    },
    listening: {
      text: "Ich habe lange im technischen Kundendienst gearbeitet. Dort habe ich gelernt, komplexe Probleme verständlich zu erklären. Jetzt möchte ich in die Schulung wechseln. Dafür brauche ich noch mehr Erfahrung mit der Planung von Lernmaterialien, aber meine Kommunikationskenntnisse kann ich direkt einsetzen.",
      task: {
        prompt: "Poslušaj opis promene karijere i izaberi prenosivu kompetenciju.",
        answer: "Komplexe Probleme verständlich erklären.",
        options: [
          "Komplexe Probleme verständlich erklären.",
          "Lernmaterialien bereits jahrelang geplant haben.",
          "Den bisherigen Beruf ohne Begründung verlassen.",
          "Auf zusätzliche Weiterbildung verzichten.",
        ],
        explainSr: "Govornik izdvaja objašnjavanje složenih problema kao veštinu koju već može da koristi.",
        explainDe: "Die Person nennt das verständliche Erklären komplexer Probleme als direkt übertragbare Fähigkeit.",
      },
    },
    translation: {
      prompt: "Prevedi na nemački: Pre nego što promenim struku, želim da procenim svoje prenosive veštine.",
      answer: "Bevor ich mein Berufsfeld wechsle, möchte ich meine übertragbaren Kompetenzen einschätzen.",
      alternative: "Bevor ich beruflich neu starte, möchte ich meine übertragbaren Fähigkeiten beurteilen.",
      explainSr: "„Bevor“ uvodi vremensku zavisnu rečenicu; glagol „wechsle“ stoji na kraju.",
      explainDe: "„Bevor“ leitet einen temporalen Nebensatz ein; „wechsle“ steht am Ende.",
    },
    writing: {
      prompt: "Napiši 120–150 reči na nemačkom: predstavi plan za promenu karijere i poveži dosadašnje iskustvo sa novim ciljem.",
      sample: "Eine berufliche Neuorientierung sollte nicht nur auf einer spontanen Entscheidung beruhen. Zuerst ist es sinnvoll, die eigenen Interessen und übertragbaren Kompetenzen zu analysieren. Wer beispielsweise im Kundenservice gearbeitet hat, bringt häufig Erfahrung in Gesprächsführung und Problemlösung mit. Diese Fähigkeiten können auch in Beratung, Schulung oder Personalentwicklung nützlich sein. Danach sollte man prüfen, welche Fachkenntnisse für das neue Berufsfeld fehlen. Ein kurzer Kurs oder ein Praktikum kann helfen, die Anforderungen realistisch kennenzulernen. Wichtig ist außerdem, finanzielle und zeitliche Bedingungen zu berücksichtigen. Ein schrittweiser Übergang verringert das Risiko. Meiner Meinung nach gelingt ein Wechsel am besten, wenn persönliche Motivation und sorgfältige Planung zusammenkommen. So wird aus einer Idee ein nachvollziehbarer Karriereplan. Eine Beratung kann zusätzlich klären, welche Schritte finanziell und zeitlich realistisch sind.",
      requiredTerms: ["Neuorientierung", "Kompetenzen", "Karriereplan"],
      criteria: ["Nenne ein bisheriges und ein neues Berufsfeld.", "Zeige den Transfer mindestens einer Fähigkeit.", "Beschreibe einen realistischen nächsten Schritt."],
    },
    speaking: {
      prompt: "Ein Bekannter fragt, ob seine bisherige Erfahrung für einen Berufswechsel überhaupt nützlich ist. Was sagst du?",
      answer: "Lass uns deine bisherigen Aufgaben mit den Anforderungen der neuen Stelle vergleichen; dabei finden wir wahrscheinlich übertragbare Fähigkeiten.",
      options: [
        "Lass uns deine bisherigen Aufgaben mit den Anforderungen der neuen Stelle vergleichen; dabei finden wir wahrscheinlich übertragbare Fähigkeiten.",
        "Deine bisherige Erfahrung zählt bei einem Wechsel grundsätzlich nicht.",
        "Du solltest dich bewerben, bevor du dich über die Stelle informierst.",
        "Ein Wechsel ist nur möglich, wenn du alle Kenntnisse bereits besitzt.",
      ],
      explainSr: "Odgovor podstiče procenu prenosivih kompetencija umesto neosnovanog odbacivanja iskustva.",
      explainDe: "Die Antwort regt dazu an, übertragbare Kompetenzen zu prüfen, statt Erfahrung pauschal abzuwerten.",
    },
  },
  {
    title: "Profesionalno umrežavanje",
    titleDe: "Professionelles Networking",
    vocabulary: {
      term: "der fachliche Austausch",
      definition: "das Gespräch über berufliche Erfahrungen, Wissen und aktuelle Entwicklungen",
      options: ["der fachliche Austausch", "die Probezeit", "die Kündigungsfrist", "die Lohnsteuer"],
    },
    fill: {
      prompt: "Ein berufliches Netzwerk entsteht nicht allein durch Kontakte; es muss durch regelmäßigen Austausch ___.",
      answer: "gepflegt werden",
      options: ["gepflegt werden", "gekündigt werden", "verschoben werden", "beantragt werden"],
      explainSr: "„Ein Netzwerk pflegen“ znači održavati profesionalne kontakte.",
      explainDe: "„Ein Netzwerk pflegen“ bedeutet, berufliche Kontakte aktiv zu erhalten.",
    },
    situation: {
      prompt: "Bei einer Fachveranstaltung möchtest du eine Person ansprechen, deren Vortrag dich interessiert hat. Was ist passend?",
      answer: "Stellen Sie eine konkrete Frage zum Vortrag und stellen Sie sich kurz vor.",
      options: [
        "Stellen Sie eine konkrete Frage zum Vortrag und stellen Sie sich kurz vor.",
        "Bitten Sie sofort um eine Empfehlung, ohne das Gespräch einzuleiten.",
        "Unterbrechen Sie die Person, um den eigenen Lebenslauf vorzulesen.",
        "Fragen Sie nach privaten Informationen, die nicht zum Anlass passen.",
      ],
      explainSr: "Konkretno pitanje o predavanju otvara razgovor prirodno i profesionalno.",
      explainDe: "Eine konkrete Frage zum Vortrag eröffnet das Gespräch sachlich und professionell.",
    },
    sentence: "Nachdem sie den Vortrag aufmerksam verfolgt hatte, stellte sie der Referentin eine fachliche Frage.",
    grammar: {
      prompt: "Dopuni predlog: Der Austausch ___ Fachleuten kann neue Perspektiven eröffnen.",
      answer: "mit",
      options: ["mit", "wegen", "trotz", "gegen"],
      explainSr: "Imenica „Austausch“ u ovom značenju koristi predlog „mit“ i dativ.",
      explainDe: "Das Nomen „Austausch“ verwendet in dieser Bedeutung „mit“ plus Dativ.",
    },
    reading: {
      text: "Auf einer Branchenkonferenz tauschte sich Herr Yilmaz mit Fachleuten aus mehreren Unternehmen aus. Er stellte Fragen zu einer neuen Weiterbildung und bot an, seine Erfahrungen mit einem ähnlichen Projekt zu teilen. Daraus entstand später eine Einladung zu einem gemeinsamen Online-Seminar.",
      task: {
        prompt: "Was führte zu der späteren Einladung?",
        answer: "Ein fachliches Gespräch, bei dem beide Seiten Wissen austauschten.",
        options: [
          "Ein fachliches Gespräch, bei dem beide Seiten Wissen austauschten.",
          "Eine sofortige Bewerbung um eine Stelle.",
          "Ein privates Treffen ohne Bezug zum Beruf.",
          "Die Weitergabe vertraulicher Unternehmensdaten.",
        ],
        explainSr: "Poziv je nastao posle razgovora u kom su obe strane ponudile stručno znanje.",
        explainDe: "Die Einladung entstand nach einem Gespräch, in dem beide Seiten Fachwissen teilten.",
      },
    },
    listening: {
      text: "Guten Tag, Frau Schneider. Ihr Beitrag zur beruflichen Weiterbildung hat mich besonders interessiert. Ich beschäftige mich derzeit mit ähnlichen Lernformaten. Darf ich Sie fragen, welche Erfahrungen Sie mit kurzen Online-Kursen gemacht haben?",
      task: {
        prompt: "Poslušaj uvod u razgovor i odaberi razlog zbog kog se osoba obraća sagovornici.",
        answer: "Sie möchte sich fachlich über Online-Kurse austauschen.",
        options: [
          "Sie möchte sich fachlich über Online-Kurse austauschen.",
          "Sie möchte sofort eine private Verabredung treffen.",
          "Sie fordert eine vertrauliche Personalakte an.",
          "Sie möchte den Vortrag ohne Bezug zum Thema kritisieren.",
        ],
        explainSr: "Sagovornik se poziva na temu predavanja i postavlja stručno pitanje.",
        explainDe: "Die Person bezieht sich auf den Vortrag und stellt eine fachliche Frage.",
      },
    },
    translation: {
      prompt: "Prevedi na nemački: Redovno održavam kontakte sa stručnjacima iz svoje oblasti.",
      answer: "Ich pflege regelmäßig Kontakte zu Fachleuten aus meinem Bereich.",
      alternative: "Ich stehe regelmäßig mit Fachleuten aus meinem Bereich in Kontakt.",
      explainSr: "„Kontakte pflegen“ i „in Kontakt stehen“ su prirodne varijante za održavanje kontakata.",
      explainDe: "„Kontakte pflegen“ und „in Kontakt stehen“ sind natürliche Formulierungen.",
    },
    writing: {
      prompt: "Napiši 120–150 reči na nemačkom: predloži kako da profesionalno proširiš mrežu kontakata, bez nametljivog pristupa.",
      sample: "Ein berufliches Netzwerk lässt sich am besten durch echten fachlichen Austausch aufbauen. Zunächst kann man Veranstaltungen besuchen, die zu den eigenen Interessen passen. Dort sollte man nicht möglichst viele Visitenkarten sammeln, sondern aufmerksam zuhören und konkrete Fragen stellen. Ein kurzer Bezug zu einem Vortrag erleichtert den Gesprächseinstieg. Danach ist es sinnvoll, den Kontakt mit einer persönlichen Nachricht zu pflegen, zum Beispiel mit einem passenden Artikel oder einem Dank für das Gespräch. Wichtig ist, auch selbst etwas anzubieten: Erfahrungen, Hinweise oder Unterstützung bei einer gemeinsamen Frage. Ein Netzwerk funktioniert nicht als Einbahnstraße. Wer langfristig respektvoll kommuniziert und Absprachen einhält, baut Vertrauen auf. So entstehen berufliche Beziehungen, die beiden Seiten neue Perspektiven eröffnen können. So bleiben Gespräche auch nach der Veranstaltung in guter Erinnerung.",
      requiredTerms: ["fachlichen Austausch", "Kontakt", "Vertrauen"],
      criteria: ["Beschreibe mindestens zwei konkrete Schritte.", "Zeige, wie beide Seiten profitieren.", "Achte auf einen respektvollen Ton."],
    },
    speaking: {
      prompt: "Du möchtest nach einem Fachvortrag den Kontakt zu einer Referentin halten. Welche Formulierung ist angemessen?",
      answer: "Vielen Dank für den aufschlussreichen Vortrag. Wären Sie einverstanden, wenn ich Ihnen später eine kurze Frage zu Ihrer Studie schicke?",
      options: [
        "Vielen Dank für den aufschlussreichen Vortrag. Wären Sie einverstanden, wenn ich Ihnen später eine kurze Frage zu Ihrer Studie schicke?",
        "Geben Sie mir sofort Ihre private Telefonnummer.",
        "Schicken Sie mir alle internen Unterlagen Ihres Unternehmens.",
        "Ich habe nicht zugehört, aber wir sollten uns unbedingt vernetzen.",
      ],
      explainSr: "Učtiva formulacija zahvaljuje, navodi povod i traži saglasnost za sledeći kontakt.",
      explainDe: "Die höfliche Formulierung nennt den Anlass und fragt nach Zustimmung zum weiteren Kontakt.",
    },
  },
  {
    title: "Vođenje i odgovornost",
    titleDe: "Führung und Verantwortung",
    vocabulary: {
      term: "die Entscheidungsbefugnis",
      definition: "das Recht, innerhalb eines bestimmten Aufgabenbereichs verbindliche Entscheidungen zu treffen",
      options: ["die Entscheidungsbefugnis", "die Überstundenregelung", "die Bewerbungsmappe", "der Urlaubsanspruch"],
    },
    fill: {
      prompt: "Eine Führungskraft sollte Aufgaben klar delegieren und zugleich die notwendige Unterstützung ___.",
      answer: "sicherstellen",
      options: ["sicherstellen", "verbergen", "widerrufen", "verwechseln"],
      explainSr: "„Unterstützung sicherstellen“ znači obezbediti potrebnu podršku.",
      explainDe: "„Unterstützung sicherstellen“ bedeutet, die nötige Hilfe zu gewährleisten.",
    },
    situation: {
      prompt: "Ein Projekt gerät in Verzug. Was sollte die verantwortliche Leitung zuerst tun?",
      answer: "Ursachen und Auswirkungen gemeinsam klären und danach Prioritäten festlegen.",
      options: [
        "Ursachen und Auswirkungen gemeinsam klären und danach Prioritäten festlegen.",
        "Einzelne Beschäftigte öffentlich beschuldigen.",
        "Den Zeitplan ignorieren und keine Information weitergeben.",
        "Alle Aufgaben ohne Rücksprache neu verteilen.",
      ],
      explainSr: "Odgovoran pristup prvo utvrđuje činjenice, a zatim dogovara prioritete.",
      explainDe: "Verantwortungsvolles Handeln klärt zuerst die Fakten und legt anschließend Prioritäten fest.",
    },
    sentence: "Nachdem die Verantwortlichkeiten geklärt worden waren, konnte das Team die Aufgaben neu verteilen.",
    grammar: {
      prompt: "Dopuni Konjunktiv II: Eine gute Leitung ___ bei wichtigen Entscheidungen auch unterschiedliche Perspektiven berücksichtigen.",
      answer: "würde",
      options: ["würde", "wird", "wurde", "hat"],
      explainSr: "„Würde“ + infinitiv izražava moguću ili preporučenu radnju.",
      explainDe: "„Würde“ plus Infinitiv drückt eine mögliche oder empfohlene Handlung aus.",
    },
    reading: {
      text: "Als ein Liefertermin gefährdet war, informierte die Projektleiterin zuerst alle Beteiligten. Danach ließ sie die Ursachen prüfen und bat das Team, zwei alternative Zeitpläne vorzulegen. Die Entscheidung über zusätzliche Ressourcen wurde gemeinsam mit der Abteilungsleitung getroffen.",
      task: {
        prompt: "Wodurch zeigte die Projektleiterin Verantwortung?",
        answer: "Sie informierte die Beteiligten, prüfte die Lage und stimmte die Entscheidung ab.",
        options: [
          "Sie informierte die Beteiligten, prüfte die Lage und stimmte die Entscheidung ab.",
          "Sie verschwieg das Risiko bis zum Liefertermin.",
          "Sie entschied ohne Informationen und ohne Rücksprache.",
          "Sie übertrug die Verantwortung vollständig an das Team.",
        ],
        explainSr: "Tekst prikazuje transparentno informisanje, proveru uzroka i usaglašenu odluku.",
        explainDe: "Der Text zeigt transparente Information, Ursachenprüfung und eine abgestimmte Entscheidung.",
      },
    },
    listening: {
      text: "Ich übernehme die Koordination des Projekts. Für die fachlichen Entscheidungen sind jedoch die jeweiligen Teilgruppen verantwortlich. Bitte meldet Risiken frühzeitig, damit wir gemeinsam reagieren können. Am Freitag überprüfen wir, ob die vereinbarten Schritte realistisch sind.",
      task: {
        prompt: "Poslušaj poruku i odredi šta treba uraditi kada se pojavi rizik.",
        answer: "Das Risiko früh melden, damit gemeinsam reagiert werden kann.",
        options: [
          "Das Risiko früh melden, damit gemeinsam reagiert werden kann.",
          "Das Problem bis zum nächsten Monat verschweigen.",
          "Alle Entscheidungen der Koordination überlassen.",
          "Die vereinbarten Aufgaben ohne Prüfung fortsetzen.",
        ],
        explainSr: "Govornik traži rano prijavljivanje rizika radi zajedničke reakcije.",
        explainDe: "Die Person fordert, Risiken früh zu melden, damit das Team gemeinsam reagieren kann.",
      },
    },
    translation: {
      prompt: "Prevedi na nemački: Odgovornost ne znači da jedna osoba mora sama da donosi svaku odluku.",
      answer: "Verantwortung bedeutet nicht, dass eine Person jede Entscheidung allein treffen muss.",
      alternative: "Verantwortung heißt nicht, dass eine einzelne Person alle Entscheidungen allein treffen muss.",
      explainSr: "„Bedeutet nicht, dass …“ uvodi zavisnu rečenicu sa glagolom na kraju.",
      explainDe: "„Bedeutet nicht, dass …“ leitet einen Nebensatz mit Verbendstellung ein.",
    },
    writing: {
      prompt: "Napiši 120–150 reči na nemačkom: opiši kako rukovodilac može da preuzme odgovornost za problem, a da pritom uključi tim.",
      sample: "Eine verantwortungsvolle Führungskraft muss nicht jede Aufgabe selbst erledigen. Sie sollte zunächst transparent machen, welche Ziele und Zuständigkeiten gelten. Wenn ein Problem entsteht, ist es wichtig, die Ursachen zu prüfen, statt vorschnell Schuldige zu suchen. Das Team kann wertvolle Informationen beitragen, weil seine Mitglieder oft nahe an den täglichen Abläufen arbeiten. Die Leitung sollte deshalb unterschiedliche Perspektiven anhören und anschließend eine klare Entscheidung treffen. Delegation bedeutet dabei nicht, Verantwortung abzugeben. Vielmehr müssen Aufgaben, Fristen und notwendige Unterstützung vereinbart werden. Auch die Folgen einer Entscheidung sollten überprüft werden. Meiner Ansicht nach entsteht Vertrauen, wenn eine Führungskraft zu ihren Entscheidungen steht und zugleich offen für Korrekturen bleibt. Regelmäßige Gespräche über Fortschritte und Schwierigkeiten gehören ebenfalls dazu und schaffen zusätzliche Verlässlichkeit. So wächst Vertrauen.",
      requiredTerms: ["Verantwortung", "Zuständigkeiten", "Entscheidung"],
      criteria: ["Beschreibe konkrete Handlungsschritte.", "Zeige die Rolle des Teams.", "Begründe, wie dadurch Vertrauen entsteht."],
    },
    speaking: {
      prompt: "Ein Teammitglied macht auf einen Fehler in deiner Entscheidung aufmerksam. Wie reagierst du professionell?",
      answer: "Danke für den Hinweis. Lass uns die Auswirkungen prüfen und die Entscheidung gegebenenfalls anpassen.",
      options: [
        "Danke für den Hinweis. Lass uns die Auswirkungen prüfen und die Entscheidung gegebenenfalls anpassen.",
        "Meine Entscheidung darf grundsätzlich nicht hinterfragt werden.",
        "Der Fehler ist allein das Problem des Teammitglieds.",
        "Wir sollten den Hinweis ignorieren, damit der Zeitplan unverändert bleibt.",
      ],
      explainSr: "Odgovor prihvata povratnu informaciju i nudi proveru posledica bez izbegavanja odgovornosti.",
      explainDe: "Die Antwort nimmt Rückmeldung an und prüft die Folgen, ohne Verantwortung abzugeben.",
    },
  },
  {
    title: "Motivacija i zadovoljstvo poslom",
    titleDe: "Motivation und Arbeitszufriedenheit",
    vocabulary: {
      term: "die Arbeitszufriedenheit",
      definition: "die positive Bewertung der eigenen Arbeit und ihrer Bedingungen",
      options: ["die Arbeitszufriedenheit", "die Arbeitsbescheinigung", "die Kündigungsfrist", "die Lohnsteuer"],
    },
    fill: {
      prompt: "Anerkennung wirkt besonders glaubwürdig, wenn sie konkret und ___ erfolgt.",
      answer: "zeitnah",
      options: ["zeitnah", "zufällig", "widersprüchlich", "anonym"],
      explainSr: "Pohvala je uverljivija kada se odnosi na konkretan doprinos i stigne ubrzo nakon njega.",
      explainDe: "Anerkennung wirkt glaubwürdiger, wenn sie konkret und zeitnah gegeben wird.",
    },
    situation: {
      prompt: "Eine Mitarbeiterin wirkt seit Wochen erschöpft und zieht sich aus Gesprächen zurück. Was ist eine angemessene erste Reaktion?",
      answer: "Ein vertrauliches Gespräch anbieten und nach Belastungen sowie möglicher Unterstützung fragen.",
      options: [
        "Ein vertrauliches Gespräch anbieten und nach Belastungen sowie möglicher Unterstützung fragen.",
        "Ihre Motivation öffentlich infrage stellen.",
        "Zusätzliche Aufgaben ohne Rücksprache übertragen.",
        "Annehmen, dass sich die Situation von allein löst.",
      ],
      explainSr: "Poverljiv razgovor omogućava da se razumeju uzroci i dogovori podrška bez osuđivanja.",
      explainDe: "Ein vertrauliches Gespräch hilft, Ursachen zu verstehen und Unterstützung ohne Vorwürfe zu vereinbaren.",
    },
    sentence: "Je stärker Beschäftigte ihre Arbeit als sinnvoll erleben, desto eher bleiben sie langfristig engagiert.",
    grammar: {
      prompt: "Dopuni rečenicu: Die Motivation sinkt häufig, ___ Mitarbeitende dauerhaft keine Rückmeldung erhalten.",
      answer: "wenn",
      options: ["wenn", "obwohl", "damit", "sobald"],
      explainSr: "„Wenn“ uvodi uslov ili ponavljanu situaciju; glagol „erhalten“ je na kraju.",
      explainDe: "„Wenn“ leitet eine Bedingung oder wiederkehrende Situation ein; „erhalten“ steht am Ende.",
    },
    reading: {
      text: "Eine Befragung in einem Pflegezentrum zeigt, dass viele Beschäftigte ihre Tätigkeit als sinnvoll erleben. Gleichzeitig nennen sie unvorhersehbare Dienstpläne und fehlende Pausen als Belastungen. Die Leitung führt deshalb feste Übergabezeiten ein und überprüft die Dienstplanung gemeinsam mit den Teams.",
      task: {
        prompt: "Welche Maßnahme reagiert auf die genannten Belastungen?",
        answer: "Die Dienstplanung wird gemeinsam geprüft und durch feste Übergaben ergänzt.",
        options: [
          "Die Dienstplanung wird gemeinsam geprüft und durch feste Übergaben ergänzt.",
          "Die Pausen werden abgeschafft.",
          "Die Beschäftigten sollen Sinnfragen nicht mehr ansprechen.",
          "Die Dienstpläne bleiben ohne Prüfung unverändert.",
        ],
        explainSr: "Predložena mera direktno odgovara na nepredvidive rasporede i otežane smene.",
        explainDe: "Die Maßnahme reagiert direkt auf unvorhersehbare Dienstpläne und belastende Übergaben.",
      },
    },
    listening: {
      text: "Im nächsten Monat starten wir kurze Gespräche zur Arbeitszufriedenheit. Dabei geht es nicht um eine Leistungsbewertung. Wir möchten erfahren, welche Bedingungen die Zusammenarbeit erleichtern und wo Veränderungen nötig sind. Die Rückmeldungen werden vertraulich ausgewertet.",
      task: {
        prompt: "Poslušaj najavu i izaberi cilj razgovora sa zaposlenima.",
        answer: "Arbeitsbedingungen und mögliche Verbesserungen gemeinsam erkennen.",
        options: [
          "Arbeitsbedingungen und mögliche Verbesserungen gemeinsam erkennen.",
          "Eine öffentliche Rangliste der Beschäftigten erstellen.",
          "Leistungsbewertungen ohne Rückmeldung durchführen.",
          "Vertrauliche Aussagen einzelnen Kolleginnen zuordnen.",
        ],
        explainSr: "Razgovori služe poboljšanju uslova, a ne ocenjivanju pojedinaca.",
        explainDe: "Die Gespräche sollen Arbeitsbedingungen verbessern und keine Einzelpersonen bewerten.",
      },
    },
    translation: {
      prompt: "Prevedi na nemački: Zadovoljstvo poslom zavisi i od mogućnosti da utičem na svoj rad.",
      answer: "Arbeitszufriedenheit hängt auch davon ab, ob ich meine Arbeit mitgestalten kann.",
      alternative: "Die Zufriedenheit im Beruf hängt auch davon ab, ob ich meine Arbeit mitgestalten kann.",
      explainSr: "„Davon abhängen, ob …“ zahteva zavisnu rečenicu sa glagolom na kraju.",
      explainDe: "„Davon abhängen, ob …“ verlangt einen Nebensatz mit Verbendstellung.",
    },
    writing: {
      prompt: "Napiši 120–150 reči na nemačkom: predloži dve realne mere za unapređenje zadovoljstva zaposlenih i objasni kako bi se proverio njihov učinak.",
      sample: "Arbeitszufriedenheit hängt von mehreren Faktoren ab. Ein gutes Gehalt ist wichtig, aber auch verlässliche Dienstpläne, Anerkennung und Einfluss auf die eigenen Aufgaben spielen eine Rolle. Unternehmen könnten zunächst regelmäßige vertrauliche Gespräche einführen. So erfahren Führungskräfte, welche Bedingungen den Arbeitsalltag erschweren. Eine zweite Maßnahme wäre, Beschäftigte stärker an der Planung ihrer Aufgaben zu beteiligen. Beide Vorschläge sollten nicht nur angekündigt, sondern überprüft werden. Nach einigen Monaten kann das Team Rückmeldung geben, ob die Zusammenarbeit besser funktioniert und die Belastung gesunken ist. Dabei dürfen einzelne Antworten nicht gegen Beschäftigte verwendet werden. Wenn Mitarbeitende merken, dass ihre Hinweise ernst genommen werden, kann Vertrauen wachsen. Zufriedenheit entsteht nicht durch eine einzelne Aktion, sondern durch konsequente Verbesserungen. Auch kleine, verlässliche Veränderungen können spürbar zur Entlastung beitragen. Das stärkt die Zusammenarbeit.",
      requiredTerms: ["Arbeitszufriedenheit", "Anerkennung", "Belastung"],
      criteria: ["Nenne zwei konkrete Maßnahmen.", "Erkläre, wie ihre Wirkung überprüft wird.", "Berücksichtige die Perspektive der Beschäftigten."],
    },
    speaking: {
      prompt: "Eine Kollegin sagt, dass zusätzliche Anerkennung nichts ändere, solange die Arbeitsbelastung zu hoch sei. Wie reagierst du?",
      answer: "Ich verstehe den Einwand. Anerkennung ist wichtig, aber wir sollten zugleich prüfen, wie sich die Arbeitsbelastung konkret reduzieren lässt.",
      options: [
        "Ich verstehe den Einwand. Anerkennung ist wichtig, aber wir sollten zugleich prüfen, wie sich die Arbeitsbelastung konkret reduzieren lässt.",
        "Anerkennung ersetzt immer ausreichende Pausen und Personal.",
        "Über Belastung sollten Beschäftigte nicht sprechen.",
        "Wenn jemand unzufrieden ist, liegt das ausschließlich an seiner Einstellung.",
      ],
      explainSr: "Odgovor uvažava argument i razlikuje priznanje od rešavanja prevelikog opterećenja.",
      explainDe: "Die Antwort nimmt den Einwand ernst und unterscheidet Anerkennung von der Lösung hoher Belastung.",
    },
  },
  {
    title: "Esej o budućnosti rada",
    titleDe: "Ein Essay über die Zukunft der Arbeit",
    vocabulary: {
      term: "die Prognose",
      definition: "eine begründete Einschätzung darüber, wie sich etwas künftig entwickeln könnte",
      options: ["die Prognose", "die Arbeitsbescheinigung", "die Abmahnung", "die Lohnabrechnung"],
    },
    fill: {
      prompt: "Eine überzeugende These sollte durch nachvollziehbare Gründe und passende Beispiele ___ werden.",
      answer: "gestützt",
      options: ["gestützt", "verschoben", "gekündigt", "verweigert"],
      explainSr: "Pasivna konstrukcija je „durch Gründe gestützt werden“ — potkrepiti razlozima.",
      explainDe: "Die passende Verbindung lautet „durch Gründe gestützt werden“.",
    },
    situation: {
      prompt: "Du schreibst einen Kommentar zur Zukunft der Arbeit. Welche Einleitung führt sachlich in eine kontroverse Frage ein?",
      answer: "Die zunehmende Automatisierung verändert Tätigkeiten; umstritten bleibt jedoch, wie sich dadurch Beschäftigung und Arbeitsqualität entwickeln.",
      options: [
        "Die zunehmende Automatisierung verändert Tätigkeiten; umstritten bleibt jedoch, wie sich dadurch Beschäftigung und Arbeitsqualität entwickeln.",
        "Alle Berufe werden bald verschwinden, und darüber muss man nicht diskutieren.",
        "Ich finde Technik gut, deshalb ist jede Prognose richtig.",
        "Die Zukunft ist kompliziert. Ende.",
      ],
      explainSr: "Uvod postavlja pitanje i priznaje da postoje različiti mogući ishodi.",
      explainDe: "Die Einleitung formuliert eine Frage und berücksichtigt verschiedene mögliche Entwicklungen.",
    },
    sentence: "Obwohl technische Entwicklungen schwer vorherzusagen sind, lassen sich mögliche Folgen systematisch diskutieren.",
    grammar: {
      prompt: "Dopuni konektor: Neue Technologien schaffen Chancen, ___ sie zugleich bestimmte Tätigkeiten verändern.",
      answer: "während",
      options: ["während", "damit", "denn", "deshalb"],
      explainSr: "„Während“ ovde povezuje dve istovremene, suprotstavljene činjenice i uvodi zavisnu rečenicu.",
      explainDe: "„Während“ verbindet hier gleichzeitige, gegensätzliche Entwicklungen und leitet einen Nebensatz ein.",
    },
    reading: {
      text: "Ein Bericht prognostiziert, dass künstliche Intelligenz vor allem standardisierte Aufgaben verändern wird. Die Autorinnen erwarten zugleich neue Tätigkeiten in Beratung, Datenprüfung und Systemaufsicht. Sie betonen jedoch, dass die Auswirkungen davon abhängen, wie Unternehmen Weiterbildung und Mitbestimmung organisieren.",
      task: {
        prompt: "Welche Einschränkung enthält die Prognose?",
        answer: "Die Auswirkungen hängen auch von betrieblichen Entscheidungen ab.",
        options: [
          "Die Auswirkungen hängen auch von betrieblichen Entscheidungen ab.",
          "Alle Tätigkeiten werden im gleichen Maß verschwinden.",
          "Neue Aufgaben entstehen unabhängig von Weiterbildung.",
          "Die Autorinnen schließen jede Unsicherheit aus.",
        ],
        explainSr: "Autorke ne predstavljaju ishod kao siguran; ističu uticaj odluka preduzeća.",
        explainDe: "Die Autorinnen stellen die Entwicklung nicht als sicher dar, sondern betonen betriebliche Entscheidungen.",
      },
    },
    listening: {
      text: "In meinem Vortrag vertrete ich die These, dass neue Technologien die Arbeit nicht automatisch verbessern. Entscheidend ist, ob Beschäftigte an der Gestaltung beteiligt werden. Ich werde zunächst mögliche Vorteile nennen, danach Risiken erläutern und abschließend zwei Bedingungen für einen fairen Wandel vorschlagen.",
      task: {
        prompt: "Poslušaj plan izlaganja i izaberi redosled koji govornik najavljuje.",
        answer: "Vorteile, Risiken und anschließend Bedingungen für einen fairen Wandel.",
        options: [
          "Vorteile, Risiken und anschließend Bedingungen für einen fairen Wandel.",
          "Zuerst ein Fazit, danach persönliche Daten und zuletzt ein neues Thema.",
          "Nur Risiken, ohne These oder Vorschläge.",
          "Eine Liste von Zahlen ohne Bewertung.",
        ],
        explainSr: "Govornik najavljuje prednosti, zatim rizike i na kraju uslove za pravednu promenu.",
        explainDe: "Angekündigt werden Vorteile, Risiken und abschließend Bedingungen für einen fairen Wandel.",
      },
    },
    translation: {
      prompt: "Prevedi na nemački: Iako nijedna prognoza nije potpuno sigurna, argumente možemo zasnovati na dostupnim podacima.",
      answer: "Obwohl keine Prognose völlig sicher ist, können wir unsere Argumente auf verfügbare Daten stützen.",
      alternative: "Auch wenn keine Vorhersage vollständig sicher ist, können wir unsere Argumente auf vorhandene Daten stützen.",
      explainSr: "„Obwohl“ ili „auch wenn“ uvode ustupnu zavisnu rečenicu; „auf Daten stützen“ znači zasnovati na podacima.",
      explainDe: "„Obwohl“ oder „auch wenn“ leiten einen Nebensatz ein; „auf Daten stützen“ bedeutet, Daten als Grundlage zu nutzen.",
    },
    writing: {
      prompt: "Napiši 120–150 reči na nemačkom: iznesi i obrazloži stav o tome kako društvo treba da se pripremi za promene u svetu rada.",
      sample: "Die Zukunft der Arbeit lässt sich nicht genau vorhersagen. Dennoch können Gesellschaft und Unternehmen Entscheidungen treffen, die Beschäftigte auf Veränderungen vorbereiten. Meiner Ansicht nach sollte Weiterbildung während des gesamten Berufslebens zugänglich sein. Technische Kenntnisse sind wichtig, doch ebenso zählen Kommunikation und kritisches Denken. Wenn neue Systeme eingeführt werden, müssen Beschäftigte frühzeitig informiert und an der Gestaltung beteiligt werden. So können praktische Erfahrungen berücksichtigt und Risiken rechtzeitig erkannt werden. Gleichzeitig sollten politische Maßnahmen Menschen unterstützen, deren Tätigkeiten stark verändert werden. Eine faire Arbeitswelt entsteht nicht automatisch durch technischen Fortschritt. Sie hängt davon ab, wie Gewinne verteilt und neue Möglichkeiten zugänglich gemacht werden. Deshalb braucht es sowohl Innovation als auch Verantwortung. Mit diesen Bedingungen kann Wandel neue Chancen eröffnen, ohne soziale Sicherheit zu vernachlässigen.",
      requiredTerms: ["Weiterbildung", "Verantwortung", "Arbeitswelt"],
      criteria: ["Formuliere eine klare These.", "Begründe sie mit mindestens zwei Argumenten.", "Nenne eine konkrete Maßnahme und schließe mit einem Fazit."],
    },
    speaking: {
      prompt: "Im Seminar widerspricht jemand deiner Prognose. Wie hältst du die Diskussion konstruktiv?",
      answer: "Das ist ein wichtiger Einwand. Auf welche Daten stützt sich Ihre Einschätzung, und könnten wir beide Entwicklungen vergleichen?",
      options: [
        "Das ist ein wichtiger Einwand. Auf welche Daten stützt sich Ihre Einschätzung, und könnten wir beide Entwicklungen vergleichen?",
        "Sie liegen falsch; weitere Gründe sind überflüssig.",
        "Ich wiederhole meine These, ohne auf Ihren Einwand einzugehen.",
        "Wir sollten das Gespräch beenden, sobald jemand widerspricht.",
      ],
      explainSr: "Odgovor uvažava protivargument, traži dokaz i predlaže poređenje.",
      explainDe: "Die Antwort würdigt den Einwand, fragt nach Belegen und schlägt einen Vergleich vor.",
    },
  },
];

export const b21Module1Sessions = module1Lessons.map((content, index) =>
  makeSession(content, index + 1),
);
