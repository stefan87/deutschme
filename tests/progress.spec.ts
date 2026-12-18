import { expect, test } from "@playwright/test";

test("samostalna aplikacija čuva sadržaj unutar sigurnih zona", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => localStorage.setItem("deutschme:v1", JSON.stringify({
    profile: { name: "Test", language: "sr", native: "sr", start: "A1.1", goal: 10, theme: "dark" },
    xp: 0, results: {}, awards: {}, days: {}, activity: "", cards: {}, cursor: null,
  })));
  await page.goto("/");
  await expect(page.locator('meta[name="viewport"]')).toHaveAttribute("content", /viewport-fit=cover/);
  await expect(page.locator('meta[name="apple-mobile-web-app-status-bar-style"]')).toHaveAttribute("content", "black-translucent");
  await page.evaluate(() => {
    document.documentElement.style.setProperty("--dm-safe-top", "59px");
    document.documentElement.style.setProperty("--dm-safe-left", "20px");
    document.documentElement.style.setProperty("--dm-safe-right", "10px");
  });
  const top = await page.locator(".top").boundingBox();
  const nav = await page.locator(".dm-bottom-nav").boundingBox();
  expect(top!.y).toBeGreaterThanOrEqual(59);
  expect(nav!.x).toBeGreaterThanOrEqual(20);
  expect(nav!.x + nav!.width).toBeLessThanOrEqual(380);
  await page.locator(".top").getByRole("button", { name: "Podešavanja" }).click();
  const avatar = await page.locator(".dm-profile-avatar-button").boundingBox();
  expect(avatar!.y).toBeGreaterThanOrEqual(59);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  await page.locator(".dm-bottom-nav").getByRole("button").first().click();
  await page.locator(".dm-vocab-heading-start").click();
  const vocab = page.locator(".dm-vocab-fullscreen");
  await expect(vocab).toBeVisible();
  expect(parseFloat(await vocab.evaluate(element => getComputedStyle(element).paddingTop))).toBeGreaterThanOrEqual(59);
});

for (const width of [320, 390, 1024]) {
  test(`napredak prikazuje stvarne podatke bez prelivanja na ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.addInitScript(() => {
      const now = new Date();
      const day = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"), String(now.getDate()).padStart(2, "0")].join("-");
      localStorage.setItem("deutschme:v1", JSON.stringify({
        profile: { name: "Test", language: "sr", native: "sr", start: "A1.1", goal: 10, theme: "dark" },
        xp: 777, results: {}, awards: {}, days: { [day]: 300 }, activity: "",
        cards: { first: { status: "known", step: 0, due: 0 }, second: { status: "learning", step: 0, due: 0 } }, cursor: null,
      }));
    });
    await page.goto("/");
    await page.locator(".dm-bottom-nav").getByRole("button", { name: "Napredak" }).click();
    await expect(page.getByRole("heading", { name: "Tvoj napredak", exact: true })).toBeVisible();
    const tiles = page.locator(".dm-progress-tile");
    await expect(tiles.nth(0)).toContainText("1");
    await expect(tiles.nth(1)).toContainText("777");
    await expect(tiles.nth(2)).toContainText("50%");
    await expect(page.getByRole("progressbar", { name: "Vokabular" })).toHaveAttribute("value", "50");
    await expect(page.getByRole("progressbar", { name: "Slušanje" })).toHaveAttribute("value", "0");
    await expect(page.getByRole("progressbar", { name: "Nedeljni cilj" })).toHaveAttribute("value", "10");
    await expect(page.getByText("Položi završni ispit", { exact: false })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    const overflowing = await page.locator(".dm-progress-head, .dm-progress-tile, .dm-progress-skill, .home-grid > .card").evaluateAll(elements =>
      elements.filter(element => element.scrollWidth > element.clientWidth).map(element => element.className)
    );
    expect(overflowing).toEqual([]);
    const wrappedLabels = await page.locator(".dm-progress-skill-label").evaluateAll(labels =>
      labels.filter(label => {
        const range = document.createRange();
        range.selectNodeContents(label);
        return range.getClientRects().length > 1;
      }).map(label => label.textContent)
    );
    expect(wrappedLabels).toEqual([]);
  });
}

test("sertifikat ostaje dostupan i prikaz radi na nemačkom", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => localStorage.setItem("deutschme:v1", JSON.stringify({
    profile: { name: "Test", language: "de", native: "sr", start: "A1.1", goal: 10, theme: "dark" },
    xp: 0, results: { "A1.1-exam": { score: 90, date: "2026-01-01" } }, awards: {}, days: {}, activity: "", cards: {}, cursor: null,
  })));
  await page.goto("/");
  await page.locator(".dm-bottom-nav").getByRole("button", { name: "Fortschritt" }).click();
  await expect(page.getByRole("heading", { name: "Dein Fortschritt", exact: true })).toBeVisible();
  await expect(page.getByRole("progressbar", { name: "Wortschatz" })).toHaveAttribute("value", "0");
  await page.getByRole("button", { name: "Zertifikat öffnen" }).click();
  await expect(page.locator(".certificate")).toContainText("A1.1 · 90%");
  await page.getByRole("button", { name: "Zurück", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Dein Fortschritt", exact: true })).toBeVisible();
});
