import { expect, test, type Page } from "@playwright/test";

async function setup(page: Page) {
  await page.addInitScript(() => {
    if (!localStorage.getItem("deutschme:v1")) {
      localStorage.setItem("deutschme:v1", JSON.stringify({
        profile: { name: "Test", language: "sr", native: "sr", start: "A1.1", goal: 10, theme: "dark" },
        xp: 0, results: {}, awards: {}, days: {}, activity: "", cards: {}, cursor: null,
      }));
    }
  });
  await page.goto("/");
}

test("započete teme ostaju cele kartice na A1.1 i A1.2", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => localStorage.setItem("deutschme:v1", JSON.stringify({
    profile: { name: "Test", language: "sr", native: "sr", start: "A1.1", goal: 10, theme: "dark" },
    xp: 0,     results: {
      "A1.1-M01-L01": { score: 90, date: "2026-01-01" },
      "A1.1-M01-L02": { score: 100, date: "2026-01-01" },
    },
    awards: {}, days: {}, activity: "", cards: {},
    cursor: { id: "A1.2-M01-L01", index: 1, correct: 0, earned: 0 },
  })));
  await setup(page);
  await page.getByRole("button", { name: "A1, u toku" }).click();

  for (const [index, title, completed] of [[0, "Upoznavanje i predstavljanje", "2/10"], [1, "Kupovina i odeća", "0/10"]] as const) {
    if (index === 1) await page.locator(".lm-two-modules > button").nth(index).click();
    await expect(page.locator(".lm-level-funnel")).toBeVisible();
    const card = page.locator(".lm-unit-card").first();
    await expect(card).toHaveClass(/lm-unit-started/);
    await expect(card.getByText(title)).toBeVisible();
    await expect(card.locator(".lm-unit-summary-meta")).toContainText(completed);
    expect((await card.boundingBox())!.height).toBeGreaterThanOrEqual(58);
    await card.getByRole("button", { name: new RegExp(title) }).click();
    await expect(card.locator(".lm-sublesson-list button").first()).toBeVisible();
    if (index === 0) {
      const lesson = card.locator(".lm-sublesson-list button").first();
      await expect(lesson.locator(".lm-sublesson-status-text")).toHaveText("Završeno");
      await expect(lesson.locator(".lm-sublesson-status-icon")).toHaveAttribute("data-state", "completed");
      const score = lesson.getByLabel("Skor 90%", { exact: true });
      await expect(score).toBeVisible();
      const scoreBox = await score.boundingBox();
      const titleBox = await lesson.locator("> span:nth-child(2) > strong").boundingBox();
      const arrowBox = await lesson.locator(".lm-sublesson-go").boundingBox();
      expect(scoreBox!.x).toBeGreaterThan(titleBox!.x);
      expect(scoreBox!.x + scoreBox!.width).toBeLessThan(arrowBox!.x);
      const medalBox = await score.locator("svg").boundingBox();
      if (index === 0) {
        const secondMedal = await card.locator(".lm-sublesson-score svg").nth(1).boundingBox();
        expect(Math.abs(medalBox!.x - secondMedal!.x)).toBeLessThan(1);
      }
    }
    await card.getByRole("button", { name: new RegExp(title) }).click();
  }
});

test("rezultat ispod 80% ne otključava sledeću A1.1 lekciju", async ({ page }) => {
  await page.addInitScript(() => { if (!localStorage.getItem("deutschme:v1")) localStorage.setItem("deutschme:v1", JSON.stringify({
    profile: { name: "Test", language: "sr", native: "sr", start: "A1.1", goal: 10, theme: "dark" },
    xp: 0, results: { "A1.1-M01-L01": { score: 79, date: "2026-01-01" } },
    awards: {}, days: {}, activity: "", cards: {}, cursor: null,
  })); });
  await page.goto("/");
  await page.getByRole("button", { name: "A1, u toku" }).click();
  const firstUnit = page.locator(".lm-unit-card").first();
  await firstUnit.locator("> button").click();
  const nextLesson = firstUnit.locator(".lm-sublesson-list > button").nth(1);
  await expect(nextLesson).toBeDisabled();

  await page.evaluate(() => {
    const state = JSON.parse(localStorage.getItem("deutschme:v1")!);
    state.results["A1.1-M01-L01"].score = 80;
    localStorage.setItem("deutschme:v1", JSON.stringify(state));
  });
  await page.reload();
  await page.getByRole("button", { name: "A1, u toku" }).click();
  const reloadedUnit = page.locator(".lm-unit-card").first();
  await reloadedUnit.locator("> button").click();
  const unlockedLesson = reloadedUnit.locator(".lm-sublesson-list > button").nth(1);
  await expect(unlockedLesson).toBeEnabled();
  await unlockedLesson.click();
  await expect(page.locator(".session-head")).toBeVisible();
});

test("prvi A1.2 sadržaj se može otvoriti kroz istu 80% proveru", async ({ page }) => {
  await page.addInitScript(() => { if (!localStorage.getItem("deutschme:v1")) localStorage.setItem("deutschme:v1", JSON.stringify({
    profile: { name: "Test", language: "sr", native: "sr", start: "A1.2", goal: 10, theme: "dark" },
    xp: 0, results: {}, awards: {}, days: {}, activity: "", cards: {}, cursor: null,
  })); });
  await page.goto("/");
  await page.getByRole("button", { name: "A1, u toku" }).click();
  await page.getByRole("button", { name: "A1.2 Drugi modul" }).click();
  const firstUnit = page.locator(".lm-unit-card").first();
  await firstUnit.locator("> button").click();
  await firstUnit.locator(".lm-sublesson-list > button").first().click();
  await expect(page.locator(".session-head")).toBeVisible();
});

for (const { level, sublevel } of [
  { level: "A2", sublevel: "A2.1" },
  { level: "A2", sublevel: "A2.2" },
  { level: "B1", sublevel: "B1.1" },
  { level: "B1", sublevel: "B1.2" },
  { level: "B2", sublevel: "B2.1" },
  { level: "B2", sublevel: "B2.2" },
]) {
  test(`prva lekcija nivoa ${sublevel} je dostupna i može da se otvori`, async ({ page }) => {
    await page.addInitScript(start => { if (!localStorage.getItem("deutschme:v1")) localStorage.setItem("deutschme:v1", JSON.stringify({
      profile: { name: "Test", language: "sr", native: "sr", start, goal: 10, theme: "dark" },
      xp: 0, results: {}, awards: {}, days: {}, activity: "", cards: {}, cursor: null,
    })); }, sublevel);
    await page.goto("/");
    await page.getByRole("button", { name: `${level}, dostupno` }).click();
    await page.getByRole("button", { name: `${sublevel} ${sublevel}` }).click();
    const firstUnit = page.locator(".lm-unit-card").first();
    await firstUnit.locator("> button").click();
    await firstUnit.locator(".lm-sublesson-list > button").first().click();
    await expect(page.locator(".session-head")).toBeVisible();
  });
}


test("glavne A1 lekcije koriste boje dostupnog A2 modula", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await setup(page);
  const a2Style = await page.locator(".lm-level-ready").first().evaluate(element => {
    const style = getComputedStyle(element);
    return {
      borderColor: style.borderTopColor,
      backgroundImage: style.backgroundImage,
      boxShadow: style.boxShadow,
    };
  });
  await page.getByRole("button", { name: "A1, u toku" }).click();
  const unit = page.locator(".lm-unit-card").first();
  const lesson = unit.locator("> button");
  await unit.locator("> button").click();
  const firstLesson = unit.locator(".lm-sublesson-list > button").first();
  const styles = await page.evaluate(() => {
    const elements = [
      document.querySelector(".lm-unit-card"),
      document.querySelector(".lm-sublesson-list > button"),
    ];
    return elements.map(element => {
      const style = getComputedStyle(element!);
      return {
        borderColor: style.borderTopColor,
        borderRadius: style.borderTopLeftRadius,
        backgroundImage: style.backgroundImage,
        boxShadow: style.boxShadow,
      };
    });
  });
  expect(styles[0]).toEqual(styles[1]);
  expect(styles[0].borderColor).toBe(a2Style.borderColor);
  expect(styles[0].boxShadow).toBe(a2Style.boxShadow);
  expect(styles[0].borderRadius).toBe("22px");
  expect(styles[0].backgroundImage).toContain(a2Style.backgroundImage);
  expect(styles[0].backgroundImage).toContain("rgba(255, 255, 255, 0.075)");
  expect(styles[0].backgroundImage).toContain("rgba(35, 99, 172, 0.26)");
  await expect(lesson).toHaveAttribute("aria-expanded", "true");
  await expect(firstLesson).toBeVisible();
});

for (const [level, topic] of [["A1.1", "Upoznavanje i predstavljanje"], ["A1.2", "Kupovina i odeća"]] as const) {
  test(`rezultat i ponavljanje lekcije su jasno razdvojeni na ${level}`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.addInitScript(level => localStorage.setItem("deutschme:v1", JSON.stringify({
      profile: { name: "Test", language: "sr", native: "sr", start: "A1.1", goal: 10, theme: "dark" },
      xp: 0,
      results: {
        [`${level}-M01-L01`]: { score: 90, date: "2026-01-01" },
        [`${level}-M01-L02`]: { score: 80, date: "2026-01-01" },
        [`${level}-M01-L03`]: { score: 100, date: "2026-01-01" },
      },
      awards: {}, days: {}, activity: "", cards: {},
      cursor: { id: `${level}-M01-L01`, index: 2, correct: 1, earned: 10 },
    })), level);
    await setup(page);
    await page.getByRole("button", { name: "A1, u toku" }).click();
    if (level === "A1.2") await page.locator(".lm-two-modules > button").nth(1).click();
    const card = page.locator(".lm-unit-card").first();
    await expect(card.locator(".lm-unit-summary-meta")).toContainText("3/10");
    await card.getByRole("button", { name: new RegExp(topic) }).click();
    const lessons = card.locator(".lm-sublesson-list > button");
    await expect(lessons.nth(0).locator(".lm-sublesson-status-text")).toHaveText("Ponavljanje u toku");
    await expect(lessons.nth(0).locator(".lm-sublesson-status-icon")).toHaveAttribute("data-state", "started");
    await expect(lessons.nth(0).getByLabel("Skor 90%", { exact: true })).toBeVisible();
    await expect(lessons.nth(1).locator(".lm-sublesson-status-text")).toHaveText("Završeno");
    await expect(lessons.nth(1).locator(".lm-sublesson-status-icon")).toHaveAttribute("data-state", "completed");
    await expect(lessons.nth(1).getByLabel("Skor 80%", { exact: true })).toBeVisible();
    await expect(lessons.nth(2).locator(".lm-sublesson-status-text")).toHaveText("Završeno");
    await expect(lessons.nth(2).locator(".lm-sublesson-status-icon")).toHaveAttribute("data-state", "completed");
    await expect(lessons.nth(3).locator(".lm-sublesson-status-icon")).toHaveAttribute("data-state", "ready");
    await expect(lessons.nth(3).locator(".lm-sublesson-status-text")).toHaveText("Sledeća");
    const sizes = await lessons.evaluateAll(elements => elements.map(element => ({
      height: element.getBoundingClientRect().height,
      fits: element.scrollHeight <= element.clientHeight && element.scrollWidth <= element.clientWidth,
    })));
    expect(sizes.every(size => size.height === sizes[0].height && size.fits)).toBe(true);
  });
}

test("ikonica nastavnika prikazuje zeca i otvara nastavnika", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await setup(page);
  const teacher=page.locator(".dm-bottom-nav").getByRole("button",{name:"Moj nastavnik"});
  const icon=teacher.locator(".dm-teacher-nav-icon");
  await expect(icon).toBeVisible();
  await expect(icon).toHaveCSS("background-image",/deutschly-grammar-standing-rabbit\.webp/);
  expect(await icon.evaluate(async element => {
    const image=new Image();
    image.src=getComputedStyle(element).backgroundImage.slice(5,-2);
    await image.decode();
    return image.naturalWidth>0;
  })).toBe(true);
  await teacher.click();
  await expect(page.getByRole("heading",{name:"Moj nastavnik"})).toBeVisible();
  await expect(teacher).toHaveClass(/selected/);
});

test("redizajnirani nastavnik zadržava popularna pitanja i pretragu", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await setup(page);
  await page.locator(".dm-bottom-nav").getByRole("button",{name:"Moj nastavnik"}).click();

  await expect(page.locator(".dm-mnt-hero-art")).toBeVisible();
  const heroTop = (await page.locator(".dm-mnt-hero-art").boundingBox())!.y;
  expect(heroTop).toBeGreaterThanOrEqual(20);
  expect(heroTop).toBeLessThan(56);
  expect((await page.locator(".dm-mnt-hero-bulb").boundingBox())!.y).toBeGreaterThanOrEqual(0);
  await expect(page.locator(".dm-mnt-grid")).toHaveCSS("grid-template-columns",/^\d+px \d+px$/);
  const questionCardStyle = await page.locator(".dm-mnt-card").first().evaluate(element => {
    const style = getComputedStyle(element);
    return { border: style.borderColor, background: style.backgroundImage, shadow: style.boxShadow };
  });
  expect(questionCardStyle.border).toBe("rgba(164, 196, 233, 0.28)");
  expect(questionCardStyle.background).toContain("linear-gradient");
  expect(questionCardStyle.shadow).not.toContain("rgb(0, 207, 255)");
  await page.getByRole("button",{name:/Koja je razlika između sein i haben/}).click();
  const answer = page.getByRole("dialog");
  await expect(answer.getByRole("heading",{name:"Koja je razlika između sein i haben?"})).toBeVisible();
  const answerCardStyle = await answer.locator(".dm-mnt-speech").evaluate(element => {
    const style = getComputedStyle(element);
    return { border: style.borderColor, background: style.backgroundImage, shadow: style.boxShadow };
  });
  expect(answerCardStyle.border).toBe("rgba(164, 196, 233, 0.28)");
  expect(answerCardStyle.background).toContain("linear-gradient");
  expect(answerCardStyle.shadow).not.toContain("rgb(0, 207, 255)");
  await page.getByRole("button",{name:"Zatvori"}).click();

  await page.getByRole("textbox",{name:"Pitanje za nastavnika"}).fill("Akkusativ");
  await expect(page.locator(".dm-mnt-grid .dm-mnt-card").first()).toContainText("Akkusativ");
});

for (const width of [320, 390, 1024]) {
  test(`strelice pitanja odgovaraju kategorijama vokabulara na ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await setup(page);
    await page.locator(".dm-bottom-nav").getByRole("button", { name: "Reči" }).click();
    const arrowStyle = (selector: string) => page.locator(selector).first().evaluate(element => {
      const style = getComputedStyle(element);
      const icon = getComputedStyle(element.querySelector("svg")!);
      return {
        width: style.width, height: style.height, border: style.border,
        radius: style.borderRadius, background: style.backgroundImage, shadow: style.boxShadow,
        iconWidth: icon.width, iconHeight: icon.height, stroke: icon.stroke, strokeWidth: icon.strokeWidth,
      };
    });
    const vocabularyArrow = await arrowStyle(".dm-vocab-category-arrow");

    await page.locator(".dm-bottom-nav").getByRole("button", { name: "Moj nastavnik" }).click();
    expect(await arrowStyle(".dm-mnt-card-arrow")).toEqual(vocabularyArrow);
    await page.getByRole("textbox", { name: "Pitanje za nastavnika" }).fill("Akkusativ");
    expect(await arrowStyle(".dm-mnt-card-arrow")).toEqual(vocabularyArrow);
    await page.locator(".dm-mnt-card").first().click();
    await expect(page.getByRole("dialog")).toBeVisible();
  });
}

for (const width of [320, 390]) {
  test(`pregled nivoa i lekcija na širini ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await setup(page);
    await page.getByRole("button", { name: "A1, u toku" }).click();
    await expect(page.locator(".top-left .lm-header h1")).toHaveText("A1.1");
    await expect(page.locator(".top-left .dm-top-profile")).toBeHidden();
    const cards = page.locator(".lm-two-modules > button");
    const geometry = await cards.evaluateAll(elements => elements.map(element => {
      const rect = element.getBoundingClientRect();
      return { width: rect.width, height: rect.height, right: rect.right, scrollHeight: element.scrollHeight, clientHeight: element.clientHeight };
    }));
    expect(geometry).toHaveLength(2);
    for (const rect of geometry) {
      expect(rect.width).toBeGreaterThan(rect.height * 1.25);
      expect(rect.right).toBeLessThanOrEqual(width);
      expect(rect.scrollHeight).toBeLessThanOrEqual(rect.clientHeight);
    }
    const header = await page.locator(".top-left .lm-header").boundingBox();
    const controls = await page.locator(".top-right").boundingBox();
    expect(header!.x + header!.width).toBeLessThanOrEqual(controls!.x);
    const decorations = await page.locator(".lm-a11-units").evaluate(tree => {
      const card = tree.querySelector(".lm-unit-card")!;
      const selected = document.querySelector(".lm-two-modules .lm-active")!;
      return [getComputedStyle(tree, "::after").display, getComputedStyle(card, "::before").display, getComputedStyle(card, "::after").display, getComputedStyle(selected, "::after").display];
    });
    expect(decorations).toEqual(["none", "none", "none", "none"]);
    await expect(page.locator(".lm-unit-card").first().locator(".lm-unit-arrow svg")).toBeVisible();
    const inactive = cards.nth(1);
    expect(await inactive.locator(".lm-module-text").evaluate(el => getComputedStyle(el).filter)).toContain("blur");
    await inactive.click();
    await expect(page.locator(".top-left .lm-header h1")).toHaveText("A1.2");
    await expect(inactive).toHaveClass(/lm-active/);
    await page.getByRole("button", { name: "Nazad na nivoe" }).click();
    await expect(page.getByRole("button", { name: "A1, u toku" })).toBeVisible();
    await expect(page.locator(".top-left .dm-top-profile")).toBeVisible();
  });
}

for (const width of [320, 390, 1024]) {
  test(`premium nije prikazan na podnivoima na širini ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await setup(page);
    const premium = page.locator(".top .dm-top-premium");
    const settings = page.locator(".top").getByRole("button", { name: "Podešavanja" });
    for (const [level, status] of [["A1", "u toku"], ["A2", "dostupno"], ["B1", "dostupno"], ["B2", "dostupno"]]) {
      await expect(premium).toBeVisible();
      await page.getByRole("button", { name: `${level}, ${status}` }).click();
      const modules = page.locator(".lm-two-modules > button");
      for (const index of [0, 1]) {
        if (index === 1) await modules.nth(index).click();
        await expect(page.locator(".top-left .lm-header h1")).toHaveText(`${level}.${index + 1}`);
        await expect(premium).toBeHidden();
        await expect(settings).toBeVisible();
      }
      await page.getByRole("button", { name: "Nazad na nivoe" }).click();
    }
    await expect(premium).toBeVisible();
  });
}

test("glavni nivoi i svih osam podnivoa prikazuju transparentne ilustrisane ikonice", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await setup(page);
  const levels = [
    ["A1", "u toku", "a1", ["a11", "a12"]],
    ["A2", "dostupno", "a2", ["a21", "a22"]],
    ["B1", "dostupno", "b1", ["b11", "b12"]],
    ["B2", "dostupno", "b2", ["b21", "b22"]],
  ] as const;

  for (const [level, status, mainSuffix, suffixes] of levels) {
    await page.goto("/");
    const levelCard = page.getByRole("button", { name: `${level}, ${status}` });
    const mainIcon = levelCard.locator(".lm-level-icon-img");
    await expect(levelCard.locator("strong")).toHaveCount(0);
    await expect(mainIcon).toBeVisible();
    await expect(mainIcon).toHaveAttribute("src", new RegExp(`deutschme-main-${mainSuffix}\\.webp$`));
    expect((await mainIcon.boundingBox())!.height).toBeGreaterThan(80);
    expect(await mainIcon.evaluate(image => {
      const element = image as HTMLImageElement;
      const canvas = document.createElement("canvas");
      canvas.width = element.naturalWidth;
      canvas.height = element.naturalHeight;
      const context = canvas.getContext("2d")!;
      context.drawImage(element, 0, 0);
      return context.getImageData(0, 0, 1, 1).data[3];
    })).toBe(0);
    await levelCard.click();
    const cards = page.locator(".lm-two-modules > button");
    await expect(cards).toHaveCount(2);
    for (const [index, suffix] of suffixes.entries()) {
      const icon = cards.nth(index).locator(".lm-module-icon-img");
      const progressRing = cards.nth(index).locator(".lm-module-icon-wrap");
      await expect(icon).toBeVisible();
      await expect(progressRing).toHaveClass(/lm-level-icon-ring/);
      if (index === 0) {
        await expect(progressRing).toHaveClass(/lm-level-icon-progress/);
        expect(await progressRing.evaluate(element => getComputedStyle(element).backgroundImage)).toContain("conic-gradient");
        expect(await progressRing.evaluate(element => getComputedStyle(element).getPropertyValue("--lm-level-percent").trim())).toBe("0%");
      } else {
        await expect(progressRing).not.toHaveClass(/lm-level-icon-progress/);
        expect(await progressRing.evaluate(element => getComputedStyle(element).borderTopWidth)).toBe("3px");
      }
      await expect(icon).toHaveAttribute("src", new RegExp(`deutschme-level-${suffix}\\.webp$`));
      expect((await icon.boundingBox())!.width).toBeGreaterThan(80);
      expect(await icon.evaluate(image => {
        const element = image as HTMLImageElement;
        if (element.naturalWidth === 0) return -1;
        const canvas = document.createElement("canvas");
        canvas.width = element.naturalWidth;
        canvas.height = element.naturalHeight;
        const context = canvas.getContext("2d")!;
        context.drawImage(element, 0, 0);
        return context.getImageData(0, 0, 1, 1).data[3];
      })).toBe(0);
    }
  }
});

test("povratak iz vežbe čuva otvoreni modul i pokazuje stvarno započetu lekciju", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await setup(page);
  await page.getByRole("button", { name: "A1, u toku" }).click();
  const unit = page.locator(".lm-unit-card").first();
  await expect(unit).toHaveClass(/lm-unit-current/);
  await unit.locator("> button").click();
  const lesson = unit.locator(".lm-sublesson-list button").first();
  await expect(lesson.locator(".lm-sublesson-status-icon")).toHaveAttribute("data-state", "ready");
  await expect(lesson.locator(".lm-sublesson-status-text")).toHaveText("Sledeća");
  await expect(lesson.locator(".lm-sublesson-go svg")).toBeVisible();
  await lesson.click();
  await expect(page.locator(".session-head button svg")).toBeVisible();
  await page.getByRole("button", { name: "Pauziraj sesiju" }).click();
  await expect(page.locator(".top-left .lm-header h1")).toHaveText("A1.1");
  await expect(unit).toHaveClass(/lm-unit-started/);
  await expect(unit.locator("> button")).toHaveAttribute("aria-expanded", "true");
  await expect(unit.locator(".lm-sublesson-list button").first().locator(".lm-sublesson-status-text")).toHaveText("U toku");
});

test("gramatika razlikuje nezapočeto, započeto i naučeno i pamti ih po nivou", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await setup(page);
  const enterGrammar = async (sublevel: "A1.1" | "A1.2") => {
    await page.getByRole("button", { name: "A1, u toku" }).click();
    if (sublevel === "A1.2") await page.getByRole("button", { name: /A1\.2 Drugi modul/ }).click();
    await page.getByRole("button", { name: `Otvori Gramatiku ${sublevel}` }).click();
  };
  await enterGrammar("A1.1");
  const module = page.locator(".gmshared-grid button").first();
  await expect(module.locator(".gmshared-status")).toHaveText("⌛");
  await module.click();
  const lesson = page.locator(".gmshared-list button").first();
  await expect(lesson).toContainText("Nezapočeto");
  await lesson.click();
  await page.locator(".gmexcel-header button").click();
  await expect(lesson).toContainText("U toku");
  await expect(lesson.locator(".gmshared-status")).toHaveText("🕜");
  await page.locator(".gmshared-top-back").click();
  await expect(module.locator(".gmshared-status")).toHaveText("🕜");

  await page.reload();
  await enterGrammar("A1.1");
  await expect(module.locator(".gmshared-status")).toHaveText("🕜");
  await module.click();
  await expect(lesson).toContainText("U toku");
  await lesson.click();
  while (await page.locator(".gmexcel-next").innerText() !== "Nazad na lekcije ✓") {
    await page.locator(".gmexcel-next").click();
  }
  await page.locator(".gmexcel-next").click();
  await page.getByRole("button", { name: "Da", exact: true }).click();
  await expect(lesson).toContainText("Naučeno");
  await expect(lesson.locator(".gmshared-status")).toHaveText("✅");

  await page.reload();
  await enterGrammar("A1.1");
  await module.click();
  await expect(lesson).toContainText("Naučeno");
  await expect(lesson.locator(".gmshared-status")).toHaveText("✅");

  await page.reload();
  await enterGrammar("A1.2");
  await expect(page.locator(".gmshared-grid button").first().locator(".gmshared-status")).toHaveText("⌛");
  await page.locator(".gmshared-grid button").first().click();
  await expect(page.locator(".gmshared-list button").first()).toContainText("Nezapočeto");
});

test("A2.1 označava prvu temu kao aktivnu bez završenih lekcija", async ({ page }) => {
  await setup(page);
  await page.getByRole("button", { name: "A2, dostupno" }).click();
  const first = page.locator(".lm-unit-card").first();
  await expect(first).toHaveClass(/lm-unit-current/);
  await expect(first.locator(".lm-unit-summary-meta")).toContainText("0/10");
});

test("naslov gramatike je centriran, broj modula je uklonjen, a nazad je u gornjem levom uglu", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 844 });
  await setup(page);
  await page.getByRole("button", { name: "A1, u toku" }).click();
  await page.getByRole("button", { name: "Otvori Gramatiku A1.1" }).click();
  const title = page.locator(".gmshared-top-title");
  const premium = page.locator(".top .dm-top-premium");
  const settings = page.locator(".top").getByRole("button", { name: "Podešavanja" });
  await expect(title).toHaveText("Gramatika A1.1");
  await expect(premium).toBeHidden();
  await expect(settings).toBeVisible();
  await expect(page.getByText("10 modula", { exact: false })).toHaveCount(0);
  const bounds = await page.locator(".top").evaluate(top => {
    const titleRect=top.querySelector(".gmshared-top-title")!.getBoundingClientRect();
    const topRect=top.getBoundingClientRect();
    const backRect=top.querySelector(".gmshared-top-back")!.getBoundingClientRect();
    const profile=top.querySelector(".dm-top-profile");
    return {titleCenter:titleRect.left+titleRect.width/2,headerCenter:topRect.left+topRect.width/2,backLeft:backRect.left,profileVisible:!!profile&&getComputedStyle(profile).display!=="none"};
  });
  expect(Math.abs(bounds.titleCenter-bounds.headerCenter)).toBeLessThan(1);
  expect(bounds.backLeft).toBeLessThan(20);
  expect(bounds.profileVisible).toBe(false);
  await page.locator(".gmshared-grid button").first().click();
  await expect(title).toContainText("Lične zamenice");
  await expect(premium).toBeHidden();
  await page.locator(".gmshared-list button").first().click();
  await expect(page.locator(".gmexcel-reader")).toBeVisible();
  await expect(premium).toBeHidden();
  await page.locator(".gmexcel-header button").click();
  await page.locator(".gmshared-top-back").click();
  await expect(title).toHaveText("Gramatika A1.1");

  for (const [level,base] of [["A1.2","A1"],["A2.1","A2"],["A2.2","A2"],["B1.1","B1"],["B1.2","B1"]] as const) {
    await page.locator(".gmshared-top-back").click();
    if (base !== "A1") {
      await page.locator(".lm-header button").click();
      await page.getByRole("button", {name:`${base}, dostupno`}).click();
    }
    if (level.endsWith(".2")) await page.locator(".lm-two-modules > button").nth(1).click();
    await page.getByRole("button", {name:`Otvori Gramatiku ${level}`}).click();
    await expect(title).toHaveText(`Gramatika ${level}`);
    await expect(premium).toBeHidden();
    await expect(settings).toBeVisible();
    await expect(page.getByText("10 modula",{exact:false})).toHaveCount(0);
    await expect(page.locator(".gmshared-top-back")).toBeVisible();
    await page.locator(".gmshared-grid button").first().click();
    await expect(premium).toBeHidden();
    await page.locator(".gmshared-list button").first().click();
    await expect(page.locator(".gmexcel-reader")).toBeVisible();
    await expect(premium).toBeHidden();
    await page.locator(".gmexcel-header button").click();
    await page.locator(".gmshared-top-back").click();
  }
  await page.locator(".gmshared-top-back").click();
  await page.locator(".lm-header button").click();
  await expect(premium).toBeVisible();
});

test("A1.1/A1.2 zaglavlje skriva odjavu, centrira nivo i drži podešavanja desno", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await setup(page);
  await page.getByRole("button", { name: "A1, u toku" }).click();
  for (const [index,title] of [[0,"A1.1"],[1,"A1.2"]] as const) {
    if (index === 1) await page.locator(".lm-two-modules > button").nth(index).click();
    await expect(page.locator(".top-left .lm-header h1")).toHaveText(title);
    await page.locator(".top-right").evaluate(top => {
      const logout=document.createElement("button");
      logout.type="button";logout.className="secondary";logout.textContent="Odjavi se";
      top.append(logout);
    });
    await expect(page.locator(".top-right").getByRole("button",{name:"Odjavi se"})).toBeHidden();
    const bounds=await page.locator(".top").evaluate(top=>{
      const rect=top.getBoundingClientRect();
      const heading=top.querySelector(".lm-header h1")!.getBoundingClientRect();
      const settings=top.querySelector(".dm-top-settings-circle")!.getBoundingClientRect();
      return {centerDelta:Math.abs((heading.left+heading.width/2)-(rect.left+rect.width/2)),rightGap:rect.right-settings.right};
    });
    expect(bounds.centerDelta).toBeLessThan(1);
    expect(bounds.rightGap).toBeLessThanOrEqual(12);
  }
});

test("A2, B1 i B2 podnivoi koriste isto zaglavlje kao A1", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await setup(page);
  for (const [level,label] of [["A2","dostupno"],["B1","dostupno"],["B2","dostupno"]] as const) {
    for (const sublevel of [`${level}.1`,`${level}.2`]) {
      await page.goto("/");
      await page.getByRole("button",{name:`${level}, ${label}`}).click();
      if (sublevel.endsWith(".2")) await page.locator(".lm-two-modules > button").nth(1).click();
      const heading=page.locator(".top-left .lm-header h1");
      await expect(heading).toHaveText(sublevel);
      await page.locator(".top-right").evaluate(top=>{
        const logout=document.createElement("button");
        logout.type="button";logout.className="secondary";logout.textContent="Odjavi se";
        top.append(logout);
      });
      await expect(page.locator(".top-right").getByRole("button",{name:"Odjavi se"})).toBeHidden();
      const bounds=await page.locator(".top").evaluate(top=>{
        const rect=top.getBoundingClientRect();
        const title=top.querySelector(".lm-header h1")!.getBoundingClientRect();
        const settings=top.querySelector(".dm-top-settings-circle")!.getBoundingClientRect();
        return {centerDelta:Math.abs(title.left+title.width/2-(rect.left+rect.width/2)),rightGap:rect.right-settings.right};
      });
      expect(bounds.centerDelta).toBeLessThan(1);
      expect(bounds.rightGap).toBeLessThanOrEqual(12);
    }
  }
});

test("gramatika skriva odjavu i postavlja podešavanja skroz desno", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await setup(page);
  await page.getByRole("button", { name: "A1, u toku" }).click();
  await page.getByRole("button", { name: "Otvori Gramatiku A1.1" }).click();
  await page.locator(".top-right").evaluate(top => {
    const logout=document.createElement("button");
    logout.type="button";
    logout.className="secondary";
    logout.textContent="Odjavi se";
    top.append(logout);
  });
  await expect(page.locator(".top-right").getByRole("button",{name:"Odjavi se"})).toBeHidden();
  const alignment=await page.locator(".top").evaluate(top=>{
    const rect=top.getBoundingClientRect();
    const settings=top.querySelector(".dm-top-settings-circle")!.getBoundingClientRect();
    return {rightGap:rect.right-settings.right,settingsVisible:getComputedStyle(top.querySelector(".dm-top-settings-circle")!).display!=="none"};
  });
  expect(alignment.settingsVisible).toBe(true);
  expect(alignment.rightGap).toBeLessThanOrEqual(12);
});

for (const width of [320, 390]) {
  test(`nastavnik i jezičke stranice skrivaju odjavu na širini ${width}px`, async ({ page }) => {
    test.setTimeout(60000);
    await page.setViewportSize({ width, height: 844 });
    await setup(page);
    const nav = page.locator(".dm-bottom-nav");
    for (const [label, selector] of [
      ["Moj nastavnik", ".dm-mnt"],
      ["Reči", ".dm-vocab"],
      ["Govor", ".dm-speak"],
      ["Slušanje", ".dm-listening"],
      ["German in Germany", ".dm-germany"],
    ] as const) {
      if (["Govor", "Slušanje", "German in Germany"].includes(label)) {
        await nav.getByRole("button", { name: "Učenje" }).click();
      }
      await nav.getByRole("button", { name: label, exact: true }).click();
      await expect(page.locator(selector).first()).toBeVisible();
      const topRight = page.locator(".top-right");
      await topRight.evaluate(top => {
        if (!top.querySelector(".secondary")) {
          const logout = document.createElement("button");
          logout.type = "button";
          logout.className = "secondary";
          logout.textContent = "Odjavi se";
          top.append(logout);
        }
      });
      await expect(topRight.locator(".secondary")).toBeHidden();
      const settings = topRight.getByRole("button", { name: "Podešavanja" });
      await expect(settings).toBeVisible();
      const rightGap = await page.locator(".top").evaluate(top =>
        top.getBoundingClientRect().right - top.querySelector(".dm-top-settings-circle")!.getBoundingClientRect().right
      );
      expect(rightGap).toBeLessThanOrEqual(12);
    }
    await page.locator(".top-right").getByRole("button", { name: "Podešavanja" }).click();
    await expect(page.locator(".dm-profile-new")).toBeVisible();
  });
}

test("strelice u svim sekcijama koriste neon-plavu boju", async ({ page }) => {
  await setup(page);
  const colors=await page.evaluate(() => {
    const cases=[
      {className:"lm-module-arrow",parents:["lm-page"]},
      {className:"lm-level-arrow",parents:["lm-page"]},
      {className:"lm-unit-arrow",parents:["lm-page"]},
      {className:"lm-sublesson-go",parents:["lm-page","lm-sublesson-list","button"]},
      {className:"gmshared-arrow",parents:["gmshared","gmshared-grid","gmshared-card"]},
      {className:"gm11-arrow",parents:[]},
      {className:"lm-grammar-arrow",parents:["lm-page","button","dm-grammar-card-v3"]},
      {className:"dm-vocab-category-arrow",parents:["shell","dm-vocab","dm-vocab-category"]},
      {className:"dm-listening-topic-arrow",parents:["shell","dm-listening","dm-listening-topic"]},
      {className:"dm-speak-topic-arrow",parents:["shell","dm-speak","dm-speak-topic"]},
      {className:"dm-grammar-topic-arrow",parents:["shell","dm-grammar","dm-grammar-topic"]},
      {className:"dm-germany-topic-arrow",parents:["shell","dm-germany","dm-germany-topic"]},
    ];
    return cases.map(({className,parents})=>{
      const wrapper=document.createElement("span");
      wrapper.className=className;
      const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
      wrapper.append(svg);
      let mount:HTMLElement=wrapper;
      for (const parentClass of [...parents].reverse()) {
        const parent=document.createElement("div");
        parent.className=parentClass;
        parent.append(mount);
        mount=parent;
      }
      document.body.append(mount);
      const result={className,color:getComputedStyle(wrapper).color,stroke:getComputedStyle(svg).stroke,glow:getComputedStyle(svg).filter};
      mount.remove();
      return result;
    });
  });
  for (const arrow of colors) {
    expect(arrow.color,arrow.className).toBe("rgb(120, 234, 255)");
    expect(arrow.stroke,arrow.className).toBe("rgb(120, 234, 255)");
    expect(arrow.glow,arrow.className).toContain("drop-shadow");
  }
  const chevrons=await page.evaluate(()=>{
    const parent=document.createElement("div");
    parent.className="dm-map-basics-stop";
    const chevron=document.createElement("span");
    chevron.className="dm-basics-chevron";
    parent.append(chevron);
    document.body.append(parent);
    const basicsColor=getComputedStyle(chevron,"::after").borderRightColor;
    parent.remove();
    const grammar=document.createElement("div");
    grammar.className="dm-grammar";
    const topic=document.createElement("button");
    topic.className="dm-grammar-topic";
    const summary=document.createElement("summary");
    const grammarChevron=document.createElement("span");
    grammarChevron.className="dm-grammar-chevron";
    summary.append(grammarChevron);
    topic.append(summary);
    grammar.append(topic);
    document.body.append(grammar);
    const grammarColor=getComputedStyle(grammarChevron,"::after").borderRightColor;
    grammar.remove();
    return {basicsColor,grammarColor};
  });
  expect(chevrons.basicsColor).toBe("rgb(120, 234, 255)");
  expect(chevrons.grammarColor).toBe("rgb(120, 234, 255)");
});

test("neuspešno čuvanje gramatičkog napretka prikazuje upozorenje", async ({ page }) => {
  await setup(page);
  await page.getByRole("button", { name: "A1, u toku" }).click();
  await page.getByRole("button", { name: "Otvori Gramatiku A1.1" }).click();
  await page.locator(".gmshared-grid button").first().click();
  await page.evaluate(() => {
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = function(key, value) {
      if (key.startsWith("deutschme-grammar-started-")) throw new Error("storage unavailable");
      return original.call(this, key, value);
    };
  });
  await page.locator(".gmshared-list button").first().click();
  await expect(page.getByRole("alert")).toContainText("nije moguće sačuvati");
  await page.locator(".gmexcel-header button").click();
  await expect(page.locator(".gmshared-list button").first()).toContainText("U toku");
});

for (const width of [320, 390, 768]) {
  test(`boxovi gramatike prate visine Učenja na širini ${width}px`, async ({ page }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width, height: 900 });
    await setup(page);
    let wrappedTitleFound = false;
    for (const level of ["A1.1", "A1.2", "A2.1", "A2.2", "B1.1", "B1.2"]) {
      await page.goto("/");
      const base = level.slice(0, 2);
      await page.getByRole("button", { name: `${base}, ${base === "A1" ? "u toku" : "dostupno"}` }).click();
      if (level.endsWith(".2")) await page.locator(".lm-two-modules > button").nth(1).click();
      await page.getByRole("button", { name: `Otvori Gramatiku ${level}` }).click();

      const checkRows = async (selector: string) => {
        const rows = await page.locator(selector).evaluateAll(elements => elements.map(element => {
          const box = element.getBoundingClientRect();
          const title = element.querySelector("strong")!;
          const subtitle = element.querySelector("small")!;
          const icon = element.querySelector(".gmshared-status")!;
          const arrow = element.querySelector(".gmshared-arrow")!;
          const titleBox = title.getBoundingClientRect();
          const subtitleBox = subtitle.getBoundingClientRect();
          return {
            height: box.height,
            wrapped: titleBox.height > parseFloat(getComputedStyle(title).lineHeight) + 1,
            contained: titleBox.top >= box.top && subtitleBox.bottom <= box.bottom &&
              titleBox.left >= icon.getBoundingClientRect().right - 1 &&
              titleBox.right <= arrow.getBoundingClientRect().left + 1 &&
              title.scrollWidth <= title.clientWidth + 1,
          };
        }));
        expect(rows.length).toBeGreaterThan(0);
        const singleLine = rows.filter(row => !row.wrapped);
        expect(singleLine.length, level).toBeGreaterThan(0);
        for (const row of rows) {
          expect(row.contained, level).toBe(true);
          if (row.wrapped) wrappedTitleFound = true;
        }
      };

      await checkRows(".gmshared-grid button");
      const longestModule = await page.locator(".gmshared-grid button").evaluateAll(elements =>
        elements.reduce((longest, element, index) =>
          element.querySelector("strong")!.textContent!.length > elements[longest].querySelector("strong")!.textContent!.length ? index : longest, 0));
      await page.locator(".gmshared-grid button").nth(longestModule).click();
      await checkRows(".gmshared-list button");
    }
    if (width === 320) expect(wrappedTitleFound).toBe(true);
  });
}
