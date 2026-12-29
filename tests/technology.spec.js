const { test, expect } = require("@playwright/test");

for (const width of [375, 1440]) {
  test(
    "Directional circuit bands follow fixed paths at " + width,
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
      const signals = diagram.locator(".arch-flow");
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
      const routes = await wires.evaluateAll((list) =>
        list.map((w) => {
          const base = w.querySelector(".arch-trace");
          const flow = w.ownerSVGElement.querySelector(
            `[data-flow="${w.dataset.link}"]`,
          );
          return {
            side: w.dataset.group,
            direction: getComputedStyle(flow).animationDirection,
            fixed:
              base.getAnimations().length === 0 &&
              getComputedStyle(base).strokeDasharray === "none",
            aligned: [...flow.children].every(
              (p) =>
                p.getAttribute("d") === base.getAttribute("d") &&
                p.pathLength.baseVal === 100 &&
                p.hasAttribute("stroke-dasharray"),
            ),
          };
        }),
      );
      for (const route of routes) {
        expect(route.fixed && route.aligned).toBe(true);
        expect(route.direction).toBe(
          {
            left: "reverse",
            top: "alternate",
            right: "normal",
            bottom: "normal",
          }[route.side],
        );
      }
      const offsets = () =>
        signals.evaluateAll((list) =>
          list.map(
            (el) => getComputedStyle(el.firstElementChild).strokeDashoffset,
          ),
        );
      const initial = await offsets();
      await expect
        .poll(async () => (await offsets()).every((v, i) => v !== initial[i]))
        .toBe(true);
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
      await expect(signals).toHaveCount(0);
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
  await expect(diagram.locator(".arch-flow")).toHaveCount(0);
  await expect(diagram.locator(".arch-core")).toHaveText("");
});
