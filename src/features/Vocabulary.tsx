import { useEffect, useMemo, useState } from "react";
import { useScrollFocus } from "../hooks/useScrollFocus";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, RotateCcw } from "./icons";
import { choose } from "../core/i18n";
import { words } from "../data/content";
import { extraVocabulary } from "../data/extra-vocabulary";
import { expandedVocabulary } from "../data/expanded-vocabulary";
import { expandedVocabulary2 } from "../data/expanded-vocabulary-2";
import type { CardStatus, Lang, Study, Word } from "../core/types";
import { Visual } from "./Exercise";
import Sound from "./Sound";
import PronounceText from "./PronounceText";
import CarrotConfetti from "./CarrotConfetti";  

type CategorizedWord = Word & { category?: string };
function normalizeSearch(value: string): string {
  return value
    .toLocaleLowerCase("de")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/ß/g, "ss");
}
const allVocabulary: CategorizedWord[] = (() => {
  const used = new Set<string>();
  return [...words, ...extraVocabulary, ...expandedVocabulary, ...expandedVocabulary2].filter(word => {
    const key = word.de.trim().toLocaleLowerCase("de");
    if (used.has(key)) return false;
    used.add(key);
    return true;
  });
})();

function canonicalCategory(name: string): string {
  const c = name.trim().toLocaleLowerCase("sr");
  if (["piće", "piće i restoran", "pice", "pice i restoran"].includes(c)) return "Piće i restoran";
  if (["kuća", "kuca", "stanovanje", "kuća i stanovanje", "kuca i stanovanje"].includes(c)) return "Kuća i stanovanje";
  return name;
}
function wordIcon(word: CategorizedWord): string {
  const c = canonicalCategory(word.category || "").toLocaleLowerCase("sr");
  if (/novac/.test(c)) return "💶";
  if (/sport/.test(c)) return "⚽";
  if (/kultur/.test(c)) return "🎭";
  if (/piće|restoran/.test(c)) return "🥤";
  if (/kuća|stanovanje/.test(c)) return "🏠";
  if (/zdrav/.test(c)) return "🩺";
  if (/hran/.test(c)) return "🍎";
  if (/prevoz|putov/.test(c)) return "🚆";
  if (/tehnolog/.test(c)) return "💻";
  if (/prirod/.test(c)) return "🌳";
  if (/vreme/.test(c)) return "🌤️";
  if (/odeć/.test(c)) return "👕";
  if (/škol|obrazov/.test(c)) return "📚";
  if (/posao/.test(c)) return "💼";
  if (/porod/.test(c)) return "👨‍👩‍👧";
  if (/grad/.test(c)) return "🏙️";
  if (/glagol/.test(c)) return "🏃";
  if (/pridev|prilog/.test(c)) return "✨";
  if (/komunik/.test(c)) return "💬";
  return word.visual && word.visual !== "📘" ? word.visual : "🔤";
}
function categoryIconFile(name: string): string {
  const c = name.toLocaleLowerCase("de").trim();
  if (/lekcij|lektionen/.test(c)) return "vocabulary";
  if (/fraz|phrase|ausdruck/.test(c)) return "phrases";
  if (/porodic|famil/.test(c)) return "family";
  if (/nameštaj|namestaj|möbel|moebel/.test(c)) return "furniture";
  if (/piće|pice|getränk|getraenk|trink/.test(c)) return "drink";
  if (/hrana|essen|food|obrok/.test(c)) return "food";
  if (/odeć|odec|kleid/.test(c)) return "clothes";
  if (/telo|körper|koerper|body/.test(c)) return "body";
  if (/zdrav|gesund|arzt|medizin/.test(c)) return "health";
  if (/grad|stadt|city/.test(c)) return "city";
  if (/prevoz|transport|verkehr/.test(c)) return "transport";
  if (/posao|arbeit|beruf|job/.test(c)) return "work";
  if (/škola|skola|schule/.test(c)) return "school";
  if (/priroda|natur/.test(c)) return "nature";
  if (/vreme napolju|vremenske prilike|wetter|weather/.test(c)) return "weather";
  if (/vreme|zeit|uhrzeit|sat/.test(c)) return "time";
  if (/kupovina|shopping|einkauf/.test(c)) return "shopping";
  if (/tehnolog|technik|computer/.test(c)) return "technology";
  if (/putov|reise|travel|urlaub/.test(c)) return "travel";
  if (/životinje|zivotinje|tier|animal/.test(c)) return "animals";
  if (/predmet|gegenstände|gegenstaende|alltag/.test(c)) return "objects";
  if (/broj|zahl/.test(c)) return "numbers";
  if (/boj|farb/.test(c)) return "colors";
  if (/novac/.test(c)) return "money";
  if (/sport/.test(c)) return "sport";
  if (/kultur/.test(c)) return "culture";
  if (/dom|kuća|kuca|haus|wohn|stanovanje/.test(c)) return "house";
  return "vocabulary";
}

export default function Vocabulary({ state, lang, onMark, onToggleFavorite }: {
  state: Study;
  lang: Lang;
  onMark: (id: string, status: CardStatus) => void;
  onToggleFavorite: (id: string) => void;
}) {
  const t = (a: string, b: string) => choose(lang, a, b);
  const scrollFocus=useScrollFocus();
  const [filter, setFilter] = useState("all");
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [i, setIndex] = useState(0);
  const [face, flip] = useState(false);
const [mode, setMode] = useState<"home" | "cards" | "quiz" | "favorites">("home");
  const [quizIndex, setQuizIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const favorites = state.favorites || [];
  const savedWords = allVocabulary.filter(w => favorites.includes(w.id));
  const statuses: Record<CardStatus, string> = {
    new: t("Nova", "Neu"), learning: t("Učim", "Im Lernprozess"),
    known: t("Naučena", "Gelernt"), hard: t("Teška", "Schwierig"),
  };
  const categories = useMemo(() => Array.from(new Set([...extraVocabulary, ...expandedVocabulary, ...expandedVocabulary2].map(w => canonicalCategory(w.category)).filter((c): c is string => !!c))), []);
  const categoryItems = [{ id: "original", label: t("Reči iz lekcija", "Wörter aus Lektionen") },
    ...categories.map(c => ({ id: c, label: c }))];
  const knownCount = allVocabulary.filter(w => state.cards[w.id]?.status === "known").length;
  const percent = allVocabulary.length ? Math.round(knownCount * 100 / allVocabulary.length) : 0;
  const eligible = useMemo(() => {
    const now = Date.now();
    return allVocabulary.filter(w =>
normalizeSearch(`${w.de} ${w.sr}`).includes(normalizeSearch(query)) &&
      (category === "all" || (category === "original" ? !w.category : canonicalCategory(w.category || "") === category)) &&
      (filter === "all" || (filter === "due" && (state.cards[w.id]?.due || 0) <= now) ||
        (filter === "favorites" && favorites.includes(w.id)) ||
        filter === (state.cards[w.id]?.status || "new"))
    ).sort((a, b) => filter !== "due" ? 0 :
      Number(state.cards[b.id]?.status === "hard") - Number(state.cards[a.id]?.status === "hard") ||
      (state.cards[a.id]?.due || 0) - (state.cards[b.id]?.due || 0));
  }, [state.cards, state.favorites, query, filter, category]);
  const pos = Math.max(0, Math.min(i, eligible.length - 1));
  const w = eligible[pos];
  const quizWords = eligible;
  const quizPos = Math.min(quizIndex, Math.max(0, quizWords.length - 1));
  const quizWord = quizWords[quizPos];
  const quizOptions = useMemo(() => {
    if (!quizWord) return [] as CategorizedWord[];
    const pool = allVocabulary.filter(x => x.id !== quizWord.id && x.sr !== quizWord.sr);
    const offset = quizPos % Math.max(1, pool.length);
    const distractors = [...pool.slice(offset), ...pool.slice(0, offset)].slice(0, 3);
    const list = [quizWord, ...distractors];
    const rotate = quizPos % list.length;
    return [...list.slice(rotate), ...list.slice(0, rotate)];
  }, [quizWord, quizPos]);
  const reset = () => { setIndex(0); setQuizIndex(0); setSelected(null); setChecked(false); flip(false); };
  const start = (nextMode: "cards" | "quiz", cat = category, origin?:HTMLElement) => {
    scrollFocus.save(origin);
    setCategory(cat); setFilter("all"); setQuery(""); reset(); setMode(nextMode);
  };
useEffect(() => {
  if (mode !== "favorites") return;
  const oldBody = document.body.style.overflow;
  const oldHtml = document.documentElement.style.overflow;
  document.body.style.overflow = "hidden";
  document.documentElement.style.overflow = "hidden";
  return () => {
    document.body.style.overflow = oldBody;
    document.documentElement.style.overflow = oldHtml;
  };
}, [mode]);
  const content = <section className={`dm-vocab ${mode !== "home" ? "dm-vocab-fullscreen" : ""}`}>
    <div className="dm-vocab-head">
<button
  type="button"
  className="dm-vocab-icon"
  onClick={() => { setMode("home"); reset(); setSearchOpen(false); scrollFocus.restore(); }}
  aria-label={t("Nazad na vokabular", "Zurück zum Wortschatz")}
>
  {mode !== "home" ? <span aria-hidden="true">✕</span> : <ArrowLeft size={21}/>}
</button>      <h2>{mode === "home" ? t("Vokabular", "Wortschatz") : mode === "quiz" ? t("Vežba reči", "Wortübung") : t("Kartice reči", "Wortkarten")}</h2>
 <button type="button" className="dm-vocab-icon" onClick={() => setSearchOpen(v => !v)} aria-label={t("Pretraga i filteri", "Suche und Filter")} aria-expanded={searchOpen}>🔍</button>    </div>

    {searchOpen && <div className="dm-vocab-filters">
<label>{t("Pretraga", "Suche")}
        <input
          value={query}
          onChange={e => {
            setQuery(e.target.value);
            setCategory("all");
            setFilter("all");
            reset();
            if (e.target.value.trim()) setMode("cards");
          }}
          placeholder={t("npr. casa, carape, Apfel", "z. B. Glas, Apfel")}
        />
      </label>      <label>{t("Prikaz", "Ansicht")}<select value={filter} onChange={e => { setFilter(e.target.value); reset(); }}>
        <option value="all">{t("Sve reči", "Alle Wörter")}</option>
        <option value="due">{t("Za ponavljanje", "Zur Wiederholung")}</option>
        <option value="favorites">{t("Omiljene reči", "Lieblingswörter")}</option>
        {Object.entries(statuses).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
      </select></label>
      <label>{t("Tema", "Thema")}<select value={category} onChange={e => { setCategory(e.target.value); reset(); }}>
        <option value="all">{t("Sve teme", "Alle Themen")}</option>
        {categoryItems.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
      </select></label>
     <button
        type="button"
        className="secondary"
        style={{
          width: "50%",
          minWidth: 125,
          maxWidth: "100%",
          height: 45,
          minHeight: 45,
          padding: "8px 10px",
          fontSize: "0.85rem",
          borderRadius: 11,
          justifySelf: "start",
          alignSelf: "end",
          whiteSpace: "nowrap",
        }}
        onClick={() => {
          setFilter("all");
          setCategory("all");
          setQuery("");
          reset();
        }}
      >
        {t("Očisti filtere", "Filter löschen")}
      </button>

    </div>}
{mode === "home" && <>
  <div className="dm-vocab-integrated-hero">
    <img
      src={`${import.meta.env.BASE_URL}deutschly-vocabulary-listening-style.webp`}
      alt=""
      aria-hidden="true"
    />
    <div className="dm-vocab-hero-copy">
      <h2>{t("Obogati svoj", "Erweitere deinen")}<br /><span>{t("vokabular", "Wortschatz")}</span></h2>      
    </div>
  </div>
<div className="dm-vocab-progress dm-vocab-progress-premium">
<div className="dm-vocab-premium-trophy" aria-hidden="true">
     <img
       src={`${import.meta.env.BASE_URL}deutschly-vocabulary-trophy-D.webp`}
       alt=""
       style={{ width: "100%", height: "auto", display: "block", objectFit: "contain" }}
     />
   </div>  <div className="dm-vocab-premium-stats">
    <div className="dm-vocab-premium-stats-top">
      <span>{t("Tvoj napredak", "Dein Fortschritt")}</span>
      <strong>{percent}%</strong>
    </div>
    <div
      className="dm-vocab-premium-track"
      role="progressbar"
      aria-label={t("Naučene reči", "Gelernte Wörter")}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
    >
      <div className="dm-vocab-premium-fill" style={{ width: `${percent}%` }} />
    </div>
    <p>{t("Poznaješ", "Du kennst")} {knownCount} {t("od", "von")} {allVocabulary.length} {t("reči", "Wörtern")}</p>
  </div>
</div>
<div className="dm-vocab-section-title dm-vocab-category-heading">
  <h2>{t("Kategorije", "Kategorien")}</h2>
  <button type="button" className="dm-vocab-heading-start" onClick={(event) => start("quiz", "all", event.currentTarget)}>
    {t("Započni vežbu", "Übung starten")}
    <ArrowRight size={16} aria-hidden="true" />
  </button>
</div>      <div className="dm-vocab-categories">
        {(showAllCategories ? categoryItems : categoryItems.slice(0, 6)).map(c => {
          return <button type="button" key={c.id} className="dm-vocab-category" onClick={(event) => start("cards", c.id, event.currentTarget)}>
<img
  className="dm-vocab-category-icon"
src={`${import.meta.env.BASE_URL}icons/dm-icon-${categoryIconFile(c.label)}.webp${["money", "sport", "culture"].includes(categoryIconFile(c.label)) ? "?v=3" : categoryIconFile(c.label) === "vocabulary" ? "?v=2" : ""}`}

  alt=""
  aria-hidden="true"
/>
<strong>{c.label}</strong>
<span className="dm-vocab-category-arrow" aria-hidden="true">
  <ArrowRight size={17} />
</span></button>;       
        })}
      </div>
  <div className="dm-vocab-all-categories-row">
  <button
    type="button"
    className="dm-vocab-all-categories-btn"
    onClick={() => setShowAllCategories(v => !v)}
  >
    {showAllCategories ? t("Manje", "Weniger") : t("Sve kategorije", "Alle Kategorien")}
    <ArrowRight size={16} aria-hidden="true" />
  </button>
</div>
     
      <button type="button" className="secondary dm-vocab-favorites" onClick={() => setMode("favorites")}>★ {t("Omiljene reči", "Lieblingswörter")} ({savedWords.length})</button>
    </>}

   {mode === "cards" && (
  w ? (
    <article className="dm-vocab-study" key={w.id}>
      <span className="eyebrow">{pos + 1} / {eligible.length}</span>
      <div className="picture"><Visual value={wordIcon(w)} /></div>
      <h2 lang="de">{w.de}</h2>

<div className="dm-vocab-audio dm-vocab-listening-player">
        {w.audio ? (
          <Sound key={w.audio} clip={w.audio} lang={lang} />
        ) : (
          <PronounceText text={w.de} />
        )}
      </div>

      <div className="dm-vocab-card-actions">
        <button type="button" className="secondary dm-vocab-flip-btn" onClick={() => flip(!face)}>
          <RotateCcw size={18} />
          {face ? t("Sakrij prevod", "Übersetzung ausblenden") : t("Okreni karticu", "Karte umdrehen")}
        </button>
        <button type="button" className="secondary dm-vocab-save-btn" onClick={() => onToggleFavorite(w.id)}>
          <span aria-hidden="true">{favorites.includes(w.id) ? "★" : "☆"}</span>
          {favorites.includes(w.id) ? t("Ukloni iz omiljenih", "Aus Favoriten entfernen") : t("Sačuvaj reč", "Wort speichern")}
        </button>
      </div>

      {face && (
        <div className="reveal">
          <strong lang="sr">{w.sr}</strong>
          <p>{t("Množina", "Plural")}: {w.plural === "—" ? t("Nije navedena", "Nicht angegeben") : w.plural}</p>
          {w.example && <p lang="de">{w.example}</p>}
          <div className="tiles">
            {(Object.keys(statuses) as CardStatus[]).map(k => (
              <button type="button" className="tile" key={k} onClick={() => {
                onMark(w.id, k);
                if (filter !== "due") setIndex(Math.min(pos + 1, eligible.length - 1));
                flip(false);
              }}>{statuses[k]}</button>
            ))}
          </div>
        </div>
      )}

<nav className="dm-vocab-card-navigation" aria-label={t("Navigacija reči", "Wortnavigation")}>
        <button type="button" className="secondary dm-vocab-card-prev" disabled={pos === 0} onClick={() => { setIndex(pos - 1); flip(false); }}>
          <ArrowLeft size={18} />{t("Prethodna", "Zurück")}
        </button>
        <button type="button" className="secondary dm-vocab-card-next" disabled={pos === eligible.length - 1} onClick={() => { setIndex(pos + 1); flip(false); }}>
          {t("Sledeća reč", "Nächstes Wort")}<ArrowRight size={18} />
        </button>
</nav>    </article>
  ) : (
    <p className="card">{t("Nema reči za ovaj filter.", "Keine Wörter für diesen Filter.")}</p>
  )
)}

{mode === "quiz" && (quizWord ? <div className="dm-vocab-quiz dm-unified-exercise-surface">
      <div className="line"><strong>{t("Pitanje", "Frage")} {quizPos + 1}/{quizWords.length}</strong><button type="button" className="quiet" onClick={() => setMode("home")}>{t("Završi", "Beenden")}</button></div>
      <progress className="bar" value={quizPos + 1} max={quizWords.length}/>
      
<div className="dm-rabbit-question dm-vocab-rabbit-question">
  <img
 className="dm-rabbit-question-image"
 src={`${import.meta.env.BASE_URL}${
   !checked
     ? "deutschly-rabbit-question.png"
     : selected !== null && quizOptions[selected]?.id === quizWord.id
       ? "deutschly-tacan-palac-zastavica.webp"
       : "deutschly-no-no-uskladjen.webp"
 }`}
 alt=""
 aria-hidden="true"
/>
  <div className="dm-rabbit-question-bubble">
    {t("Šta znači reč", "Was bedeutet das Wort")}{" "}
    <span lang="de">„{quizWord.de}“</span>?
  </div>
</div>
      
<div className="dm-vocab-quiz-choices">
  {quizOptions.map((option, idx) => {
    const isCorrect = option.id === quizWord.id;
    const isSelected = selected === idx;
    const stateClass = checked
      ? isCorrect ? "dm-vocab-answer-correct" : isSelected ? "dm-vocab-answer-wrong" : ""
      : isSelected ? "chosen" : "";
    return checked ? (
      <div key={option.id} className={`dm-vocab-quiz-option ${stateClass}`}>
        <span className="dm-vocab-option-label">{option.sr}</span>
        {isCorrect && (
          <span className="dm-vocab-answer-sound">
            <PronounceText text={quizWord.de} />
          </span>
        )}
      </div>
    ) : (
      <button
        type="button"
        key={option.id}
        className={`dm-vocab-quiz-option ${stateClass}`}
        aria-pressed={isSelected}
        onClick={() => setSelected(idx)}
      >
        <span className="dm-vocab-option-label">{option.sr}</span>
      </button>
    );
  })}
</div>


     <CarrotConfetti active={checked && selected !== null && quizOptions[selected]?.id === quizWord.id} />

      {checked && (
        <div
          className={`dm-vocab-neon-result ${selected !== null && quizOptions[selected]?.id === quizWord.id ? "ok" : "miss"}`}
          role="status"
        >
          <span className="dm-vocab-neon-result-icon" aria-hidden="true">
  {selected !== null && quizOptions[selected]?.id === quizWord.id ? "🏆" : "💡"}
</span>
          <div className="dm-vocab-neon-result-copy">
            <strong>
              {selected !== null && quizOptions[selected]?.id === quizWord.id
                ? t("Tačno!", "Richtig!")
                : t("Nije tačno", "Nicht richtig")}
            </strong>
            <span>
              {t("Tačan odgovor: ", "Richtige Antwort: ")}
              <u>{quizWord.sr}</u>
            </span>
          </div>
        </div>
      )}

      <button type="button" className="primary dm-vocab-next" disabled={selected === null} onClick={() => {
        if (!checked) { setChecked(true); return; }
        if (quizPos + 1 >= quizWords.length) { setMode("home"); reset(); scrollFocus.restore(); return; }
        setQuizIndex(quizPos + 1); setSelected(null); setChecked(false);
      }}>{checked ? (quizPos + 1 === quizWords.length ? t("Završi", "Beenden") : t("Sledeće pitanje", "Nächste Frage")) : t("Proveri odgovor", "Antwort prüfen")} <ArrowRight size={18}/></button>
      <small className="muted">{t("Vežba ne menja status naučenih reči. Za označavanje koristi kartice.", "Diese Übung ändert den Lernstatus nicht. Verwende dazu die Karten.")}</small>
    </div> : <p className="card">{t("Nema reči za vežbu.", "Keine Wörter zum Üben.")}</p>)}

   
  </section>;
if (mode === "favorites") {
  return createPortal(
    <section className="dm-vocab-favorites-page" aria-labelledby="saved-words-heading">
      <header className="dm-vocab-favorites-header">
        <button
          type="button"
          className="dm-vocab-favorites-back"
          onClick={() => setMode("home")}
          aria-label={t("Nazad na vokabular", "Zurück zum Wortschatz")}
        >
          <ArrowLeft size={22} />
        </button>
        <div>
          <span className="dm-vocab-favorites-kicker">DEUTSCHLY</span>
          <h1 id="saved-words-heading">★ {t("Omiljene reči", "Lieblingswörter")}</h1>
          <p>{savedWords.length} {t("sačuvanih reči", "gespeicherte Wörter")}</p>
        </div>
      </header>

      {savedWords.length === 0 ? (
        <div className="dm-vocab-favorites-empty">
          <span aria-hidden="true">☆</span>
          <p>{t("Još nema sačuvanih reči.", "Noch keine Lieblingswörter.")}</p>
        </div>
      ) : (
        <div className="dm-vocab-favorites-list">
          {savedWords.map(word => (
            <article key={word.id} className="dm-vocab-favorites-word">
              <div className="dm-vocab-favorites-word-copy">
                <strong lang="de">{word.de}</strong>
                <span>{word.sr}</span>
                {word.plural && word.plural !== "—" && (
                  <small>{t("Množina", "Plural")}: {word.plural}</small>
                )}
              </div>
              <PronounceText text={word.de} />
              <button
                type="button"
                className="dm-vocab-favorites-remove"
                onClick={() => onToggleFavorite(word.id)}
                aria-label={`${t("Ukloni iz omiljenih", "Aus Favoriten entfernen")}: ${word.de}`}
              >★</button>
            </article>
          ))}
        </div>
      )}
    </section>,
    document.body
  );
}
return mode !== "home" ? createPortal(content, document.body) : content;
}
