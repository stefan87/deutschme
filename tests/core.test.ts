import test from "node:test";
import assert from "node:assert/strict";
import {
  answer,
  award,
  finish,
  grade,
  hasPassed,
  localDay,
  mark,
  sequentiallyUnlocked,
  streak,
  tick,
  week,
} from "../src/core/engine";
import { fresh } from "../src/services/repository";
import type { Question, Session, Study, Word } from "../src/core/types";
import { buildVocabularyCatalog } from "../src/data/vocabulary-catalog";
import { vocabularyAdditions } from "../src/data/vocabulary-additions";
import { extraVocabulary } from "../src/data/extra-vocabulary";
import { expandedVocabulary } from "../src/data/expanded-vocabulary";
import { expandedVocabulary2 } from "../src/data/expanded-vocabulary-2";
import { a12Unit1 } from "../src/data/a12-unit1";
import { a12Units2to10 } from "../src/data/a12-units2-10";
import { a11NewSessions } from "../src/features/a11-all-modules";
import { b11Sessions } from "../src/data/b11-sessions";
import { b12Sessions } from "../src/data/b12-sessions";
import { a22Sessions } from "../src/data/a22-sessions";
import { a22RemainingSessions } from "../src/data/a22-sessions-remaining";
import { b21Module1Sessions } from "../src/data/b21-module1-sessions";
import { b21Module2Sessions } from "../src/data/b21-module2-sessions";
import { b21RemainingSessions } from "../src/data/b21-remaining-sessions";
import { b22Sessions } from "../src/data/b22-sessions";
import { a21Sessions } from "../src/data/a21-sessions";
import {
  contextualizeA22TopicQuestions,
  contextualizeLessonVocabulary,
} from "../src/data/lesson-vocabulary-prompts";
import { grammarB11Modules } from "../src/data/grammar-b11-import";
import { grammarB12Modules } from "../src/data/grammar-b12-import";
import { createA1FinalAssessment, createUnitAssessment } from "../src/core/unitAssessment";
import { choose, toCroatian } from "../src/core/i18n";
const question: Question = {
  id: "q0",
  kind: "translate",
  prompt: "Živim u Minhenu.",
  accept: ["Ich wohne in München.", "Ich lebe in München."],
  explain: ["", ""],
  hard: true,
};
const exam: Session = {
  id: "exam",
  title: ["", ""],
  type: "exam",
  level: "A1.1",
  items: [question],
};
const inSession = (s: Study = fresh()): Study => ({
  ...s,
  cursor: { id: exam.id, index: 0, correct: 0, earned: 0 },
});
test("Hrvatsko sučelje prevodi srpske UI tekstove, a srpski i njemački ostaju nepromijenjeni", () => {
  assert.equal(choose("hr", "Nastavi učenje", "Weiterlernen"), "Nastavi učiti");
  assert.equal(choose("hr", "Vežbaj slušanje nemačkog", "Deutsch üben: Hören"), "Vježbaj slušanje njemačkog");
  assert.equal(choose("hr", "Reči", "Wörter"), "Riječi");
  assert.equal(choose("sr", "Nastavi učenje", "Weiterlernen"), "Nastavi učenje");
  assert.equal(choose("de", "Nastavi učenje", "Weiterlernen"), "Weiterlernen");
  assert.equal(toCroatian("Srpski"), "Srpski");
  assert.equal(toCroatian("1 šargarepica"), "1 mrkvica");
  assert.equal(toCroatian("Proveri svoj nivo učenja."), "Provjeri svoju razinu učenja.");
  assert.equal(
    toCroatian("Snimak možeš pustiti više puta. Provera odgovora ostaje ista kao ranije."),
    "Snimku možeš reproducirati više puta. Provjera odgovora ostaje ista kao i prije.",
  );
  assert.equal(toCroatian("Izaberi srpski prevod izraza."), "Odaberi hrvatski prijevod izraza.");
  assert.equal(
    toCroatian("Primeni izraz u svakodnevnoj situaciji. Koju nemačku rečenicu bira?"),
    "Primijeni izraz u svakodnevnoj situaciji. Koju njemačku rečenicu bira?",
  );
  assert.equal(toCroatian("U proleće cveta mnogo cveća."), "U proljeće cvjeta mnogo cvijeća.");
  assert.equal(
    toCroatian("U nedelju idemo na izlet, a kurs počinje sledeće nedelje."),
    "U nedjelju idemo na izlet, a kurs počinje sljedećeg tjedna.",
  );
  assert.equal(
    toCroatian("Naša vođa tima svakog ponedeljka razmatra nedeljne ciljeve."),
    "Naša vođa tima svakog ponedjeljka razmatra tjedne ciljeve.",
  );
  assert.equal(
    toCroatian("Rezultati ispita biće objavljeni u petak, bićemo tačni."),
    "Rezultati ispita bit će objavljeni u petak, bit ćemo točni.",
  );
  assert.equal(toCroatian("Sinhronizacija nije uspela."), "Sinkronizacija nije uspjela.");
  assert.equal(toCroatian("Gde ste jučer večerali?"), "Gdje ste jučer večerali?");
  assert.equal(toCroatian("Ovde je uvek nešto drugačije."), "Ovdje je uvijek nešto drukčije.");
  assert.equal(toCroatian("Pitanja o vremenu i tačnom satu."), "Pitanja o vremenu i točnom satu.");
  assert.equal(toCroatian("U glavnoj rečenici je glagol na drugom mestu."), "U glavnoj rečenici je glagol na drugom mjestu.");
  assert.equal(toCroatian("Kurs računara počinje sledeće nedelje."), "Kurs računala počinje sljedećeg tjedna.");
  assert.equal(toCroatian("Uslovna rečenica podrazumeva određeni uslov."), "Uvjetna rečenica podrazumijeva određeni uvjet.");
  assert.equal(toCroatian("Primena izraza i poređenje prideva."), "Primjena izraza i usporedba pridjeva.");
  assert.equal(toCroatian("Čitaš kratko obaveštenje o procentima."), "Čitaš kratku obavijest o postotcima.");
  assert.equal(toCroatian("Možemo li da pomerimo termin?"), "Možemo li pomaknuti termin?");
  assert.equal(toCroatian("Posle sastanka, sagovornik mi je poslao imejl."), "Poslije sastanka, sugovornik mi je poslao e-poštu.");
  assert.equal(toCroatian("Pišem imejl."), "Pišem e-poštu.");
  assert.equal(toCroatian("Želim da promjenim raspored."), "Želim promijeniti raspored.");
  assert.equal(toCroatian("Dešavanje počinje pre nego što se promeni plan."), "Događanje počinje prije nego što se promijeni plan.");
  assert.equal(toCroatian("Zadržavanje subjekta pri promeni reda reči."), "Zadržavanje subjekta pri promjeni reda riječi.");
  assert.equal(toCroatian("Da promeni lozinku."), "Da promijeni lozinku.");
  assert.equal(toCroatian("Ova aplikacija posećuje sinhronizaciju."), "Ova aplikacija posjećuje sinkronizaciju.");
});
test("Ponuđeni odgovori u lekcijama imaju najmanje jedan tačan izbor", () => {
  const sessions = [
    ...a11NewSessions,
    ...a12Unit1,
    ...a12Units2to10,
    ...a21Sessions,
    ...contextualizeA22TopicQuestions([...a22Sessions, ...a22RemainingSessions]),
    ...contextualizeLessonVocabulary(b11Sessions),
    ...contextualizeLessonVocabulary(b12Sessions),
    ...b21Module1Sessions,
    ...b21Module2Sessions,
    ...b21RemainingSessions,
    ...b22Sessions,
  ];
  for (const session of sessions) {
    for (const question of session.items) {
      if (!question.options?.length || question.questions?.length || question.pairs?.length) continue;
      assert.ok(
        question.options.some(option => grade(question, [option]).ok),
        `${session.id}: ${question.id} nema tačan ponuđeni odgovor`,
      );
    }
  }
});
test("Svaki modul ima rešiv i raznovrstan test od 25 zadataka", () => {
  const levels = {
    "A1.1": a11NewSessions,
    "A1.2": [...a12Unit1, ...a12Units2to10],
    "A2.1": a21Sessions,
    "A2.2": contextualizeA22TopicQuestions([...a22Sessions, ...a22RemainingSessions]),
    "B1.1": contextualizeLessonVocabulary(b11Sessions),
    "B1.2": contextualizeLessonVocabulary(b12Sessions),
    "B2.1": [...b21Module1Sessions, ...b21Module2Sessions, ...b21RemainingSessions],
    "B2.2": b22Sessions,
  } as const;
  for (const [level, sessions] of Object.entries(levels)) {
    for (let unit = 0; unit < 10; unit++) {
      const session = createUnitAssessment(level as Session["level"], unit, sessions);
      assert.equal(session.items.length, 25, session.id);
      assert.ok(new Set(session.items.map(item => item.kind)).size >= 2, session.id);
      for (const lesson of sessions.slice(unit * 10, unit * 10 + 10)) {
        assert.ok(session.items.filter(item => lesson.items.some(source => source.id === item.id)).length >= 2, `${session.id}: ${lesson.id}`);
      }
      for (const item of session.items) {
        const answer = item.questions?.map(x => x.answer) ?? item.pairs?.map(x => x.de) ?? [item.accept?.[0] ?? ""];
        assert.ok(grade(item, answer).ok, `${session.id}: ${item.id}`);
        if (item.options && !item.questions && !item.pairs && !item.rubric) {
          assert.ok(item.options.some(option => grade(item, [option]).ok), item.id);
        }
      }
    }
  }
});
test("Završni A1 test obuhvata sve teme oba podnivoa", () => {
  const a12 = [...a12Unit1, ...a12Units2to10];
  const session = createA1FinalAssessment(a11NewSessions, a12);
  assert.equal(session.items.length, 30);
  assert.ok(new Set(session.items.map(item => item.kind)).size >= 2);
  for (const lessons of [a11NewSessions, a12]) {
    for (let unit = 0; unit < 10; unit++) {
      const questions = lessons.slice(unit * 10, unit * 10 + 10).flatMap(lesson => lesson.items);
      assert.ok(session.items.some(item => questions.includes(item)), `${lessons[0].level}, modul ${unit + 1}`);
    }
  }
  for (const item of session.items) {
    const answer = item.questions?.map(x => x.answer) ?? item.pairs?.map(x => x.de) ?? [item.accept?.[0] ?? ""];
    assert.ok(grade(item, answer).ok, item.id);
  }
  assert.throws(() => createA1FinalAssessment(a11NewSessions.slice(0, -1), a12));
});
test("Katalog spaja duplikate bez gubitka ID-ja i pripadnosti kategorijama", () => {
  const word: Word = { id: "original", de: "die Tür", sr: "vrata", plural: "die Türen", visual: "🚪", example: "", audio: "" };
  const result = buildVocabularyCatalog([word], [
    { ...word, id: "duplicate", de: " DIE TU\u0308R ", category: "Kuća" },
    { ...word, id: "duplicate2", category: "Stanovanje" },
    { ...word, id: "other", de: "der See", category: "Priroda" },
    { ...word, id: "other2", de: "die See", category: "Priroda" },
  ]);
  assert.equal(result.length, 3);
  assert.equal(result[0].id, "original");
  assert.equal(result[0].fromLessons, true);
  assert.deepEqual(result[0].categories, ["Kuća i stanovanje"]);
  assert.deepEqual(result.slice(1).map(w => w.de), ["der See", "die See"]);
});
test("Novi vokabular ima jedinstvene ID-jeve i ne duplira postojeće kategorisane reči", () => {
  const existing = new Set([...extraVocabulary, ...expandedVocabulary, ...expandedVocabulary2].map(w => w.de.trim().normalize("NFC").toLocaleLowerCase("de")));
  const ids = new Set<string>();
  const entries = new Set<string>();
  for (const word of vocabularyAdditions) {
    const key = word.de.trim().normalize("NFC").toLocaleLowerCase("de");
    assert.ok(!existing.has(key), word.de);
    assert.ok(!entries.has(key), word.de);
    assert.ok(!ids.has(word.id), word.id);
    assert.ok(word.category && word.sr && word.visual, word.de);
    entries.add(key);
    ids.add(word.id);
  }
});
test("A2.1 zadaci čuvaju tip i sadržaj slušanja, čitanja, vokabulara i razgovora", () => {
  const questions = a21Sessions.flatMap(session => session.items);
  const listening = questions.filter(question => question.kind === "listen");
  const reading = questions.filter(question => question.kind === "read");
  const vocabulary = questions.filter(question => question.kind === "flash");
  const choices = questions.filter(question => question.kind === "choice");
  const replies = questions.filter(question => question.kind === "conversation");

  assert.equal(listening.length, 20);
  assert.ok(listening.every(question =>
    question.text?.trim() &&
    question.options?.length === 4 &&
    question.prompt.trim() &&
    !question.prompt.includes(question.text),
  ));
  assert.equal(reading.length, 100);
  assert.ok(reading.every(question =>
    question.text?.trim() &&
    question.options?.length === 4 &&
    question.prompt.trim() &&
    !question.prompt.startsWith("Pročitaj:"),
  ));
  assert.ok(vocabulary.length > 0 && vocabulary.every(question =>
    question.options?.length === 4 && question.accept?.length,
  ));
  assert.equal(choices.length, 100);
  assert.ok(choices.every(question => question.options?.length === 4 && question.accept?.length));
  assert.equal(replies.length, 100);
  assert.ok(replies.every(question => !question.options?.length && question.accept?.length));
});
test("Pisani odgovor: varijante, normalizacija i gramatički netačan odgovor", () => {
  assert.equal(grade(question, [" ich  LEBE in Mu\u0308nchen! "]).ok, true);
  assert.equal(grade(question, ["Ich lebt in München."]).ok, false);
  assert.equal(grade(question, ["Ich wohne in Munchen."]).ok, false);
});
test("Jednokratni XP i 250 XP za ispit", () => {
  let s = answer(inSession(), exam, question, ["Ich wohne in München."]);
  assert.equal(s.xp, 15);
  assert.equal(answer(s, exam, question, ["x"]), s);
  const r = finish(s, exam);
  assert.equal(r.bonus, 250);
  assert.equal(r.score, 100);
  assert.equal(r.state.results.exam.score, 100);
  s = answer(inSession(r.state), exam, question, ["Ich wohne in München."]);
  assert.equal(finish(s, exam).state.xp, 265);
  assert.equal(award(s, "question:q0", 999), s);
});
test("Prag je 80%, ne zaokružuje 79% naviše", () => {
  const s = {
    ...inSession(),
    cursor: {
      id: "exam",
      index: 4,
      correct: 4,
      earned: 0,
      graded: { ok: true, points: 0, answer: "x" },
    },
  };
  const e = { ...exam, items: Array(5).fill(question) };
  assert.equal(finish(s, e).passed, true);
  const fail = { ...s, cursor: { ...s.cursor, correct: 3 } };
  assert.equal(finish(fail, e).passed, false);
  assert.equal(finish(fail, e).state.results.exam, undefined);
});
test("lekcije se otključavaju redom, a završene i započete ostaju dostupne", () => {
  const items = [{ id: "first" }, { id: "second" }, { id: "third" }];
  const state = fresh();
  assert.equal(sequentiallyUnlocked(state, items, "first"), true);
  assert.equal(sequentiallyUnlocked(state, items, "second"), false);

  const firstCompleted = {
    ...state,
    results: { first: { score: 90, date: "2026-12-16" } },
  };
  assert.equal(sequentiallyUnlocked(firstCompleted, items, "second"), true);
  assert.equal(sequentiallyUnlocked(firstCompleted, items, "third"), false);
  const failedResult = {
    ...state,
    results: { first: { score: 79, date: "2026-12-16" } },
  };
  assert.equal(hasPassed(failedResult, "first"), false);
  assert.equal(sequentiallyUnlocked(failedResult, items, "second"), false);
  const minimumPassingResult = {
    ...state,
    results: { first: { score: 80, date: "2026-12-16" } },
  };
  assert.equal(hasPassed(minimumPassingResult, "first"), true);
  assert.equal(sequentiallyUnlocked(minimumPassingResult, items, "second"), true);
  const secondStarted = {
    ...firstCompleted,
    cursor: { id: "second", index: 0, correct: 0, earned: 0 },
  };
  assert.equal(sequentiallyUnlocked(secondStarted, items, "second"), true);
  assert.equal(sequentiallyUnlocked(secondStarted, items, "third"), false);
  assert.equal(sequentiallyUnlocked(firstCompleted, items, "first"), true);
});
test("SRS daje teškim karticama kraći interval i širi poznate", () => {
  const s = mark(fresh(), "word", "hard", 0);
  assert.equal(s.cards.word.due, 7200000);
  const first = mark(s, "word", "known", 0);
  const second = mark(first, "word", "known", 0);
  assert.ok(second.cards.word.due > first.cards.word.due);
});
test("Streak, lokalni datum i granularni dnevni cilj", () => {
  let s: Study = {
    ...fresh(),
    profile: {
      name: "Stefan",
      language: "sr",
      native: "sr",
      start: "A1.1",
      theme: "light",
      goal: 5,
    },
  };
  for (let i = 2; i <= 8; i++) s = tick(s, 300, new Date(2026, 1, i, 12));
  assert.equal(streak(s, new Date(2026, 1, 8, 12)), 7);
  assert.equal(streak(s, new Date(2026, 1, 9, 12)), 7);
  assert.equal(streak(s, new Date(2026, 1, 10, 12)), 0);
  assert.equal(week(s, new Date(2026, 1, 8, 12)), 2100);
  assert.equal(localDay(new Date(2026, 1, 8, 12)), "2026-02-08");
  assert.equal(s.xp, 310);
  assert.equal(tick(s, 100, new Date(2026, 1, 8, 12)).xp, 310);
});
test("B1 vocab pitanja opisuju pojam umesto da otkrivaju naziv lekcije", () => {
  for (const sessions of [b11Sessions, b12Sessions]) {
    const revised = contextualizeLessonVocabulary(sessions);
    assert.equal(revised.length, sessions.length);
    for (const session of revised) {
      for (const question of session.items) {
        const visibleText = [
          question.prompt,
          question.text ?? "",
          ...question.explain,
          ...(question.accept ?? []),
          ...(question.options ?? []),
          ...(question.tokens ?? []),
        ];
        assert.ok(!visibleText.some((value) => value.includes(session.title[0])), `${session.id}:${question.id}`);
      }
    }
  }

  const firstB11 = contextualizeLessonVocabulary(b11Sessions)[0];
  assert.ok(firstB11.items[7].accept?.[0].includes(firstB11.items[0].accept?.[0] ?? ""));
  assert.ok(firstB11.items[7].prompt.startsWith("Prevedi na nemački:"));
  const sustainableMobility = contextualizeLessonVocabulary(b11Sessions).find(
    (session) => session.id === "b11-m07-l05",
  );
  assert.equal(
    sustainableMobility?.items[0].prompt,
    "Welcher Begriff beschreibt eine Mobilität, die umweltfreundlich ist und Ressourcen für zukünftige Generationen schont?",
  );
  assert.deepEqual(sustainableMobility?.items[0].accept, ["die Nachhaltigkeit"]);
});
test("B1 lekcije koriste odgovarajuće tipove zadataka i rešive modele za pisanje", () => {
  const b11 = contextualizeLessonVocabulary(b11Sessions);
  const b12 = contextualizeLessonVocabulary(b12Sessions);

  for (const session of b11) {
    assert.equal(session.items[0].kind, "choice", session.id);
    assert.equal(session.items[2].kind, "choice", session.id);
    assert.equal(session.items[4].kind, "choice", session.id);
    assert.equal(session.items[8].kind, "listen", session.id);
    assert.ok(session.items[8].text?.trim(), session.id);
    assert.equal(session.items[9].kind, "write", session.id);
    assert.ok(session.items[9].rubric, session.id);
    assert.equal(grade(session.items[9], [session.items[9].accept?.[0] ?? ""]).ok, true, session.id);
    for (const question of session.items) {
      assert.equal(grade(question, [question.accept?.[0] ?? ""]).ok, true, question.id);
      if (question.options) assert.ok(question.options.includes(question.accept?.[0] ?? ""), question.id);
      if (question.tokens) assert.equal(question.tokens.join(" "), question.accept?.[0], question.id);
    }
  }

  for (const session of b12) {
    assert.equal(session.items[0].kind, "choice", session.id);
    assert.equal(session.items[2].kind, "choice", session.id);
    assert.equal(session.items[4].kind, "choice", session.id);
    assert.equal(session.items[6].kind, "listen", session.id);
    assert.ok(session.items[6].text?.trim(), session.id);
    assert.ok(session.items[6].accept?.[0].startsWith("Govornik objašnjava stručni pojam"), session.id);
    assert.equal(session.items[8].kind, "write", session.id);
    assert.ok(session.items[8].rubric, session.id);
    assert.equal(grade(session.items[8], [session.items[8].accept?.[0] ?? ""]).ok, true, session.id);

    const wordOrder = session.items[3];
    assert.equal(wordOrder.kind, "order", session.id);
    assert.equal(wordOrder.tokens?.join(" "), wordOrder.accept?.[0], session.id);
    assert.ok(session.items[5].text?.includes(wordOrder.accept?.[0] ?? ""), session.id);
    for (const question of session.items) {
      assert.equal(grade(question, [question.accept?.[0] ?? ""]).ok, true, question.id);
      if (question.options) assert.ok(question.options.includes(question.accept?.[0] ?? ""), question.id);
      if (question.tokens) assert.equal(question.tokens.join(" "), question.accept?.[0], question.id);
    }
  }

  assert.ok(new Set(b11.map((session) => session.items[3].accept?.[0])).size >= 70);
  assert.ok(new Set(b11.map((session) => session.items[9].accept?.[0])).size >= 70);
  assert.ok(new Set(b12.map((session) => session.items[5].accept?.[0])).size >= 70);
  assert.ok(new Set(b12.map((session) => session.items[9].accept?.[0])).size >= 70);
});
test("B1 gramatika čuva 200 identifikatora uz ispravne primere i pravila", () => {
  for (const [modules, sessions] of [
    [grammarB11Modules, b11Sessions],
    [grammarB12Modules, b12Sessions],
  ] as const) {
    assert.equal(modules.length, 10);
    const ids = new Set<string>();
    let lessonIndex = 0;

    for (const module of modules) {
      assert.equal(module.lessons.length, 10, module.id);
      assert.equal(new Set(module.lessons.map((lesson) => lesson.description)).size, 10, module.id);
      for (const lesson of module.lessons) {
        assert.ok(!ids.has(lesson.id), lesson.id);
        ids.add(lesson.id);
        assert.equal(lesson.title, sessions[lessonIndex].title[0], lesson.id);
        const examples = lesson.pages[1].lines.slice(1);
        assert.equal(examples.length, 2, lesson.id);
        assert.ok(examples.every((line) => line.includes(" — ")), lesson.id);
        assert.ok(!examples.some((line) => /Ich möchte .+ genauer verstehen/u.test(line)), lesson.id);
        assert.ok(lesson.pages[0].lines[1] && lesson.pages[2].lines[1], lesson.id);
        lessonIndex++;
      }
    }

    assert.equal(ids.size, 100);
  }
});
test("A2.2 situacije ne otkrivaju naslov koji je tačan odgovor", () => {
  const revised = contextualizeA22TopicQuestions(a22RemainingSessions);
  const titleClues = revised.filter((session, index) =>
    a22RemainingSessions[index].items[0].accept?.[0] === a22RemainingSessions[index].title[0],
  );
  assert.equal(titleClues.length, 90);
  for (const session of titleClues) {
    const question = session.items[0];
    assert.ok(!question.prompt.includes(session.title[0]), session.id);
    assert.ok(question.options?.includes(session.title[0]), session.id);
  }
});
test("svi moduli koriste potpune podatke za čitanje i tip pisanja za eseje", () => {
  const sessions = [
    ...a11NewSessions,
    ...a12Unit1,
    ...a12Units2to10,
    ...a21Sessions,
    ...contextualizeA22TopicQuestions([...a22Sessions, ...a22RemainingSessions]),
    ...contextualizeLessonVocabulary(b11Sessions),
    ...contextualizeLessonVocabulary(b12Sessions),
    ...b21Module1Sessions,
    ...b21Module2Sessions,
  ];
  const questions = sessions.flatMap((session) => session.items);
  const readings = questions.filter((question) => question.kind === "read");
  const essays = questions.filter((question) => question.rubric);

  assert.ok(readings.length > 400);
  assert.ok(readings.every((question) =>
    (question.text?.trim() || question.prompt.includes("\n")) &&
    (question.options?.length || question.questions?.length) &&
    (!question.questions || question.questions.every((sub) => sub.options.length > 0)),
  ));
  assert.ok(essays.length > 0);
  assert.ok(essays.every((question) => question.kind === "write"));
});
test("B2.1 modul 1 ima deset potpunih, tematskih lekcija sa rubriciranjem pisanja", () => {
  assert.equal(b21Module1Sessions.length, 10);
  const ids = new Set<string>();

  for (const session of b21Module1Sessions) {
    assert.equal(session.items.length, 10, session.id);
    for (const question of session.items) {
      assert.ok(!ids.has(question.id), `Dupliran ID: ${question.id}`);
      ids.add(question.id);
      assert.ok(!question.prompt.includes(session.title[0]), `${session.id}: naslov u pitanju`);
      if (question.options) {
        assert.ok(question.accept?.some((answer) => question.options?.includes(answer)), question.id);
      }
    }

    const writing = session.items[8];
    assert.ok(writing.rubric, session.id);
    assert.equal(writing.kind, "write", session.id);
    const sample = writing.accept?.[0] ?? "";
    const wordCount = sample.trim().split(/\s+/u).length;
    assert.ok(wordCount >= 120 && wordCount <= 150, `${session.id}: ${wordCount} words`);
    assert.equal(grade(writing, [sample]).ok, true, session.id);
    const missingTermSample = sample.replace(
      new RegExp(writing.rubric.requiredTerms[0], "giu"),
      "Beispiel",
    );
    assert.equal(
      grade(writing, [missingTermSample]).ok,
      false,
      session.id,
    );
    for (const term of writing.rubric.requiredTerms) {
      assert.ok(sample.toLocaleLowerCase("de").includes(term.toLocaleLowerCase("de")), `${session.id}: ${term}`);
    }
  }
});

test("B2.1 modul 2 ima deset rešivih lekcija bez ponovljenih odgovora", () => {
  assert.equal(b21Module2Sessions.length, 10);
  const ids = new Set<string>();
  const answers = new Set<string>();
  for (const [index, session] of b21Module2Sessions.entries()) {
    assert.equal(session.id, `B2.1-M02-L${String(index + 1).padStart(2, "0")}`);
    assert.equal(session.items.length, 10, session.id);
    for (const question of session.items) {
      assert.ok(!ids.has(question.id), question.id);
      ids.add(question.id);
      assert.ok(question.prompt && question.explain[0], question.id);
      assert.ok(question.accept?.length, question.id);
      assert.ok(!question.prompt.includes(session.title[0]), question.id);
      const answer = question.accept[0];
      assert.ok(!answers.has(answer), question.id);
      answers.add(answer);
      assert.equal(grade(question, [answer]).ok, true, question.id);
      if (question.options) {
        assert.equal(new Set(question.options).size, question.options.length, question.id);
        assert.ok(question.options.includes(answer), question.id);
        for (const wrong of question.options.filter((option) => option !== answer)) {
          assert.equal(grade(question, [wrong]).ok, false, question.id);
        }
      }
      if (question.tokens) {
        assert.equal(question.tokens.join(" "), answer, question.id);
      }
    }
  }
});

test("B2.1 i B2.2 imaju sve lekcije iz kurikuluma", () => {
  assert.equal(b21RemainingSessions.length, 80);
  assert.equal(b22Sessions.length, 100);

  const allSessions = [
    ...b21Module1Sessions,
    ...b21Module2Sessions,
    ...b21RemainingSessions,
    ...b22Sessions,
  ];
  assert.equal(new Set(allSessions.map((session) => session.id)).size, 200);

  for (const session of allSessions) {
    assert.equal(session.items.length, 10, session.id);
    assert.equal(new Set(session.items.map((question) => question.id)).size, 10, session.id);
    assert.ok(session.items.every((question) => question.kind !== "grammar"), session.id);
  }

  assert.equal(b21Module1Sessions.every((session) => session.items[0].kind === "choice" && session.items[2].kind === "choice"), true);
  assert.equal(b21Module2Sessions.every((session) =>
    session.items.slice(0, 4).every((question) =>
      question.kind === (question.prompt.startsWith("Ergänze:") ? "fill" : "choice"),
    ),
  ), true);
  assert.match(b21Module1Sessions[5].items[0].prompt, /bezeichnet den Wechsel/u);
});

test("svih 180 dodatih B2 lekcija ima kontekstualne i rešive zadatke", () => {
  const sessions = [...b21RemainingSessions, ...b22Sessions];
  const readingCases = new Set<string>();

  assert.equal(sessions.length, 180);
  for (const session of sessions) {
    const grammarAnswers = new Set<string>();
    for (const question of session.items) {
      assert.ok(question.accept?.length, question.id);
      assert.ok(!question.prompt.includes(session.title[0]), `${question.id} ne treba da pita naslov lekcije`);
      assert.ok(!question.prompt.includes("fachliche Perspektive"), question.id);
      assert.equal(grade(question, [question.accept[0]]).ok, true, question.id);
      if (question.id.endsWith("-Q02") || question.id.endsWith("-Q05")) {
        grammarAnswers.add(question.accept[0]);
      }
      if (question.id.endsWith("-Q05")) {
        assert.equal(question.kind, "choice", question.id);
      }

      if (question.options) {
        assert.ok(question.options.includes(question.accept[0]), question.id);
        assert.equal(new Set(question.options).size, question.options.length, question.id);
      }
      if (question.kind === "read" || question.kind === "listen") {
        assert.ok(question.text && question.text.length > 70, question.id);
      }
      if (question.rubric) {
        const words = question.accept[0].trim().split(/\s+/u).length;
        assert.ok(words >= question.rubric.minWords && words <= question.rubric.maxWords, question.id);
        assert.ok(question.rubric.requiredTerms.every((term) => question.accept?.[0].toLowerCase().includes(term)), question.id);
      }
      if (question.id.endsWith("-Q01")) {
        assert.ok(question.text);
        readingCases.add(question.text);
      }
    }
    assert.equal(grammarAnswers.size, 2, session.id);
  }
  assert.equal(readingCases.size, sessions.length);
});
