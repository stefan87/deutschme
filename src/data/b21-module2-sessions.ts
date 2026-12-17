import type { Question, Session } from "../core/types";

type Choice = {
  prompt: string;
  answer: string;
  alternatives: [string, string];
  explain: string;
};

type Lesson = {
  title: string;
  titleDe: string;
  choices: [Choice, Choice, Choice, Choice, Choice, Choice];
  sentence: string;
  reading: { text: string; question: Choice };
  listening: { text: string; question: Choice };
  translation: { prompt: string; answers: [string, string]; explain: string };
};

function makeChoice(id: string, choice: Choice, kind: Question["kind"]): Question {
  const options = [choice.answer, ...choice.alternatives];
  const lesson = Number(id.match(/-L(\d+)-/)?.[1]);
  const offset = (lesson + Number(id.slice(-2))) % options.length;
  return {
    id,
    kind,
    prompt: choice.prompt,
    options: [...options.slice(offset), ...options.slice(0, offset)],
    accept: [choice.answer],
    explain: [choice.explain, choice.explain],
  };
}

function makeSession(lesson: Lesson, index: number): Session {
  const id = `B2.1-M02-L${String(index + 1).padStart(2, "0")}`;
  const choice = (number: number, content: Choice, kind?: Question["kind"]) =>
    makeChoice(
      `${id}-Q${String(number).padStart(2, "0")}`,
      content,
      kind ?? (content.prompt.startsWith("Ergänze:") ? "fill" : "choice"),
    );
  return {
    id,
    title: [lesson.title, lesson.titleDe],
    type: "lesson",
    level: "B2.1",
    intro: ["Komunikacija i liderstvo", "Kommunikation und Führung"],
    items: [
      ...lesson.choices.slice(0, 4).map((item, i) => choice(i + 1, item)),
      {
        id: `${id}-Q05`,
        kind: "order",
        prompt: "Sastavi rečenicu od ponuđenih reči.",
        tokens: lesson.sentence.split(" "),
        accept: [lesson.sentence],
        explain: [
          "Proveri red reči i položaj glagola, pa uporedi rečenicu sa rešenjem.",
          "Achte auf die Wortstellung und die Position des Verbs.",
        ],
      },
      { ...choice(6, lesson.reading.question, "read"), text: lesson.reading.text },
      { ...choice(7, lesson.listening.question, "listen"), text: lesson.listening.text },
      {
        id: `${id}-Q08`,
        kind: "translate",
        prompt: lesson.translation.prompt,
        accept: lesson.translation.answers,
        explain: [lesson.translation.explain, lesson.translation.explain],
      },
      choice(9, lesson.choices[4], "conversation"),
      choice(10, lesson.choices[5], "conversation"),
    ],
  };
}

const lessons: Lesson[] = [
  {
    title: "Stilovi komunikacije",
    titleDe: "Kommunikationsstile",
    choices: [
      { prompt: "Welche Formulierung drückt die eigene Position klar und respektvoll aus?", answer: "Ich sehe das anders und möchte meinen Vorschlag kurz begründen.", alternatives: ["Ihr Vorschlag ist Unsinn, hören Sie endlich zu!", "Sagen Sie, was Sie wollen; ich äußere mich sowieso nicht."], explain: "Jasan stav može se izneti bez vređanja sagovornika." },
      { prompt: "Was kennzeichnet eine indirekte Bitte?", answer: "Könnten Sie mir den Entwurf bis morgen schicken?", alternatives: ["Schicken Sie den Entwurf sofort!", "Der Entwurf ist gestern angekommen."], explain: "Pitanje sa „Könnten Sie“ ublažava molbu." },
      { prompt: "Ergänze: Eine sachliche Rückmeldung bezieht sich auf das Verhalten und nicht auf die ___ der Person.", answer: "Persönlichkeit", alternatives: ["Tagesordnung", "Raumnummer"], explain: "Činjenična povratna informacija odnosi se na postupak, a ne na ličnost." },
      { prompt: "Welche Aussage lässt Raum für eine andere Sichtweise?", answer: "Aus meiner Sicht ist der Zeitplan knapp. Wie schätzen Sie das ein?", alternatives: ["Der Zeitplan ist eindeutig perfekt, weitere Meinungen sind unnötig.", "Sie verstehen den Zeitplan grundsätzlich nicht."], explain: "Formulacija razlikuje lično mišljenje od činjenice i poziva na odgovor." },
      { prompt: "Eine Kollegin formuliert sehr direkt. Du bist unsicher, ob sie verärgert ist. Wie klärst du das?", answer: "Ich habe deine Nachricht als sehr knapp empfunden. Wie war sie gemeint?", alternatives: ["Du bist immer unhöflich und willst mich angreifen.", "Ich leite die Nachricht ohne Rückfrage als Beschwerde weiter."], explain: "Pitanje proverava značenje bez pripisivanja namere." },
      { prompt: "In einem internationalen Team kommen knappe Nachrichten missverständlich an. Welcher Vorschlag hilft?", answer: "Wir könnten wichtige Bitten mit Kontext und einer klaren Frist formulieren.", alternatives: ["Wir sollten Nachrichten ohne Erklärung noch kürzer machen.", "Alle müssen künftig denselben persönlichen Stil übernehmen."], explain: "Kontekst i rok smanjuju nesporazume bez nametanja jednog stila." },
    ],
    sentence: "Obwohl die Nachricht kurz formuliert war, sollte sie nicht unfreundlich wirken.",
    reading: { text: "Mara schreibt ihrem Kollegen: „Bitte senden Sie mir den Bericht bis Freitag.“ Er findet die Nachricht zunächst kühl. Im Gespräch erklärt Mara, dass sie wegen einer Frist knapp geschrieben hat und keine Kritik ausdrücken wollte.", question: { prompt: "Warum formulierte Mara ihre Nachricht knapp?", answer: "Sie stand unter Zeitdruck und wollte keine Kritik ausdrücken.", alternatives: ["Sie wollte ihren Kollegen absichtlich kritisieren.", "Sie brauchte den Bericht nicht mehr."], explain: "Mara navodi rok kao razlog i kaže da poruka nije bila kritika." } },
    listening: { text: "Für unsere Zusammenarbeit sollten wir wichtige Erwartungen ausdrücklich besprechen. Was für eine Person höflich direkt klingt, kann eine andere Person als schroff empfinden. Bei Unklarheiten hilft eine kurze Rückfrage.", question: { prompt: "Poslušaj i izaberi predlog za sprečavanje nesporazuma.", answer: "Erwartungen besprechen und bei Unklarheiten nachfragen.", alternatives: ["Unklare Aussagen grundsätzlich ignorieren.", "Jede direkte Nachricht als persönlichen Angriff verstehen."], explain: "Govornik preporučuje dogovor o očekivanjima i dodatno pitanje." } },
    translation: { prompt: "Prevedi: Želela bih da objasnim svoje mišljenje, ali i da čujem tvoju perspektivu.", answers: ["Ich möchte meine Meinung erklären, aber auch deine Perspektive hören.", "Ich würde gern meine Meinung erklären und auch deine Sichtweise hören."], explain: "„Meine Meinung erklären“ i „deine Perspektive hören“ izražavaju obe namere." },
  },
  {
    title: "Aktivno slušanje",
    titleDe: "Aktives Zuhören",
    choices: [
      { prompt: "Was bedeutet es, eine Aussage zu paraphrasieren?", answer: "Den Inhalt mit eigenen Worten wiedergeben.", alternatives: ["Die Aussage sofort widerlegen.", "Jedes Wort ohne Verständnis wiederholen."], explain: "Parafraziranje znači da sadržaj izrazimo svojim rečima." },
      { prompt: "Welche Nachfrage prüft, ob du dein Gegenüber richtig verstanden hast?", answer: "Habe ich richtig verstanden, dass der Termin für dich zu früh ist?", alternatives: ["Du kommst immer zu spät, oder?", "Warum stellst du dich schon wieder an?"], explain: "Provera razumevanja ne nameće odgovor niti osuđuje sagovornika." },
      { prompt: "Ergänze: Wer aufmerksam zuhört, lässt die andere Person zunächst ___.", answer: "ausreden", alternatives: ["kündigen", "unterschreiben"], explain: "„Jemanden ausreden lassen“ znači pustiti nekoga da završi govor." },
      { prompt: "Was unterscheidet Zuhören von bloßem Warten auf die eigene Antwort?", answer: "Man versucht, Inhalt und Anliegen der anderen Person zu verstehen.", alternatives: ["Man bereitet ausschließlich Gegenargumente vor.", "Man wechselt möglichst schnell das Thema."], explain: "Aktivno slušanje usmereno je na sadržaj i potrebu sagovornika." },
      { prompt: "Ein Kollege sagt: „Ich schaffe die Aufgabe allein nicht rechtzeitig.“ Wie reagierst du zuerst?", answer: "Was genau hält dich auf, und welche Unterstützung würde dir helfen?", alternatives: ["Dann hättest du früher anfangen müssen.", "Das geht mich nichts an."], explain: "Otvoreno pitanje razjašnjava prepreku i moguću podršku." },
      { prompt: "Du bist im Gespräch abgelenkt und hast einen wichtigen Punkt verpasst. Was sagst du?", answer: "Entschuldigung, den letzten Punkt habe ich nicht verstanden. Kannst du ihn bitte wiederholen?", alternatives: ["Ja, genau, ich habe alles verstanden.", "Dein letzter Punkt war bestimmt unwichtig."], explain: "Iskreno traženje ponavljanja bolje je od pretvaranja da smo razumeli." },
    ],
    sentence: "Bevor sie einen Lösungsvorschlag machte, fragte sie nach den Ursachen des Problems.",
    reading: { text: "Bei einer Besprechung erklärt Deniz, dass die Übergaben zwischen zwei Teams häufig unvollständig sind. Lea fasst zusammen: „Es fehlen also Informationen darüber, was bereits erledigt wurde?“ Deniz bestätigt das und ergänzt, dass eine gemeinsame Liste helfen könnte.", question: { prompt: "Wie überprüft Lea ihr Verständnis?", answer: "Sie fasst das Problem zusammen und fragt nach Bestätigung.", alternatives: ["Sie unterbricht Deniz mit einer fertigen Entscheidung.", "Sie wechselt das Thema, bevor Deniz antwortet."], explain: "Lea ponavlja suštinu problema i traži potvrdu." } },
    listening: { text: "Ich verstehe, dass dich die kurzfristigen Änderungen belasten. Habe ich dich richtig verstanden, dass du vor allem früher über neue Termine informiert werden möchtest?", question: { prompt: "Poslušaj: šta sagovornik proverava?", answer: "Ob frühere Informationen über Termine gewünscht werden.", alternatives: ["Ob sämtliche Termine endgültig gestrichen werden sollen.", "Ob keine weiteren Gespräche stattfinden dürfen."], explain: "Pitanje proverava da li je potreba ranije obaveštavanje." } },
    translation: { prompt: "Prevedi: Ako sam te dobro razumela, potrebno ti je više vremena za pripremu.", answers: ["Wenn ich dich richtig verstanden habe, brauchst du mehr Zeit für die Vorbereitung.", "Wenn ich dich richtig verstehe, benötigst du mehr Zeit für die Vorbereitung."], explain: "U zavisnoj rečenici sa „wenn“ glagol stoji na kraju." },
  },
  {
    title: "Konstruktivna povratna informacija",
    titleDe: "Konstruktives Feedback",
    choices: [
      { prompt: "Welches Feedback beschreibt eine konkrete Beobachtung?", answer: "Im gestrigen Bericht fehlte die Kostenübersicht.", alternatives: ["Du bist grundsätzlich unzuverlässig.", "Deine Einstellung ist immer falsch."], explain: "Naveden je konkretan događaj bez ocenjivanja ličnosti." },
      { prompt: "Welche Ergänzung macht die Rückmeldung handlungsorientiert?", answer: "Bitte ergänze die Übersicht bis Donnerstag.", alternatives: ["Du solltest einfach anders sein.", "Darüber sprechen wir nie wieder."], explain: "Jasan zahtev navodi sledeći korak i rok." },
      { prompt: "Ergänze: Bei einer Ich-Botschaft beschreibt man, wie man eine Situation selbst ___.", answer: "wahrgenommen hat", alternatives: ["gekündigt hat", "abrechnen wird"], explain: "Ich-poruka iznosi sopstveni doživljaj umesto optužbe." },
      { prompt: "Welche Reaktion auf Kritik zeigt Offenheit?", answer: "Kannst du mir ein konkretes Beispiel nennen?", alternatives: ["Kritik ist bei mir grundsätzlich unerwünscht.", "Du darfst meine Arbeit nicht beurteilen."], explain: "Traženje primera omogućava razumevanje i proveru kritike." },
      { prompt: "Ein Teammitglied unterbricht dich mehrfach. Wie sprichst du das an?", answer: "Mir ist aufgefallen, dass ich heute mehrmals unterbrochen wurde. Können wir uns ausreden lassen?", alternatives: ["Du respektierst nie jemanden!", "Ab jetzt darfst du in Besprechungen nichts mehr sagen."], explain: "Odgovor navodi opažanje i predlaže dogovor bez etiketiranja." },
      { prompt: "Du erhältst Feedback, das du anders erlebt hast. Wie antwortest du?", answer: "Danke für den Hinweis. Ich habe die Situation anders wahrgenommen; können wir sie gemeinsam besprechen?", alternatives: ["Deine Wahrnehmung ist falsch, das Gespräch ist beendet.", "Ich stimme zu, obwohl ich die Rückmeldung nicht verstanden habe."], explain: "Odgovor uvažava povratnu informaciju i otvara prostor za razjašnjenje." },
    ],
    sentence: "Damit Rückmeldungen hilfreich sind, sollten sie konkrete Beobachtungen und Wünsche enthalten.",
    reading: { text: "Nach einer Präsentation sagt Frau Klein: „Die Beispiele waren anschaulich. Auf zwei Folien war die Schrift aber schwer lesbar. Für das nächste Mal wären größere Buchstaben hilfreich.“ Ihr Kollege bedankt sich und will die Vorlagen anpassen.", question: { prompt: "Was empfiehlt Frau Klein konkret?", answer: "Die Schrift auf den Folien zu vergrößern.", alternatives: ["Künftig auf alle Beispiele zu verzichten.", "Präsentationen grundsätzlich abzusagen."], explain: "Predlog se odnosi na veću veličinu slova na slajdovima." } },
    listening: { text: "Im Kundengespräch hast du ruhig auf die Beschwerde reagiert. Beim nächsten Mal könntest du zum Abschluss noch zusammenfassen, was wir bis wann erledigen. Dann sind die nächsten Schritte für alle klar.", question: { prompt: "Poslušaj: šta bi sagovornik sledeći put trebalo da uradi?", answer: "Die vereinbarten Schritte und Fristen zusammenfassen.", alternatives: ["Die Beschwerde ohne Antwort beenden.", "Eine Zusage ohne Termin machen."], explain: "Povratna informacija predlaže sažimanje dogovorenih koraka i rokova." } },
    translation: { prompt: "Prevedi: Možeš li mi navesti konkretan primer kako bih bolje razumela tvoju povratnu informaciju?", answers: ["Kannst du mir ein konkretes Beispiel nennen, damit ich dein Feedback besser verstehe?", "Kannst du mir ein konkretes Beispiel geben, damit ich deine Rückmeldung besser verstehe?"], explain: "„Damit“ uvodi nameru; konjugovani glagol stoji na kraju." },
  },
  {
    title: "Vođenje sastanka",
    titleDe: "Besprechungen leiten",
    choices: [
      { prompt: "Was steht auf einer Tagesordnung?", answer: "Die Themen und die geplante Reihenfolge der Besprechung.", alternatives: ["Die privaten Urlaubspläne aller Teilnehmenden.", "Ausschließlich die Kontodaten des Unternehmens."], explain: "Dnevni red navodi teme i njihov planirani redosled." },
      { prompt: "Welche Formulierung eröffnet einen Tagesordnungspunkt?", answer: "Kommen wir nun zum zweiten Punkt: der Aufgabenverteilung.", alternatives: ["Damit ist unsere Besprechung endgültig beendet.", "Über Themen sprechen wir heute nicht."], explain: "„Kommen wir nun zu …“ uvodi sledeću temu." },
      { prompt: "Ergänze: Am Ende der Sitzung werden Entscheidungen und Zuständigkeiten im Protokoll ___.", answer: "festgehalten", alternatives: ["ausgeruht", "übersehen"], explain: "„Im Protokoll festhalten“ znači zabeležiti u zapisniku." },
      { prompt: "Welche Frage hilft bei einer unklaren Entscheidung?", answer: "Wer übernimmt den nächsten Schritt und bis wann?", alternatives: ["Können wir den Beschluss einfach vergessen?", "Weshalb brauchen wir überhaupt eine Tagesordnung?"], explain: "Pitanje razjašnjava odgovornost i rok." },
      { prompt: "Zwei Personen sprechen gleichzeitig und die Diskussion entfernt sich vom Thema. Was sagst du als Leitung?", answer: "Ich würde zunächst Anna ausreden lassen und dann zum Tagesordnungspunkt zurückkehren.", alternatives: ["Sprechen Sie bitte beide noch lauter.", "Wir ignorieren den Tagesordnungspunkt vollständig."], explain: "Vođenje razgovora obezbeđuje red i vraća grupu temi." },
      { prompt: "Die Zeit reicht nicht für den letzten Punkt. Wie schließt du die Sitzung?", answer: "Wir verschieben den letzten Punkt und vereinbaren einen neuen Termin dafür.", alternatives: ["Wir behaupten im Protokoll, dass der Punkt erledigt wurde.", "Wir beenden die Sitzung, ohne die offenen Fragen zu erwähnen."], explain: "Otvorena tema i sledeći termin jasno se dogovaraju." },
    ],
    sentence: "Nachdem alle Vorschläge vorgestellt worden waren, fasste die Leiterin die offenen Fragen zusammen.",
    reading: { text: "Das Team bespricht zunächst den Stand des Projekts und danach das Budget. Für die noch offene Personalfrage reicht die Zeit nicht. Die Leiterin hält im Protokoll fest, dass das Thema am Montag erneut behandelt wird.", question: { prompt: "Was geschieht mit der Personalfrage?", answer: "Sie wird am Montag erneut besprochen.", alternatives: ["Sie wurde bereits abschließend entschieden.", "Sie wird aus allen weiteren Sitzungen ausgeschlossen."], explain: "Zapisnik navodi nastavak razgovora u ponedeljak." } },
    listening: { text: "Bevor wir auseinandergehen: Frau Weber prüft bis Mittwoch die Angebote, und Herr Roth informiert anschließend das Team über die Ergebnisse. Der nächste Termin steht noch nicht fest.", question: { prompt: "Poslušaj: ko proverava ponude?", answer: "Frau Weber prüft die Angebote bis Mittwoch.", alternatives: ["Herr Roth prüft die Angebote am Freitag.", "Das gesamte Team prüft die Angebote sofort."], explain: "Govornik zadužuje gospođu Weber za proveru do srede." } },
    translation: { prompt: "Prevedi: Na kraju sastanka dogovorili smo ko preuzima naredne zadatke.", answers: ["Am Ende der Besprechung haben wir vereinbart, wer die nächsten Aufgaben übernimmt.", "Am Ende des Meetings haben wir vereinbart, wer die nächsten Aufgaben übernimmt."], explain: "Zavisno pitanje sa „wer“ ima glagol na kraju." },
  },
  {
    title: "Upravljanje konfliktom",
    titleDe: "Konflikte bearbeiten",
    choices: [
      { prompt: "Was ist bei einem Konflikt ein Interesse und keine feste Forderung?", answer: "Ich brauche verlässliche Zeit für konzentriertes Arbeiten.", alternatives: ["Du musst ab morgen immer zu Hause arbeiten.", "Das Gespräch ist sofort beendet."], explain: "Potreba za vremenom za rad opisuje interes, a ne unapred zadato rešenje." },
      { prompt: "Welche Aussage trennt Beobachtung und Bewertung?", answer: "Der Termin wurde zweimal verschoben; das erschwert meine Planung.", alternatives: ["Du willst mich absichtlich behindern.", "Du bist grundsätzlich rücksichtslos."], explain: "Navodi se proverljiv događaj i njegov uticaj, bez nagađanja o nameri." },
      { prompt: "Ergänze: Bevor wir eine Lösung vereinbaren, sollten wir die Interessen beider Seiten ___.", answer: "klären", alternatives: ["verbergen", "kündigen"], explain: "„Interessen klären“ znači razjasniti potrebe obe strane." },
      { prompt: "Welche Frage öffnet die Suche nach einer gemeinsamen Lösung?", answer: "Welche Regelung würde unsere beiden Arbeitsabläufe berücksichtigen?", alternatives: ["Wer von uns gewinnt diesen Streit?", "Warum muss immer ich recht haben?"], explain: "Otvoreno pitanje usmerava razgovor na zajedničke potrebe." },
      { prompt: "Eine Kollegin unterstellt dir Absicht, weil du eine Nachricht übersehen hast. Wie reagierst du?", answer: "Ich habe die Nachricht übersehen, nicht absichtlich ignoriert. Lass uns besprechen, wie wir Dringendes künftig kennzeichnen.", alternatives: ["Du unterstellst mir immer alles; ich rede nicht mehr mit dir.", "Ich lösche künftig alle Nachrichten ungelesen."], explain: "Odgovor pojašnjava događaj i predlaže meru za ubuduće." },
      { prompt: "Ein Konflikt bleibt nach mehreren Gesprächen ungelöst. Was ist ein sinnvoller nächster Schritt?", answer: "Eine neutrale Person bitten, das Gespräch zu moderieren.", alternatives: ["Die andere Person vor dem gesamten Team beschuldigen.", "Ohne Rücksprache eine endgültige Schuldzuweisung veröffentlichen."], explain: "Neutralna moderacija može pomoći kada direktni razgovori nisu dovoljni." },
    ],
    sentence: "Damit beide Seiten eine Lösung finden können, müssen sie ihre Bedürfnisse offen ansprechen.",
    reading: { text: "Im Büro telefoniert Lars häufig mit Kunden, während Nina Ruhe für Auswertungen braucht. Nach einem Gespräch vereinbaren sie feste Zeiten für längere Telefonate und reservieren bei dringenden Analysen einen ruhigen Raum.", question: { prompt: "Wie berücksichtigt die Vereinbarung beide Bedürfnisse?", answer: "Sie ermöglicht Telefonate und schafft zugleich ruhige Arbeitszeiten.", alternatives: ["Sie verbietet Lars jede Kundenkommunikation.", "Sie verlangt von Nina, alle Auswertungen zu streichen."], explain: "Dogovor čuva mogućnost telefoniranja i vreme za koncentrisani rad." } },
    listening: { text: "Ich möchte zuerst verstehen, was Ihnen an der bisherigen Lösung Schwierigkeiten bereitet. Danach können wir gemeinsam prüfen, welche Änderung für beide Teams praktikabel wäre.", question: { prompt: "Poslušaj: šta govornik želi da uradi prvo?", answer: "Die Schwierigkeiten mit der bisherigen Lösung verstehen.", alternatives: ["Ohne Gespräch sofort eine neue Regel durchsetzen.", "Den Konflikt öffentlich bewerten."], explain: "Prvi korak je razumevanje teškoća sa postojećim rešenjem." } },
    translation: { prompt: "Prevedi: Hajde da prvo razjasnimo šta je važno za obe strane.", answers: ["Lass uns zuerst klären, was für beide Seiten wichtig ist.", "Lass uns zunächst klären, was beiden Seiten wichtig ist."], explain: "U zavisnoj rečenici „was … wichtig ist“ glagol je na kraju." },
  },
  {
    title: "Pregovaračke strategije",
    titleDe: "Verhandlungsstrategien",
    choices: [
      { prompt: "Was ist ein Kompromiss?", answer: "Eine Vereinbarung, bei der beide Seiten Zugeständnisse machen.", alternatives: ["Eine Entscheidung ohne Beteiligung der anderen Seite.", "Eine Forderung, über die niemand sprechen darf."], explain: "Kompromis podrazumeva uzajamne ustupke." },
      { prompt: "Welche Frage erkundet den Verhandlungsspielraum?", answer: "Bei welchen Punkten wäre eine Anpassung für Sie möglich?", alternatives: ["Warum dürfen Sie niemals über Bedingungen sprechen?", "Können wir alle Zahlen aus dem Vertrag entfernen?"], explain: "Pitanje otkriva gde postoji mogućnost prilagođavanja." },
      { prompt: "Ergänze: Bevor wir zustimmen, müssen wir die Kosten und Fristen sorgfältig ___.", answer: "abwägen", alternatives: ["ausreden", "ankündigen"], explain: "„Kosten und Fristen abwägen“ znači pažljivo razmotriti uslove." },
      { prompt: "Welche Formulierung verbindet ein Zugeständnis mit einer Bedingung?", answer: "Wir könnten die Menge erhöhen, sofern der Stückpreis entsprechend sinkt.", alternatives: ["Wir erhöhen die Menge, obwohl wir keine Informationen brauchen.", "Die Menge war gestern bereits bekannt."], explain: "„Sofern“ uvodi uslov pod kojim je ustupak moguć." },
      { prompt: "Der angebotene Liefertermin ist zu spät. Wie eröffnest du die Verhandlung?", answer: "Der Termin ist für uns schwierig. Wäre eine Teillieferung in der ersten Woche möglich?", alternatives: ["Ihr Angebot ist lächerlich; wir hören nicht mehr zu.", "Wir akzeptieren jeden Termin, ohne ihn zu prüfen."], explain: "Odgovor navodi problem i predlaže konkretnu alternativu." },
      { prompt: "Die Gegenseite bietet einen Rabatt, verlangt aber eine längere Vertragslaufzeit. Wie reagierst du?", answer: "Wir prüfen gern das Gesamtangebot und besprechen anschließend die Laufzeit.", alternatives: ["Ein Rabatt ist immer vorteilhaft, unabhängig von allen anderen Bedingungen.", "Die Vertragslaufzeit ist grundsätzlich unwichtig."], explain: "Uslovi se procenjuju zajedno, a ne samo na osnovu cene." },
    ],
    sentence: "Falls die Lieferzeit verkürzt werden kann, wären wir zu einer größeren Bestellung bereit.",
    reading: { text: "Eine Druckerei bietet einen niedrigeren Preis bei einer Bestellung von 5.000 Exemplaren. Die Kundin benötigt zunächst nur 3.000 und schlägt vor, den Rest innerhalb von sechs Monaten abzurufen. Die Druckerei prüft nun, ob sie die zusätzlichen Exemplare lagern kann.", question: { prompt: "Welchen Vorschlag macht die Kundin?", answer: "Sie möchte die restlichen Exemplare später abrufen.", alternatives: ["Sie will sofort alle Exemplare vernichten.", "Sie verzichtet vollständig auf einen Preisvergleich."], explain: "Kupac predlaže naknadno preuzimanje preostalih primeraka." } },
    listening: { text: "Wir können Ihnen einen Preisnachlass von fünf Prozent anbieten, wenn Sie den Vertrag für zwölf Monate abschließen. Die Zahlungsfrist bleibt dabei unverändert.", question: { prompt: "Poslušaj: pod kojim uslovom se nudi popust?", answer: "Bei einer Vertragslaufzeit von zwölf Monaten.", alternatives: ["Nur bei sofortiger Barzahlung.", "Wenn die Zahlungsfrist auf zwei Tage sinkt."], explain: "Popust je vezan za ugovor od dvanaest meseci." } },
    translation: { prompt: "Prevedi: Mogli bismo da prihvatimo ponudu ako se rok isporuke skrati.", answers: ["Wir könnten das Angebot annehmen, wenn die Lieferzeit verkürzt wird.", "Wir könnten das Angebot akzeptieren, wenn die Lieferfrist verkürzt wird."], explain: "„Könnten“ izražava mogućnost; pasiv stoji u zavisnoj rečenici." },
  },
  {
    title: "Delegiranje zadataka",
    titleDe: "Aufgaben delegieren",
    choices: [
      { prompt: "Was sollte beim Delegieren ausdrücklich geklärt werden?", answer: "Ergebnis, Zuständigkeit und Termin.", alternatives: ["Nur die Lieblingsfarbe der zuständigen Person.", "Ausschließlich der Name des Besprechungsraums."], explain: "Jasno delegiranje uključuje očekivani rezultat, odgovornost i rok." },
      { prompt: "Welche Frage prüft, ob die nötigen Ressourcen vorhanden sind?", answer: "Hast du Zugang zu den Daten und genug Zeit für die Aufgabe?", alternatives: ["Warum ist das Projekt überhaupt ein Projekt?", "Kannst du alle anderen Aufgaben gleichzeitig erledigen?"], explain: "Pitanje proverava pristup podacima i raspoloživo vreme." },
      { prompt: "Ergänze: Wer eine Aufgabe übernimmt, sollte wissen, welche Entscheidungen er selbst ___ darf.", answer: "treffen", alternatives: ["ausruhen", "verschweigen"], explain: "Kolokacija glasi „eine Entscheidung treffen“." },
      { prompt: "Was bedeutet eine realistische Zwischenkontrolle?", answer: "Ein vereinbarter Termin, an dem Fortschritt und Hindernisse besprochen werden.", alternatives: ["Jede Minute ohne Anlass nach dem Stand fragen.", "Erst nach Ablauf der Frist nach dem Ergebnis fragen."], explain: "Dogovoreni međurok omogućava podršku bez stalnog nadziranja." },
      { prompt: "Du sollst einen Bericht erstellen, hast aber keinen Zugang zu den benötigten Zahlen. Was sagst du?", answer: "Ich übernehme den Bericht gern. Könntest du mir bitte Zugriff auf die aktuellen Zahlen geben?", alternatives: ["Ich rate die Zahlen, ohne jemanden zu informieren.", "Ich sage nichts und liefere keinen Bericht."], explain: "Odgovor prihvata zadatak i odmah traži neophodan pristup." },
      { prompt: "Eine Mitarbeiterin meldet, dass sich die Frist wegen einer fehlenden Freigabe nicht halten lässt. Wie reagierst du?", answer: "Wir klären die Freigabe und passen, falls nötig, den Termin gemeinsam an.", alternatives: ["Ignoriere die fehlende Freigabe und bestätige trotzdem den Termin.", "Eine Rückmeldung zu Hindernissen ist unerwünscht."], explain: "Rešavanje prepreke i usaglašavanje roka čine delegiranje pouzdanim." },
    ],
    sentence: "Bevor sie die Aufgabe übernahm, klärte sie den Umfang und die verfügbare Zeit.",
    reading: { text: "Der Teamleiter bittet Ayşe, bis Freitag einen Entwurf für den Kunden zu erstellen. Sie darf die Struktur selbst wählen, soll aber Preisänderungen vorher mit ihm abstimmen. Am Mittwoch besprechen sie offene Fragen.", question: { prompt: "Welche Entscheidung muss Ayşe abstimmen?", answer: "Änderungen an den Preisen.", alternatives: ["Die Wahl der Struktur des Entwurfs.", "Den bereits vereinbarten Zwischenstand am Mittwoch."], explain: "Tekst izričito zahteva usaglašavanje promena cene." } },
    listening: { text: "Bitte bereite bis Dienstag eine Übersicht der offenen Anfragen vor. Du kannst die Vorlage selbst auswählen. Wenn dir Informationen fehlen, melde dich am besten schon morgen bei mir.", question: { prompt: "Poslušaj: šta treba uraditi ako nedostaju podaci?", answer: "Sich möglichst schon morgen melden.", alternatives: ["Die Übersicht ohne Hinweis erfinden.", "Erst nächste Woche nachfragen."], explain: "Govornik predlaže da se nedostajući podaci prijave već sutra." } },
    translation: { prompt: "Prevedi: Pre nego što preuzmem zadatak, želim da razjasnim rok i odgovornosti.", answers: ["Bevor ich die Aufgabe übernehme, möchte ich die Frist und die Zuständigkeiten klären.", "Bevor ich die Aufgabe übernehme, möchte ich den Termin und die Verantwortlichkeiten klären."], explain: "„Bevor“ uvodi vremensku zavisnu rečenicu sa glagolom na kraju." },
  },
  {
    title: "Uverljiva prezentacija",
    titleDe: "Überzeugend präsentieren",
    choices: [
      { prompt: "Welche Einleitung nennt das Ziel einer Präsentation?", answer: "Ich möchte Ihnen heute zwei Möglichkeiten zur Senkung der Kosten vorstellen.", alternatives: ["Meine Folien haben unterschiedliche Farben.", "Ich beginne ohne Thema und ohne Ziel."], explain: "Uvod jasno najavljuje šta publika može da očekuje." },
      { prompt: "Welche Formulierung verweist auf einen Beleg?", answer: "Die Umfrage zeigt, dass drei Viertel der Befragten flexible Zeiten wünschen.", alternatives: ["Das stimmt, weil ich es einfach behaupte.", "Zahlen sind unnötig, wenn eine Folie schön aussieht."], explain: "Podatak iz ankete može potkrepiti tvrdnju ako je izvor pouzdan." },
      { prompt: "Ergänze: Nach dem Hauptteil fasst die Rednerin die wichtigsten Ergebnisse kurz ___.", answer: "zusammen", alternatives: ["zurück", "an"], explain: "Razdvojivi glagol „zusammenfassen“ znači sažeti." },
      { prompt: "Welche Folie unterstützt das Verständnis komplexer Zahlen am besten?", answer: "Eine übersichtliche Grafik mit beschrifteter Quelle.", alternatives: ["Eine unbeschriftete Tabelle mit sehr kleiner Schrift.", "Ein Bild ohne Bezug zu den dargestellten Daten."], explain: "Čitljiva grafika i izvor pomažu publici da razume podatke." },
      { prompt: "Eine Zuhörerin versteht deine Grafik nicht. Wie reagierst du?", answer: "Ich erläutere kurz die Achsen und zeige, welche Entwicklung für meine Aussage wichtig ist.", alternatives: ["Die Grafik spricht für sich; Fragen sind nicht erlaubt.", "Ich überspringe die Grafik, ohne auf die Frage einzugehen."], explain: "Objašnjenje osa i ključnog trenda odgovara na konkretnu teškoću." },
      { prompt: "Du hast für den Vortrag nur fünf Minuten. Was passt am besten?", answer: "Ich konzentriere mich auf eine Kernbotschaft und wenige relevante Belege.", alternatives: ["Ich lese jede Zahl aus einer langen Tabelle vor.", "Ich lasse das Fazit weg und spreche ohne Struktur."], explain: "Ograničeno vreme zahteva jasnu poruku i odabrane dokaze." },
    ],
    sentence: "Um die Entscheidung nachvollziehbar zu machen, erläuterte sie zunächst die wichtigsten Daten.",
    reading: { text: "In einer Präsentation vergleicht Jonas zwei Standorte. Er nennt zuerst die Auswahlkriterien, zeigt anschließend eine Tabelle zu Kosten und Erreichbarkeit und empfiehlt zum Schluss Standort B. Die Daten stammen aus einer internen Untersuchung.", question: { prompt: "Wie begründet Jonas seine Empfehlung?", answer: "Er vergleicht die Standorte anhand benannter Kriterien und Daten.", alternatives: ["Er nennt keinen Vergleich und keine Quelle.", "Er entscheidet ausschließlich nach der Farbe des Gebäudes."], explain: "Jonas navodi kriterijume i podatke pre preporuke." } },
    listening: { text: "Zusammenfassend empfehle ich, den Test um vier Wochen zu verlängern. Die bisherigen Ergebnisse sind vielversprechend, aber die Zahl der Teilnehmenden ist noch zu klein für eine endgültige Entscheidung.", question: { prompt: "Poslušaj: zašto se predlaže produženje testa?", answer: "Die Zahl der Teilnehmenden reicht noch nicht für eine endgültige Entscheidung.", alternatives: ["Alle Ergebnisse sind bereits eindeutig negativ.", "Der Test hat überhaupt noch nicht begonnen."], explain: "Govornik navodi premali broj učesnika kao ograničenje." } },
    translation: { prompt: "Prevedi: Prvo ću predstaviti rezultate, a zatim objasniti svoju preporuku.", answers: ["Zuerst stelle ich die Ergebnisse vor und erkläre anschließend meine Empfehlung.", "Zunächst stelle ich die Ergebnisse vor und erläutere danach meine Empfehlung."], explain: "„Zuerst“ i „anschließend“ jasno označavaju redosled izlaganja." },
  },
  {
    title: "Profesionalni bonton",
    titleDe: "Professioneller Umgang",
    choices: [
      { prompt: "Welche Anrede passt zu einer ersten formellen E-Mail an Frau Roth?", answer: "Sehr geehrte Frau Roth,", alternatives: ["Hey Roth!", "Liebe Oma,"], explain: "„Sehr geehrte Frau …“ je primeren formalan početak prve poslovne poruke." },
      { prompt: "Wie erkundigst du dich höflich nach einem vereinbarten Dokument?", answer: "Könnten Sie mir bitte mitteilen, wann ich mit dem Dokument rechnen kann?", alternatives: ["Warum schicken Sie nie irgendetwas?", "Das Dokument brauche ich vielleicht irgendwann nicht."], explain: "Učtivo pitanje traži informaciju bez optuživanja." },
      { prompt: "Ergänze: Vertrauliche Unterlagen dürfen nur an berechtigte Personen weitergegeben ___.", answer: "werden", alternatives: ["haben", "gewesen"], explain: "Pasiv sa modalnim glagolom završava se infinitivom „werden“." },
      { prompt: "Welche Betreffzeile informiert klar über den Inhalt?", answer: "Rückfrage zum Angebot vom 12. Mai", alternatives: ["Wichtig!!!", "Hallo"], explain: "Predmet navodi temu i olakšava pronalaženje poruke." },
      { prompt: "Du wirst zu einem Termin verspätet eintreffen. Was ist professionell?", answer: "Ich informiere die Beteiligten möglichst früh und nenne meine voraussichtliche Ankunftszeit.", alternatives: ["Ich erscheine ohne Nachricht und ignoriere die Verspätung.", "Ich beschuldige die anderen für meine verspätete Ankunft."], explain: "Blagovremena informacija omogućava drugima da prilagode plan." },
      { prompt: "Ein Kunde schickt dir versehentlich vertrauliche Daten einer anderen Person. Wie reagierst du?", answer: "Ich informiere den Kunden und folge den geltenden internen Datenschutzvorgaben.", alternatives: ["Ich leite die Daten an das gesamte Team weiter.", "Ich veröffentliche die Daten, um nach dem Besitzer zu suchen."], explain: "Poverljivi podaci ne dele se dalje bez osnova; treba slediti pravila zaštite podataka." },
    ],
    sentence: "Da die Unterlagen vertraulich sind, dürfen sie nicht an Unbefugte weitergeleitet werden.",
    reading: { text: "Frau Beck schreibt einem neuen Geschäftspartner eine E-Mail. Im Betreff nennt sie das Projekt, im Text schlägt sie zwei Termine vor und bittet um eine kurze Rückmeldung. Sie beendet die Nachricht mit „Mit freundlichen Grüßen“.", question: { prompt: "Warum enthält die Nachricht zwei Terminvorschläge?", answer: "Damit der Geschäftspartner eine passende Möglichkeit auswählen kann.", alternatives: ["Damit keine Rückmeldung erforderlich ist.", "Weil der Geschäftspartner bereits beide Termine bestätigt hat."], explain: "Dva predloga pružaju izbor i olakšavaju dogovor." } },
    listening: { text: "Guten Tag, hier ist Frau Maier von der Firma Lenz. Ich rufe wegen unseres Termins morgen an. Leider verspäte ich mich um etwa zehn Minuten. Wäre das für Sie in Ordnung?", question: { prompt: "Poslušaj: zašto gospođa Maier zove?", answer: "Sie informiert über eine voraussichtliche Verspätung.", alternatives: ["Sie sagt den Termin ohne Ersatz ab.", "Sie bittet um vertrauliche Passwörter."], explain: "Ona najavljuje kašnjenje od približno deset minuta." } },
    translation: { prompt: "Prevedi: Hvala vam na poruci. Odgovoriću vam najkasnije do petka.", answers: ["Vielen Dank für Ihre Nachricht. Ich werde Ihnen spätestens bis Freitag antworten.", "Danke für Ihre Nachricht. Ich antworte Ihnen spätestens bis Freitag."], explain: "„Spätestens bis Freitag“ označava krajnji rok." },
  },
  {
    title: "Simulacija poslovnih pregovora",
    titleDe: "Geschäftsverhandlungen simulieren",
    choices: [
      { prompt: "Wie eröffnest du ein Verhandlungsgespräch professionell?", answer: "Vielen Dank für Ihre Zeit. Ich schlage vor, zuerst über Umfang und Liefertermin zu sprechen.", alternatives: ["Unterschreiben Sie sofort, Fragen sind ausgeschlossen.", "Wir haben kein Thema und keine Ziele."], explain: "Otvaranje zahvaljuje i predlaže jasan redosled tema." },
      { prompt: "Welche Formulierung klärt eine ungenaue Preisangabe?", answer: "Verstehe ich richtig, dass Transportkosten im Preis enthalten sind?", alternatives: ["Der Preis ist bestimmt immer vollständig.", "Über zusätzliche Kosten dürfen wir nicht sprechen."], explain: "Pitanje proverava da li cena uključuje troškove prevoza." },
      { prompt: "Ergänze: Falls wir uns heute nicht einigen, halten wir die offenen Punkte schriftlich ___.", answer: "fest", alternatives: ["auf", "zu"], explain: "Razdvojivi glagol „festhalten“ znači zapisati odnosno zabeležiti." },
      { prompt: "Welche Aussage macht ein Angebot unter Vorbehalt?", answer: "Wir könnten zustimmen, vorbehaltlich der Prüfung durch unsere Rechtsabteilung.", alternatives: ["Wir haben bereits ohne Prüfung verbindlich unterschrieben.", "Es gibt weder ein Angebot noch eine Bedingung."], explain: "„Vorbehaltlich“ označava da saglasnost zavisi od navedene provere." },
      { prompt: "Der Lieferant kann nur einen Teil rechtzeitig liefern. Welche Antwort sucht eine Lösung?", answer: "Können Sie bestätigen, wie viele Geräte bis zum Termin verfügbar wären und wann der Rest folgt?", alternatives: ["Mengen und Termine müssen nicht festgehalten werden.", "Liefern Sie irgendetwas irgendwann."], explain: "Pitanje utvrđuje količinu prve isporuke i rok za ostatak." },
      { prompt: "Am Ende liegen zwei Einigungen und ein offener Punkt vor. Wie schließt du das Gespräch?", answer: "Ich fasse die Einigungen zusammen und vereinbare, bis wann wir den offenen Punkt klären.", alternatives: ["Ich erkläre alle Punkte ohne Zustimmung für endgültig beschlossen.", "Ich beende das Gespräch, ohne Ergebnisse oder offene Fragen zu nennen."], explain: "Sažetak jasno razlikuje dogovoreno od onoga što tek treba rešiti." },
    ],
    sentence: "Sobald beide Seiten die Bedingungen geprüft haben, können sie den Vertrag unterzeichnen.",
    reading: { text: "Ein Unternehmen verhandelt über 100 Monitore. Der Lieferant bietet 80 Stück bis Ende Mai und die restlichen 20 bis Mitte Juni an. Der Preis ist geklärt; über die Transportkosten sprechen beide Seiten noch.", question: { prompt: "Welcher Punkt ist noch offen?", answer: "Die Transportkosten.", alternatives: ["Der Preis für die Monitore.", "Die vorgeschlagenen Liefermengen."], explain: "Tekst kaže da se o troškovima prevoza još pregovara." } },
    listening: { text: "Wir können die erste Lieferung bis Ende Mai zusagen. Für die verbleibenden Geräte benötigen wir zwei weitere Wochen. Die Transportkosten teilen wir Ihnen morgen schriftlich mit.", question: { prompt: "Poslušaj: kada će troškovi prevoza biti saopšteni?", answer: "Morgen, und zwar schriftlich.", alternatives: ["Erst nach der letzten Lieferung mündlich.", "Sie wurden im Gespräch bereits endgültig vereinbart."], explain: "Dobavljač obećava pisanu informaciju o troškovima sutra." } },
    translation: { prompt: "Prevedi: Potvrdite nam, molim vas, dogovoreni rok isporuke u pisanoj formi.", answers: ["Bitte bestätigen Sie uns den vereinbarten Liefertermin schriftlich.", "Bitte bestätigen Sie uns den vereinbarten Liefertermin in schriftlicher Form."], explain: "„Schriftlich bestätigen“ znači potvrditi u pisanoj formi." },
  },
];

export const b21Module2Sessions = lessons.map(makeSession);
