import { useEffect, useRef, useState } from "react";
import { FaBrain, FaChartColumn, FaCrown, FaListCheck } from "react-icons/fa6";
import { choose } from "../core/i18n";
import type { Lang } from "../core/types";
import "./Premium.css";

const plans = [
  { months: 12, monthly: "2.99", total: "35.88", original: "59.88", discount: "40%" },
  { months: 6, monthly: "3.99", total: "23.94", original: "29.94", discount: "20%" },
  { months: 1, monthly: "4.99", total: "4.99", original: null, discount: null },
] as const;

export default function Premium({ lang, onBack }: { lang: Lang; onBack: () => void }) {
  const [selected, setSelected] = useState<number>(12);
  const backButton = useRef<HTMLButtonElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const t = (sr: string, de: string) => choose(lang, sr, de);
  useEffect(() => {
    const previousFocus = document.activeElement;
    const bodyOverflow = document.body.style.overflow;
    const rootOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    backButton.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onBack();
      } else if (event.key === "Tab") {
        const focusable = Array.from(overlay.current?.querySelectorAll<HTMLElement>("button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex='-1'])") ?? [])
          .filter(element => !(element instanceof HTMLInputElement && element.type === "radio" && !element.checked));
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = bodyOverflow;
      document.documentElement.style.overflow = rootOverflow;
      document.removeEventListener("keydown", onKeyDown);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [onBack]);
  const benefits = [
    { icon: FaCrown, label: t("Pristup svim lekcijama od A1 do B2", "Zugang zu allen Lektionen von A1 bis B2") },
    { icon: FaChartColumn, label: t("Napredna statistika", "Erweiterte Statistiken") },
    { icon: FaListCheck, label: t("Preko 8000 vežbi", "Über 8000 Übungen") },
    { icon: FaBrain, label: t("Smart learning plan", "Smart Learning Plan") },
  ];

  return (
    <div ref={overlay} className="dm-premium-overlay" role="dialog" aria-modal="true" aria-labelledby="premium-title">
    <section className="dm-premium">
      <button ref={backButton} type="button" className="dm-premium-back" onClick={onBack} aria-label={t("Nazad", "Zurück")}>←</button>
      <header className="dm-premium-hero">
        <div className="dm-premium-hero-copy">
          <h1 id="premium-title">{t("Postani", "Werde")}<br /><span>Premium</span> {t("član!", "Mitglied!")}</h1>
          <p>{t("Uči brže, napreduj više i otključaj sve mogućnosti.", "Lerne schneller, erreiche mehr und entdecke alle Möglichkeiten.")}</p>
        </div>
        <img src={`${import.meta.env.BASE_URL}deutschly-tacan-palac-zastavica.webp`} alt="" aria-hidden="true" />
      </header>

      <p className="dm-premium-notice">{t("Primer ponude i cena. Naplata i aktivacija još nisu dostupne.", "Angebot und Preise sind Beispiele. Zahlung und Aktivierung sind noch nicht verfügbar.")}</p>
      <fieldset className="dm-premium-plans">
        <legend>{t("Izaberi paket", "Paket auswählen")}</legend>
        {plans.map(plan => (
          <label key={plan.months} className={`dm-premium-plan ${selected === plan.months ? "selected" : ""}`}>
            <input type="radio" name="premium-plan" value={plan.months} checked={selected === plan.months} onChange={() => setSelected(plan.months)} />
            {plan.months === 12 && <span className="dm-premium-best">⭐ {t("Najbolji izbor", "Beste Wahl")}</span>}
            <span className="dm-premium-radio" aria-hidden="true">{selected === plan.months ? "✓" : ""}</span>
            <span className="dm-premium-price"><strong>{plan.monthly} €</strong><small>{t("/ mesečno", "/ Monat")}</small></span>
            <span className="dm-premium-duration">
              <strong>{plan.months} {plan.months === 1 ? t("mesec", "Monat") : t("meseci", "Monate")}</strong>
              <small>{t("Ukupno", "Gesamt")}: {plan.total} € {plan.original && <s>{plan.original} €</s>}</small>
            </span>
            {plan.discount && <span className="dm-premium-discount">-{plan.discount}</span>}
          </label>
        ))}
      </fieldset>

      <section className="dm-premium-benefits" aria-labelledby="premium-benefits-title">
        <h2 id="premium-benefits-title">{t("Šta dobijaš?", "Was bekommst du?")}</h2>
        <svg className="dm-premium-icon-gradients" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id="dm-premium-icon-gold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fff4b1" /><stop offset="100%" stopColor="#f4a915" />
            </linearGradient>
            <linearGradient id="dm-premium-icon-cyan" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d2ffff" /><stop offset="100%" stopColor="#0cbdf3" />
            </linearGradient>
          </defs>
        </svg>
        <div className="dm-premium-benefits-grid">
          {benefits.map(benefit => {
            const Icon = benefit.icon;
            return <div key={benefit.label}><span className="dm-premium-benefit-icon" aria-hidden="true"><Icon /></span><strong>{benefit.label}</strong></div>;
          })}
        </div>
      </section>
      <button type="button" className="dm-premium-activate" disabled>♛ {t("Aktiviraj Premium", "Premium aktivieren")} ›</button>
    </section>
    </div>
  );
}
