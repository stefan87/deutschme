import { expect, test, type Page } from "@playwright/test";
import type { Question } from "../src/core/types";

declare global {
  interface Window {
    __soundEvents: string[];
    mountExercise: (question: Question) => void;
    mountGradedExercise: (question: Question, options?: { ok?: boolean; points?: number; showPoints?: boolean; lang?: "sr" | "de" }) => void;
    mountBasics: () => void;
    mountA21Lesson: () => void;
    mountMap: () => void;
    mountSound: () => void;
    mountSpeaking: () => void;
    __finishSound: () => void;
  }
}

async function mountExercise(page: Page, question: Question) {
  await page.goto("/tests/fixtures/exercise-mount.html");
  await page.waitForFunction(() => typeof window.mountExercise === "function");
  await page.evaluate(q => window.mountExercise(q), question);
  return page.locator("#exercise-consistency-test");
}

test("tačan odgovor nije uvek prikazan na istoj poziciji", async ({ page }) => {
  const positions = new Set<number>();

  for (const randomValue of [0.1, 0.9, 0.25, 0.75]) {
    const question: Question = {
      id: "mixed-options-deterministic",
      kind: "choice",
      prompt: "Was passt?",
      options: ["der Tisch", "die Lampe", "das Fenster", "der Stuhl"],
      accept: ["die Lampe"],
      explain: ["", ""],
    };
    await page.goto("/tests/fixtures/exercise-mount.html");
    await page.waitForFunction(() => typeof window.mountExercise === "function");
    await page.evaluate(value => {
      Math.random = () => value;
    }, randomValue);
    await page.evaluate(q => window.mountExercise(q), question);
    const choices = page.locator("#exercise-consistency-test .choice");
    for (let position = 0; position < 4; position++) {
      if ((await choices.nth(position).textContent())?.trim() === "die Lampe") {
        positions.add(position);
        break;
      }
    }
  }

  expect(positions.size).toBeGreaterThan(1);
});

test("slušanje pita za reč ili rečenicu prema dužini audio teksta", async ({ page }) => {
  const question: Question = {
    id: "listening-prompt",
    kind: "listen",
    prompt: "Zastarelo pitanje",
    text: "Hund",
    options: ["Hund", "Maus"],
    accept: ["Hund"],
    explain: ["", ""],
  };
  let exercise = await mountExercise(page, question);
  await expect(exercise.locator(".dm-rabbit-question-bubble")).toHaveText("Koju reč čuješ?");

  question.text = "Guten Morgen!";
  exercise = await mountExercise(page, question);
  await expect(exercise.locator(".dm-rabbit-question-bubble")).toHaveText("Koju rečenicu čuješ?");

  await page.goto("/tests/fixtures/exercise-mount.html");
  await page.waitForFunction(() => typeof window.mountGradedExercise === "function");
  await page.evaluate(q => window.mountGradedExercise(q, { ok: false, lang: "de" }), question);
  await expect(page.locator(".dm-rabbit-question-bubble")).toHaveText("Welchen Satz hörst du?");
});

test("kutija tačnog odgovora zadržava dimenzije kada se oboji", async ({ page }) => {
  const question: Question = {
    id: "answer-size",
    kind: "choice",
    prompt: "Was passt?",
    options: ["der Tisch", "die Lampe"],
    accept: ["die Lampe"],
    explain: ["", ""],
  };
  await page.setViewportSize({ width: 390, height: 844 });
  const exercise = await mountExercise(page, question);
  const initialBox = await exercise.locator(".choice").filter({ hasText: "die Lampe" }).boundingBox();
  expect(initialBox).not.toBeNull();

  await page.goto("/tests/fixtures/exercise-mount.html");
  await page.waitForFunction(() => typeof window.mountGradedExercise === "function");
  await page.evaluate(q => window.mountGradedExercise(q, { ok: true }), question);
  const correctChoice = page.locator("#exercise-consistency-test .choice.dm-answer-correct");
  await page.waitForTimeout(150);
  const coloredBox = await correctChoice.boundingBox();
  expect(coloredBox).not.toBeNull();
  expect(coloredBox!.width).toBeCloseTo(initialBox!.width, 1);
  expect(coloredBox!.height).toBeCloseTo(initialBox!.height, 1);
  expect(await correctChoice.evaluate(element => getComputedStyle(element).transform)).toBe("none");
});

test("tačan odgovor prikazuje šargarepicu umesto pehara, bez dupliranja", async ({ page }) => {
  const question: Question = {
    id: "feedback-icon", kind: "choice", prompt: "Welcher Begriff passt?",
    options: ["Hallo", "Tschüss"], accept: ["Hallo"], explain: ["", ""],
  };
  for (const scenario of [
    { options: { ok: true, points: 10 }, icon: "🥕", points: "+10", label: "+10 šargarepica" },
    { options: { ok: true, points: 0, lang: "de" as const }, icon: "🥕", points: "Bereits erhalten", label: null },
    { options: { ok: true, points: 0, showPoints: false }, icon: "🥕", points: null, label: null },
    { options: { ok: false }, icon: "💡", points: "", label: null },
  ]) {
    await page.goto("/tests/fixtures/exercise-mount.html");
    await page.waitForFunction(() => typeof window.mountGradedExercise === "function");
    await page.evaluate(({ q, options }) => window.mountGradedExercise(q, options), { q: question, options: scenario.options });
    const feedback = page.locator(".dm-neon-result");
    await expect(feedback.locator(".dm-neon-result-trophy")).toHaveText(scenario.icon);
    await expect(feedback).not.toContainText("🏆");
    if (scenario.points === null) {
      await expect(feedback.locator(".dm-neon-result-points")).toHaveCount(0);
    } else {
      const points = feedback.locator(".dm-neon-result-points");
      await expect(points).toHaveText(scenario.points);
      if (scenario.label) await expect(points).toHaveAttribute("aria-label", scenario.label);
    }
  }
});

test("poeni su uz šargarepicu i poruka ostaje čitljiva na uskim ekranima", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const question: Question = {
    id: "feedback-layout", kind: "choice", prompt: "Was passt?",
    options: ["Sie brauchen Ihren Pass und das Formular.", "Nein, danke."],
    accept: ["Sie brauchen Ihren Pass und das Formular."],
    explain: ["Donesite pasoš i popunjeni formular na zakazani termin.", "Bringen Sie Ihren Pass und das ausgefüllte Formular zum Termin mit."],
  };
  for (const options of [{ ok: true, points: 10 }, { ok: true, points: 0, lang: "de" as const }]) {
    await page.goto("/tests/fixtures/exercise-mount.html");
    await page.waitForFunction(() => typeof window.mountGradedExercise === "function");
    await page.evaluate(({ q, settings }) => window.mountGradedExercise(q, settings), { q: question, settings: options });
    const feedback = page.locator(".dm-neon-result");
    const reward = feedback.locator(".dm-neon-result-reward");
    await expect(reward.locator(".dm-neon-result-points")).toBeVisible();
    for (const viewport of [{ width: 320, height: 568 }, { width: 390, height: 844 }, { width: 1024, height: 768 }]) {
      await page.setViewportSize(viewport);
      const icon = await reward.locator(".dm-neon-result-trophy").boundingBox();
      const points = await reward.locator(".dm-neon-result-points").boundingBox();
      const title = await feedback.locator(".dm-neon-result-copy strong").boundingBox();
      const answer = await feedback.locator(".dm-neon-result-copy span").boundingBox();
      const card = await feedback.boundingBox();
      expect(icon && points && title && answer && card).toBeTruthy();
      expect(points!.x).toBeGreaterThanOrEqual(icon!.x + icon!.width);
      expect(Math.abs(points!.y + points!.height / 2 - icon!.y - icon!.height / 2)).toBeLessThan(2);
      expect(title!.x + title!.width).toBeLessThanOrEqual(card!.x + card!.width);
      expect(answer!.y).toBeGreaterThanOrEqual(Math.max(points!.y + points!.height, title!.y + title!.height));
      expect(await feedback.evaluate(element => element.scrollWidth <= element.clientWidth)).toBe(true);
    }
  }
});

test("plejer govora ima talase kao slušanje i zadržava play/pause", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/tests/fixtures/exercise-mount.html");
  await page.waitForFunction(() => typeof window.mountSpeaking === "function");
  await page.evaluate(() => {
    class MockUtterance {
      onstart?: () => void;
      onpause?: () => void;
      voice: unknown;
      lang = "";
      rate = 1;
      pitch = 1;
      constructor(readonly text: string) {}
    }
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
        utterance.onstart?.();
      },
      pause() {
        this.speaking = false;
        this.paused = true;
        this.current?.onpause?.();
      },
    };
    Object.defineProperty(window, "speechSynthesis", { configurable: true, value: synth });
    Object.defineProperty(window, "SpeechSynthesisUtterance", { configurable: true, value: MockUtterance });
    window.mountExercise({
      id: "listening-player",
      kind: "listen",
      prompt: "Šta čuješ?",
      text: "Guten Tag.",
      options: ["Guten Tag.", "Auf Wiedersehen."],
      accept: ["Guten Tag."],
      explain: ["", ""],
    });
    window.mountSpeaking();
  });
  const listening = page.locator("#exercise-consistency-test .dm-standard-audio-player");
  await page.locator(".dm-speak-topic").first().click();
  const speaking = page.locator(".dm-speaking-example-audio");
  await expect(speaking).toBeVisible();
  await expect(speaking.locator(".dm-neon-wave")).toHaveCount(2);
  const playerStyles = (player: typeof speaking) => player.evaluate(element => {
    const properties = (selector: string, names: string[]) => {
      const target = element.querySelector(selector);
      if (!target) throw new Error(`Missing ${selector}`);
      const styles = getComputedStyle(target);
      return names.map(name => styles.getPropertyValue(name));
    };
    const bars = ["width", "height", "background-image", "box-shadow", "display"];
    return {
      button: properties(".dm-neon-play", ["width", "height", "background-image", "border-width", "box-shadow"]),
      left: properties(".dm-neon-wave:first-child span", bars),
      right: properties(".dm-neon-wave:last-child span", bars),
    };
  });
  for (const viewport of [
    { width: 390, height: 844 },
    { width: 320, height: 700 },
    { width: 1024, height: 768 },
  ]) {
    await page.setViewportSize(viewport);
    const speakingStyles = await playerStyles(speaking);
    expect(speakingStyles, `${viewport.width}x${viewport.height}`).toEqual(await playerStyles(listening));
    expect(speakingStyles.left[4]).not.toBe("none");
    expect(speakingStyles.left[2]).not.toBe(speakingStyles.right[2]);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await speaking.getByRole("button", { name: "Slušaj nemački" }).click();
  await expect(speaking).toHaveClass(/is-playing/);
  await speaking.getByRole("button", { name: "Pauziraj reprodukciju" }).click();
  await expect(speaking.getByRole("button", { name: "Nastavi reprodukciju" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Snimi izgovor" })).toBeVisible();
});

test("tačan odgovor koristi kompaktni taster za nemački izgovor", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/tests/fixtures/exercise-mount.html");
  await page.waitForFunction(() => typeof window.mountGradedExercise === "function");
  await page.evaluate(() => {
    class MockUtterance {
      lang = "";
      rate = 1;
      voice: unknown;
      constructor(readonly text: string) {}
    }
    const events: string[] = [];
    Object.defineProperty(window, "__soundEvents", { configurable: true, value: events });
    Object.defineProperty(window, "SpeechSynthesisUtterance", { configurable: true, value: MockUtterance });
    Object.defineProperty(window, "speechSynthesis", {
      configurable: true,
      value: {
        cancel: () => {},
        getVoices: () => [{ lang: "de-DE", name: "Test German" }],
        speak: (utterance: MockUtterance) => events.push(`${utterance.lang}:${utterance.rate}:${utterance.text}`),
      },
    });
    window.mountGradedExercise({
      id: "compact-pronunciation",
      kind: "choice",
      prompt: "Welcher Begriff passt?",
      options: ["der Strukturwandel", "die Probezeit"],
      accept: ["der Strukturwandel"],
      explain: ["", ""],
    });
  });

  const answer = page.locator(".dm-answer-correct");
  const pronunciation = answer.getByRole("button", { name: "Poslušaj nemački izgovor: der Strukturwandel" });
  await expect(pronunciation).toBeVisible();
  await expect(answer.locator(".dm-neon-audio-player")).toHaveCount(0);
  const answerBox = await answer.boundingBox();
  const buttonBox = await pronunciation.boundingBox();
  expect(answerBox).not.toBeNull();
  expect(buttonBox).not.toBeNull();
  expect(buttonBox!.x + buttonBox!.width).toBeLessThanOrEqual(answerBox!.x + answerBox!.width);
  await pronunciation.click();
  await expect.poll(() => page.evaluate(() => window.__soundEvents)).toEqual([
    "de-DE:0.85:der Strukturwandel",
  ]);
  await page.evaluate(() => { Reflect.deleteProperty(window, "speechSynthesis"); });
  await pronunciation.click();
  await expect(answer.getByRole("alert")).toHaveText("Izgovor nije podržan na ovom uređaju.");
});

test("jedinstveni govorni plejer ima samo play/pause i može ponovo da pusti završenu rečenicu", async ({ page }) => {
  await page.goto("/tests/fixtures/exercise-mount.html");
  await page.waitForFunction(() => typeof window.mountSound === "function");
  await page.evaluate(async () => {
    const events: string[] = [];
    class MockUtterance {
      onstart?: () => void;
      onpause?: () => void;
      onresume?: () => void;
      onend?: () => void;
      onerror?: (event: { error: string }) => void;
      voice?: unknown;
      lang = "";
      rate = 1;
      pitch = 1;
      constructor(readonly text: string) {}
    }
    const synth: {
      current: MockUtterance | null;
      speaking: boolean;
      pending: boolean;
      paused: boolean;
      getVoices: () => { lang: string; name: string }[];
      addEventListener: () => void;
      removeEventListener: () => void;
      cancel: () => void;
      speak: (utterance: MockUtterance) => void;
      pause: () => void;
      resume: () => void;
    } = {
      current: null,
      speaking: false,
      pending: false,
      paused: false,
      getVoices: () => [{ lang: "de-DE", name: "Test German" }],
      addEventListener: () => {},
      removeEventListener: () => {},
      cancel() {
        events.push("cancel");
        this.speaking = false;
        this.pending = false;
        this.paused = false;
      },
      speak(utterance) {
        events.push(`speak:${utterance.text}`);
        this.current = utterance;
        this.speaking = true;
        this.paused = false;
        utterance.onstart?.();
      },
      pause() {
        events.push("pause");
        this.speaking = false;
        this.paused = true;
        this.current?.onpause?.();
      },
      resume() {
        events.push("resume");
        this.speaking = true;
        this.paused = false;
        this.current?.onresume?.();
      },
    };
    Object.defineProperty(window, "speechSynthesis", { configurable: true, value: synth });
    Object.defineProperty(window, "SpeechSynthesisUtterance", { configurable: true, value: MockUtterance });
    Object.defineProperty(window, "__soundEvents", { configurable: true, value: events });
    Object.defineProperty(window, "__finishSound", {
      configurable: true,
      value: () => synth.current?.onend?.(),
    });

    window.mountSound();
  });

  const player = page.locator("#sound-player-test");
  await expect(player.getByRole("button")).toHaveCount(1);
  await player.getByRole("button", { name: "Slušaj nemački" }).click();
  await expect(player.getByRole("button", { name: "Pauziraj reprodukciju" })).toBeVisible();
  await player.getByRole("button", { name: "Pauziraj reprodukciju" }).click();
  await expect(player.getByRole("button", { name: "Nastavi reprodukciju" })).toBeVisible();
  await player.getByRole("button", { name: "Nastavi reprodukciju" }).click();
  await page.evaluate(() => window.__finishSound());
  await player.getByRole("button", { name: "Slušaj nemački" }).click();
  await expect.poll(() => page.evaluate(() => window.__soundEvents.filter(event => event.startsWith("speak:")).length)).toBe(2);
});

test("dopunjavanje sa ponuđenim odgovorima ne prikazuje nepovezane tokene", async ({ page }) => {
  const exercise = await mountExercise(page, {
    id: "fill-with-options-and-stale-tokens",
    kind: "fill",
    prompt: "Šta znači „die Schwester”?",
    options: ["sestra", "majka", "otac"],
    tokens: ["Mutter", "die"],
    accept: ["sestra"],
    explain: ["Tačan odgovor: sestra", "Richtige Antwort: sestra"],
  });

  await expect(exercise.getByRole("button", { name: "sestra" })).toBeVisible();
  await expect(exercise.getByRole("button", { name: "Mutter" })).toHaveCount(0);
  await expect(exercise.locator(".tilebank")).toHaveCount(0);
});

test("razgovor sa ponuđenim odgovorima počinje tekstualnim unosom", async ({ page }) => {
  const exercise = await mountExercise(page, {
    id: "conversation-with-options",
    kind: "conversation",
    prompt: "Šta ćeš odgovoriti?",
    options: ["Ich komme morgen.", "Ich bin gestern gekommen."],
    accept: ["Ich komme morgen."],
    explain: ["", ""],
  });

  await expect(exercise.getByRole("textbox", { name: "Tvoj odgovor" })).toBeVisible();
  await exercise.getByRole("button", { name: "Prikaži ponuđene odgovore" }).click();
  await expect(exercise.getByRole("textbox", { name: "Tvoj odgovor" })).toHaveCount(0);
  await expect(exercise.getByRole("button", { name: "Ich komme morgen." })).toBeVisible();
});

test("čitanje deli tekst i pitanje, a višedelni odgovori koriste dugmad", async ({ page }) => {
  const exercise = await mountExercise(page, {
    id: "reading-with-subquestions",
    kind: "read",
    prompt: "Hallo! Ich heiße Anna.\nKako se zove devojčica?",
    options: ["Anna", "Lea"],
    accept: ["Anna"],
    text: "",
    questions: [
      { prompt: "Wie heißt das Mädchen?", options: ["Anna", "Lea"], answer: "Anna" },
    ],
    explain: ["", ""],
  });

  await expect(exercise.locator("blockquote")).toHaveText("Hallo! Ich heiße Anna.");
  await expect(exercise.getByText("Kako se zove devojčica?")).toBeVisible();
  await expect(exercise.locator("select")).toHaveCount(0);
  await expect(exercise.getByRole("button", { name: "Anna" })).toBeVisible();
});

test("početni kviz i povezivanje koriste zajednički renderer", async ({ page }) => {
  await page.goto("/tests/fixtures/exercise-mount.html");
  await page.waitForFunction(() => typeof window.mountBasics === "function");
  await page.evaluate(() => window.mountBasics());
  const basics = page.locator("#beginner-basics-test");
  await expect(basics.getByRole("button", { name: /Poslušaj nemački izgovor/ })).toHaveCount(1);
  await expect(basics.locator(".dm-standard-audio-player")).toHaveCount(0);
  await page.locator("#beginner-basics-test .dm-basics-study-start").click();

  const exercise = page.locator("form.dm-neon-learning");
  await expect(exercise.locator(".exercise-action")).toHaveCSS("position", "fixed");
  const pairs = ["der Apfel", "die Banane", "das Brot", "das Haus"];
  const selects = exercise.locator(".selectrow.match select");
  await expect(selects).toHaveCount(4);
  for (const [index, pair] of pairs.entries()) {
    await selects.nth(index).selectOption(pair);
  }
  await exercise.getByRole("button", { name: "Proveri odgovor" }).click();
  await expect(exercise.locator(".exercise-action")).toHaveCSS("position", "fixed");
  await exercise.getByRole("button", { name: "Sledeći zadatak" }).click();
  await expect(page.getByText("PITANJE 1/12")).toBeVisible();
  await expect(page.locator("form.dm-neon-learning")).toBeVisible();
});

test("A21 lekcija drži proveru odgovora fiksiranu pre i posle ocenjivanja", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/tests/fixtures/exercise-mount.html");
  await page.waitForFunction(() => typeof window.mountA21Lesson === "function");
  await page.evaluate(() => window.mountA21Lesson());
  const form = page.locator("#beginner-basics-test form.dm-fixed-action-exercise");
  const action = form.locator(".exercise-action");
  await expect(action).toHaveCSS("position", "fixed");
  await expect(form.locator(".choices .choice").first()).toBeVisible();
  await form.locator(".choices .choice").first().click();
  await action.click();
  await expect(form.locator(".dm-neon-result")).toBeVisible();
  await expect(action).toHaveCSS("position", "fixed");
  const result = await form.locator(".dm-neon-result").boundingBox();
  const button = await action.boundingBox();
  expect(result && button).toBeTruthy();
  expect(result!.y + result!.height).toBeLessThanOrEqual(button!.y);
});

test("mapa prikazuje skor medaljom i zaključava sledeće lekcije redom", async ({ page }) => {
  await page.goto("/tests/fixtures/exercise-mount.html");
  await page.waitForFunction(() => typeof window.mountMap === "function");
  await page.evaluate(() => window.mountMap());

  const module = page.locator(".lm-unit-card").first();
  await expect(module).toHaveAttribute("data-active", "true");
  await expect(module.getByText("AKTIVAN")).toBeVisible();
  await expect(module.getByText("1/3 lekcija")).toBeVisible();

  const lessons = page.locator(".lm-sublesson-list button");
  await expect(lessons).toHaveCount(3);
  await expect(lessons.nth(0).locator('[data-state="completed"]')).toBeVisible();
  await expect(lessons.nth(0).getByText("Skor")).toBeVisible();
  await expect(lessons.nth(0).getByText("90%")).toBeVisible();
  await expect(lessons.nth(1).locator('[data-state="started"]')).toBeVisible();
  await expect(lessons.nth(1).locator(".lm-sublesson-status-text")).toHaveText("U toku");
  await expect(lessons.nth(2).locator('[data-state="locked"]')).toBeVisible();
  await expect(lessons.nth(2)).toBeDisabled();

  const connector = page.locator(".lm-level-funnel svg");
  await expect(connector.locator("path")).toHaveAttribute("d", "M25 1 C25 26 50 25 50 51");
  await expect(connector.locator("circle")).toHaveCount(2);
});
