import { expect, test, type Page } from "@playwright/test";
import { createA1FinalAssessment, createUnitAssessment } from "../src/core/unitAssessment";
import { a11NewSessions } from "../src/features/a11-all-modules";
import { a12Unit1 } from "../src/data/a12-unit1";
import { a12Units2to10 } from "../src/data/a12-units2-10";

async function setup(page: Page) {
  await page.addInitScript(() => {
    if (localStorage.getItem("deutschme:v1")) return;
    localStorage.setItem("deutschme:v1", JSON.stringify({
      profile: { name: "Test", language: "sr", native: "sr", start: "A1.1", goal: 10, theme: "dark" },
      xp: 0,
      results: Object.fromEntries(Array.from({ length: 10 }, (_, i) => [
        `A1.1-M01-L${String(i + 1).padStart(2, "0")}`, { score: 100, date: "2026-01-01" },
      ])),
      awards: {}, days: {}, activity: "", cards: {}, cursor: null,
    }));
  });
  await page.goto("/");
  await openTest(page);
}

async function openTest(page: Page) {
  await page.getByRole("button", { name: "A1, u toku" }).click();
  await page.locator(".lm-unit-card").first().locator("> button").click();
  await page.getByRole("button", { name: /Test modula/ }).first().click();
}

async function answerFirstQuestion(page: Page) {
  await page.locator("form.exercise").getByRole("button", { name: "Guten Morgen!", exact: true }).click();
  await page.getByRole("button", { name: "Proveri odgovor" }).click();
  await page.getByRole("button", { name: "Sledeći zadatak" }).click();
}

test("napuštanje testa traži potvrdu i započinje sledeći pokušaj iz početka", async ({ page }) => {
  await setup(page);
  await answerFirstQuestion(page);
  page.once("dialog", async dialog => {
    expect(dialog.message()).toContain("moraš početi iz početka");
    await dialog.dismiss();
  });
  await page.getByRole("button", { name: "Napusti test" }).click();
  await expect(page.locator(".session-head")).toContainText("2 / 25");
  page.once("dialog", dialog => dialog.accept());
  await page.getByRole("button", { name: "Napusti test" }).click();
  await page.getByRole("button", { name: /Test modula/ }).first().click();
  await expect(page.locator(".session-head")).toContainText("1 / 25");
});

test("položen test čuva rezultat", async ({ page }) => {
  test.setTimeout(120_000);
  await setup(page);
  const questions = createUnitAssessment("A1.1", 0, a11NewSessions).items;
  for (const question of questions) {
    const form = page.locator("form.exercise");
    if (question.tokens && !question.options?.length) {
      for (const token of question.accept![0].split(" ")) {
        await form.locator(".tilebank").getByRole("button", { name: token, exact: true }).first().click();
      }
    } else {
      await form.getByRole("button", { name: question.accept![0], exact: true }).click();
    }
    await form.getByRole("button", { name: "Proveri odgovor" }).click();
    await expect(form.getByRole("status")).toContainText("Tačno!");
    await form.getByRole("button", { name: "Sledeći zadatak" }).click();
  }
  await expect(page.getByRole("heading", { name: "Test položen!" })).toBeVisible();
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem("deutschme:v1")!).results["assessment:A1.1:1"]?.score)).toBe(100);
  await page.getByRole("button", { name: "Nazad na pregled" }).click();
  await expect(page.getByRole("button", { name: /Test modula/ }).first()).toContainText("100%");
  await page.reload();
  await page.getByRole("button", { name: "A1, u toku" }).click();
  await page.locator(".lm-unit-card").first().locator("> button").click();
  await expect(page.getByRole("button", { name: /Test modula/ }).first()).toContainText("100%");
});

test("ponovno učitavanje prekida test i sledeći pokušaj počinje od prvog pitanja", async ({ page }) => {
  await setup(page);
  await answerFirstQuestion(page);
  let warned = false;
  page.once("dialog", async dialog => {
    warned = dialog.type() === "beforeunload";
    await dialog.accept();
  });
  await page.reload();
  expect(warned).toBe(true);
  await openTest(page);
  await expect(page.locator(".session-head")).toContainText("1 / 25");
});

test("završni A1 test je vidljiv i otključava se nakon oba podnivoa", async ({ page }) => {
    test.setTimeout(180_000);
    const lessons = [...a11NewSessions, ...a12Unit1, ...a12Units2to10];
    await page.addInitScript(ids => { if (!localStorage.getItem("deutschme:v1")) localStorage.setItem("deutschme:v1", JSON.stringify({
      profile: { name: "Test", language: "sr", native: "sr", start: "A1.1", goal: 10, theme: "dark" },
      xp: 0, results: Object.fromEntries(ids.map(id => [id, { score: 100, date: "2026-01-01" }])),
      awards: {}, days: {}, activity: "", cards: {}, cursor: null,
    })); }, lessons.slice(0, -1).map(lesson => lesson.id));
    await page.goto("/");
    await page.getByRole("button", { name: "A1, u toku" }).click();
    const finalTest = page.getByRole("button", { name: /Završni A1 test/ });
    await expect(finalTest).toBeDisabled();
    await expect(finalTest).toContainText("Završi sve lekcije A1.1 i A1.2");
    await page.locator(".lm-unit-card").first().locator("> button").click();
    const lesson = page.locator(".lm-sublesson-list button:not(.lm-assessment)").first();
    const unitTest = page.getByRole("button", { name: /Test modula/ }).first();
    expect(await lesson.evaluate(el => getComputedStyle(el).backgroundImage)).not.toBe(await unitTest.evaluate(el => getComputedStyle(el).backgroundImage));
    await page.evaluate(id => {
      const state = JSON.parse(localStorage.getItem("deutschme:v1")!);
      state.results[id] = { score: 100, date: "2026-01-01" };
      localStorage.setItem("deutschme:v1", JSON.stringify(state));
    }, lessons[lessons.length - 1].id);
    await page.reload();
    await page.getByRole("button", { name: "A1, u toku" }).click();
    await expect(finalTest).toBeEnabled();
    await finalTest.click();
    await expect(page.locator(".session-head")).toContainText("Završni test · A1");
    await expect(page.locator(".session-head")).toContainText("1 / 30");
    const questions = createA1FinalAssessment(a11NewSessions, [...a12Unit1, ...a12Units2to10]).items;
    for (const question of questions) {
      const form = page.locator("form.exercise");
      if (question.tokens && !question.options?.length) {
        for (const token of question.accept![0].split(" ")) {
          await form.locator(".tilebank").getByRole("button", { name: token, exact: true }).first().click();
        }
      } else {
        await form.getByRole("button", { name: question.accept![0], exact: true }).click();
      }
      await form.getByRole("button", { name: "Proveri odgovor" }).click();
      await expect(form.getByRole("status")).toContainText("Tačno!");
      await form.getByRole("button", { name: "Sledeći zadatak" }).click();
    }
    await expect(page.getByRole("heading", { name: "Test položen!" })).toBeVisible();
    await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem("deutschme:v1")!).results["assessment:A1:final"]?.score)).toBe(100);
    await page.getByRole("button", { name: "Nazad na pregled" }).click();
    await expect(finalTest).toContainText("100%");
});
