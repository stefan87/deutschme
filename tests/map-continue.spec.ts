import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

test("početne slike se učitavaju uz mali prenos podataka", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("deutschme:v1", JSON.stringify({
    profile: { name: "Test", language: "sr", native: "sr", start: "A1.1", goal: 10, theme: "dark" },
    xp: 0, results: {}, awards: {}, days: {}, activity: "", cards: {}, cursor: null,
  })));
  await page.goto("/");
  const images = page.locator(".lm-map-banner img, .lm-level-icon-img, .dm-bottom-nav img");
  await expect(images).not.toHaveCount(0);
  await images.evaluateAll(async elements => {
    await Promise.all(elements.map(element => (element as HTMLImageElement).decode()));
  });
  const bytes = await page.evaluate(() => performance.getEntriesByType("resource")
    .filter((entry): entry is PerformanceResourceTiming =>
      entry instanceof PerformanceResourceTiming && entry.initiatorType === "img" && new URL(entry.name).origin === location.origin)
    .reduce((sum, entry) => sum + entry.encodedBodySize, 0));
  expect(bytes).toBeGreaterThan(0);
  expect(bytes).toBeLessThan(1_000_000);
});

test("stranice sa vežbama učitavaju se tek kada se otvore", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("deutschme:v1", JSON.stringify({
    profile: { name: "Test", language: "sr", native: "sr", start: "A1.1", goal: 10, theme: "dark" },
    xp: 0, results: {}, awards: {}, days: {}, activity: "", cards: {}, cursor: null,
  })));
  const requests: string[] = [];
  page.on("request", request => requests.push(request.url()));
  await page.goto("/");
  await expect(page.locator(".lm-levels")).toBeVisible();
  expect(requests.some(url => url.includes("/features/Vocabulary.tsx"))).toBe(false);
  await Promise.all([
    page.waitForRequest(request => request.url().includes("/features/Vocabulary.tsx")),
    page.locator(".dm-bottom-nav").getByRole("button", { name: "Reči" }).click(),
  ]);
  await expect(page.locator(".dm-vocab")).toBeVisible();
});

for (const [width, maxBannerHeight] of [[320, 110], [390, 133], [1024, 150]]) {
  test(`kompaktan baner čuva proporcije na širini ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.addInitScript(() => localStorage.setItem("deutschme:v1", JSON.stringify({
      profile: { name: "Test", language: "sr", native: "sr", start: "A1.1", goal: 10, theme: "dark" },
      xp: 0, results: {}, awards: {}, days: {}, activity: "", cards: {}, cursor: null,
    })));
    await page.goto("/");
    const geometry = await page.locator(".lm-page").evaluate(root => {
      const banner = root.querySelector(".lm-map-banner")!.getBoundingClientRect();
      const image = root.querySelector(".lm-map-banner img") as HTMLImageElement;
      const imageRect = image.getBoundingClientRect();
      const button = root.querySelector(".lm-continue")!.getBoundingClientRect();
      const levels = root.querySelector(".lm-levels")!.getBoundingClientRect();
      return {
        bannerTop: banner.top, bannerHeight: banner.height, bannerBottom: banner.bottom,
        imageTop: imageRect.top, imageBottom: imageRect.bottom,
        imageRatio: imageRect.width / imageRect.height, naturalRatio: image.naturalWidth / image.naturalHeight,
        buttonTop: button.top, buttonBottom: button.bottom, levelsTop: levels.top,
      };
    });
    expect(geometry.bannerHeight).toBeLessThanOrEqual(maxBannerHeight);
    expect(geometry.bannerTop).toBeGreaterThanOrEqual(0);
    expect(geometry.imageTop).toBeGreaterThanOrEqual(geometry.bannerTop);
    expect(geometry.imageBottom).toBeLessThanOrEqual(geometry.bannerBottom);
    expect(geometry.imageRatio).toBeCloseTo(geometry.naturalRatio, 2);
    expect(geometry.buttonTop - geometry.bannerBottom).toBeGreaterThanOrEqual(18);
    expect(geometry.levelsTop).toBeGreaterThanOrEqual(geometry.buttonBottom);
  });
}

test("dugme nastavlja započetu lekciju na sačuvanom zadatku", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("deutschme:v1", JSON.stringify({
      profile: { name: "Test", language: "sr", native: "sr", start: "A1.1", goal: 10, theme: "dark" },
      xp: 0, results: {}, awards: {}, days: {}, activity: "", cards: {},
      cursor: { id: "B2.1-M02-L01", index: 2, correct: 1, earned: 10 },
    }));
  });
  await page.goto("/");
  const button = page.getByRole("button", { name: "Nastavi učenje" });
  await expect(button).toBeVisible();
  const banner = page.locator(".lm-map-banner");
  const bannerImage = banner.locator("img");
  await expect(bannerImage).toBeVisible();
  await expect(bannerImage).toHaveAttribute("src", /deutschly-mapa-ucenja-rabbit-banner-sharp\.webp$/);
  const imageInfo = await bannerImage.evaluate((image) => {
    const element = image as HTMLImageElement;
    const canvas = document.createElement("canvas");
    canvas.width = element.naturalWidth;
    canvas.height = element.naturalHeight;
    const context = canvas.getContext("2d")!;
    context.drawImage(element, 0, 0);
    return { width: element.naturalWidth, cornerAlpha: context.getImageData(0, 0, 1, 1).data[3] };
  });
  expect(imageInfo.width).toBeGreaterThan(1500);
  expect(imageInfo.cornerAlpha).toBe(0);
  const gap = await banner.evaluate((element) => {
    const bannerBottom = element.getBoundingClientRect().bottom;
    const buttonTop = element.parentElement!.querySelector(".lm-continue")!.getBoundingClientRect().top;
    return buttonTop - bannerBottom;
  });
  expect(gap).toBeGreaterThanOrEqual(18);
  await button.click();
  await expect(page.locator(".session-head")).toContainText("Stilovi komunikacije");
  await expect(page.locator(".session-head")).toContainText("3 / 10");
});

test("bez započete lekcije dugme otvara sledeću lekciju početnog nivoa", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("deutschme:v1", JSON.stringify({
      profile: { name: "Test", language: "sr", native: "sr", start: "B2.1", goal: 10, theme: "dark" },
      xp: 0, results: {}, awards: {}, days: {}, activity: "", cards: {}, cursor: null,
    }));
  });
  await page.goto("/");
  await page.getByRole("button", { name: "Nastavi učenje" }).click();
  await expect(page.locator(".session-head")).toContainText("Promene na tržištu rada");
});

test("ako početni nivo nema lekcija dugme objašnjava zašto nije dostupno", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("deutschme:v1", JSON.stringify({
      profile: { name: "Test", language: "sr", native: "sr", start: "B2.2", goal: 10, theme: "dark" },
      xp: 0, results: {}, awards: {}, days: {}, activity: "", cards: {}, cursor: null,
    }));
  });
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Nastavi učenje" })).toBeDisabled();
  await expect(page.getByText("Nema dostupnih novih lekcija za tvoj početni nivo.")).toBeVisible();
});

test("kartice i dugme ne prelaze širinu malog ekrana", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.addInitScript(() => {
    localStorage.setItem("deutschme:v1", JSON.stringify({
      profile: { name: "Test", language: "sr", native: "sr", start: "A1.1", goal: 10, theme: "dark" },
      xp: 0, results: {}, awards: {}, days: {}, activity: "", cards: {}, cursor: null,
    }));
  });
  await page.goto("/");
  const layout = await page.locator(".lm-page").evaluate((root) => {
    const buttons = [...root.querySelectorAll<HTMLElement>(".lm-levels > button, .lm-continue")];
    return buttons.map((button) => {
      const rect = button.getBoundingClientRect();
      return { left: rect.left, right: rect.right, width: rect.width, height: rect.height, scrollHeight: button.scrollHeight, clientHeight: button.clientHeight };
    });
  });
  expect(layout).toHaveLength(5);
  for (const rect of layout) {
    expect(rect.left).toBeGreaterThanOrEqual(0);
    expect(rect.right, JSON.stringify(layout)).toBeLessThanOrEqual(320);
    expect(rect.scrollHeight).toBeLessThanOrEqual(rect.clientHeight);
  }
});
