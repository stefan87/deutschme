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

for (const viewport of [{ width: 320, height: 568 }, { width: 390, height: 844 }]) {
test(`plejer i slika miruju dok se kartica okreće i pomera (${viewport.width}x${viewport.height})`, async ({ page }) => {
  await page.setViewportSize(viewport);
  await page.addInitScript(() => {
    localStorage.setItem("deutschme:v1", JSON.stringify({
      profile: { name: "Test", language: "sr", native: "sr", start: "A1.1", goal: 10, theme: "dark" },
      xp: 0, results: {}, awards: {}, days: {}, activity: "", cards: {}, cursor: null,
    }));
    Object.defineProperty(window, "speechSynthesis", { value: {
      getVoices: () => [], addEventListener: () => {}, removeEventListener: () => {},
      cancel: () => {}, speak: (utterance: SpeechSynthesisUtterance) => {
        document.body.dataset.spoken = utterance.text;
        utterance.onstart?.call(utterance, new SpeechSynthesisEvent("start", { utterance }));
      },
    } });
    Object.defineProperty(HTMLMediaElement.prototype, "play", { value: () => Promise.reject(new Error("no audio")) });
  });
  await page.goto("/");
  await page.getByRole("button", { name: "Reči", exact: true }).click();
  await page.getByRole("button", { name: "Sve kategorije" }).click();
  await page.getByRole("button", { name: "Porodica", exact: true }).click();
  const player = page.locator(".dm-vocab-study .dm-neon-play");
  await expect(player.locator("svg")).toBeVisible();
  await player.click();
  await expect(page.locator("body")).toHaveAttribute("data-spoken", "das Kind");
  await expect(player).toHaveAttribute("aria-label", "Pauziraj reprodukciju");
  await expect(player.locator("svg")).toBeVisible();
  await page.getByRole("button", { name: "Sačuvaj reč" }).click();
  const actions = page.locator(".dm-vocab-card-actions");
  await actions.evaluate(el => { el.scrollTop = 0; });
  const picture = page.locator(".dm-vocab-card-top .picture");
  const next = page.getByRole("button", { name: "Sledeća reč" });
  const fixedPositions = async () => Promise.all([picture, player, next].map(locator => locator.boundingBox()));
  const before = await fixedPositions();
  const flipBox = await page.getByRole("button", { name: "Okreni karticu" }).boundingBox();
  await page.getByRole("button", { name: "Okreni karticu" }).click();
  const reveal = page.locator(".dm-vocab-study .reveal");
  await expect(reveal).toBeVisible();
  const revealBox = await reveal.boundingBox();
  expect(Math.abs(revealBox!.y - flipBox!.y)).toBeLessThan(2);
  expect(await fixedPositions()).toEqual(before);
  await actions.evaluate(el => { el.scrollTop = el.scrollHeight; });
  expect(await fixedPositions()).toEqual(before);
  await expect(reveal.getByRole("button", { name: "Naučena" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Ukloni iz omiljenih" })).toBeInViewport();
  await page.getByRole("button", { name: "Sakrij prevod" }).click();
  await expect(reveal).toHaveCount(0);
  await page.getByRole("button", { name: "Okreni karticu" }).click();
  await next.click();
  await expect(reveal).toHaveCount(0);
});
}
