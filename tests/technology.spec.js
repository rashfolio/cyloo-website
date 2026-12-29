const { test, expect } = require("@playwright/test");

for (const width of [375, 1440]) {
  test(
    "Complete circuit paths illuminate together at " + width,
    async ({ page }) => {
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
      const signals = diagram.locator(".arch-trace");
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
      const styles = await signals.evaluateAll((lines) =>
        lines.map((line) => {
          const style = getComputedStyle(line);
          return [
            style.strokeDasharray,
            style.animationDuration,
            style.strokeOpacity,
          ];
        }),
      );
      expect(new Set(styles.map((v) => v[1])).size).toBe(1);
      expect(styles[0][0]).toBe("none");
      expect(styles[0][1]).toBe("3.6s");
      expect(
        new Set(
          await signals.evaluateAll((lines) =>
            lines.map((line) => getComputedStyle(line).animationDelay),
          ),
        ).size,
      ).toBe(4);
      await expect(diagram.locator(".arch-wires path")).toHaveCount(16);
      await expect(diagram.locator(".arch-core svg")).toHaveCSS(
        "transform",
        "none",
      );
      if (width === 1440) {
        await diagram.locator(".arch-node").first().hover();
        await expect(wires.first()).toHaveAttribute("data-hover", "true");
        await moving();
      }
      await page.evaluate(() =>
        window.scrollTo({ top: 0, behavior: "instant" }),
      );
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
      await expect(signals.first()).toHaveCSS("animation-name", "none");
      await expect(wires).toHaveCount(16);
    },
  );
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
  await expect(diagram.locator(".arch-trace").first()).toHaveCSS(
    "animation-name",
    "none",
  );
  await expect(diagram.locator(".arch-core")).toHaveText("");
});
