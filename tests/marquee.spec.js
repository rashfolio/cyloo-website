const { test, expect } = require("@playwright/test");
for (const width of [390, 768, 1440]) {
  test("Single continuous software logo row at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    const strip = page.getByRole("group", { name: "Business software logos" });
    const track = strip.locator("div");
    await expect(strip).toHaveAttribute("data-running", "false");
    await strip.scrollIntoViewIfNeeded();
    await expect(track).toHaveCSS("animation-play-state", "running");
    await expect(strip.getByRole("img")).toHaveCount(15);
    const row = await strip
      .locator("img")
      .evaluateAll((imgs) =>
        imgs.map((img) => [img.offsetTop, img.offsetWidth, img.offsetHeight]),
      );
    expect(row).toHaveLength(30);
    expect(new Set(row.map(([y]) => y)).size).toBe(1);
    expect(
      row.every(([, w, h]) => w === 2 * h && w === (width > 700 ? 160 : 120)),
    ).toBe(true);
    const speed = await track.evaluate(
      (el) =>
        el.offsetWidth / 2 / parseFloat(getComputedStyle(el).animationDuration),
    );
    expect(speed).toBeCloseTo(35, 2);
    await strip.hover();
    await expect(track).toHaveCSS("animation-play-state", "paused");
    await strip.focus();
    await page.mouse.move(0, 0);
    await expect(track).toHaveCSS("animation-play-state", "paused");
    await strip.blur();
    await expect(track).toHaveCSS("animation-play-state", "running");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(track).toHaveCSS("animation-name", "none");
    await expect(strip.locator("img:visible")).toHaveCount(15);
    await strip.evaluate((el) => (el.scrollLeft = el.scrollWidth));
    await expect(strip.getByRole("img", { name: "IFS" })).toBeInViewport();
  });
}
test("Logo artboards enter intact without a gradient mask", async ({
  page,
}) => {
  await page.goto("/");
  const strip = page.getByRole("group", { name: "Business software logos" });
  for (const width of [360, 768, 1440]) {
    await page.setViewportSize({ width, height: 840 });
    await strip.scrollIntoViewIfNeeded();
    await strip.focus();
    await expect(strip).toHaveCSS("mask-image", "none");
    await strip
      .locator("img")
      .evaluateAll((images) => Promise.all(images.map((i) => i.decode())));
    for (const ms of [0, 1800, 3700, 5600, 11200]) {
      await strip.locator("div").evaluate((track, time) => {
        track.getAnimations()[0].currentTime = time;
      }, ms);
      await expect
        .poll(() =>
          strip.evaluate((viewport, time) => {
            const frame = viewport.getBoundingClientRect();
            const visible = [...viewport.querySelectorAll("img")].filter(
              (i) => Number(getComputedStyle(i.parentElement).opacity) > 0,
            );
            const intact = visible.every((i) => {
              const r = i.getBoundingClientRect();
              return r.left >= frame.left - 0.1 && r.right <= frame.right + 0.1;
            });
            return (
              intact &&
              visible.length > 0 &&
              (time !== 0 || visible.some((i) => i.src.endsWith("/sap.png")))
            );
          }, ms),
        )
        .toBe(true);
    }
  }
});
