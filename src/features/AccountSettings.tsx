import { useState, type FormEvent } from "react";
import { cloud } from "../services/cloud";
import type { Account } from "../services/cloud";
import type { Lang } from "../core/types";
import { choose } from "../core/i18n";

export default function AccountSettings({ account, lang }: { account: Account | null; lang: Lang }) {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [passwordOpen, setPasswordOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [signOutError, setSignOutError] = useState("");

  async function signOut() {
    if (!cloud) {
      setSignOutError(choose(lang, "Nalog nije dostupan. Pokušaj ponovo.", "Das Konto ist nicht verfügbar. Bitte versuche es erneut."));
      return;
    }
    setSignOutError("");
    try {
      const { error } = await cloud.auth.signOut();
      if (error) setSignOutError(error.message);
    } catch (error) {
      setSignOutError(error instanceof Error ? error.message : choose(lang, "Odjava nije uspela.", "Abmeldung fehlgeschlagen."));
    }
  }

  async function changePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setSuccess(false);
    if (!cloud || !account) {
      setMessage(choose(lang, "Nalog nije dostupan. Prijavi se ponovo.", "Das Konto ist nicht verfügbar. Bitte melde dich erneut an."));
      return;
    }
    if (password.length < 12) {
      setMessage(choose(lang, "Nova lozinka mora imati najmanje 12 karaktera.", "Das neue Passwort muss mindestens 12 Zeichen lang sein."));
      return;
    }
    if (password !== confirm) {
      setMessage(choose(lang, "Lozinke se ne podudaraju.", "Die Passwörter stimmen nicht überein."));
      return;
    }
    setBusy(true);
    try {
      const { error } = await cloud.auth.updateUser({ password });
      if (error) throw error;
      setPassword("");
      setConfirm("");
      setSuccess(true);
      setMessage(choose(lang, "Lozinka je promenjena. Tvoj napredak ostaje sačuvan.", "Das Passwort wurde geändert. Dein Fortschritt bleibt erhalten."));
    } catch (error) {
      setMessage(error instanceof Error ? error.message : choose(lang, "Promena lozinke nije uspela.", "Das Passwort konnte nicht geändert werden."));
    } finally {
      setBusy(false);
    }
  }

  const available = Boolean(cloud && account);
  const t = (sr: string, de: string) => choose(lang, sr, de);
  return (
    <section className="dm-account-actions" aria-label={t("Nalog", "Konto")}>
      {account && available && <>
        <p>{t("Prijavljen/a kao", "Angemeldet als")}: <strong>{account.email || t("Nepoznat email", "Unbekannte E-Mail")}</strong></p>
        <p>{t("Email potvrđen", "E-Mail bestätigt")}: {account.email_confirmed_at ? t("Da", "Ja") : t("Ne", "Nein")}</p>
        <button className="secondary dm-account-signout" type="button" onClick={() => void signOut()}>{t("Odjavi se", "Abmelden")}</button>
        {signOutError && <p role="alert" className="callout">{signOutError}</p>}
      </>}
      <button className="dm-account-password-toggle" type="button" disabled={!available || busy} aria-expanded={passwordOpen} aria-controls={passwordOpen ? "dm-account-password-form" : undefined} onClick={() => {
        setPasswordOpen(open => !open);
        setPassword("");
        setConfirm("");
        setMessage("");
        setSuccess(false);
        setShow(false);
      }}>
        {passwordOpen ? t("Zatvori promenu lozinke", "Passwortänderung schließen") : t("Promena lozinke", "Passwort ändern")}
        <span aria-hidden="true">{passwordOpen ? "−" : "›"}</span>
      </button>
      {!available && <p className="dm-account-hint">{t("Promena lozinke dostupna je kada si prijavljen/a.", "Die Passwortänderung ist verfügbar, wenn du angemeldet bist.")}</p>}
      {passwordOpen && <form id="dm-account-password-form" className="profile-form dm-account-password-form" onSubmit={changePassword}>
        <label htmlFor="new-account-password">{t("Nova lozinka", "Neues Passwort")}
          <input id="new-account-password" type={show ? "text" : "password"}
            autoComplete="new-password" minLength={12} maxLength={128} required
            autoFocus
            value={password} onChange={e => setPassword(e.target.value)} />
        </label>
        <label htmlFor="confirm-account-password">{t("Potvrdi novu lozinku", "Neues Passwort bestätigen")}
          <input id="confirm-account-password" type={show ? "text" : "password"}
            autoComplete="new-password" minLength={12} maxLength={128} required
            value={confirm} onChange={e => setConfirm(e.target.value)} />
        </label>
        <label><input type="checkbox" checked={show} onChange={e => setShow(e.target.checked)} /> {t("Prikaži lozinku", "Passwort anzeigen")}</label>
        <button className="primary" type="submit" disabled={busy || !password || !confirm}>
          {busy ? t("Čuvanje...", "Speichern...") : t("Promeni lozinku", "Passwort speichern")}
        </button>
        {message && <p role={success ? "status" : "alert"} className="callout">{message}</p>}
      </form>}
    </section>
  );
}
