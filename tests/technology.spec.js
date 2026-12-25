const { test, expect } = require("@playwright/test");
test("Technology runs without input and suspends outside the viewport", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const diagram = page.locator(".architecture");
  const active = diagram.locator("[data-link][data-active=true]");
  await expect(diagram.locator("[data-link]")).toHaveCount(16);
  await expect(diagram.locator("select,button")).toHaveCount(0);
  await diagram.scrollIntoViewIfNeeded();
  await expect(active).toHaveAttribute("data-link", "WhatsApp");
  await expect(active).toHaveAttribute("data-link", "AI Models");
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect(diagram).toHaveAttribute("data-stop", "true");
  const before = await active.getAttribute("data-link");
  await page.waitForTimeout(2400);
  await expect(active).toHaveAttribute("data-link", before);
  await diagram.scrollIntoViewIfNeeded();
  await expect(active).not.toHaveAttribute("data-link", before);
  await page.getByRole("button", { name: "Reduce diagram motion" }).click();
  await expect(active).toHaveCount(3);
  await expect(diagram.locator(".arch-pulse")).toHaveCount(0);
});
test("Reduced motion keeps a static example on phones", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#technology");
  const diagram = page.locator(".architecture");
  await diagram.scrollIntoViewIfNeeded();
  await expect(diagram.locator(".arch-node[data-active=true]")).toHaveCount(3);
  await expect(diagram.locator(".arch-pulse")).toHaveCount(0);
  await expect(diagram.locator(".arch-core")).toHaveText("");
});
