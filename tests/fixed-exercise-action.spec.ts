import { expect, test } from "@playwright/test";

test("dugme u vežbi vokabulara ostaje na dnu i ne prekriva rezultat", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(() => localStorage.setItem("deutschme:v1", JSON.stringify({
    profile: { name: "Test", language: "sr", native: "sr", start: "A1.1", goal: 10, theme: "dark" },
    xp: 0, results: {}, awards: {}, days: {}, activity: "", cards: {}, cursor: null,
  })));
  await page.goto("/");
  await page.locator(".dm-bottom-nav").getByRole("button").first().click();
  await page.locator(".dm-vocab-heading-start").click();
  const form = page.locator(".dm-vocab-fullscreen .dm-vocab-quiz form.exercise");
  const action = form.locator(".exercise-action");
  await expect(action).toBeVisible();
  await expect(action).toHaveCSS("position", "fixed");
  const before = await action.boundingBox();
  expect(before).toBeTruthy();
  expect(before!.y + before!.height).toBeLessThanOrEqual(568);
  expect(before!.y).toBeGreaterThan(468);
  const content = form.locator(".dm-exercise-content");
  const contentBounds = await content.boundingBox();
  expect(contentBounds).toBeTruthy();
  expect(contentBounds!.y + contentBounds!.height).toBeLessThanOrEqual(before!.y);
  await form.locator(".choices .choice").last().click();
  await action.click();
  await expect(form.locator(".dm-neon-result")).toBeVisible();
  const after = await action.boundingBox();
  const result = await form.locator(".dm-neon-result").boundingBox();
  expect(before && after && result).toBeTruthy();
  expect(Math.abs(before!.y - after!.y)).toBeLessThan(4);
  expect(result!.y + result!.height).toBeLessThanOrEqual(after!.y);
  await action.click();
  await expect(action).toHaveText(/Proveri odgovor/);
  const note = form.getByText("Vežba ne menja status naučenih reči. Za označavanje koristi kartice.");
  await note.scrollIntoViewIfNeeded();
  const noteBounds = await note.boundingBox();
  const contentAfterScroll = await content.boundingBox();
  expect(noteBounds && contentAfterScroll).toBeTruthy();
  expect(noteBounds!.y + noteBounds!.height).toBeLessThanOrEqual(contentAfterScroll!.y + contentAfterScroll!.height);
  expect(noteBounds!.y + noteBounds!.height).toBeLessThanOrEqual(before!.y);
});

test("hrvatska vežba reči ne prikazuje dodatne naslove i uputstva", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 760 });
  await page.addInitScript(() => localStorage.setItem("deutschme:v1", JSON.stringify({
    profile: { name: "Test", language: "hr", native: "sr", start: "A1.1", goal: 10, theme: "dark" },
    xp: 0, results: {}, awards: {}, days: {}, activity: "", cards: {}, cursor: null,
  })));
  await page.goto("/");
  await page.locator(".dm-bottom-nav").getByRole("button").first().click();
  await page.locator(".dm-vocab-heading-start").click();

  const form = page.locator(".dm-vocab-fullscreen .dm-vocab-quiz form.dm-vocabulary-quiz-question");
  await expect(form.locator(".eyebrow")).toHaveCount(0);
  await expect(form.locator("h2")).toHaveCount(0);
  await expect(form.getByText("Odaberi hrvatsko značenje.", { exact: true })).toHaveCount(0);
  const action = form.getByRole("button", { name: "Provjeri odgovor" });
  await expect(action).toBeVisible();
  const note = form.getByText("Vježba ne mijenja status naučenih riječi. Za označavanje koristi kartice.");
  await note.scrollIntoViewIfNeeded();
  const noteBounds = await note.boundingBox();
  const actionBounds = await action.boundingBox();
  expect(noteBounds && actionBounds).toBeTruthy();
  expect(noteBounds!.y + noteBounds!.height).toBeLessThanOrEqual(actionBounds!.y);
});
