import { useState } from "react";
import { ArrowRight } from "./icons";
import type { Lang, Profile } from "../core/types";
import { choose } from "../core/i18n";
import { levels } from "../data/roadmap";
export default function ProfileForm({
  profile,
  onSave,
  suggestedLevel,
}: {
  profile: Profile | null;
  onSave: (p: Profile) => void;
  suggestedLevel?: Profile["start"];
}) {
  const [p, set] = useState<Profile>(
    profile || {
      name: "",
      language: "sr",
      native: "sr",
      start: suggestedLevel || "A1.1",
      goal: 10,
      theme: "system",
    },
  );
  const [saved, save] = useState(false);
  const t = (a: string, b: string) => choose(p.language, a, b);
  const update = (v: Partial<Profile>) => {
    set({ ...p, ...v });
    save(false);
  };
  return (
    <form
      className="profile-form"
      onSubmit={(e) => {
        e.preventDefault();
        if (!p.name.trim()) return;
        onSave({ ...p, name: p.name.trim() });
        save(true);
      }}
    >
      <label>
        {t("Tvoje ime", "Dein Name")}
        <input
          name="name"
          required
          maxLength={45}
          autoComplete="given-name"
          value={p.name}
          onChange={(e) => update({ name: e.target.value })}
          placeholder="z. B. Stefan"
        />
      </label>
      <div className="formgrid">
        <label>
          {t("Maternji jezik", "Muttersprache")}
          <select
            value={p.native}
            onChange={(e) => update({ native: e.target.value as Lang })}
          >
            <option value="sr">Srpski</option>
            <option value="hr">Hrvatski</option>
            <option value="de">Deutsch</option>
          </select>
        </label>
        <label>
          {t("Jezik interfejsa", "Sprache der Oberfläche")}
          <select
            value={p.language}
            onChange={(e) => update({ language: e.target.value as Lang })}
          >
            <option value="sr">Srpski</option>
            <option value="hr">Hrvatski</option>
            <option value="de">Deutsch</option>
          </select>
        </label>
      </div>
      <label>
        {t("Željeni početni nivo", "Gewünschtes Startniveau")}
        <select
          value={p.start}
          onChange={(e) =>
            update({ start: e.target.value as Profile["start"] })
          }
        >
          {levels.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>
      {p.start !== "A1.1" && (
        <small className="callout">
          {t(
            "Možeš odmah započeti lekcije na izabranom nivou.",
            "Du kannst sofort mit den Lektionen auf dem gewählten Niveau beginnen.",
          )}
        </small>
      )}
      <style>{`
        .profile-form .dm-goal-blue{min-width:0;margin:12px 0 20px;padding:15px 14px 17px;border:1px solid var(--border)!important;border-radius:15px;background:var(--soft)!important;box-shadow:none}
        .profile-form .dm-goal-blue legend{padding:0 8px;color:var(--ink);font-family:var(--dm-font,"Nunito",sans-serif);font-weight:800;font-size:16px}
        .profile-form .dm-goal-blue .dm-goal-options{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px!important;margin:0;padding:0}
        .profile-form .dm-goal-blue .dm-goal-option{display:flex!important;align-items:center;justify-content:center;gap:8px;min-width:0;min-height:48px;padding:10px 8px!important;border:1px solid var(--border)!important;border-radius:13px!important;background:#072936!important;color:var(--ink)!important;font-family:var(--dm-font,"Nunito",sans-serif);font-weight:800;font-size:15px;white-space:nowrap;cursor:pointer;box-shadow:none!important}
        .profile-form .dm-goal-blue .dm-goal-option.selected{border-color:var(--primary)!important;background:var(--pale)!important;box-shadow:inset 0 0 0 1px var(--primary)!important;color:var(--primaryText)!important}
        .profile-form .dm-goal-blue .dm-goal-option input[type="radio"]{appearance:none!important;-webkit-appearance:none!important;display:block!important;position:static!important;opacity:1!important;width:17px!important;height:17px!important;min-width:17px!important;margin:0!important;padding:0!important;border:2px solid var(--muted)!important;border-radius:50%!important;background:#061e2b!important;box-shadow:none!important;pointer-events:none}
        .profile-form .dm-goal-blue .dm-goal-option input[type="radio"]:checked{border:5px solid var(--primary)!important;background:white!important}
        .profile-form .dm-goal-blue .dm-goal-option:focus-within{outline:2px solid var(--primaryText);outline-offset:2px}
        @media(min-width:520px){.profile-form .dm-goal-blue .dm-goal-options{grid-template-columns:repeat(4,minmax(0,1fr))}}
      `}</style>
      <fieldset className="dm-goal-blue">
        <legend>{t("Dnevni cilj", "Tagesziel")}</legend>
        <div className="tiles dm-goal-options">
          {[5, 10, 15, 20].map((v) => (
            <label
              className={`tile goal-option dm-goal-option ${p.goal === v ? "selected" : ""}`}
              key={v}
            >
              <input
                type="radio"
                name="goal"
                checked={p.goal === v}
                onChange={() => update({ goal: v })}
              />{" "}
              {v} min
            </label>
          ))}
        </div>
      </fieldset>
      {profile && (
        <label>
          {t("Tema", "Farbschema")}
          <select
            value={p.theme}
            onChange={(e) =>
              update({ theme: e.target.value as Profile["theme"] })
            }
          >
            <option value="system">{t("Sistemska", "System")}</option>
            <option value="light">{t("Svetla", "Hell")}</option>
            <option value="dark">{t("Tamna", "Dunkel")}</option>
          </select>
        </label>
      )}
      <button className="primary" type="submit">
        {profile
          ? t("Sačuvaj podešavanja", "Einstellungen speichern")
          : t("Započni učenje", "Jetzt lernen")}
        <ArrowRight size={18} />
      </button>
      {saved && profile && (
        <small role="status">
          {t("Podešavanja su sačuvana.", "Einstellungen gespeichert.")}
        </small>
      )}
    </form>
  );
}
