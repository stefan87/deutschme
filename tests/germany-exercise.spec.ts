import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";
import type { Session } from "../src/core/types";

const study = {
  profile: { name: "Test", language: "sr", native: "sr", start: "A1.1", goal: 10, theme: "dark" },
  xp: 0, results: {}, awards: {}, days: {}, activity: "", cards: {}, cursor: null,
};

async function getScenes(page: Page): Promise<Session[]> {
  return page.evaluate(async () => {
    const load = new Function('return import("/src/data/content.ts")');
    return (await load()).practiceScenes;
  });
}

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(state => {
    localStorage.setItem("deutschme:v1", JSON.stringify(state));
    class MockUtterance {
      lang = "";
      voice: unknown;
      rate = 1;
      pitch = 1;
      onstart?: () => void;
      onpause?: () => void;
      onresume?: () => void;
      constructor(readonly text: string) {}
    }
    const events: string[] = [];
    const synth = {
      current: null as MockUtterance | null,
      speaking: false,
      paused: false,
      getVoices: () => [{ lang: "de-DE", name: "Test German" }],
      addEventListener: () => {},
      removeEventListener: () => {},
      cancel() { this.speaking = false; this.paused = false; },
      speak(utterance: MockUtterance) {
        this.current = utterance;
        this.speaking = true;
        events.push(`${utterance.lang}:${utterance.text}`);
        utterance.onstart?.();
      },
      pause() { this.speaking = false; this.paused = true; this.current?.onpause?.(); },
      resume() { this.speaking = true; this.paused = false; this.current?.onresume?.(); },
    };
    Object.defineProperty(window, "__germanySpeechEvents", { value: events });
    Object.defineProperty(window, "SpeechSynthesisUtterance", { configurable: true, value: MockUtterance });
    Object.defineProperty(window, "speechSynthesis", { configurable: true, value: synth });
  }, study);
  await page.goto("/");
  await page.locator(".dm-bottom-nav").getByRole("button", { name: "Učenje" }).click();
  await page.locator(".dm-bottom-popover").getByRole("button", { name: "German in Germany" }).click();
  await page.getByRole("button", { name: "Sve kategorije" }).click();
});

test("svaka situacija koristi isti plejer za nemački dijalog", async ({ page }) => {
  test.setTimeout(60_000);
  const practiceScenes = await getScenes(page);
  expect(practiceScenes).toHaveLength(20);
  for (const [index, scene] of practiceScenes.entries()) {
    expect(scene.items.length).toBeGreaterThan(0);
    for (const question of scene.items) {
      expect(["conversation", "dialog"]).toContain(question.kind);
      expect(question.prompt.trim()).not.toBe("");
    }
    await page.locator(".dm-germany-topic").nth(index).click();
    const form = page.locator(".dm-germany-session form.exercise");
    await expect(form.locator(".dm-rabbit-question-bubble")).toHaveText(scene.items[0].prompt);
    await expect(form.locator(".dm-standard-audio-player .dm-neon-wave")).toHaveCount(2);
    await page.getByRole("button", { name: "Pauziraj sesiju" }).click();
  }
});

test("dugme ostaje fiksirano, a tačan i netačan rezultat ostaju iznad njega", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  const scene = (await getScenes(page))[0];
  await page.locator(".dm-germany-topic").first().click();
  const form = page.locator(".dm-germany-session form.exercise");
  const action = form.locator(".exercise-action");
  const initial = await action.boundingBox();
  expect(initial).not.toBeNull();
  for (const [index, correct] of [[0, false], [1, true]] as const) {
    const q = scene.items[index];
    const option = correct ? q.accept![0] : q.options!.find(value => value !== q.accept![0])!;
    await form.getByRole("button", { name: option, exact: true }).click();
    await action.click();
    const feedback = form.locator(".dm-neon-result");
    await expect(feedback).toHaveClass(correct ? /ok/ : /miss/);
    const resultBox = await feedback.boundingBox();
    const buttonBox = await action.boundingBox();
    expect(resultBox && buttonBox).toBeTruthy();
    expect(resultBox!.y).toBeGreaterThanOrEqual(0);
    expect(resultBox!.y + resultBox!.height).toBeLessThanOrEqual(buttonBox!.y);
    await page.evaluate(() => window.scrollTo(0, 0));
    const afterScroll = await action.boundingBox();
    expect(afterScroll).not.toBeNull();
    expect(Math.abs(initial!.y - afterScroll!.y)).toBeLessThan(4);
    if (!correct) await action.click();
  }
});

test("plejer, odgovori i prikaz rade na mobilnom i desktopu", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const practiceScenes = await getScenes(page);
  const scene = practiceScenes[0];
  await page.locator(".dm-germany-topic").first().click();
  const form = page.locator(".dm-germany-session form.exercise");
  const player = form.locator(".dm-standard-audio-player");
  await expect(form.locator(".exercise-action")).toHaveCSS("position", "fixed");
  await expect(form.locator(".dm-rabbit-question-bubble")).toHaveAttribute("lang", "de");
  await expect(form.locator(".dm-rabbit-question-bubble")).toHaveCSS("border-top-color", "rgb(57, 220, 255)");
  await expect(form.locator(".choices .choice")).toHaveCount(scene.items[0].options!.length);
  await expect(form.locator("#reply")).toHaveCount(0);
  const promptBox = await form.locator(".dm-rabbit-question").boundingBox();
  const playerBox = await player.boundingBox();
  const controlsBox = await form.locator("fieldset").boundingBox();
  expect(promptBox).not.toBeNull();
  expect(playerBox).not.toBeNull();
  expect(controlsBox).not.toBeNull();
  expect(playerBox!.y - (promptBox!.y + promptBox!.height)).toBeLessThanOrEqual(16);
  expect(controlsBox!.y - (playerBox!.y + playerBox!.height)).toBeLessThanOrEqual(16);
  await player.getByRole("button", { name: "Slušaj nemački" }).click();
  await expect.poll(() => page.evaluate(() => Reflect.get(window, "__germanySpeechEvents"))).toEqual([
    `de-DE:${scene.items[0].prompt}`,
  ]);
  await player.getByRole("button", { name: "Pauziraj reprodukciju" }).click();
  await expect(player.getByRole("button", { name: "Nastavi reprodukciju" })).toBeVisible();
  await player.getByRole("button", { name: "Nastavi reprodukciju" }).click();
  await expect(player).toHaveClass(/is-playing/);

  await form.getByRole("button", { name: "Upiši svoj odgovor" }).click();
  await expect(form.locator("#reply")).toHaveCSS("background-color", "rgb(7, 30, 62)");
  await expect(form.locator(".tilebank.special .tile").first()).toHaveCSS("border-top-color", "rgb(57, 135, 187)");
  await form.locator(".tilebank.special").getByRole("button", { name: "ä", exact: true }).click();
  await expect(form.locator("#reply")).toHaveValue("ä");
  await form.getByRole("button", { name: "Prikaži ponuđene odgovore" }).click();
  const choices = form.locator(".choices .choice");
  for (const width of [320, 390, 1024]) {
    await page.setViewportSize({ width, height: 844 });
    expect(await choices.evaluateAll(elements => elements.every(element =>
      element.scrollHeight <= element.clientHeight && element.scrollWidth <= element.clientWidth,
    ))).toBe(true);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  const wrong = scene.items[0].options!.find(option => option !== scene.items[0].accept![0])!;
  await form.getByRole("button", { name: wrong, exact: true }).click();
  await expect(form.locator(".choice.selected")).toHaveCSS("border-top-color", "rgb(0, 200, 255)");
  await form.getByRole("button", { name: "Proveri odgovor" }).click();
  await expect(form.locator(".dm-answer-wrong")).toBeVisible();
  await expect(form.locator(".dm-answer-correct")).toBeVisible();
  await expect(form.locator(".dm-answer-correct .dm-answer-sound button")).toBeVisible();
  for (const viewport of [
    { width: 320, height: 568 }, { width: 390, height: 667 },
    { width: 390, height: 844 }, { width: 1024, height: 768 },
  ]) {
    await page.setViewportSize(viewport);
    const button = form.locator(".exercise-action");
    await expect(button).toHaveCSS("position", "fixed");
    const beforeScroll = await button.boundingBox();
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    const feedback = await form.locator(".dm-neon-result").boundingBox();
    const action = await button.boundingBox();
    expect(beforeScroll).not.toBeNull();
    expect(feedback).not.toBeNull();
    expect(action).not.toBeNull();
    expect(Math.abs(beforeScroll!.y - action!.y)).toBeLessThan(1);
    expect(feedback!.y + feedback!.height).toBeLessThanOrEqual(action!.y);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await form.getByRole("button", { name: "Sledeći zadatak" }).click();
  await expect(form.locator(".dm-rabbit-question-bubble")).toHaveText(scene.items[1].prompt);
  await expect(player.getByRole("button", { name: "Slušaj nemački" })).toBeVisible();
  await expect(form.locator(".choices .choice")).toHaveCount(scene.items[1].options!.length);
  await form.getByRole("button", { name: "Upiši svoj odgovor" }).click();
  await form.locator("#reply").fill(scene.items[1].accept![0]);
  await form.getByRole("button", { name: "Proveri odgovor" }).click();
  await expect(form.getByRole("status")).toContainText("Tačno!");
  await expect(form.locator(".exercise-action")).toHaveCSS("position", "fixed");
  await page.getByRole("button", { name: "Pauziraj sesiju" }).click();
  await page.locator(".dm-germany-topic").first().click();
  await expect(form.locator(".dm-rabbit-question-bubble")).toHaveText(scene.items[1].prompt);
  await expect(form.locator(".dm-standard-audio-player")).toBeVisible();
  await expect(form.getByRole("status")).toContainText("Tačno!");
  await page.evaluate(() => { Reflect.deleteProperty(window, "speechSynthesis"); });
  await player.getByRole("button", { name: "Slušaj nemački" }).click();
  await expect(player.getByRole("alert")).toHaveText("Audio nije dostupan.");
});
