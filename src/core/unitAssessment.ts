import type { LevelId, Question, Session } from "./types";

export function unitAssessmentId(level: LevelId, unit: number): string {
  return `assessment:${level}:${unit + 1}`;
}

export function createUnitAssessment(level: LevelId, unit: number, lessons: readonly Session[]): Session {
  const selectedLessons = lessons.slice(unit * 10, unit * 10 + 10);
  if (selectedLessons.length !== 10 || selectedLessons.some(lesson => lesson.level !== level)) {
    throw new Error(`Nedostaju lekcije za test ${level}, modul ${unit + 1}.`);
  }

  const used = new Set<string>();
  const items: Question[] = [];
  const kindCounts = new Map<Question["kind"], number>();
  const signature = (question: Question) =>
    JSON.stringify([question.kind, question.prompt, question.text, question.accept, question.questions, question.pairs]);
  while (items.length < 25) {
    let added = false;
    for (const lesson of selectedLessons) {
      if (items.length === 25) break;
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
