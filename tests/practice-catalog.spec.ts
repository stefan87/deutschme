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

test("Listening, German in Germany i Speaking imaju 20+ kategorija pokrivenih od A1.1 do B2.2", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(state => localStorage.setItem("deutschme:v1", JSON.stringify(state)), study);
  await page.goto("/");

  const sections = [
    { menu: "Slušanje", root: ".dm-listening", topics: ".dm-listening-topic" },
    { menu: "German in Germany", root: ".dm-germany", topics: ".dm-germany-topic" },
    { menu: "Govor", root: ".dm-speak", topics: ".dm-speak-topic" },
  ];
  let sharedArrowStyle: string[] | undefined;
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
    const levels = await page.locator(`${section.topics} .dm-practice-level`).allTextContents();
    for (const level of ["A1.1", "A1.2", "A2.1", "A2.2", "B1.1", "B1.2", "B2.1", "B2.2"]) {
      expect(levels.some(text => text.includes(level)), `${section.menu} includes ${level}`).toBe(true);
    }
  }
});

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
