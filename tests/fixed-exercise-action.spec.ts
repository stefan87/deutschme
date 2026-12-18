import { expect, test } from "@playwright/test";

test("dugme u vežbi vokabulara ostaje na dnu i ne prekriva rezultat", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(() => localStorage.setItem("deutschme:v1", JSON.stringify({
    profile: { name: "Test", language: "sr", native: "sr", start: "A1.1", goal: 10, theme: "dark" },
    xp: 0, results: {}, awards: {}, days: {}, activity: "", cards: {}, cursor: null,
  })));
  await page.goto("/");
  await page.locator(".dm-bottom-nav").getByRole("button", { name: "Reči" }).click();
  await page.locator(".dm-vocab-heading-start").click();
  const form = page.locator(".dm-vocab-fullscreen .dm-vocab-quiz form.exercise");
  const action = form.locator(".exercise-action");
  await expect(action).toHaveCSS("position", "fixed");
  const before = await action.boundingBox();
  expect(before).toBeTruthy();
  expect(before!.y + before!.height).toBeLessThanOrEqual(568);
  expect(before!.y).toBeGreaterThan(468);
  await form.locator(".choices .choice").first().click();
  await action.click();
  await expect(form.locator(".dm-neon-result")).toBeVisible();
  const after = await action.boundingBox();
  const result = await form.locator(".dm-neon-result").boundingBox();
  expect(before && after && result).toBeTruthy();
  expect(Math.abs(before!.y - after!.y)).toBeLessThan(4);
  expect(result!.y + result!.height).toBeLessThanOrEqual(after!.y);
  await action.click();
  await expect(action).toHaveText(/Proveri odgovor/);
});
