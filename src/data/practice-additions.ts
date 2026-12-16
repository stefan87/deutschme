import type { Session } from "../core/types";

type Scenario = {
  title: [string, string];
  level: Session["level"];
  icon: string;
  pairs: [string, string][];
};

const scenarios: Scenario[] = [
  {
    title: ["Promena plana putovanja", "Änderung der Reiseplanung"],
    level: "A2.2",
    icon: "🚆",
    pairs: [
      ["Der Zug nach Hamburg fällt heute aus.", "Dann nehme ich den nächsten Zug."],
      ["Der nächste Zug fährt erst um elf Uhr.", "Gibt es eine Verbindung mit Umstieg?"],
      ["Ja, Sie können in Hannover umsteigen.", "Wie lange dauert die Fahrt insgesamt?"],
      ["Ungefähr vier Stunden und zwanzig Minuten.", "Muss ich für den Ersatzzug extra bezahlen?"],
      ["Nein, Ihr Ticket bleibt gültig.", "Vielen Dank für die Information."],
    ],
  },
  {
    title: ["Popravka u iznajmljenom stanu", "Reparatur in der Mietwohnung"],
    level: "B1.1",
    icon: "🛠️",
    pairs: [
      ["Seit gestern funktioniert die Heizung im Schlafzimmer nicht.", "Könnten Sie mir bitte die genaue Wohnungsnummer nennen?"],
      ["Es ist Wohnung 14 im dritten Stock.", "Haben Sie den Thermostat bereits überprüft?"],
      ["Ja, daran liegt es offenbar nicht.", "Ich schicke morgen einen Techniker vorbei."],
      ["Können Sie mir ein ungefähres Zeitfenster nennen?", "Er kommt voraussichtlich zwischen zehn und zwölf Uhr."],
      ["Dann bin ich zu Hause und kann ihn hereinlassen.", "Vielen Dank, ich bestätige den Termin per E-Mail."],
    ],
  },
  {
    title: ["Razgovor za posao", "Vorstellungsgespräch"],
    level: "B1.1",
    icon: "💼",
    pairs: [
      ["Was interessiert Sie besonders an dieser Stelle?", "Ich möchte meine Erfahrung im Kundenservice einbringen."],
      ["Wie gehen Sie mit schwierigen Situationen um?", "Ich höre zuerst aufmerksam zu und suche dann eine Lösung."],
      ["Können Sie ein Beispiel aus Ihrer letzten Tätigkeit nennen?", "Ich habe einmal eine verspätete Lieferung für einen Kunden organisiert."],
      ["Ab wann könnten Sie bei uns anfangen?", "Nach einer Kündigungsfrist von vier Wochen."],
      ["Haben Sie noch Fragen zum Team?", "Wie werden neue Mitarbeitende in die Abläufe eingearbeitet?"],
    ],
  },
  {
    title: ["Prijava štete osiguranju", "Schadensmeldung bei der Versicherung"],
    level: "B1.2",
    icon: "🛡️",
    pairs: [
      ["Ich möchte einen Wasserschaden in meiner Küche melden.", "Wann haben Sie den Schaden zum ersten Mal bemerkt?"],
      ["Am Montagabend, nachdem ich nach Hause gekommen war.", "Haben Sie Fotos gemacht und die Wasserzufuhr abgestellt?"],
      ["Ja, beides habe ich sofort erledigt.", "Bitte senden Sie uns die Fotos zusammen mit dem Kostenvoranschlag."],
      ["Übernimmt die Versicherung auch die Trocknung des Bodens?", "Das hängt vom Vertrag und von der Ursache des Schadens ab."],
      ["Welche Unterlagen benötigen Sie für die Prüfung?", "Den Vertrag, die Fotos und eine kurze Beschreibung des Vorfalls."],
    ],
  },
  {
    title: ["Priznavanje stručne kvalifikacije", "Anerkennung eines Berufsabschlusses"],
    level: "B2.1",
    icon: "🎓",
    pairs: [
      ["Ich möchte meinen ausländischen Berufsabschluss anerkennen lassen.", "Haben Sie bereits einen Antrag bei der zuständigen Stelle eingereicht?"],
      ["Ja, vor drei Wochen, aber mir fehlt noch eine Rückmeldung.", "Die Bearbeitung kann derzeit bis zu zwölf Wochen dauern."],
      ["Kann ich fehlende Unterlagen nachreichen, ohne einen neuen Antrag zu stellen?", "Ja, bitte geben Sie dabei unbedingt Ihr Aktenzeichen an."],
      ["Muss ich meine Zeugnisse beglaubigt übersetzen lassen?", "Für die abschließende Prüfung benötigen wir beglaubigte Übersetzungen."],
      ["Gibt es eine Beratung zu möglichen Ausgleichsmaßnahmen?", "Unsere Beratungsstelle vereinbart dafür individuelle Termine."],
    ],
  },
  {
    title: ["Učešće u lokalnom klimatskom planu", "Beteiligung am kommunalen Klimaplan"],
    level: "B2.2",
    icon: "🌱",
    pairs: [
      ["Wie können Bürgerinnen und Bürger den Entwurf des Klimaplans kommentieren?", "Bis Ende des Monats können Stellungnahmen online eingereicht werden."],
      ["Werden die Rückmeldungen vor der endgültigen Abstimmung veröffentlicht?", "Eine zusammenfassende Auswertung wird dem Gemeinderat vorgelegt."],
      ["Wie wird verhindert, dass bestimmte Stadtteile benachteiligt werden?", "Die Maßnahmen werden anhand sozialer und ökologischer Kriterien bewertet."],
      ["Können lokale Initiativen eigene Vorschläge zur Begrünung einreichen?", "Ja, sofern Finanzierung, Pflege und Zuständigkeit nachvollziehbar dargestellt sind."],
      ["Wann erfahren wir, welche Vorschläge übernommen wurden?", "Die Verwaltung veröffentlicht nach dem Beschluss einen Umsetzungsbericht."],
    ],
  },
];

const allAnswers = scenarios.flatMap(scenario => scenario.pairs.map(([, answer]) => answer));

export const practiceAdditionIcons = scenarios.map(scenario => scenario.icon);

export const additionalPracticeScenes: Session[] = scenarios.map((scenario, scenarioIndex) => ({
  id: `s${scenarioIndex + 14}`,
  title: scenario.title,
  type: "practice" as const,
  level: scenario.level,
  items: scenario.pairs.map(([prompt, response], itemIndex) => {
    const distractors = Array.from({ length: allAnswers.length }, (_, offset) =>
      allAnswers[(scenarioIndex * 5 + itemIndex + offset + 1) % allAnswers.length],
    ).filter(answer => answer !== response);
    return {
      id: `scene:${scenarioIndex + 14}:${itemIndex}`,
      kind: itemIndex % 2 ? "dialog" : "conversation",
      prompt,
      explain: [
        "Ovaj odgovor odgovara situaciji i prethodnom pitanju.",
        "Diese Antwort passt zur Situation und zur vorherigen Frage.",
      ] as [string, string],
      accept: [response],
      options: [response, ...distractors.slice(0, 3)],
    };
  }),
}));
