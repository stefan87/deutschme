import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

test("B2.1 drugi modul otvara lekciju i proverava odgovor na telefonu", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("deutschme:v1", JSON.stringify({
      profile: { name: "Test", language: "sr", native: "sr", start: "A1.1", goal: 10, theme: "dark" },
      xp: 0,
      results: Object.fromEntries(Array.from({ length: 10 }, (_, index) => [
        `B2.1-M01-L${String(index + 1).padStart(2, "0")}`,
        { score: 100, date: "2026-01-01" },
      ])),
      awards: {}, days: {}, activity: "", cards: {}, cursor: null,
    }));
  });
  await page.goto("/");
  await page.getByRole("button", { name: "B2, dostupno" }).click();
  const module = page.locator(".lm-unit-card").filter({ hasText: "Komunikacija i liderstvo" });
  await expect(module).toHaveClass(/lm-unit-started/);
  await module.getByRole("button", { name: /Komunikacija i liderstvo/ }).click();
  await expect(module.getByRole("button", { name: /Stilovi komunikacije/ })).toBeVisible();
  await expect(module.getByRole("button", { name: /Simulacija poslovnih pregovora/ })).toBeVisible();
  await module.getByRole("button", { name: /Stilovi komunikacije/ }).click();
  await expect(page.locator(".session-head")).toContainText("Stilovi komunikacije");
  await expect(page.locator("form.exercise")).toContainText("Welche Formulierung");
  await page.getByRole("button", { name: "Ich sehe das anders und möchte meinen Vorschlag kurz begründen." }).click();
  await page.getByRole("button", { name: /Proveri odgovor|Potvrdi odgovor/ }).click();
  await expect(page.locator("form.exercise")).toContainText(/Tačno|Sehr gut|Bravo/i);
});
