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

test("povratak iz vežbe čuva otvoreni modul i pokazuje stvarno započetu lekciju", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await setup(page);
  await page.getByRole("button", { name: "A1, u toku" }).click();
  const unit = page.locator(".lm-unit-card").first();
  await expect(unit).toHaveClass(/lm-unit-idle/);
  await unit.locator("> button").click();
  const lesson = unit.locator(".lm-sublesson-list button").first();
  await expect(lesson).toContainText("Nezapočeto");
  await expect(lesson.locator(".lm-sublesson-go svg")).toBeVisible();
  await lesson.click();
  await expect(page.locator(".session-head button svg")).toBeVisible();
  await page.getByRole("button", { name: "Pauziraj sesiju" }).click();
  await expect(page.locator(".top-left .lm-header h1")).toHaveText("A1.1");
  await expect(unit).toHaveClass(/lm-unit-progress/);
  await expect(unit.locator("> button")).toHaveAttribute("aria-expanded", "true");
  await expect(unit.locator(".lm-sublesson-list button").first()).toContainText("U toku");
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
  await page.locator(".gmshared-head button").click();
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

test("A2.1 nije označen kao započet bez aktivnosti", async ({ page }) => {
  await setup(page);
  await page.getByRole("button", { name: "A2, dostupno" }).click();
  await expect(page.locator(".lm-unit-card").first()).toHaveClass(/lm-unit-idle/);
  await expect(page.locator(".lm-unit-card").first().getByRole("img", { name: "Nezapočeto" })).toHaveText("⌛");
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
