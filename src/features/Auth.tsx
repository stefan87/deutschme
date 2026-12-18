import { useState, type FormEvent } from "react";
import { cloud } from "../services/cloud";
import type { Lang } from "../core/types";
import { choose } from "../core/i18n";

export default function Auth({ lang = "sr" }: { lang?: Lang }) {
  const t = (sr: string, de: string) => choose(lang, sr, de);
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!cloud) return;
    setBusy(true);
    setMessage("");
    try {
      if (mode === "register") {
        const { error } = await cloud.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: window.location.origin + window.location.pathname,
          },
        });
        if (error) throw error;
        setMessage(t(
          "Registracija je primljena. Ako je potrebna potvrda, proveri email i zatim se prijavi.",
          "Deine Registrierung ist eingegangen. Falls eine Bestätigung erforderlich ist, prüfe deine E-Mails und melde dich danach an.",
        ));
      } else {
        const { error } = await cloud.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
    } catch (err) {
      setMessage(err instanceof Error ? err.message : t("Pokušaj ponovo.", "Bitte versuche es erneut."));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="welcome dm-auth">
      <header className="dm-auth-hero">
        <div className="dm-auth-brand">DeutschMe</div>
        <div className="dm-auth-hero-copy">
          <span className="eyebrow">{t("NEMAČKI U SVAKODNEVICI", "DEUTSCH IM ALLTAG")}</span>
          <h1>{t("Dobro došao nazad!", "Willkommen zurück!")}</h1>
          <p>{t("Uči nemački. Ne zapostavljaj svoj jezik.", "Lerne Deutsch. Bleib deiner Sprache treu.")}</p>
        </div>
        <img
          className="dm-auth-rabbit"
          src={`${import.meta.env.BASE_URL}deutschly-rabbit.webp`}
          alt=""
          aria-hidden="true"
        />
      </header>

      <section className="welcome-main dm-auth-main" aria-labelledby="auth-heading">
        <div className="dm-auth-panel">
          <h2 id="auth-heading">
            {mode === "login" ? t("Prijavi se", "Melde dich an") : t("Napravi račun", "Konto erstellen")}
          </h2>
          <p>
            {mode === "login"
              ? t("Nastavi tamo gde si stao.", "Mach dort weiter, wo du aufgehört hast.")
              : t("Započni svoj put učenja nemačkog.", "Starte deinen Weg zum Deutschlernen.")}
          </p>
          <form className="profile-form dm-auth-form" onSubmit={submit}>
            <label>
              {t("Email", "E-Mail")}
              <input
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </label>
            <label>
              {t("Lozinka", "Passwort")}
              <input
                type="password"
                autoComplete={mode === "register" ? "new-password" : "current-password"}
                required
                minLength={8}
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </label>
            <button className="primary" disabled={busy}>
              {busy
                ? t("Sačekaj...", "Einen Moment…")
                : mode === "login"
                  ? t("Prijavi se", "Anmelden")
                  : t("Registruj se", "Registrieren")}
            </button>
            {message && <p role="status" className="callout">{message}</p>}
            <button
              type="button"
              className="quiet dm-auth-toggle"
              onClick={() => {
                setMode(mode === "login" ? "register" : "login");
                setMessage("");
              }}
            >
              {mode === "login"
                ? t("Nemaš nalog? Registruj se", "Noch kein Konto? Registriere dich")
                : t("Već imaš nalog? Prijavi se", "Du hast schon ein Konto? Melde dich an")}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
