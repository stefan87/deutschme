import type { Word } from "../core/types";

type SourceWord = Word & { category?: string };
export type CatalogWord = Word & { categories: string[]; fromLessons: boolean };

export function canonicalVocabularyCategory(name: string): string {
  const category = name.trim().toLocaleLowerCase("sr");
  if (["piće", "piće i restoran", "pice", "pice i restoran"].includes(category)) return "Piće i restoran";
  if (["kuća", "kuca", "stanovanje", "kuća i stanovanje", "kuca i stanovanje"].includes(category)) return "Kuća i stanovanje";
  return name;
}

export function buildVocabularyCatalog(lessonWords: Word[], categorizedWords: SourceWord[]): CatalogWord[] {
  const catalog: CatalogWord[] = [];
  const byGerman = new Map<string, CatalogWord>();
  for (const [source, fromLessons] of [[lessonWords, true], [categorizedWords, false]] as const) {
    for (const word of source) {
      const key = word.de.trim().normalize("NFC").replace(/\s+/g, " ").toLocaleLowerCase("de");
      const category = "category" in word && typeof word.category === "string"
        ? canonicalVocabularyCategory(word.category)
        : "";
      let entry = byGerman.get(key);
      if (!entry) {
        entry = { ...word, categories: [], fromLessons };
        byGerman.set(key, entry);
        catalog.push(entry);
      } else if (fromLessons) {
        entry.fromLessons = true;
      }
      if (category && !entry.categories.includes(category)) entry.categories.push(category);
    }
  }
  return catalog;
}
