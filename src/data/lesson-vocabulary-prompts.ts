import type { Session } from "../core/types";

const descriptions: Record<string, string> = {
  "das Anschreiben": "ein Brief, der zusammen mit einem Lebenslauf für eine Stelle eingereicht wird",
  "das Argument": "ein Grund, mit dem man eine Meinung stützt",
  "das Diagramm": "eine grafische Darstellung von Zahlen oder Entwicklungen",
  "das Ehrenamt": "eine freiwillige Tätigkeit für andere, für die man normalerweise nicht bezahlt wird",
  "das Ereignis": "etwas Wichtiges, das passiert",
  "das Feedback": "eine Rückmeldung dazu, was gut gelungen ist und was verbessert werden kann",
  "das Gepäck": "Taschen und Koffer, die man auf eine Reise mitnimmt",
  "das Hobby": "eine Beschäftigung, die man regelmäßig in seiner Freizeit ausübt",
  "das Hören": "die Fähigkeit, gesprochene Sprache zu verstehen",
  "das Klima": "die typischen Wetterbedingungen einer Region über einen langen Zeitraum",
  "das Lesen": "die Fähigkeit, geschriebene Texte zu verstehen",
  "das Meeting": "eine Besprechung, bei der mehrere Personen gemeinsam arbeiten oder planen",
  "das Passiv": "eine Verbform, bei der die Handlung wichtiger ist als die Person, die sie ausführt",
  "das Protokoll": "eine schriftliche Zusammenfassung der wichtigsten Punkte und Beschlüsse einer Besprechung",
  "das Reiseerlebnis": "eine besondere Erfahrung, die man unterwegs macht",
  "das Risiko": "die Möglichkeit, dass etwas Schlechtes oder Gefährliches passiert",
  "das Schreiben": "die Fähigkeit, eigene Gedanken schriftlich auszudrücken",
  "das Sprechen": "die Fähigkeit, sich mündlich auszudrücken und mit anderen zu kommunizieren",
  "das Studium": "eine Ausbildung an einer Hochschule oder Universität",
  "das Vertrauen": "die Überzeugung, dass man sich auf eine Person verlassen kann",
  "das Vorstellungsgespräch": "ein Gespräch, in dem sich eine Person um eine Stelle bewirbt",
  "das Ziel": "das Ergebnis, das man erreichen möchte",
  "der Absatz": "ein Teil eines Textes, der aus mehreren zusammengehörenden Sätzen besteht",
  "der Arbeitsvertrag": "eine Vereinbarung, die die Rechte und Pflichten von Arbeitgeber und Arbeitnehmer festlegt",
  "der Beleg": "ein konkreter Nachweis, der eine Aussage oder Meinung unterstützt",
  "der Bericht": "ein sachlicher Text, der über ein Ereignis oder ein Ergebnis informiert",
  "der Energieverbrauch": "die Menge an Strom, Gas oder anderen Energieträgern, die genutzt wird",
  "der Infinitiv": "die Grundform eines Verbs, zum Beispiel „gehen“ oder „lernen“",
  "der Konflikt": "eine Situation, in der Menschen unterschiedliche Interessen haben und sich nicht einigen",
  "der Konjunktiv II": "eine Verbform, mit der man Wünsche, höfliche Bitten oder nicht reale Situationen ausdrückt",
  "der Konnektor": "ein Wort, das Sätze oder Gedanken miteinander verbindet",
  "der Kompromiss": "eine Einigung, bei der alle Beteiligten einen Teil ihrer Wünsche berücksichtigen",
  "der Kurs": "eine organisierte Reihe von Unterrichtsstunden zu einem bestimmten Thema",
  "der Lebenslauf": "ein Dokument mit den wichtigsten Angaben zur Ausbildung und Berufserfahrung einer Person",
  "der Lernplan": "eine Übersicht, die festlegt, was und wann man lernen möchte",
  "der Mangelschaden": "ein Schaden an einer Ware, weil sie nicht die vereinbarte Qualität hat",
  "der Mietvertrag": "eine Vereinbarung zwischen einer Person, die eine Wohnung vermietet, und der Person, die dort wohnt",
  "der Nachteil": "ein negativer Punkt oder eine ungünstige Seite einer Sache",
  "der Prozentwert": "eine Zahl, die einen Anteil von hundert angibt",
  "der Prozess": "eine Abfolge von Schritten, durch die ein Ergebnis erreicht wird",
  "der Relativsatz": "ein Nebensatz, der ein Nomen näher beschreibt",
  "der Reiseplan": "eine Übersicht über die geplanten Orte, Zeiten und Aktivitäten einer Reise",
  "der Termin": "eine fest vereinbarte Zeit für ein Treffen oder einen Besuch",
  "der Trend": "eine Entwicklung oder Veränderung, die über eine gewisse Zeit erkennbar ist",
  "der Unfall": "ein plötzliches, unbeabsichtigtes Ereignis, bei dem jemand verletzt oder etwas beschädigt werden kann",
  "der Vorteil": "ein positiver Punkt oder eine günstige Seite einer Sache",
  "der Verbraucherrechtsschutz": "Regeln und Unterstützung, die Menschen beim Kauf von Waren und Dienstleistungen schützen",
  "der Vermieter": "eine Person, die eine Wohnung oder ein Haus gegen Bezahlung zur Verfügung stellt",
  "der Wandel": "eine Veränderung, durch die etwas mit der Zeit anders wird",
  "der Wortschatz": "alle Wörter, die man kennt oder für ein bestimmtes Thema braucht",
  "der Zeitplan": "eine Übersicht darüber, wann einzelne Aufgaben oder Termine stattfinden",
  "die Anerkennung": "die offizielle Bestätigung, dass eine Ausbildung oder Leistung gültig ist",
  "die Anmeldung": "die Mitteilung an eine Stelle, dass man teilnehmen oder einen Dienst nutzen möchte",
  "die Argumentation": "eine geordnete Darstellung von Gründen, mit denen man eine Meinung erklärt",
  "die Aufgabenverteilung": "die Vereinbarung darüber, wer welche Arbeit übernimmt",
  "die Ausstellung": "eine Veranstaltung, bei der Kunstwerke oder andere Objekte öffentlich gezeigt werden",
  "die Behörde": "eine öffentliche Stelle, die Regeln umsetzt und amtliche Aufgaben erledigt",
  "die Bewerbung": "die Unterlagen und Schritte, mit denen man sich um eine Stelle bewirbt",
  "die Beziehung": "die Verbindung zwischen Menschen, die miteinander zu tun haben",
  "die Biografie": "ein Bericht über das Leben einer Person",
  "die Beschwerde": "eine Mitteilung, mit der man auf ein Problem oder eine schlechte Erfahrung hinweist",
  "die Entwicklung": "eine Veränderung oder ein Fortschritt über einen bestimmten Zeitraum",
  "die Digitalisierung": "die Umstellung von Informationen und Abläufen auf digitale Technik",
  "die Empfehlung": "ein Rat oder Vorschlag, etwas Bestimmtes zu wählen oder zu tun",
  "die Erstattung": "die Rückzahlung eines Geldbetrags, den man vorher bezahlt hat",
  "die Evaluation": "die systematische Prüfung, ob eine Maßnahme oder ein Kurs seine Ziele erreicht hat",
  "die Erfahrung": "Wissen oder Können, das man durch Erlebnisse oder praktische Arbeit gewonnen hat",
  "die Ersatzlieferung": "eine neue Ware, die eine fehlerhafte oder beschädigte Lieferung ersetzt",
  "die Erinnerung": "ein Bild oder Gedanke an etwas, das man früher erlebt hat",
  "die Familie": "Menschen, die durch Verwandtschaft oder enge persönliche Beziehungen verbunden sind",
  "die Förderung": "Unterstützung, die jemandem hilft, sich weiterzuentwickeln oder ein Ziel zu erreichen",
  "die Gegenmeinung": "eine Ansicht, die einer anderen Meinung widerspricht",
  "die Garantie": "eine Zusage, dass ein Produkt für eine bestimmte Zeit funktioniert oder repariert wird",
  "die Gemeinschaft": "eine Gruppe von Menschen, die zusammenleben oder gemeinsame Interessen haben",
  "die Generation": "Menschen, die ungefähr zur gleichen Zeit geboren wurden oder aufgewachsen sind",
  "die Gerechtigkeit": "die faire Behandlung von Menschen und die gerechte Verteilung von Rechten oder Möglichkeiten",
  "die Gesellschaft": "alle Menschen, die in einem Land oder einer Gemeinschaft zusammenleben",
  "die Gleichheit": "der Zustand, in dem Menschen die gleichen Rechte und Möglichkeiten haben",
  "die Grammatik": "die Regeln, nach denen Wörter und Sätze einer Sprache gebildet werden",
  "die Hausordnung": "Regeln für das Zusammenleben in einem Gebäude oder einer Wohnanlage",
  "die Information": "eine Mitteilung oder Tatsache, durch die man etwas erfährt",
  "die Informationsquelle": "eine Person oder ein Medium, von der oder dem man Informationen erhält",
  "die Instandhaltung": "regelmäßige Arbeiten, durch die ein Gebäude oder Gerät in gutem Zustand bleibt",
  "die Innovation": "eine neue Idee oder Methode, die etwas verbessert oder anders möglich macht",
  "die Integration": "der Prozess, durch den Menschen an einer neuen Gemeinschaft teilnehmen und dazugehören",
  "die Kohäsion": "der sprachliche Zusammenhang zwischen den Teilen eines Textes",
  "die Kompetenz": "die Fähigkeit, Wissen und Können in einer bestimmten Situation anzuwenden",
  "die Kommunikation": "der Austausch von Informationen und Gedanken zwischen Menschen",
  "die Kultur": "gemeinsame Werte, Bräuche, Kunst und Lebensweisen einer Gruppe",
  "die Karriere": "die berufliche Entwicklung einer Person im Laufe ihres Arbeitslebens",
  "die Kindheit": "die Lebensphase, in der ein Mensch ein Kind ist und aufwächst",
  "die Korrektur": "die Verbesserung von Fehlern in einem Text oder einer Aufgabe",
  "die Krankenkasse": "eine Versicherung, die Kosten für medizinische Behandlung übernimmt",
  "die Krankschreibung": "eine ärztliche Bestätigung, dass jemand vorübergehend nicht arbeiten kann",
  "die Lebensgeschichte": "eine Erzählung über wichtige Stationen im Leben einer Person",
  "die Lärmregelung": "eine Vorschrift dazu, wann und wie viel Lärm in einem Gebäude erlaubt ist",
  "die Medienkompetenz": "die Fähigkeit, Medien kritisch und verantwortungsvoll zu nutzen",
  "die Mediation": "ein Gesprächsverfahren, bei dem eine neutrale Person bei der Lösung eines Konflikts hilft",
  "die Meldung": "eine kurze Mitteilung über ein aktuelles Ereignis",
  "die Mobilität": "die Möglichkeit, sich mit verschiedenen Verkehrsmitteln von einem Ort zum anderen zu bewegen",
  "die Meinung": "das, was eine Person über ein Thema denkt oder beurteilt",
  "die Diskussion": "ein Gespräch, in dem mehrere Personen ihre Meinungen und Gründe zu einem Thema austauschen",
  "die Mülltrennung": "das Sortieren von Abfällen nach Material, damit sie richtig entsorgt oder recycelt werden",
  "die Nachhaltigkeit": "ein verantwortungsvoller Umgang mit Ressourcen, damit sie auch in Zukunft verfügbar sind",
  "die Nachbarschaft": "die Menschen und Wohngebiete in der Nähe des eigenen Zuhauses",
  "die Nachricht": "eine Information über etwas, das passiert ist",
  "die Nebensatzstellung": "die Wortstellung, bei der das konjugierte Verb im Nebensatz am Ende steht",
  "die Nebenkosten": "zusätzliche Kosten für eine Wohnung, zum Beispiel für Heizung oder Wasser",
  "die Privatsphäre": "der persönliche Lebensbereich, den man vor unerwünschten Einblicken schützen möchte",
  "die Präsentation": "ein mündlicher oder visueller Vortrag, mit dem man Informationen vorstellt",
  "die Prüfung": "eine Aufgabe oder Testsituation, bei der Wissen und Fähigkeiten bewertet werden",
  "die Qualifikation": "Kenntnisse und Fähigkeiten, die man durch Ausbildung oder Berufserfahrung erworben hat",
  "die Quelle": "der Ursprung einer Information oder der Ort, an dem sie veröffentlicht wurde",
  "die Rechnung": "ein Dokument, auf dem der Preis für gekaufte Waren oder Dienstleistungen steht",
  "die Reise": "eine Fahrt oder ein Aufenthalt an einem anderen Ort, oft für eine bestimmte Zeit",
  "die Reiseroute": "der geplante Weg mit den Orten, die man während einer Reise besucht",
  "die Redaktion": "das Team, das Inhalte für eine Zeitung, eine Sendung oder eine Website auswählt und bearbeitet",
  "die Recyclingaktion": "eine organisierte Aktivität, bei der Materialien gesammelt und wiederverwertet werden",
  "die Reklamation": "eine Mitteilung an einen Verkäufer, dass eine Ware oder Dienstleistung mangelhaft ist",
  "die Reservierung": "eine Vereinbarung, mit der man einen Platz oder eine Unterkunft im Voraus sichert",
  "die Rückgabe": "das Zurückbringen einer gekauften Ware an den Verkäufer",
  "die Satzverbindung": "die Verbindung von zwei oder mehr Sätzen zu einer gemeinsamen Aussage",
  "die Sicherheit": "der Zustand, in dem Menschen oder Daten vor Gefahr und Schaden geschützt sind",
  "die Schlussfolgerung": "eine Aussage, die sich aus den zuvor genannten Informationen ergibt",
  "die Solidarität": "die Bereitschaft, andere zu unterstützen und für sie einzustehen",
  "die Sprachrichtigkeit": "die korrekte Verwendung von Grammatik, Wortschatz und Rechtschreibung",
  "die Statistik": "eine geordnete Darstellung und Auswertung von Zahlen und Daten",
  "die Tabelle": "eine Darstellung von Informationen in Zeilen und Spalten",
  "die Technologie": "die praktische Anwendung wissenschaftlicher Erkenntnisse mit technischen Geräten oder Verfahren",
  "die Textstruktur": "die geordnete Gliederung eines Textes in passende Teile",
  "die These": "eine Aussage, die man in einer Diskussion begründen oder überprüfen soll",
  "die Umwelt": "die Natur und die Lebensbedingungen, die Menschen, Tiere und Pflanzen umgeben",
  "die Untersuchung": "eine genaue Prüfung, mit der man Informationen oder den Zustand von etwas feststellt",
  "die Unterkunft": "ein Ort, an dem man während einer Reise oder für eine bestimmte Zeit wohnen kann",
  "die Unterstützung": "Hilfe, die man einer Person bei einer Aufgabe oder in einer schwierigen Lage gibt",
  "die Veranstaltung": "ein organisiertes Ereignis, an dem Menschen teilnehmen können",
  "die Verantwortung": "die Pflicht, für eine Aufgabe oder die Folgen des eigenen Handelns einzustehen",
  "die Vergangenheit": "die Zeit, die vor der Gegenwart liegt",
  "die Verifizierung": "die Prüfung, ob eine Information oder Quelle zuverlässig und echt ist",
  "die Versicherung": "ein Vertrag, der unter bestimmten Bedingungen vor hohen Kosten oder Schäden schützt",
  "die Verspätung": "das spätere Eintreffen als geplant",
  "die Weiterbildung": "eine zusätzliche Ausbildung, mit der man berufliche Kenntnisse erweitert",
  "die Zeitplanung": "die Organisation von Aufgaben und Terminen innerhalb einer verfügbaren Zeit",
  "die Wohnung": "Räume in einem Gebäude, in denen eine Person oder Familie lebt",
  "die Überschrift": "eine kurze Zeile, die den Inhalt eines Textes oder Abschnitts ankündigt",
  "die Zusammenarbeit": "gemeinsame Arbeit von mehreren Personen an einer Aufgabe",
  "die Zusammenfassung": "eine kurze Wiedergabe der wichtigsten Aussagen eines längeren Textes",
  "die künstliche Intelligenz": "Computertechnik, die Aufgaben ausführt, für die normalerweise menschliches Denken nötig ist",
  "ein Argument": "ein Grund, mit dem man eine Meinung stützt",
  "ein Bericht": "ein sachlicher Text, der über ein Ereignis oder ein Ergebnis informiert",
  "ein Unfall": "ein plötzliches, unbeabsichtigtes Ereignis, bei dem jemand verletzt oder etwas beschädigt werden kann",
};

const correctedAnswers: Record<string, string> = {
  "b11-m07-l05": "die Nachhaltigkeit",
};

const b11VerbSentences: Record<string, string> = {
  prüfen: "Ich muss die Angaben sorgfältig ___.",
  vereinbaren: "Wir möchten einen neuen Termin ___.",
  melden: "Ich muss das Problem sofort ___.",
  vorbereiten: "Ich muss mich auf das Gespräch ___.",
  reklamieren: "Ich möchte die beschädigte Ware ___.",
  überprüfen: "Ich sollte die Informationen noch einmal ___.",
  organisieren: "Wir müssen den nächsten Schritt ___.",
  erzählen: "Ich möchte von meinem Erlebnis ___.",
  planen: "Ich möchte die Reise sorgfältig ___.",
  begründen: "Ich soll meine Entscheidung ___.",
};

const b12VerbSentences: Record<string, string> = {
  begründen: "Ich kann meine Meinung gut ___.",
  organisieren: "Ich kann eine Veranstaltung ___.",
  ändern: "Ich kann meine Reservierung ___.",
  planen: "Ich kann die nächsten Schritte ___.",
  besprechen: "Ich kann die Situation mit meinem Team ___.",
  erklären: "Ich kann den Grund dafür ___.",
  vergleichen: "Ich kann die beiden Angebote ___.",
  beschreiben: "Ich kann meine Erfahrung genauer ___.",
  prüfen: "Ich kann die Informationen sorgfältig ___.",
  empfehlen: "Ich kann einen passenden Kurs ___.",
};

function hideLessonName(value: string, title: string): string {
  const quoted = `„${title}“`;
  const straightQuoted = `"${title}"`;
  return value
    .replaceAll(`Zum Thema ${quoted}`, "Dazu")
    .replaceAll(`zum Thema ${quoted}`, "zu diesem Thema")
    .replaceAll(`das Thema ${quoted}`, "dieses Thema")
    .replaceAll(`Thema ${quoted}`, "dieses Thema")
    .replaceAll(`im Kontext von ${quoted}`, "in dieser Situation")
    .replaceAll(`über ${quoted}`, "über dieses Thema")
    .replaceAll(`die Situation zu ${quoted}`, "die Situation")
    .replaceAll(`zu ${quoted}`, "dazu")
    .replaceAll(`die Situation ${quoted}`, "die Situation")
    .replaceAll(`Situation ${quoted}`, "beschriebenen Situation")
    .replaceAll(`situaciju o temi ${quoted}`, "situaciju")
    .replaceAll(`o temi ${quoted}`, "o ovoj temi")
    .replaceAll(`temi ${quoted}`, "ovoj temi")
    .replaceAll(`temu ${quoted}`, "ovu temu")
    .replaceAll(`teme ${quoted}`, "ove teme")
    .replaceAll(`tema ${quoted}`, "ova tema")
    .replaceAll(`lekciju ${quoted}`, "ovu temu")
    .replaceAll(`über ${title}`, "über dieses Thema")
    .replaceAll(`zu ${title}`, "dazu")
    .replaceAll(quoted, "dieses Thema")
    .replaceAll(straightQuoted, "dieses Thema")
    .replaceAll(title, "dieses Thema");
}

function removeLessonNameFromQuestion(
  session: Session,
  question: Session["items"][number],
  index: number,
): Session["items"][number] {
  let prompt = question.prompt;
  let accept = question.accept;
  let tokens = question.tokens;
  let options = question.options;
  let kind = question.kind;
  let text = question.text;
  let explain = question.explain;
  let rubric = question.rubric;
  const hide = (value: string) => hideLessonName(value, session.title[0]);
  const firstReadingSentence = () =>
    hide(session.items[5]?.text ?? "").split(/(?<=[.!?])\s+/u)[0] ?? "";

  if (session.level === "B1.1") {
    if (index === 0 || index === 2) {
      kind = "choice";
    } else if (index === 1) {
      const verb = accept?.[0];
      prompt = `Wähle das passende Verb: ${verb ? b11VerbSentences[verb] ?? "Setze das passende Verb in die Lücke ein." : "Setze das passende Verb in die Lücke ein."}`;
    } else if (index === 3) {
      const term = session.items[0]?.accept?.[0] ?? "der Begriff";
      prompt = "Ordne die Wörter zu einem grammatisch korrekten Satz mit dem Fachbegriff.";
      accept = [`Der Begriff „${term}“ spielt in dieser Situation eine wichtige Rolle.`];
      tokens = accept[0].split(" ");
      explain = [
        "U glavnoj izjavnoj rečenici konjugovani glagol zauzima drugo mesto.",
        "In einem deutschen Aussagesatz steht das finite Verb an zweiter Stelle.",
      ];
    } else if (index === 4) {
      kind = "choice";
      const conjunction = accept?.[0];
      const term = session.items[0]?.accept?.[0] ?? "der Begriff";
      const sentence =
        conjunction === "damit"
          ? `Ich erkläre den Begriff „${term}“, ___ alle Beteiligten ihn verstehen.`
          : conjunction === "weil"
            ? `Ich prüfe den Begriff „${term}“, ___ er in diesem Zusammenhang wichtig ist.`
            : `___ der Begriff „${term}“ schwierig ist, lässt er sich erklären.`;
      prompt = `Wähle die passende Konjunktion: ${sentence}`;
      explain =
        conjunction === "damit"
          ? ["„Damit“ uvodi nameru ili cilj; konjugovani glagol stoji na kraju zavisne rečenice.", "„Damit“ uvodi nameru ili cilj; konjugovani glagol stoji na kraju zavisne rečenice."]
          : conjunction === "weil"
            ? ["„Weil“ uvodi razlog; konjugovani glagol stoji na kraju zavisne rečenice.", "„Weil“ uvodi razlog; konjugovani glagol stoji na kraju zavisne rečenice."]
            : ["„Obwohl“ uvodi suprotnost između očekivanja i stvarnosti; konjugovani glagol stoji na kraju zavisne rečenice.", "„Obwohl“ uvodi suprotnost između očekivanja i stvarnosti; konjugovani glagol stoji na kraju zavisne rečenice."];
    } else if (index === 7) {
      const term = session.items[0]?.accept?.[0] ?? "der Begriff";
      prompt = `Prevedi na nemački: Objasni značenje pojma „${term}“ u opisanoj situaciji.`;
      accept = [`Erkläre die Bedeutung von „${term}“ in der beschriebenen Situation.`];
      explain = [
        "„Die Bedeutung von … erklären“ znači objasniti šta pojam označava u datom kontekstu.",
        "„Die Bedeutung von … erklären“ beschreibt, was ein Begriff im jeweiligen Kontext bezeichnet.",
      ];
    } else if (index === 8) {
      kind = "listen";
      prompt = "Höre dir die Situation an und wähle eine passende Reaktion.";
      text = [firstReadingSentence(), hide(session.items[6]?.accept?.[0] ?? "")].filter(Boolean).join(" ");
      explain = [
        "Die passende Reaktion greift die gehörte Situation auf und schlägt einen konkreten nächsten Schritt vor.",
        "Odgovor se oslanja na saslušanu situaciju i predlaže konkretan naredni korak.",
      ];
    } else if (index === 9) {
      kind = "write";
      prompt = "Schreibe 70–100 Wörter. Beschreibe die Ausgangslage, vergleiche mögliche Schritte und begründe deine Lösung.";
      const situation = firstReadingSentence();
      const response = hide(session.items[6]?.accept?.[0] ?? "");
      accept = [
        `${situation} Zuerst prüfe ich die wichtigsten Informationen und überlege, welche Möglichkeiten es gibt. Ein möglicher erster Schritt wäre: „${response}“ Danach vergleiche ich die Vor- und Nachteile und berücksichtige wichtige Bedingungen. Wenn mir noch etwas unklar ist, frage ich höflich nach. So kann ich eine passende Lösung finden und begründen. Außerdem halte ich die Entscheidung fest, damit alle Beteiligten wissen, wie es weitergeht. Der Begriff „${session.items[0]?.accept?.[0] ?? "die Situation"}“ ist dabei besonders wichtig.`,
      ];
      explain = [
        "Eine gute Antwort beschreibt die Lage, vergleicht Möglichkeiten und begründet eine passende Lösung.",
        "Bewertet werden eine klare Beschreibung, der Vergleich möglicher Schritte und eine begründete Lösung.",
      ];
      rubric = {
        minWords: 70,
        maxWords: 100,
        requiredTerms: ["zuerst", "danach"],
        criteria: ["Ausgangslage", "Vergleich möglicher Schritte", "begründete Lösung"],
      };
    }
  } else if (session.level === "B1.2") {
    if (index === 0 || index === 2) {
      kind = "choice";
    }
    if (index === 1) {
      const verb = accept?.[0];
      prompt = `Dopuni rečenicu: ${verb ? b12VerbSentences[verb] ?? "Izaberi odgovarajući glagol." : "Izaberi odgovarajući glagol."}`;
    } else if (index === 2) {
      const term = accept?.[0]?.match(/^Ich kann (.+?) im Kontext von/u)?.[1];
      prompt = term
        ? `Welche Aussage verwendet „${term}“ sinnvoll im Kontext?`
        : "Welche Aussage passt am besten zur beschriebenen Situation?";
    } else if (index === 3) {
      prompt = "Poređaj reči u ispravnu nemačku rečenicu iz teksta.";
      const readingText = hide(session.items[5]?.text ?? "");
      const sentences = readingText.split(/(?<=[.!?])\s+/u);
      accept = [sentences[1] ?? sentences[0] ?? "Dazu erkläre ich meine Meinung klar."];
      tokens = accept[0].split(" ");
      explain = [
        "Proveri vrstu rečenice i prema njoj postavi konjugovani glagol: u glavnoj je uglavnom na drugom mestu, a u zavisnoj na kraju.",
        "Bestimme zuerst die Satzart: Im Hauptsatz steht das finite Verb meist an zweiter Stelle, im Nebensatz am Ende.",
      ];
    } else if (index === 4) {
      kind = "choice";
      const conjunction = accept?.[0];
      const term = session.items[0]?.accept?.[0] ?? "der Begriff";
      const sentence =
        conjunction === "weil"
          ? `Ich erkläre den Begriff „${term}“, ___ ich ein konkretes Beispiel geben möchte.`
          : conjunction === "obwohl"
            ? `___ der Begriff „${term}“ schwierig ist, lässt er sich erklären.`
            : conjunction === "dass"
              ? `Ich weiß, ___ der Begriff „${term}“ in diesem Zusammenhang wichtig ist.`
              : `___ der Begriff „${term}“ vorkommt, sollte man den Kontext beachten.`;
      prompt = `Izaberi veznik i dopuni rečenicu: ${sentence}`;
      explain =
        conjunction === "weil"
          ? ["„Weil“ uvodi razlog; konjugovani glagol stoji na kraju zavisne rečenice.", "„Weil“ introduces a reason; the conjugated verb goes to the end of the subordinate clause."]
          : conjunction === "obwohl"
            ? ["„Obwohl“ uvodi suprotnost između očekivanja i stvarnosti; glagol stoji na kraju zavisne rečenice.", "„Obwohl“ introduces a contrast between expectation and reality; the verb goes to the end of the subordinate clause."]
            : conjunction === "dass"
              ? ["„Dass“ uvodi zavisnu sadržajnu rečenicu; konjugovani glagol stoji na kraju.", "„Dass“ introduces a content clause; the conjugated verb goes to the end."]
              : ["„Wenn“ uvodi uslovnu ili vremensku zavisnu rečenicu; konjugovani glagol stoji na kraju.", "„Wenn“ introduces a conditional or temporal clause; the conjugated verb goes to the end."];
    } else if (index === 5) {
      prompt = "Koji koraci se navode u tekstu?";
      const term = session.items[0]?.accept?.[0] ?? "stručni pojam";
      accept = [`Tekst predlaže da se pojam „${term}“ razmotri zajedno sa razlozima i jasnim mišljenjem.`];
      options = [
        accept[0],
        "Tekst predlaže da se zanemare razlozi i izbegne svaka procena.",
        "Tekst govori samo o vremenskoj prognozi i putovanju.",
        "Tekst preporučuje da se odluka donese bez razmatranja.",
      ];
      explain = [
        "Tekst povezuje termin sa proverom razloga i jasnim oblikovanjem mišljenja.",
        "Der Text verbindet den Begriff mit der Prüfung von Gründen und einer klaren Meinungsbildung.",
      ];
    } else if (index === 6) {
      prompt = "Poslušaj ili pročitaj tekst. Šta govornik radi?";
      const term = session.items[0]?.accept?.[0] ?? "stručni pojam";
      accept = [`Govornik objašnjava stručni pojam „${term}“ i obrazlaže svoje mišljenje.`];
      options = [
        accept[0],
        "On samo naručuje hranu.",
        "On otkazuje ceo događaj.",
        "On popunjava samo lične podatke.",
      ];
      explain = [
        "Govornik objašnjava pojam i obrazlaže svoje mišljenje.",
        "Die sprechende Person erklärt einen Begriff und begründet ihre Meinung.",
      ];
    } else if (index === 7) {
      const term = session.items[0]?.accept?.[0] ?? "der Begriff";
      prompt = `Prevedi na nemački: Objasni značenje pojma „${term}“ i navedi jedan primer.`;
      accept = [`Erkläre die Bedeutung von „${term}“ und nenne ein Beispiel.`];
      explain = [
        "Imperativ „Erkläre“ odgovara traženom obraćanju; „nennen“ traži akuzativ „ein Beispiel“.",
        "Der Imperativ „Erkläre“ passt zur Aufforderung; „nennen“ steht hier mit dem Akkusativ „ein Beispiel“.",
      ];
    } else if (index === 8) {
      kind = "write";
      prompt = "Napiši 70–100 reči na nemačkom. Opiši situaciju, obrazloži mišljenje i razmotri mogući naredni korak.";
      const readText = firstReadingSentence();
      const listeningText = hide(session.items[6]?.text ?? "");
      accept = [
        `${readText} ${listeningText} Zuerst würde ich die verfügbaren Informationen vergleichen und prüfen, ob alle wichtigen Punkte berücksichtigt wurden. Danach würde ich meine Meinung mit einem passenden Beispiel begründen. Falls noch Fragen offen sind, bitte ich höflich um eine Erklärung. So kann ich eine durchdachte Einschätzung formulieren und zu einem begründeten Fazit kommen. Außerdem würde ich die Entscheidung nachvollziehbar festhalten und bei Bedarf weitere Informationen einholen.`,
      ];
      explain = [
        "Dobar tekst opisuje situaciju, obrazlaže mišljenje i predlaže smislen sledeći korak.",
        "Bewertet werden eine klare Beschreibung, eine begründete Meinung und ein sinnvoller nächster Schritt.",
      ];
      rubric = {
        minWords: 70,
        maxWords: 100,
        requiredTerms: ["zuerst", "danach"],
        criteria: ["opis situacije", "obrazloženo mišljenje", "naredni korak"],
      };
    } else if (index === 9) {
      const term = session.items[0]?.accept?.[0] ?? "das Thema";
      prompt = `Govorna simulacija: iznesi svoje mišljenje o pojmu „${term}“, navedi razlog i postavi sagovorniku jedno pojašnjavajuće pitanje.`;
      accept = [`Ich möchte über „${term}“ sprechen und meine Meinung begründen. Könnten Sie mir dazu ein Beispiel nennen?`];
      options = [
        accept[0],
        "Ich habe keine Fragen und möchte das Gespräch beenden.",
        "Das Thema ist mir völlig egal.",
        "Bitte wiederholen Sie nichts.",
      ];
      explain = [
        "Odgovor iznosi stav, a pitanje „Könnten Sie mir …?“ učtivo traži dodatno pojašnjenje.",
        "Die Antwort begründet eine Meinung und bittet mit „Könnten Sie mir …?“ höflich um eine Ergänzung.",
      ];
    }
  }

  return {
    ...question,
    kind,
    prompt: hide(prompt),
    explain: [hide(explain[0]), hide(explain[1])],
    ...(question.accept || accept ? { accept: (accept ?? question.accept)?.map(hide) } : {}),
    ...(options ? { options: options.map(hide) } : {}),
    ...(tokens ? { tokens: tokens.map(hide) } : {}),
    ...(text !== undefined ? { text: hide(text) } : {}),
    ...(rubric ? { rubric } : {}),
  };
}

export function contextualizeLessonVocabulary(sessions: Session[]): Session[] {
  return sessions.map((session) => {
    const firstQuestion = session.items[0];
    let items = session.items;
    if (firstQuestion?.prompt.includes(session.title[0])) {
      const answer = correctedAnswers[session.id] ?? firstQuestion.accept?.[0];
      const description = answer ? descriptions[answer] : undefined;
      if (!answer || !description) {
        throw new Error(`Missing vocabulary description for ${session.id}: ${answer ?? "no answer"}`);
      }

      const options = firstQuestion.options?.includes(answer)
        ? firstQuestion.options
        : firstQuestion.options?.map((option) =>
            option === firstQuestion.accept?.[0] ? answer : option,
          );
      items = session.items.map((question, index) =>
        index === 0
          ? {
              ...question,
              prompt:
                session.id === "b11-m07-l05"
                  ? "Welcher Begriff beschreibt eine Mobilität, die umweltfreundlich ist und Ressourcen für zukünftige Generationen schont?"
                  : `Welcher Begriff passt zu folgender Beschreibung: ${description}?`,
              accept: [answer],
              ...(session.id === "b11-m07-l05"
                ? {
                    explain: [
                      "„Die Nachhaltigkeit“ steht für einen verantwortungsvollen Umgang mit Ressourcen, damit sie auch in Zukunft verfügbar sind.",
                      "Održivost znači odgovorno korišćenje resursa, tako da ih bude i za buduće generacije.",
                    ] as [string, string],
                  }
                : {}),
              ...(options ? { options } : {}),
            }
          : question,
      );
    }

    return {
      ...session,
      items: items.map((question, index) => removeLessonNameFromQuestion(session, question, index)),
    };
  });
}

const a22TopicDescriptions: Record<string, string> = {
  "Opis radnog mesta": "Zaposleni objašnjava svoje svakodnevne zadatke i odgovornosti.",
  "Radna pravila": "Kolege dogovaraju radno vreme, pauze i pravila ponašanja.",
  "Bezbednost na radu": "Radnici uče kako da spreče povrede i postupaju u opasnim situacijama.",
  "Timski zadaci": "Kolege dele posao i sarađuju da bi ostvarile zajednički cilj.",
  "Dogovaranje smena": "Zaposleni dogovaraju ko radi ujutru, popodne ili uveče.",
  "Sastanak sa kolegama": "Članovi tima razmenjuju informacije i dogovaraju sledeće korake.",
  "Davanje predloga": "Zaposleni iznosi ideju za poboljšanje rada i obrazlaže je.",
  "Rešavanje nesporazuma": "Dve osobe razjasne različita tumačenja i pokušaju da postignu dogovor.",
  "Povratna informacija": "Nadređeni ili kolega govori šta je dobro urađeno i šta može da se popravi.",
  "Opis radnog problema": "Zaposleni objašnjava teškoću koja mu ometa obavljanje zadataka.",
  "Obrazovne mogućnosti": "Osoba upoređuje različite načine da nastavi školovanje ili stekne nova znanja.",
  "Stručno usavršavanje": "Zaposleni proširuje znanje i veštine potrebne za svoj posao.",
  "Prijava na obuku": "Osoba šalje podatke da bi učestvovala u stručnom programu.",
  "Planiranje učenja": "Učenik raspoređuje gradivo i određuje kada će učiti.",
  "Ispitne strategije": "Kandidat bira kako da rasporedi vreme i pristupi različitim zadacima na testu.",
  "Učenje na daljinu": "Polaznik prati nastavu i predaje zadatke preko interneta.",
  "Digitalni alati za učenje": "Učenik koristi aplikacije i elektronske platforme za vežbanje.",
  "Prednosti i mane kurseva": "Polaznik upoređuje šta mu različiti programi nude i šta mu može predstavljati teškoću.",
  "Opis ciljeva učenja": "Osoba navodi šta želi da ume nakon završetka kursa.",
  "Preporuka obrazovnog programa": "Neko predlaže kurs koji odgovara interesovanjima i planovima druge osobe.",
  "Bankovni račun": "Klijent koristi račun za čuvanje novca i obavljanje uplata.",
  "Transfer novca": "Klijent šalje novac sa svog računa na račun druge osobe.",
  "Kartično plaćanje": "Kupac plaća robu ili uslugu bankovnom karticom.",
  "Troškovi domaćinstva": "Porodica računa koliko mesečno troši na stanovanje, struju i hranu.",
  "Budžet i štednja": "Osoba planira prihode i rashode kako bi sačuvala deo novca.",
  "Računi i rokovi plaćanja": "Klijent proverava iznos računa i datum do kog treba da ga plati.",
  "Osiguranje i polisa": "Korisnik proverava ugovor koji određuje zaštitu i uslove osiguranja.",
  "Poređenje tarifa": "Korisnik upoređuje cenu i uslove različitih bankarskih ili telefonskih paketa.",
  "Razgovor sa službenikom banke": "Klijent traži objašnjenje o usluzi ili promeni na svom računu.",
  "Pisanje upita o računu": "Klijent šalje banci poruku i traži podatke o transakciji ili stanju.",
  "Uravnotežena ishrana": "Osoba bira raznovrsne namirnice i vodi računa o njihovoj količini.",
  "Namirnice i nutritivne vrednosti": "Kupac proverava sastav proizvoda i količinu šećera, masti ili proteina.",
  "Navike i zdravlje": "Osoba razmatra kako svakodnevna rutina utiče na njeno zdravlje.",
  "Kod zubara": "Pacijent opisuje tegobu i dogovara pregled ili lečenje zuba.",
  "Fizička aktivnost": "Osoba planira kretanje ili vežbanje radi boljeg zdravlja.",
  "Stres i odmor": "Osoba govori o napetosti i načinima da se odmori.",
  "Zdravstveni saveti": "Neko predlaže šta osoba može da uradi kako bi se osećala bolje.",
  "Opis simptoma detaljnije": "Pacijent objašnjava kada je tegoba počela, gde je oseća i koliko je jaka.",
  "Pregled i preporuke": "Lekar pregleda pacijenta i savetuje mu šta dalje da uradi.",
  "Plan zdravih navika": "Osoba postavlja male ciljeve za redovno kretanje, odmor i ishranu.",
  "Filmovi i serije": "Gledaoci razgovaraju o radnji, likovima i utisku o ekranizovanom delu.",
  "Knjige i čitanje": "Čitalac opisuje knjigu i govori šta mu se dopalo u njoj.",
  "Muzika i koncerti": "Osoba priča o izvođačima, pesmama i nastupu uživo.",
  "Vesti i portali": "Čitalac pronalazi aktuelne informacije na internet stranicama.",
  "Društvene mreže": "Korisnik objavljuje sadržaj i komunicira sa drugim ljudima na internetu.",
  "Digitalna komunikacija": "Ljudi razmenjuju poruke i informacije putem elektronskih uređaja.",
  "Kulturne razlike": "Ljudi porede običaje i načine ponašanja u različitim sredinama.",
  "Opis kulturnog događaja": "Posetilac prepričava šta je video na izložbi, festivalu ili predstavi.",
  "Preporuka sadržaja": "Neko savetuje drugoj osobi koji film, članak ili emisiju vredi pogledati.",
  "Razgovor o medijskim navikama": "Osoba govori koje medije koristi i koliko vremena provodi uz njih.",
  "Komšijski odnosi": "Stanari razgovaraju o svakodnevnom životu i dogovorima u istoj zgradi.",
  "Nesporazumi među prijateljima": "Prijatelji razjašnjavaju zašto su pogrešno razumeli jedni druge.",
  "Izvinjenje i objašnjenje": "Osoba priznaje da je pogrešila, izvinjava se i objašnjava šta se dogodilo.",
  "Ljubazno neslaganje": "Sagovornik izražava drugačije mišljenje bez nepristojnog tona.",
  "Predlaganje rešenja": "Osoba predlaže konkretan način da se zajednički problem otkloni.",
  "Dogovor i kompromis": "Učesnici razgovora prihvataju rešenje koje uzima u obzir potrebe obe strane.",
  "Pravila ponašanja": "Grupa dogovara šta je prihvatljivo ponašanje u zajedničkom prostoru.",
  "Izražavanje razočaranja": "Osoba objašnjava da ishod nije ispunio njena očekivanja.",
  "Pritužba na uslugu": "Korisnik prijavljuje da usluga nije pružena na dogovoreni način.",
  "Pisanje poruke za rešavanje problema": "Stanovnik ili korisnik piše ljubaznu poruku i predlaže sledeći korak.",
  "Vremenske promene": "Ljudi opisuju promene temperature, padavina i drugih vremenskih uslova.",
  "Razvrstavanje otpada": "Stanovnici odvajaju papir, staklo, plastiku i ostatke hrane.",
  "Reciklaža": "Iskorišćeni materijali obrađuju se tako da mogu ponovo da se upotrebe.",
  "Štednja energije": "Domaćinstvo smanjuje potrošnju struje i grejanja u svakodnevnom životu.",
  "Ekološki prevoz": "Putnik bira način kretanja koji zagađuje manje od vožnje sopstvenim automobilom.",
  "Zaštita prirode": "Građani čuvaju biljne i životinjske vrste i njihova staništa.",
  "Ekološke navike": "Osoba uvodi svakodnevne postupke kojima smanjuje otpad i potrošnju resursa.",
  "Lokalne inicijative": "Stanovnici organizuju akciju kojom žele da poboljšaju svoje mesto.",
  "Prednosti i nedostaci rešenja": "Grupa poredi dobre i loše strane nekoliko načina da reši problem.",
  "Planiranje ekološke akcije": "Učesnici određuju cilj, vreme i zadatke za zajedničku aktivnost u prirodi.",
  "Opis događaja iz prošlosti": "Osoba prepričava šta se ranije dogodilo i navodi važne pojedinosti.",
  "Redosled događaja": "Pripovedač objašnjava šta se dogodilo prvo, zatim i na kraju.",
  "Lična iskustva": "Osoba govori o nečemu što je sama doživela i šta je iz toga naučila.",
  "Objašnjavanje razloga": "Govornik navodi zašto je nešto uradio ili zašto se određena situacija dogodila.",
  "Izražavanje mišljenja": "Osoba jasno kaže šta misli o nekom pitanju.",
  "Slaganje i neslaganje": "Sagovornici pokazuju da li prihvataju ili osporavaju izneto mišljenje.",
  "Prednosti i mane": "Sagovornik upoređuje pozitivne i negativne strane neke mogućnosti.",
  "Davanje saveta": "Osoba predlaže šta bi neko mogao da uradi u određenoj situaciji.",
  "Povezivanje argumenata": "Govornik koristi vezne reči da bi logično povezao svoje razloge.",
  "Kratak tekst sa mišljenjem": "Autor ukratko iznosi svoj stav i potkrepljuje ga razlogom.",
  "Perfekt i Präteritum": "Govornik pripoveda o prošlim događajima koristeći dva česta prošla vremena.",
  "Zavisne rečenice sa dass": "Govornik prenosi mišljenje ili informaciju u rečenici koja počinje veznikom „dass“.",
  "Zavisne rečenice sa wenn": "Govornik opisuje uslov ili situaciju koja se ponavlja uz veznik „wenn“.",
  "Zavisne rečenice sa weil": "Govornik objašnjava razlog pomoću veznika „weil“.",
  "Infinitiv sa zu": "Govornik povezuje glavni glagol sa drugim glagolom u konstrukciji koja sadrži „zu“.",
  "Povratni glagoli": "Radnja se odnosi na osobu koja je izvodi, kao u izrazu „sich freuen“.",
  "Predlozi sa dativom i akuzativom": "Govornik bira padež posle predloga prema tome da li opisuje mesto ili kretanje.",
  "Komparacija prideva": "Govornik poredi osobine dve osobe, stvari ili mesta.",
  "Relativno jednostavne složene rečenice": "Govornik povezuje glavnu rečenicu sa dodatnom informacijom o osobi ili stvari.",
  "Integrisani A2 zadatak": "U jednoj praktičnoj situaciji učenik kombinuje vokabular, gramatiku i komunikaciju na nivou A2.",
};

export function contextualizeA22TopicQuestions(sessions: Session[]): Session[] {
  return sessions.map((session) => {
    const firstQuestion = session.items[0];
    if (
      !firstQuestion ||
      firstQuestion.accept?.[0] !== session.title[0] ||
      !firstQuestion.prompt.includes(session.title[0])
    ) {
      return session;
    }

    const description = a22TopicDescriptions[session.title[0]];
    if (!description) {
      throw new Error(`Missing A2.2 topic description for ${session.id}: ${session.title[0]}`);
    }

    return {
      ...session,
      items: session.items.map((question, index) =>
        index === 0
          ? {
              ...question,
              prompt: `Koja od ponuđenih tema odgovara ovom opisu: ${description}`,
            }
          : question,
      ),
    };
  });
}
