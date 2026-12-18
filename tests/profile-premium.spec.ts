import { expect, test, type Page } from "@playwright/test";

const profile = { name: "Test", language: "sr", native: "sr", start: "A1.1", goal: 10, theme: "dark" };
const study = { profile, xp: 777, results: {}, awards: {}, days: {}, activity: "", cards: {}, cursor: null };

async function localProfile(page: Page) {
  await page.addInitScript(state => localStorage.setItem("deutschme:v1", JSON.stringify(state)), study);
  await page.goto("/");
  await page.locator(".top").getByRole("button", { name: "Podešavanja" }).click();
}

for (const width of [320, 390, 1024]) {
  test(`okviri kontrola zaglavlja su usklađeni na širini ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.addInitScript(state => localStorage.setItem("deutschme:v1", JSON.stringify(state)), study);
    await page.goto("/");

    const buttons = page.locator(".top").locator(".dm-top-profile, .dm-top-premium, .dm-top-settings-circle");
    await expect(buttons).toHaveCount(3);
    for (const button of await buttons.all()) await expect(button).toBeVisible();
    const frames = await buttons.evaluateAll(elements => elements.map(element => {
      const style = getComputedStyle(element);
      return [style.borderWidth, style.borderStyle, style.borderRadius, style.backgroundImage, style.boxShadow];
    }));
    expect(frames[1]).toEqual(frames[0]);
    expect(frames[2]).toEqual(frames[0]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);

    await page.getByRole("button", { name: /Premium/ }).first().click();
    await expect(page.getByRole("dialog", { name: "Postani Premium član!" })).toBeVisible();
    await page.getByRole("button", { name: "Nazad", exact: true }).click();
    await page.getByRole("button", { name: "Otvori profil" }).click();
    await expect(page.getByRole("heading", { name: "Test" })).toBeVisible();
  });
}

test("napredak zadržava stil, a profil ima diskretnije ivice", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(state => localStorage.setItem("deutschme:v1", JSON.stringify(state)), study);
  await page.goto("/");
  await page.locator(".dm-bottom-nav").getByRole("button", { name: "Napredak" }).click();

  const progressStyle = await page.locator(".dm-progress-tile").first().evaluate(element => {
    const tile = getComputedStyle(element);
    const icon = getComputedStyle(element.querySelector(".dm-progress-metric-icon")!);
    const bounds = element.getBoundingClientRect();
    return {
      border: tile.borderColor,
      glow: tile.boxShadow,
      surface: tile.backgroundImage,
      iconSurface: icon.backgroundColor,
      icon: element.querySelector(".dm-progress-metric-icon")?.textContent,
      aspectRatio: bounds.width / bounds.height,
    };
  });
  expect(progressStyle.border).toBe("rgb(24, 223, 255)");
  expect(progressStyle.glow).toContain("rgb(0, 217, 255)");
  expect(progressStyle.iconSurface).toBe("rgba(0, 0, 0, 0)");
  expect(progressStyle.icon).toBe("🔥");
  expect(progressStyle.aspectRatio).toBeCloseTo(1, 1);
  await expect(page.locator(".dm-progress-metric-icon").nth(1)).toHaveText("🥕");
  await expect(page.locator(".dm-progress-skills .dm-progress-skill")).toHaveCount(4);
  await expect(page.locator(".dm-progress-skill-icon").nth(0)).toHaveText("📖");
  await expect(page.locator(".dm-progress-skill-icon").nth(1)).toHaveText("🎧");
  await expect(page.locator(".dm-progress-skill-icon").nth(2)).toHaveText("🏛️");
  await expect(page.locator(".dm-progress-skill-icon").nth(3)).toHaveText("💬");
  const heroLayout = await page.locator(".dm-progress-head").evaluate(element => {
    const style = getComputedStyle(element);
    const bounds = element.getBoundingClientRect();
    const copy = element.querySelector(".dm-progress-head-copy")!.getBoundingClientRect();
    const art = element.querySelector(".dm-progress-head-art")!.getBoundingClientRect();
    return {
      display: style.display,
      height: Number.parseFloat(style.height),
      minHeight: style.minHeight,
      artToRight: art.left >= copy.right,
      hasContentHeight: bounds.height > 0,
    };
  });
  expect(heroLayout.display).toBe("flex");
  expect(heroLayout.height).toBeLessThan(166);
  expect(heroLayout.minHeight).toBe("0px");
  expect(heroLayout.artToRight).toBe(true);
  expect(heroLayout.hasContentHeight).toBe(true);
  await expect(page.locator(".dm-progress-head-art svg rect")).toHaveCount(3);
  await expect(page.locator(".dm-progress-head-art svg path")).toHaveCount(1);
  await expect(page.locator(".top").getByRole("button", { name: "Podešavanja" })).toBeVisible();

  await page.locator(".top").getByRole("button", { name: "Podešavanja" }).click();
  await expect(page.getByRole("heading", { name: "Test" })).toBeVisible();
  const profileStyle = await page.locator(".dm-profile-new-panel").evaluate(element => {
    const style = getComputedStyle(element);
    return { border: style.borderColor, glow: style.boxShadow, surface: style.backgroundImage };
  });
  expect(profileStyle.glow).not.toEqual(progressStyle.glow);
  await expect(page.locator(".dm-profile-tab-icon")).toHaveText(["👤", "🏆", "👑"]);
  for (const name of ["Lični podaci", "Premium plan", "Dostignuća", "Lični podaci"]) {
    const tab = page.getByRole("tab", { name });
    await tab.click();
    await expect(tab).toHaveAttribute("aria-selected", "true");
    const styles = await page.getByRole("tab").evaluateAll(elements => elements.map(element => ({
      selected: element.getAttribute("aria-selected") === "true",
      background: getComputedStyle(element).backgroundImage,
      border: getComputedStyle(element).borderColor,
    })));
    const active = styles.find(style => style.selected)!;
    expect(styles.filter(style => !style.selected).every(style => style.background !== active.background && style.border !== active.border)).toBe(true);
  }
  const labelStyles = await page.locator(".dm-profile-new-panel .profile-form:not(.dm-account-password-form) > label, .dm-profile-new-panel .formgrid > label").evaluateAll(elements => elements.map(element => ({
    border: getComputedStyle(element).borderTopWidth,
    background: getComputedStyle(element).backgroundColor,
    shadow: getComputedStyle(element).boxShadow,
    inputBorder: getComputedStyle(element.querySelector("input, select")!).borderTopWidth,
  })));
  expect(labelStyles.length).toBeGreaterThan(0);
  for (const style of labelStyles) expect(style).toEqual({ border: "0px", background: "rgba(0, 0, 0, 0)", shadow: "none", inputBorder: "1px" });
  await expect(page.getByRole("radio", { name: "10 min" })).toBeChecked();
  const goalStyles = await page.locator(".dm-goal-option").evaluateAll(elements => elements.map(element => ({
    selected: element.classList.contains("selected"),
    background: getComputedStyle(element).backgroundColor,
  })));
  expect(goalStyles.find(goal => goal.selected)?.background).not.toBe(goalStyles.find(goal => !goal.selected)?.background);
  await page.getByRole("tab", { name: "Dostignuća" }).click();
  const achievementCardStyle = await page.locator(".dm-profile-new-summary > div").first().evaluate(element => {
    const style = getComputedStyle(element);
    return { border: style.borderColor, background: style.backgroundImage, shadow: style.boxShadow };
  });
  expect(achievementCardStyle.border).toBe("rgba(164, 196, 233, 0.28)");
  expect(achievementCardStyle.background).toContain("linear-gradient");
  expect(achievementCardStyle.shadow).not.toContain("rgb(0, 217, 255)");
  const chartStyle = await page.locator(".dm-profile-new-chart").evaluate(element => {
    const style = getComputedStyle(element);
    return { border: style.borderColor, background: style.backgroundImage };
  });
  expect(chartStyle.border).toBe("rgba(164, 196, 233, 0.28)");
  expect(chartStyle.background).toContain("linear-gradient");
});

for (const width of [320, 390, 1024]) {
  test(`profil i informativni Premium plan na širini ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await localProfile(page);
    await expect(page.getByRole("heading", { name: "Test" })).toBeVisible();
    await page.getByRole("tab", { name: "Lični podaci" }).click();
    await expect(page.getByRole("textbox", { name: "Tvoje ime" })).toHaveValue("Test");
    await expect(page.getByRole("button", { name: "Započni test procene znanja" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Promena lozinke" })).toBeDisabled();
    await expect(page.getByRole("button", { name: "Odjavi se" })).toHaveCount(0);
    await expect(page.getByLabel("Nova lozinka")).toHaveCount(0);
    const formOverflow = await page.locator(".dm-profile-new-panel .profile-form > label, .dm-profile-new-panel .formgrid > label, .dm-profile-new-panel .dm-goal-option").evaluateAll(elements =>
      elements.filter(element => element.scrollWidth > element.clientWidth || element.scrollHeight > element.clientHeight).map(element => element.textContent)
    );
    expect(formOverflow).toEqual([]);
    if (width === 390) {
      await page.getByRole("textbox", { name: "Tvoje ime" }).fill("Tester");
      await page.locator("label.dm-goal-option").filter({ hasText: "15 min" }).click();
      await expect(page.getByRole("radio", { name: "15 min" })).toBeChecked();
      await page.getByRole("button", { name: "Sačuvaj podešavanja" }).click();
      await expect(page.getByRole("heading", { name: "Tester" })).toBeVisible();
      expect(await page.evaluate(() => JSON.parse(localStorage.getItem("deutschme:v1")!).profile.name)).toBe("Tester");
      expect(await page.evaluate(() => JSON.parse(localStorage.getItem("deutschme:v1")!).profile.goal)).toBe(15);
    }
    await page.getByRole("tab", { name: "Premium plan" }).click();
    await expect(page.getByText("Podaci o planu nisu dostupni")).toBeVisible();
    await expect(page.getByText("Aktivacija i upravljanje pretplatom nisu dostupni.")).toBeVisible();
    await expect(page.getByRole("button", { name: "Promena lozinke" })).toHaveCount(0);
    await page.getByRole("button", { name: "Pogledaj Premium ponudu" }).click();
    await expect(page.getByRole("dialog", { name: "Postani Premium član!" })).toBeVisible();
    await expect(page.getByRole("button", { name: /Aktiviraj Premium/ })).toBeDisabled();
    await page.getByRole("button", { name: "Nazad", exact: true }).click();
    await expect(page.getByRole("tab", { name: "Premium plan" })).toHaveAttribute("aria-selected", "true");
    await page.getByRole("tab", { name: "Dostignuća" }).click();
    await expect(page.getByRole("tabpanel")).toContainText("777");
    await page.getByRole("button", { name: "30 dana" }).click();
    await expect(page.getByRole("button", { name: "30 dana" })).toHaveAttribute("aria-pressed", "true");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    const overflow = await page.locator(".dm-profile-new-tabs button, .dm-profile-new-panel").evaluateAll(elements =>
      elements.filter(element => element.scrollWidth > element.clientWidth).map(element => element.className)
    );
    expect(overflow).toEqual([]);
  });
}

test("prijavljeni korisnik menja lozinku i može da se odjavi", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.route("**/src/services/cloud.ts**", async route => {
    await route.fulfill({
      contentType: "application/javascript",
      body: `
        const account = { id: "test-user", email: "test@example.invalid", email_confirmed_at: "2026-01-01" };
        let authCallback;
        export const cloud = { auth: {
          onAuthStateChange(callback) {
            authCallback = callback;
            queueMicrotask(() => callback("SIGNED_IN", { user: account }));
            return { data: { subscription: { unsubscribe() {} } } };
          },
          async updateUser(data) {
            window.testPasswordUpdate = data.password;
            if (window.testPasswordError) return { error: new Error("Greška pri promeni") };
            return { error: null };
          },
          async signOut() {
            window.testSignOut = true;
            if (window.testSignOutError) return { error: new Error("Greška pri odjavi") };
            authCallback("SIGNED_OUT", null);
            return { error: null };
          }
        } };
        export async function loadCloud() { return ${JSON.stringify(study)}; }
        export async function saveCloud() {}
      `,
    });
  });
  await page.goto("/");
  await page.locator(".top").getByRole("button", { name: "Podešavanja" }).click();
  const topSignOut = page.locator(".dm-profile-signout");
  await expect(topSignOut).toBeVisible();
  const signOutBounds = await topSignOut.boundingBox();
  const avatarBounds = await page.locator(".dm-profile-avatar-button").boundingBox();
  expect(signOutBounds!.x).toBeGreaterThanOrEqual(avatarBounds!.x + avatarBounds!.width);
  expect(signOutBounds!.x + signOutBounds!.width).toBeLessThanOrEqual(320);
  await page.getByRole("tab", { name: "Lični podaci" }).click();
  await expect(page.getByLabel("Nova lozinka")).toHaveCount(0);
  const toggle = page.getByRole("button", { name: "Promena lozinke" });
  await expect(toggle).toBeEnabled();
  await toggle.click();
  await expect(page.getByLabel("Nova lozinka")).toBeFocused();
  await page.getByLabel("Nova lozinka").fill("password-for-test-1");
  await page.getByLabel("Potvrdi novu lozinku").fill("password-for-test-2");
  await page.getByRole("button", { name: "Promeni lozinku" }).click();
  await expect(page.getByRole("alert")).toContainText("Lozinke se ne podudaraju");
  expect(await page.evaluate(() => "testPasswordUpdate" in window)).toBe(false);
  await page.getByLabel("Potvrdi novu lozinku").fill("password-for-test-1");
  await page.evaluate(() => Reflect.set(window, "testPasswordError", true));
  await page.getByRole("button", { name: "Promeni lozinku" }).click();
  await expect(page.getByRole("alert")).toContainText("Greška pri promeni");
  await page.evaluate(() => Reflect.set(window, "testPasswordError", false));
  await page.getByRole("button", { name: "Promeni lozinku" }).click();
  await expect(page.getByRole("status")).toContainText("Lozinka je promenjena");
  expect(await page.evaluate(() => Reflect.get(window, "testPasswordUpdate"))).toBe("password-for-test-1");
  await expect(page.getByLabel("Nova lozinka")).toHaveValue("");
  await page.getByRole("button", { name: "Zatvori promenu lozinke" }).click();
  await expect(page.getByLabel("Nova lozinka")).toHaveCount(0);
  await page.evaluate(() => Reflect.set(window, "testSignOutError", true));
  await topSignOut.click();
  await expect(page.locator(".dm-profile-signout-error")).toHaveText("Greška pri odjavi");
  await page.evaluate(() => Reflect.set(window, "testSignOutError", false));
  await topSignOut.click();
  expect(await page.evaluate(() => Reflect.get(window, "testSignOut"))).toBe(true);
  await expect(page.getByRole("heading", { name: "Prijavi se" })).toBeVisible();
});

test("Premium plan i lični podaci dostupni su i na nemačkom", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.addInitScript(state => localStorage.setItem("deutschme:v1", JSON.stringify(state)), {
    ...study, profile: { ...profile, language: "de" },
  });
  await page.goto("/");
  await page.locator(".top").getByRole("button", { name: "Einstellungen" }).click();
  await page.getByRole("tab", { name: "Premium-Plan" }).click();
  await expect(page.getByText("Plandaten sind nicht verfügbar")).toBeVisible();
  await expect(page.getByText("Aktivierung und Aboverwaltung sind nicht verfügbar.")).toBeVisible();
  await page.getByRole("tab", { name: "Persönliche Daten" }).click();
  await expect(page.getByRole("button", { name: "Passwort ändern" })).toBeDisabled();
});
