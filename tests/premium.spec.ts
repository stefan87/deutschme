import { expect, test } from "@playwright/test";

for (const width of [320, 390, 1024]) {
  test(`premium ponuda i povratak na širini ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.addInitScript(() => localStorage.setItem("deutschme:v1", JSON.stringify({
      profile: { name: "Test", language: "sr", native: "sr", start: "A1.1", goal: 10, theme: "dark" },
      xp: 0, results: {}, awards: {}, days: {}, activity: "", cards: {}, cursor: null,
    })));
    await page.goto("/");

    const header = page.locator(".top");
    const premium = header.getByRole("button", { name: "Premium" });
    const settings = header.getByRole("button", { name: "Podešavanja" });
    await expect(premium).toBeVisible();
    await expect(settings).toBeVisible();
    const bounds = await header.evaluate(top => {
      const profile = top.querySelector(".dm-top-profile")!.getBoundingClientRect();
      const premiumButton = top.querySelector(".dm-top-premium")!.getBoundingClientRect();
      const settingsButton = top.querySelector(".dm-top-settings-circle")!.getBoundingClientRect();
      return { profileRight: profile.right, premiumLeft: premiumButton.left, premiumRight: premiumButton.right, settingsLeft: settingsButton.left, settingsRight: settingsButton.right, headerRight: top.getBoundingClientRect().right };
    });
    expect(bounds.profileRight).toBeLessThanOrEqual(bounds.premiumLeft);
    expect(bounds.premiumRight).toBeLessThanOrEqual(bounds.settingsLeft);
    expect(bounds.headerRight - bounds.settingsRight).toBeLessThanOrEqual(width <= 390 ? 12 : 40);

    await premium.click();
    await expect(page.getByRole("heading", { name: "Postani Premium član!" })).toBeVisible();
    await expect(page.getByText("Pristup svim lekcijama od A1 do B2")).toBeVisible();
    await expect(page.getByText("Napredna statistika")).toBeVisible();
    await expect(page.getByText("Preko 8000 vežbi")).toBeVisible();
    await expect(page.getByText("Smart learning plan")).toBeVisible();
    await expect(page.getByText("Bez reklama")).toHaveCount(0);
    await expect(page.locator(".dm-premium-benefit-icon svg")).toHaveCount(4);
    for (const icon of await page.locator(".dm-premium-benefit-icon svg").all()) await expect(icon).toBeVisible();
    expect(await page.locator(".dm-premium-hero").evaluate(hero => getComputedStyle(hero, "::after").content)).toBe("none");
    const benefitsFit = await page.locator(".dm-premium-benefits-grid > div").evaluateAll(cards =>
      cards.every(card => card.scrollWidth <= card.clientWidth && card.scrollHeight <= card.clientHeight)
    );
    expect(benefitsFit).toBe(true);
    const plansFit = await page.locator(".dm-premium-plan").evaluateAll(cards =>
      cards.every(card => card.scrollWidth <= card.clientWidth && card.scrollHeight <= card.clientHeight)
    );
    expect(plansFit).toBe(true);
    const plans = page.getByRole("radio");
    await expect(plans).toHaveCount(3);
    await expect(plans.nth(0)).toBeChecked();
    await page.locator(".dm-premium-plan").nth(1).click();
    await expect(plans.nth(1)).toBeChecked();
    await expect(page.getByRole("button", { name: /Aktiviraj Premium/ })).toBeDisabled();
    await expect(page.locator(".dm-premium-activate + *")).toHaveCount(0);
    const spacing = await page.locator(".dm-premium-benefits").evaluate(benefits => {
      const plans = benefits.previousElementSibling!.getBoundingClientRect();
      const button = benefits.nextElementSibling!.getBoundingClientRect();
      const box = benefits.getBoundingClientRect();
      return { above: box.top - plans.bottom, below: button.top - box.bottom };
    });
    expect(spacing.above).toBeGreaterThanOrEqual(12);
    expect(spacing.below).toBeGreaterThanOrEqual(12);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);

    await page.getByRole("button", { name: "Nazad", exact: true }).click();
    await expect(header.getByRole("button", { name: "Premium" })).toBeVisible();
    await expect(page.locator(".dm-premium")).toHaveCount(0);
  });
}

for (const [width, height] of [[320, 740], [390, 844]]) {
  test(`dugme za aktivaciju je vidljivo bez skrolovanja na ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.addInitScript(() => localStorage.setItem("deutschme:v1", JSON.stringify({
      profile: { name: "Test", language: "sr", native: "sr", start: "A1.1", goal: 10, theme: "dark" },
      xp: 0, results: {}, awards: {}, days: {}, activity: "", cards: {}, cursor: null,
    })));
    await page.goto("/");
    await page.locator(".top").getByRole("button", { name: "Premium" }).click();
    const button = page.getByRole("button", { name: /Aktiviraj Premium/ });
    const bounds = await button.boundingBox();
    expect(bounds).not.toBeNull();
    if (!bounds) throw new Error("Dugme nema vidljive dimenzije");
    expect(bounds.y).toBeGreaterThanOrEqual(0);
    expect(bounds.y + bounds.height).toBeLessThanOrEqual(height);
    expect(await page.locator(".dm-premium-overlay").evaluate(element => element.scrollTop)).toBe(0);
  });
}

test("premium čuva otvoreni podnivo i vraća fokus pri zatvaranju", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.addInitScript(() => localStorage.setItem("deutschme:v1", JSON.stringify({
    profile: { name: "Test", language: "sr", native: "sr", start: "A1.1", goal: 10, theme: "dark" },
    xp: 0, results: {}, awards: {}, days: {}, activity: "", cards: {}, cursor: null,
  })));
  await page.goto("/");
  await page.getByRole("button", { name: "A1, u toku" }).click();
  await page.locator(".lm-two-modules > button").nth(1).click();
  await expect(page.locator(".top-left .lm-header h1")).toHaveText("A1.2");
  const premium = page.locator(".top").getByRole("button", { name: "Premium" });
  await premium.click();
  await expect(page.getByRole("dialog", { name: "Postani Premium član!" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Nazad", exact: true })).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(page.getByRole("radio").first()).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Nazad", exact: true })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(premium).toBeFocused();
  await expect(page.locator(".top-left .lm-header h1")).toHaveText("A1.2");
});

test("premium se otvara sa jezičkih stranica i vraća na njih", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.addInitScript(() => localStorage.setItem("deutschme:v1", JSON.stringify({
    profile: { name: "Test", language: "sr", native: "sr", start: "A1.1", goal: 10, theme: "dark" },
    xp: 0, results: {}, awards: {}, days: {}, activity: "", cards: {}, cursor: null,
  })));
  await page.goto("/");
  const nav = page.locator(".dm-bottom-nav");
  for (const [label, selector] of [
    ["Moj nastavnik", ".dm-mnt"], ["Reči", ".dm-vocab"], ["Govor", ".dm-speak"],
    ["Slušanje", ".dm-listening"], ["German in Germany", ".dm-germany"],
  ] as const) {
    if (["Govor", "Slušanje", "German in Germany"].includes(label)) {
      await nav.getByRole("button", { name: "Učenje" }).click();
    }
    await nav.getByRole("button", { name: label, exact: true }).click();
    await page.locator(".top").getByRole("button", { name: "Premium" }).click();
    await expect(page.getByRole("dialog", { name: "Postani Premium član!" })).toBeVisible();
    await page.getByRole("button", { name: "Nazad", exact: true }).click();
    await expect(page.locator(selector).first()).toBeVisible();
  }
});
