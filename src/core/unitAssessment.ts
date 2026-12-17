import type { LevelId, Question, Session } from "./types";

export function unitAssessmentId(level: LevelId, unit: number): string {
  return `assessment:${level}:${unit + 1}`;
}

function selectQuestions(selectedLessons: readonly Session[], count: number): Question[] {
  const used = new Set<string>();
  const items: Question[] = [];
  const kindCounts = new Map<Question["kind"], number>();
  const signature = (question: Question) =>
    JSON.stringify([question.kind, question.prompt, question.text, question.accept, question.questions, question.pairs]);
  while (items.length < count) {
    let added = false;
    for (const lesson of selectedLessons) {
      if (items.length === count) break;
      const candidates = lesson.items.filter(question => !used.has(signature(question)));
      candidates.sort((a, b) => (kindCounts.get(a.kind) ?? 0) - (kindCounts.get(b.kind) ?? 0));
      const question = candidates[0];
      if (!question) continue;
      used.add(signature(question));
      items.push(question);
      kindCounts.set(question.kind, (kindCounts.get(question.kind) ?? 0) + 1);
      added = true;
    }
    if (!added) break;
  }
  return items;
}

export function createUnitAssessment(level: LevelId, unit: number, lessons: readonly Session[]): Session {
  const selectedLessons = lessons.slice(unit * 10, unit * 10 + 10);
  if (selectedLessons.length !== 10 || selectedLessons.some(lesson => lesson.level !== level)) {
    throw new Error(`Nedostaju lekcije za test ${level}, modul ${unit + 1}.`);
  }
  const items = selectQuestions(selectedLessons, 25);
  if (items.length < 25 || new Set(items.map(item => item.kind)).size < 2) {
    throw new Error(`Test ${level}, modul ${unit + 1}, nema dovoljno različitih zadataka.`);
  }
  const id = unitAssessmentId(level, unit);
  return {
    id,
    title: [`Test modula ${unit + 1} · ${level}`, `Modultest ${unit + 1} · ${level}`],
    type: "unit",
    level,
    items,
  };
}

export const a1FinalAssessmentId = "assessment:A1:final";

export function createA1FinalAssessment(a11: readonly Session[], a12: readonly Session[]): Session {
  if (a11.length !== 100 || a12.length !== 100 ||
      a11.some(lesson => lesson.level !== "A1.1") || a12.some(lesson => lesson.level !== "A1.2")) {
    throw new Error("Nedostaju lekcije za završni A1 test.");
  }
  const selectedLessons: Session[] = [];
  for (let unit = 0; unit < 10; unit++) {
    for (const lessons of [a11, a12]) {
      selectedLessons.push(lessons[unit * 10]);
      if (unit % 2 === 0) selectedLessons.push(lessons[unit * 10 + 5]);
    }
  }
  const items = selectQuestions(selectedLessons, 30);
  if (items.length < 30 || new Set(items.map(item => item.kind)).size < 2) {
    throw new Error("Završni A1 test nema dovoljno različitih zadataka.");
  }
  return {
    id: a1FinalAssessmentId,
    title: ["Završni test · A1", "Abschlusstest · A1"],
    type: "unit",
    level: "A1.2",
    items,
  };
}
