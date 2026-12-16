import { expect, test, type Page } from "@playwright/test";

const study = {
  profile: { name: "Test", language: "sr", native: "sr", start: "A1.1", goal: 10, theme: "dark" },
  xp: 0,
  results: {},
  awards: {},
  days: {},
  activity: "",
  cards: {},
  cursor: null,
};

async function openPracticeSection(page: Page, label: string, selector: string) {
  await page.locator(".dm-bottom-nav").getByRole("button", { name: "Učenje" }).click();
  await page.locator(".dm-bottom-popover").getByRole("button", { name: label, exact: true }).click();
  await expect(page.locator(selector)).toBeVisible();
}

test("Listening, German in Germany i Speaking imaju 20+ kategorija bez oznaka nivoa na karticama", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(state => localStorage.setItem("deutschme:v1", JSON.stringify(state)), study);
  await page.goto("/");

  const sections = [
    { menu: "Slušanje", root: ".dm-listening", topics: ".dm-listening-topic" },
    { menu: "German in Germany", root: ".dm-germany", topics: ".dm-germany-topic" },
    { menu: "Govor", root: ".dm-speak", topics: ".dm-speak-topic" },
  ];
  let sharedArrowStyle: string[] | undefined;
  let sharedCategoryStyle: { borderColor: string; backgroundImage: string; boxShadow: string } | undefined;
  for (const section of sections) {
    await openPracticeSection(page, section.menu, section.root);
    await page.locator(section.root).getByRole("button", { name: /Sve kategorije/ }).click();
    const topics = page.locator(section.topics);
    await expect(topics).toHaveCount(section.menu === "Slušanje" ? 30 : 20);
    const arrowStyle = await page.locator(`${section.topics} > [class$="-topic-arrow"]`).first().evaluate(element => {
      const style = getComputedStyle(element);
      return [style.width, style.height, style.borderRadius, style.borderTopColor, style.backgroundImage, style.color];
    });
    if (sharedArrowStyle) expect(arrowStyle).toEqual(sharedArrowStyle);
    else sharedArrowStyle = arrowStyle;
    const labels = await topics.allTextContents();
    expect(labels.every(label => !/\b[AB][12]\.[12]\b/u.test(label))).toBe(true);
    if (section.menu !== "Slušanje") await expect(topics.locator(".dm-practice-count")).toHaveCount(0);
    const categoryStyles = await topics.evaluateAll(cards => cards.map(card => {
      const style = getComputedStyle(card);
      return {
        borderColor: style.borderTopColor,
        backgroundImage: style.backgroundImage,
        boxShadow: style.boxShadow,
      };
    }));
    for (const style of categoryStyles) {
      expect(style.borderColor).toBe("rgb(57, 135, 187)");
      expect(style.backgroundImage).toContain("rgba(255, 255, 255, 0.075)");
      expect(style.backgroundImage).toContain("rgba(35, 99, 172, 0.26)");
      expect(style.backgroundImage).toContain("rgb(43, 60, 87)");
      expect(style.backgroundImage).toContain("rgb(14, 37, 71)");
      expect(style.boxShadow).toContain("rgba(0, 0, 0, 0.48)");
      if (sharedCategoryStyle) expect(style).toEqual(sharedCategoryStyle);
      else sharedCategoryStyle = style;
    }
    const levels = await topics.evaluateAll(cards => cards.map(card =>
      card.getAttribute("data-cefr-level"),
    ));
    for (const level of levels) {
      expect(level).toBeTruthy();
    }
    const expectedLevels = ["a1", "a2", "b1", "b2"];
    for (const level of expectedLevels) {
      expect(levels.some(item => item === level), `${section.menu} has ${level} categories`).toBe(true);
    }
  }
});

test("vocabulary category cards use the A2 module palette", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(state => localStorage.setItem("deutschme:v1", JSON.stringify(state)), study);
  await page.goto("/");
  await page.locator(".dm-bottom-nav").getByRole("button", { name: "Reči" }).click();
  const category = page.locator(".dm-vocab-category").first();
  await expect(category).toBeVisible();
  const style = await category.evaluate(element => {
    const computed = getComputedStyle(element);
    return {
      borderColor: computed.borderTopColor,
      backgroundImage: computed.backgroundImage,
      boxShadow: computed.boxShadow,
    };
  });
  expect(style.borderColor).toBe("rgb(57, 135, 187)");
  expect(style.backgroundImage).toContain("rgba(255, 255, 255, 0.075)");
  expect(style.backgroundImage).toContain("rgba(35, 99, 172, 0.26)");
  expect(style.backgroundImage).toContain("rgb(43, 60, 87)");
  expect(style.backgroundImage).toContain("rgb(14, 37, 71)");
  expect(style.boxShadow).toContain("rgba(0, 0, 0, 0.48)");
});

for (const width of [320, 390, 600]) {
  for (const language of ["sr", "de"] as const) {
    test(`nazivi svih kategorija ostaju unutar kartica na ${width}px (${language})`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.addInitScript(state => localStorage.setItem("deutschme:v1", JSON.stringify(state)), {
        ...study,
        profile: { ...study.profile, language },
      });
      await page.goto("/");
      for (const section of [
        { menu: language === "sr" ? "Slušanje" : "Hören", root: ".dm-listening", topics: ".dm-listening-topic" },
        { menu: "German in Germany", root: ".dm-germany", topics: ".dm-germany-topic" },
        { menu: language === "sr" ? "Govor" : "Sprechen", root: ".dm-speak", topics: ".dm-speak-topic" },
      ]) {
        await page.locator(".dm-bottom-nav").getByRole("button", { name: language === "sr" ? "Učenje" : "Lernen" }).click();
        await page.locator(".dm-bottom-popover").getByRole("button", { name: section.menu, exact: true }).click();
        await page.locator(section.root).getByRole("button", { name: language === "sr" ? "Sve kategorije" : "Alle Kategorien" }).click();
        const problems = await page.locator(section.topics).evaluateAll(cards => cards.flatMap(card => {
          const title = card.querySelector("strong");
          const icon = card.querySelector("img");
          const count = card.querySelector(".dm-practice-count");
          if (!title || !icon) return ["Missing category content"];
          const box = card.getBoundingClientRect();
          const text = title.getBoundingClientRect();
          const image = icon.getBoundingClientRect();
          const details = count?.getBoundingClientRect();
          const countVisible = count && getComputedStyle(count).display !== "none";
          const outside = text.left < box.left - 0.5 || text.right > box.right + 0.5 ||
            text.top < box.top - 0.5 || text.bottom > box.bottom + 0.5 ||
            image.left < box.left - 0.5 || image.right > box.right + 0.5 ||
            image.top < box.top - 0.5 || image.bottom > box.bottom + 0.5 ||
            image.bottom > text.top + 0.5 || title.scrollHeight > title.clientHeight + 1 ||
            Boolean(countVisible && details && (details.bottom > box.bottom + 0.5 || text.bottom > details.top + 0.5));
          return outside ? [`${title.textContent}: card=${box.top.toFixed(1)}..${box.bottom.toFixed(1)}, image=${image.top.toFixed(1)}..${image.bottom.toFixed(1)}, title=${text.top.toFixed(1)}..${text.bottom.toFixed(1)}, scroll=${title.scrollHeight}/${title.clientHeight}`] : [];
        }));
        expect(problems, `${section.menu}: ${problems.join("; ")}`).toEqual([]);
        const sizes = await page.locator(`${section.topics} img`).evaluateAll(images => images.map(image => image.getBoundingClientRect().height));
        expect(Math.max(...sizes)).toBeGreaterThan(Math.min(width * 0.12, 60));
      }
      await page.locator(".dm-bottom-nav").getByRole("button", { name: language === "sr" ? "Reči" : "Wörter" }).click();
      await page.locator(".dm-vocab").getByRole("button", { name: language === "sr" ? "Sve kategorije" : "Alle Kategorien" }).click();
      const vocabularyProblems = await page.locator(".dm-vocab-category").evaluateAll(cards => cards.flatMap(card => {
        const title = card.querySelector("strong");
        const icon = card.querySelector("img");
        if (!title || !icon) return ["Missing category content"];
        const box = card.getBoundingClientRect();
        const text = title.getBoundingClientRect();
        const image = icon.getBoundingClientRect();
        return text.left < box.left - 0.5 || text.right > box.right + 0.5 ||
          text.top < box.top - 0.5 || text.bottom > box.bottom + 0.5 ||
          image.left < box.left - 0.5 || image.right > box.right + 0.5 ||
          image.top < box.top - 0.5 || image.bottom > box.bottom + 0.5 ||
          image.bottom > text.top + 0.5 || title.scrollHeight > title.clientHeight + 1
          ? [title.textContent || ""] : [];
      }));
      expect(vocabularyProblems).toEqual([]);
      const vocabularySizes = await page.locator(".dm-vocab-category img").evaluateAll(images => images.map(image => image.getBoundingClientRect().height));
      expect(Math.max(...vocabularySizes)).toBeGreaterThan(Math.min(width * 0.12, 60));
    });
  }
}

test("ikonice odgovaraju imenima tema i iste su u sve tri sekcije", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(state => localStorage.setItem("deutschme:v1", JSON.stringify(state)), study);
  await page.goto("/");

  const scenarios = [
    ["Ausländerbehörde", "dm-germany-s0-auslaenderbehoerde.webp"],
    ["Termin kod lekara", "dm-germany-s1-lekar.webp"],
    ["Razgovor sa poslodavcem", "dm-germany-s2-poslodavac.webp"],
    ["Razgovor sa kolegama", "dm-germany-s3-kolege.webp"],
    ["Supermarket", "dm-germany-s4-supermarket.webp"],
    ["Iznajmljivanje stana", "dm-germany-s5-stan.webp"],
    ["Razgovor sa nastavnikom", "dm-germany-s6-skola.webp"],
    ["Pozivanje institucije", "dm-germany-s7-institucija.webp"],
    ["Telefonski razgovor", "dm-germany-s8-telefon.webp"],
    ["Razgovor u banci", "dm-germany-s9-banka.webp"],
    ["Upoznavanje", "dm-speaking-predstavljanje.webp"],
    ["Naručivanje kafe", "dm-speaking-u-kaficu.webp"],
    ["Traženje adrese", "dm-speaking-snalazenje.webp"],
    ["Javni prevoz", "dm-germany-s13-prevoz.webp"],
    ["Promena plana putovanja", "dm-icon-travel.webp"],
    ["Popravka u iznajmljenom stanu", "dm-icon-house.webp"],
    ["Razgovor za posao", "dm-icon-work.webp"],
    ["Prijava štete osiguranju", "dm-icon-money.webp"],
    ["Priznavanje stručne kvalifikacije", "dm-icon-school.webp"],
    ["Učešće u lokalnom klimatskom planu", "dm-icon-nature.webp"],
  ] as const;
  for (const section of [
    { menu: "Slušanje", root: ".dm-listening", topics: ".dm-listening-topic" },
    { menu: "German in Germany", root: ".dm-germany", topics: ".dm-germany-topic" },
    { menu: "Govor", root: ".dm-speak", topics: ".dm-speak-topic" },
  ]) {
    await openPracticeSection(page, section.menu, section.root);
    await page.locator(section.root).getByRole("button", { name: /Sve kategorije/ }).click();
    const topics = page.locator(section.topics);
    for (const [title, icon] of scenarios) {
      const card = topics.filter({ has: page.locator("strong", { hasText: title }) });
      await expect(card).toHaveCount(1);
      await expect(card.locator("img")).toHaveAttribute("src", new RegExp(`${icon.replace(".", "\\.")}$`));
    }
    const images = await topics.locator("img").evaluateAll(async elements => {
      return Promise.all(elements.map(async element => {
        const image = element as HTMLImageElement;
        image.loading = "eager";
        await image.decode();
        return image.naturalWidth;
      }));
    });
    expect(images).toHaveLength(section.menu === "Slušanje" ? 30 : 20);
    expect(images.every(width => width > 0)).toBe(true);
  }
});

test("vokabular strelice ostaju na istoj visini kada se otkrije prevod", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(state => localStorage.setItem("deutschme:v1", JSON.stringify(state)), study);
  await page.goto("/");
  await page.locator(".dm-bottom-nav").getByRole("button", { name: "Reči" }).click();
  await expect(page.locator(".dm-vocab-categories")).toBeVisible();
  await page.locator(".dm-vocab-category").first().click();

  const previous = page.locator(".dm-vocab-card-prev");
  const next = page.locator(".dm-vocab-card-next");
  const before = await Promise.all([previous.boundingBox(), next.boundingBox()]);
  await page.getByRole("button", { name: "Okreni karticu" }).click();
  await expect(page.locator(".dm-vocab-study .reveal")).toBeVisible();
  const after = await Promise.all([previous.boundingBox(), next.boundingBox()]);
  expect(after[0]?.y).toBeCloseTo(before[0]?.y ?? -100, 0);
  expect(after[1]?.y).toBeCloseTo(before[1]?.y ?? -100, 0);
  expect(after[0]?.x).toBeCloseTo(6, 0);
  expect(after[1]?.x).toBeCloseTo(390 - 50, 0);
  await page.setViewportSize({ width: 1024, height: 844 });
  const wide = await Promise.all([previous.boundingBox(), next.boundingBox()]);
  expect(wide[0]?.x).toBeCloseTo((1024 - 620) / 2 + 6, 0);
  expect(wide[1]?.x).toBeCloseTo((1024 + 620) / 2 - 50, 0);
});
