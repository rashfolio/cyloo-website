const { test, expect } = require("@playwright/test");

for (const width of [375, 1440]) {
  test("All technology signals travel inward at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    const diagram = page.locator(".architecture");
    await diagram.scrollIntoViewIfNeeded();
    const wires = diagram.locator("[data-link]");
    await expect(wires).toHaveCount(16);
    await expect(diagram.locator(".arch-node")).toHaveCount(16);
    await expect(diagram.locator("select,button")).toHaveCount(0);
    await expect(diagram).toHaveAttribute("data-stop", "false");
    const signals = diagram.locator(".arch-pulse");
    await expect(signals).toHaveCount(16);
    const times = () =>
      signals.evaluateAll((list) =>
        list.map((el) => el.getAnimations()[0].currentTime),
      );
    const moving = async () => {
      const before = await times();
      await expect
        .poll(async () => (await times()).every((t, i) => t > before[i]))
        .toBe(true);
    };
    await moving();
    const speeds = await wires.evaluateAll((list) =>
      list.map(
        (w) =>
          w.querySelector(".arch-trace").getTotalLength() /
          2 /
          parseFloat(
            getComputedStyle(w.querySelector(".arch-pulse")).animationDuration,
          ),
      ),
    );
    for (const speed of speeds) expect(speed).toBeCloseTo(150, 1);
    if (width === 1440) {
      await diagram.locator(".arch-node").first().hover();
      await expect(wires.first()).toHaveAttribute("data-hover", "true");
      await moving();
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await expect(diagram).toHaveAttribute("data-stop", "true");
    await expect
      .poll(() =>
        signals.evaluateAll((list) =>
          list.every((el) => el.getAnimations()[0].playState === "paused"),
        ),
      )
      .toBe(true);
    await diagram.scrollIntoViewIfNeeded();
    await moving();
    await page.getByRole("button", { name: "Reduce diagram motion" }).click();
    await expect(signals).toHaveCount(0);
    await expect(wires).toHaveCount(16);
  });
}
test("Reduced motion retains every static circuit on phones", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#technology");
  const diagram = page.locator(".architecture");
  await diagram.scrollIntoViewIfNeeded();
  await expect(diagram.locator(".arch-node")).toHaveCount(16);
  await expect(diagram.locator(".arch-trace")).toHaveCount(16);
  await expect(diagram.locator(".arch-pulse")).toHaveCount(0);
  await expect(diagram.locator(".arch-core")).toHaveText("");
});
