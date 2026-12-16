import { expect, test } from "@playwright/test";

test("duplikati iz lekcija ostaju dostupni u tematskoj kategoriji", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => localStorage.setItem("deutschme:v1", JSON.stringify({
    profile: { name: "Test", language: "sr", native: "sr", start: "A1.1", goal: 10, theme: "dark" },
    xp: 0, results: {}, awards: {}, days: {}, activity: "", cards: {}, cursor: null,
  })));
  await page.goto("/");
  await page.getByRole("button", { name: "Reči", exact: true }).click();
  await expect(page.locator(".dm-vocab-premium-stats")).toContainText(/Poznaješ 0 od \d+ reči/);
  await page.getByRole("button", { name: "Sve kategorije" }).click();
  await page.getByRole("button", { name: "Porodica", exact: true }).click();
  await expect(page.locator(".dm-vocab-study h2")).toHaveText("das Kind");
  await page.getByRole("button", { name: "Sledeća reč" }).click();
  await expect(page.locator(".dm-vocab-study h2")).toHaveText("der Bruder");
  await page.getByRole("button", { name: "Sledeća reč" }).click();
  await expect(page.locator(".dm-vocab-study h2")).toHaveText("die Schwester");
});
