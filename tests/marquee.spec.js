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
