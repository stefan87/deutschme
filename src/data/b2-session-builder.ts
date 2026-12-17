import type { Question, Session } from "../core/types";

export type B2LessonCase = {
  context: string;
  conclusion: string;
  action: string;
  followup: string;
};

const grammarTasks = [
  {
    fill: ["Die Ergebnisse werden erneut geprüft, ___ die Entscheidung auf einer verlässlichen Grundlage beruht.", "damit", ["obwohl", "während"], "„Damit“ drückt den Zweck der erneuten Prüfung aus."],
    grammar: ["Die Maßnahme ___ bereits vor ihrer Einführung gründlich geprüft worden.", "war", ["wurde", "hat"], "Im Plusquamperfekt Passiv stehen „war“ und das Partizip II mit „worden“."],
    sentence: "Die Ergebnisse sollten veröffentlicht werden, sofern alle Beteiligten zugestimmt haben.",
  },
  {
    fill: ["___ die Kosten zunächst steigen, kann die langfristige Wirkung positiv sein.", "Obwohl", ["Damit", "Sobald"], "„Obwohl“ leitet einen Gegensatz ein."],
    grammar: ["Die Fachleute empfehlen, die Folgen regelmäßig ___.", "zu überprüfen", ["überprüft werden", "überprüfen worden"], "Nach „empfehlen“ steht hier der Infinitiv mit „zu“."],
    sentence: "Obwohl die Umsetzung Zeit benötigt, sollte sie sorgfältig vorbereitet werden.",
  },
  {
    fill: ["Die Beteiligten wurden angehört, ___ unterschiedliche Interessen berücksichtigt werden konnten.", "sodass", ["während", "dennoch"], "„Sodass“ leitet eine Folge ein."],
    grammar: ["Die Sprecherin erklärte, die Daten ___ noch nicht vollständig ausgewertet.", "seien", ["sind", "wären"], "In der indirekten Rede steht hier der Konjunktiv I „seien“."],
    sentence: "Die Beteiligten wurden angehört, sodass unterschiedliche Interessen berücksichtigt werden konnten.",
  },
  {
    fill: ["___ eine Lösung beschlossen wird, müssen mögliche Nebenwirkungen geprüft werden.", "Bevor", ["Obwohl", "Indem"], "„Bevor“ ordnet die Prüfung zeitlich vor den Beschluss ein."],
    grammar: ["___ der Ergebnisse führte zu einer fundierteren Entscheidung.", "Die sorgfältige Auswertung", ["Sorgfältig ausgewertet", "Die Ergebnisse auswerten"], "Die nominalisierte Handlung ist das Subjekt des Satzes."],
    sentence: "Vor der endgültigen Entscheidung müssen mögliche Nebenwirkungen geprüft werden.",
  },
  {
    fill: ["Die Verwaltung passte den Entwurf an, ___ mehrere Gruppen zuvor Kritik geäußert hatten.", "nachdem", ["damit", "obgleich"], "„Nachdem“ bezeichnet eine vorausgegangene Handlung."],
    grammar: ["Die ___ Kriterien müssen für alle Bewerbungen gleichermaßen gelten.", "zu berücksichtigenden", ["berücksichtigt zu", "zu berücksichtigen"], "Die erweiterte Partizipialkonstruktion steht attributiv vor dem Nomen."],
    sentence: "Die zuvor erhobenen Daten wurden mit unabhängigen Quellen verglichen.",
  },
  {
    fill: ["Eine Maßnahme ist nur dann überzeugend, ___ ihre Wirkung überprüfbar ist.", "wenn", ["obwohl", "sodass"], "„Wenn“ formuliert hier eine notwendige Bedingung."],
    grammar: ["Die Befragung wurde wiederholt, ___ die Ergebnisse vergleichbar bleiben.", "damit", ["obwohl", "während"], "Der Nebensatz benennt den Zweck der Wiederholung."],
    sentence: "Eine Maßnahme ist nur dann überzeugend, wenn ihre Wirkung überprüfbar ist.",
  },
  {
    fill: ["Die Reform schafft neue Möglichkeiten; ___ müssen ihre sozialen Folgen beobachtet werden.", "zugleich", ["vorgestern", "allerhöchstens"], "„Zugleich“ verbindet zwei gleichzeitig geltende Aspekte."],
    grammar: ["Die Untersuchung berücksichtigt sowohl die Kosten ___ den erwarteten Nutzen.", "als auch", ["entweder", "sondern"], "Die feste Verbindung lautet „sowohl … als auch“."],
    sentence: "Die Reform schafft neue Möglichkeiten, zugleich müssen ihre sozialen Folgen beobachtet werden.",
  },
  {
    fill: ["Die Empfehlung stützt sich auf mehrere Quellen, ___ ihre Aussagekraft nachvollziehbar ist.", "sodass", ["anstatt", "während"], "„Sodass“ verbindet die Grundlage mit ihrer Folge."],
    grammar: ["Die Daten, ___ die Studie basiert, wurden transparent dokumentiert.", "auf denen", ["mit denen", "deren"], "„Basieren auf“ verlangt den Dativ mit „auf“."],
    sentence: "Die Empfehlung stützt sich auf mehrere Quellen, auf denen die Analyse nachvollziehbar beruht.",
  },
  {
    fill: ["Die Ergebnisse sind aussagekräftig, ___ die Stichprobe ausreichend groß ist.", "sofern", ["obgleich", "sodass"], "„Sofern“ leitet eine Bedingung ein."],
    grammar: ["Als hypothetische Möglichkeit formuliert: Die Fachgruppe ___ den Vorschlag überarbeiten, wenn neue Belege vorlägen.", "würde", ["wird", "wurde"], "Der Konjunktiv II drückt eine hypothetische Folge aus."],
    sentence: "Sofern neue Belege vorliegen, sollte die bisherige Einschätzung überprüft werden.",
  },
  {
    fill: ["Die Entscheidung wird erst getroffen, ___ sämtliche Rückmeldungen ausgewertet worden sind.", "nachdem", ["obwohl", "damit"], "„Nachdem“ leitet die zeitlich vorausgehende Auswertung ein."],
    grammar: ["Die Ergebnisse ___ morgen im Ausschuss vorgestellt.", "werden", ["wurden", "hätten"], "Das Passiv Präsens wird mit „werden“ und Partizip II gebildet."],
    sentence: "Nachdem sämtliche Rückmeldungen ausgewertet worden sind, wird die Entscheidung begründet.",
  },
] as const;

const translations = [
  ["Pre odluke treba razmotriti i moguće dugoročne posljedice.", "Vor der Entscheidung sollten auch mögliche langfristige Folgen berücksichtigt werden."],
  ["Predlog bi trebalo provjeriti na osnovu pouzdanih podataka.", "Der Vorschlag sollte anhand verlässlicher Daten überprüft werden."],
  ["Rezultati će biti uvjerljivi samo ako su izvori jasno navedeni.", "Die Ergebnisse sind nur dann überzeugend, wenn die Quellen klar angegeben werden."],
  ["Iako je mjera skupa, njen učinak ne treba unaprijed odbaciti.", "Obwohl die Maßnahme kostspielig ist, sollte ihre Wirkung nicht vorschnell ausgeschlossen werden."],
  ["Nakon što se saslušaju sve strane, može se pronaći održivo rješenje.", "Nachdem alle Seiten angehört worden sind, kann eine tragfähige Lösung gefunden werden."],
  ["Važno je razlikovati provjerene činjenice od ličnih procjena.", "Es ist wichtig, überprüfte Tatsachen von persönlichen Einschätzungen zu unterscheiden."],
  ["Odluku treba obrazložiti i navesti ograničenja analize.", "Die Entscheidung sollte begründet und die Grenzen der Analyse sollten benannt werden."],
  ["Kako bi se izbjegli nesporazumi, kriterijumi moraju biti transparentni.", "Damit Missverständnisse vermieden werden, müssen die Kriterien transparent sein."],
  ["Novi dokaz mogao bi promijeniti dosadašnju procjenu.", "Ein neuer Beleg könnte die bisherige Einschätzung verändern."],
  ["Zaključak je uvjerljiviji kada se potkrijepi konkretnim primjerom.", "Eine Schlussfolgerung ist überzeugender, wenn sie durch ein konkretes Beispiel gestützt wird."],
] as const;

const sentenceExplanations = [
  "„Sofern“ leitet einen Bedingungsnebensatz ein; das finite Verb steht dort am Ende.",
  "Im Nebensatz mit „obwohl“ steht das finite Verb am Ende; der Hauptsatz verwendet „sollte“ mit einem Infinitiv im Passiv.",
  "„Sodass“ leitet einen Folgesatz ein; das finite Verb steht am Ende des Nebensatzes.",
  "Die vorangestellte Zeitangabe besetzt das erste Satzglied; das finite Verb „müssen“ steht deshalb an zweiter Stelle.",
  "Das Passiv im Präteritum besteht aus „wurden“ und dem Partizip II „verglichen“.",
  "„Wenn“ leitet einen Bedingungsnebensatz ein; das finite Verb „ist“ steht am Ende.",
  "Nach dem Semikolon beginnt ein weiterer Hauptsatz; „zugleich“ steht vor dem finiten Verb an zweiter Stelle.",
  "Der Relativsatz bezieht sich auf „Quellen“; „basieren auf“ verlangt hier den Dativ „auf denen“.",
  "Im Bedingungsnebensatz mit „sofern“ steht das finite Verb am Ende; im Hauptsatz folgt die Empfehlung.",
  "Im „nachdem“-Satz steht die Verbgruppe am Ende; der Hauptsatz beginnt nach dem Komma mit dem finiten Verb.",
] as const;

function question(
  id: string,
  kind: Question["kind"],
  prompt: string,
  answer: string,
  alternatives: [string, string],
  explain: string,
): Question {
  return {
    id,
    kind,
    prompt,
    options: [answer, ...alternatives],
    accept: [answer],
    explain: [explain, explain],
  };
}

export function buildB2Session(
  level: "B2.1" | "B2.2",
  moduleName: string,
  title: string,
  moduleNo: number,
  lessonNo: number,
  lessonCase: B2LessonCase,
): Session {
  const id = `${level}-M${String(moduleNo).padStart(2, "0")}-L${String(lessonNo).padStart(2, "0")}`;
  const bankIndex = (moduleNo + lessonNo - 2 + (level === "B2.2" ? 5 : 0)) % grammarTasks.length;
  const grammar = grammarTasks[bankIndex];
  const translation = translations[bankIndex];
  const sentence = grammar.sentence;
  const questions: Question[] = [
    {
      ...question(
        `${id}-Q01`,
        "read",
        "Welche Schlussfolgerung lässt sich aus dem Fall ziehen?",
        lessonCase.conclusion,
        ["Die Entscheidung kann ohne Prüfung der Folgen getroffen werden.", "Die unterschiedlichen Interessen spielen für die Bewertung keine Rolle."],
        "Die Schlussfolgerung berücksichtigt die im Fall genannten Bedingungen und Folgen.",
      ),
      text: lessonCase.context,
    },
    question(
      `${id}-Q02`,
      "fill",
      grammar.fill[0],
      grammar.fill[1],
      [...grammar.fill[2]],
      grammar.fill[3],
    ),
    {
      ...question(
        `${id}-Q03`,
        "choice",
        `Ausgangslage: ${lessonCase.context} Welche Maßnahme wäre fachlich am besten begründet?`,
        lessonCase.action,
        ["Die Maßnahme sofort ausweiten, ohne ihre Wirkung zu überprüfen.", "Rückmeldungen der Betroffenen grundsätzlich unberücksichtigt lassen."],
        "Die passende Maßnahme reagiert auf die konkrete Ausgangslage und lässt eine sachliche Bewertung zu.",
      ),
    },
    {
      id: `${id}-Q04`,
      kind: "order",
      prompt: "Ordne die Wörter zu einem grammatisch korrekten Satz.",
      tokens: sentence.split(" "),
      accept: [sentence],
      explain: [
        sentenceExplanations[bankIndex],
        sentenceExplanations[bankIndex],
      ],
    },
    question(
      `${id}-Q05`,
      "choice",
      grammar.grammar[0],
      grammar.grammar[1],
      [...grammar.grammar[2]],
      grammar.grammar[3],
    ),
    {
      ...question(
        `${id}-Q06`,
        "read",
        "Welche offene Frage wird durch die vorliegenden Informationen noch nicht beantwortet?",
        lessonCase.followup,
        ["Nur die ursprünglich erwarteten Ergebnisse sollten dokumentiert werden.", "Einzelne Rückmeldungen können ohne Begründung verallgemeinert werden."],
        "Eine belastbare Auswertung berücksichtigt die genannten Informationen und prüft ihre Aussagekraft.",
      ),
      text: `${lessonCase.context} Für die Bewertung werden außerdem die Auswirkungen auf unterschiedliche Gruppen und mögliche Nebenfolgen verglichen. Erst auf dieser Grundlage lässt sich beurteilen, ob die vorgeschlagene Lösung langfristig tragfähig ist.`,
    },
    {
      ...question(
        `${id}-Q07`,
        "listen",
        "Welche Maßnahme wurde in der Besprechung zunächst vorgeschlagen?",
        lessonCase.action,
        ["Die Entscheidung sollte ohne weitere Rückfragen endgültig bestätigt werden.", "Abweichende Ergebnisse sollten aus dem Bericht entfernt werden."],
        "Der erste Schritt sollte auf die konkrete Ausgangslage reagieren und anschließend überprüft werden.",
      ),
      text: `In der Besprechung wurde der Fall zunächst zusammengefasst. Die vorgeschlagene Maßnahme lautete: ${lessonCase.action} Anschließend sollen die Auswirkungen geprüft werden, bevor eine endgültige Empfehlung ausgesprochen wird.`,
    },
    {
      id: `${id}-Q08`,
      kind: "translate",
      prompt: `Prevedi na nemački: ${translation[0]}`,
      accept: [translation[1]],
      explain: [
        "Upotrijebi odgovarajuću zavisnu konstrukciju i obrati pažnju na položaj glagola.",
        "Verwende die passende Nebensatzkonstruktion und achte auf die Stellung des Verbs.",
      ],
    },
    question(
      `${id}-Q09`,
      "conversation",
      `Im Fachgespräch wird der Fall diskutiert: ${lessonCase.context} Welche Frage sollte die Moderation stellen, um eine ausgewogene Entscheidung vorzubereiten?`,
      lessonCase.followup,
      ["Können wir die Gegenargumente weglassen, damit die Entscheidung schneller fällt?", "Sollten wir die Maßnahme unabhängig von ihren Folgen unverändert beibehalten?"],
      "Eine sachliche Rückfrage macht offene Punkte sichtbar und unterstützt eine begründete Entscheidung.",
    ),
    {
      id: `${id}-Q10`,
      kind: "write",
      prompt: `Verfassen Sie einen strukturierten Beitrag von 120–150 Wörtern. Bewerten Sie den Vorschlag „${lessonCase.action}“, beziehen Sie sich auf den Fall und nennen Sie ein Gegenargument sowie eine begründete Schlussfolgerung.`,
      explain: [
        "Bewertet werden klare These, passende Belege, ein berücksichtigtes Gegenargument und eine folgerichtige Schlussfolgerung.",
        "Bewertet werden klare These, passende Belege, ein berücksichtigtes Gegenargument und eine folgerichtige Schlussfolgerung.",
      ],
      accept: [
        `${lessonCase.context} Eine sachgerechte Bewertung muss sowohl die erwarteten Vorteile als auch mögliche Nebenwirkungen berücksichtigen. Einerseits kann die Maßnahme kurzfristig zusätzlichen Aufwand verursachen. Andererseits schafft sie eine nachvollziehbare Grundlage, um ihre langfristige Wirkung zu beurteilen. Dafür sollten Kriterien festgelegt und relevante Gruppen angehört werden. Ein Gegenargument ist ernst zu nehmen, sofern es durch überprüfbare Hinweise gestützt wird. Die Maßnahme sollte anhand transparenter Daten bewertet werden. Anschließend lässt sich entscheiden, ob sie angepasst, ausgeweitet oder verworfen werden sollte. Insgesamt überzeugt eine Lösung, wenn ihre Wirkung überprüfbar ist und die Entscheidung offen begründet wird. Zusätzliche Rückmeldungen sollten dokumentiert werden, damit die Einschätzung später anhand derselben Maßstäbe überprüft und gegebenenfalls angepasst werden kann. Die Begründung bleibt überprüfbar.`,
      ],
      rubric: {
        minWords: 120,
        maxWords: 150,
        requiredTerms: ["einerseits", "andererseits"],
        criteria: ["klare These", "Beleg oder Beispiel", "Gegenargument", "begründete Schlussfolgerung"],
      },
    },
  ];

  return {
    id,
    title: [title, title],
    type: "lesson",
    level,
    intro: [moduleName, moduleName],
    items: questions,
  };
}
