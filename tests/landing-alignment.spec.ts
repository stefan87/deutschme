import { expect, test, type Page } from "@playwright/test";

const pages = [
  { name: "Vokabular", root: ".dm-vocab", hero: ".dm-vocab-integrated-hero", image: ".dm-vocab-integrated-hero > img", title: ".dm-vocab-hero-copy h2", progress: ".dm-vocab-progress-premium", heading: ".dm-vocab-category-heading", grid: ".dm-vocab-categories", card: ".dm-vocab-category", arrow: ".dm-vocab-category-arrow", more: ".dm-vocab-all-categories-row" },
  { name: "Govor", root: ".dm-speak", hero: ".dm-speak-banner", image: ".dm-speak-banner-image", title: ".dm-speak-banner-copy h2", progress: ".dm-speaking-progress-card", heading: ".dm-speak-section-head", grid: ".dm-speak-topics", card: ".dm-speak-topic", arrow: ".dm-speak-topic-arrow", more: null },
  { name: "Slušanje", root: ".dm-listening", hero: ".dm-listening-banner", image: ".dm-listening-banner-image", title: ".dm-listening-banner-copy h2", progress: ".dm-listening-progress-card", heading: ".dm-listening-heading", grid: ".dm-listening-topics", card: ".dm-listening-topic", arrow: ".dm-listening-topic-arrow", more: ".dm-category-more-row" },
  { name: "German in Germany", root: ".dm-germany", hero: ".dm-germany-banner", image: ".dm-germany-banner-image", title: ".dm-germany-banner-copy h2", progress: ".dm-germany-progress-card", heading: ".dm-germany-section-title", grid: ".dm-germany-topics", card: ".dm-germany-topic", arrow: ".dm-germany-topic-arrow", more: ".dm-category-more-row" },
] as const;

async function prepare(page: Page, language: "sr" | "hr" = "sr") {
  await page.addInitScript(uiLanguage => localStorage.setItem("deutschme:v1", JSON.stringify({
    profile: { name: "Test", language: uiLanguage, native: "sr", start: "A1.1", goal: 10, theme: "dark" },
    xp: 0, results: {}, awards: {}, days: {}, activity: "", cards: {}, cursor: null,
  })), language);
  await page.goto("/");
}

async function navigate(page: Page, name: typeof pages[number]["name"]) {
  const bottom = page.locator(".dm-bottom-nav");
  if (await bottom.isVisible()) {
    if (name === "Vokabular") await bottom.getByRole("button", { name: "Reči" }).click();
    else {
      await bottom.getByRole("button", { name: "Učenje" }).click();
      await bottom.getByRole("button", { name, exact: true }).click();
    }
  } else {
    const menu = page.getByRole("button", { name: "Meni" });
    if (await menu.isVisible()) await menu.click();
    await page.locator(".sidebar").getByRole("button", { name, exact: true }).click();
  }
  await page.evaluate(() => window.scrollTo(0, 0));
}

for (const width of [320, 390, 600, 700, 1024, 1440]) {
  test(`landing pages align with Vocabulary at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await prepare(page);
    let reference: Record<string, number[]> | undefined;
    for (const item of pages) {
      await navigate(page, item.name);
      await expect(page.locator(item.root)).toBeVisible();
      const rects = await page.evaluate((selectors) => {
        return Object.fromEntries(Object.entries(selectors)
          .filter(([key, value]) => key !== "name" && key !== "root" && value)
          .map(([key, value]) => {
            const element = document.querySelector(value as string);
            if (!element) throw new Error(`Missing ${key}`);
            const r = element.getBoundingClientRect();
            return [key, [r.x, r.y + window.scrollY, r.width, r.height]];
          }));
      }, item);
      expect(rects.hero[3], `${item.name}: compact hero height`).toBeCloseTo(
        width <= 600 ? 192 : Math.max(272, Math.min(width * 0.30 - 8, 412)), 1
      );
      expect(rects.image[3], `${item.name}: compact image height`).toBe(width <= 600 ? 135 : 170);
      expect(rects.image[1] - rects.hero[1], `${item.name}: raised image`).toBe(width <= 600 ? 48 : 59);
      expect(rects.image[1], `${item.name}: image inside banner`).toBeGreaterThanOrEqual(rects.hero[1]);
      expect(rects.image[1] + rects.image[3], `${item.name}: image inside banner`).toBeLessThanOrEqual(rects.hero[1] + rects.hero[3]);
      expect(rects.title[1] + rects.title[3], `${item.name}: title inside banner`).toBeLessThanOrEqual(rects.hero[1] + rects.hero[3]);
      expect(rects.image[1] + rects.image[3], `${item.name}: image above progress`).toBeLessThanOrEqual(rects.progress[1]);
      expect(rects.hero[1] + rects.hero[3], `${item.name}: banner above progress`).toBeLessThanOrEqual(rects.progress[1]);
      expect(rects.progress[1] + rects.progress[3], `${item.name}: progress above heading`).toBeLessThanOrEqual(rects.heading[1]);
      if (!reference) {
        reference = rects;
        continue;
      }
      for (const key of ["hero", "image", "progress", "heading", "grid", "card", "arrow", ...(item.more ? ["more"] : [])]) {
        for (let i = 0; i < 4; i++) {
          expect(Math.abs(rects[key][i] - reference[key][i]), `${item.name}: ${key}[${i}]`).toBeLessThan(1);
        }
      }
      for (const i of [0, 1]) {
        expect(Math.abs(rects.title[i] - reference.title[i]), `${item.name}: hero title[${i}]`).toBeLessThan(1);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    }
  });
}

test("listening rabbit is visually as tall as the other banner artwork", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await prepare(page);
  const heights: number[] = [];
  for (const item of [pages[2], pages[3]]) {
    await navigate(page, item.name);
    const height = await page.locator(item.image).evaluate(async (element: HTMLImageElement) => {
      await element.decode();
      const canvas = document.createElement("canvas");
      canvas.width = element.naturalWidth;
      canvas.height = element.naturalHeight;
      const context = canvas.getContext("2d")!;
      context.drawImage(element, 0, 0);
      const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
      let top = canvas.height, bottom = -1;
      for (let y = 0; y < canvas.height; y++) {
        for (let x = 0; x < canvas.width; x++) {
          if (pixels[(y * canvas.width + x) * 4 + 3] > 20) {
            top = Math.min(top, y);
            bottom = Math.max(bottom, y);
          }
        }
      }
      const scale = Math.min(element.clientWidth / canvas.width, element.clientHeight / canvas.height);
      return (bottom - top + 1) * scale;
    });
    heights.push(height);
  }
  expect(heights[0] / heights[1]).toBeGreaterThan(0.9);
  expect(heights[0] / heights[1]).toBeLessThan(1.1);
});

test("profilna slika je kružna na svim vežbačkim sekcijama", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await prepare(page);
  const profileImage = page.locator(".dm-top-profile > img");
  for (const section of ["Slušanje", "Govor", "German in Germany"] as const) {
    await navigate(page, section);
    await expect(profileImage).toBeVisible();
    await expect(profileImage).toHaveCSS("border-radius", "50%");
    await expect(profileImage).toHaveCSS("clip-path", "circle(50%)");
  }
});

test("listening example and category expansion remain usable", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await prepare(page);
  await navigate(page, "Slušanje");
  const grid = page.locator(".dm-listening-topics");
  const initialTop = (await grid.boundingBox())!.y;
  await page.getByRole("button", { name: "Brzi primer" }).click();
  const example = page.locator(".dm-listening-example");
  await expect(example).toBeVisible();
  const exampleBox = (await example.boundingBox())!;
  const gridBox = (await grid.boundingBox())!;
  expect(gridBox.y).toBeGreaterThan(initialTop);
  expect(gridBox.y).toBeGreaterThanOrEqual(exampleBox.y + exampleBox.height);
  await page.getByRole("button", { name: "Sakrij primer" }).click();
  await expect(example).toBeHidden();
  await page.getByRole("button", { name: "Sve kategorije" }).click();
  expect(await grid.locator("button").count()).toBeGreaterThan(6);
  await page.getByRole("button", { name: "Manje" }).click();
  await expect(grid.locator("button")).toHaveCount(6);
});

test("Croatian listening title and centered listening-style quick-example player", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await prepare(page, "hr");
  await navigate(page, "Slušanje");
  await expect(page.locator(".dm-listening-banner-copy h2")).toHaveText("Vježbaj slušanje njemačkog");
  await page.getByRole("button", { name: "Brzi primjer" }).click();

  const example = page.locator(".dm-listening-example");
  await expect(example.getByText("Poslušaj primjer", { exact: true })).toBeVisible();
  await expect(example.getByText("Poslušaj njemački", { exact: true })).toBeHidden();
  const playerButton = example.locator(".dm-listening-quick-player .dm-neon-play");
  await expect(playerButton).toBeVisible();
  const playerBounds = await playerButton.boundingBox();
  const exampleBounds = await example.boundingBox();
  expect(playerBounds!.height).toBe(76);
  expect(Math.abs(playerBounds!.x + playerBounds!.width / 2 - (exampleBounds!.x + exampleBounds!.width / 2))).toBeLessThan(1);
  await expect(playerButton).toHaveCSS("border-top-width", "5px");
  await expect(playerButton).toHaveCSS("background-image", /radial-gradient/);
  const playIcon = await playerButton.evaluate(element => {
    const style = getComputedStyle(element, "::after");
    return { display: style.display, content: style.content, border: style.borderLeftWidth };
  });
  expect(playIcon).toEqual({ display: "block", content: '""', border: "18px" });
  const transcript = example.locator(".dm-quick-audio-transcript");
  const transcriptBounds = await transcript.boundingBox();
  expect(transcriptBounds!.y).toBeGreaterThanOrEqual(playerBounds!.y + playerBounds!.height);
  await expect(transcript).toHaveCSS("text-align", "center");
  await expect(example.getByRole("button", { name: "Sljedeći primjer" })).toHaveCSS("height", "38px");
});

test("category buttons open their original exercises", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await prepare(page);
  await navigate(page, "Govor");
  await page.locator(".dm-speak-topic").first().click();
  await expect(page.locator(".dm-speaking-fullscreen")).toBeVisible();
  await page.getByRole("button", { name: "Nazad na situacije" }).click();
  await navigate(page, "German in Germany");
  await page.getByRole("button", { name: "Sve kategorije" }).click();
  await expect(page.locator(".dm-germany-topic")).toHaveCount(20);
  await page.locator(".dm-germany-topic").first().click();
  await expect(page.locator(".session")).toBeVisible();
});
