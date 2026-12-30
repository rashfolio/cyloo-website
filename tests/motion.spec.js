const { test, expect } = require("@playwright/test");

for (const width of [320, 390, 768, 1024, 1440, 1920]) {
  test(
    "Ecosystem originals and stable theme switch at " + width,
    async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/#collaboration");
      const partner = page.locator("#collaboration");
      await expect(partner).toHaveClass(/revealed/);
      await expect(
        partner.getByRole("link", { name: "Explore Starline Group" }),
      ).toHaveAttribute("href", "https://starlinetrack.com/");
      const lockup = partner.locator(".lockup");
      const geometry = () => lockup.evaluate((el) => {
        const { x, y, width, height } = el.getBoundingClientRect();
        return { x, y: y + window.scrollY, width, height };
      });
      await page.evaluate(() => document.fonts.ready);
      const before = await geometry();
      for (const dark of [false, true]) {
        if (dark) await page.getByLabel("Toggle colour theme").click();
        const visible = lockup.locator("img:visible");
        await expect(visible).toHaveCount(1);
        await expect(visible).toHaveAttribute(
          "src",
          "/brands/starline/starline-logo" + (dark ? "-white" : "") + ".png",
        );
        await visible.evaluate((e) => e.decode());
        expect(
          await visible.evaluate((e) => [e.naturalWidth, e.naturalHeight]),
        ).toEqual([1115, 314]);
        expect(await geometry()).toEqual(before);
        expect(
          await lockup.evaluate((e) => e.scrollWidth <= e.clientWidth),
        ).toBe(true);
      }
      await page.reload();
      await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
      await expect(page.locator("footer")).toContainText(
        "Together with Starline Group.",
      );
    },
  );
}

test("Mobile Escape closes the disclosure before returning focus to the menu button", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menu = page.getByLabel("Toggle menu");
  await menu.click();
  await expect(page.locator("header nav a").first()).toBeFocused();
  await page.keyboard.press("Tab");
  const products = page.locator("header summary");
  await expect(products).toBeFocused();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await expect(page.locator("details a").first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(products).toBeFocused();
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator("html")).not.toHaveCSS("overflow", "hidden");
});

test("Route motion respects history, anchors and the system motion preference", async ({
  page,
}) => {
  await page.goto("/");
  await page.locator('header a[href="/contact"]').first().click();
  await expect(page.locator("main")).toHaveClass(/route-arrival/);
  await expect(page.locator("main")).toHaveCSS("animation-name", "route-in");
  await expect(page.locator("header nav [aria-current=page]")).toHaveText(
    "Contact",
  );
  await page.goBack();
  await expect(page).toHaveURL("/");
  await page.goForward();
  await expect(page).toHaveURL("/contact");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.getByRole("link", { name: "Our ecosystem" }).click();
  await expect(page).toHaveURL("/#collaboration");
  await expect(page.locator("#collaboration")).toBeInViewport();
  for (const selector of [
    "main",
    ".heroCopy h1 span",
    ".partner .starline",
    ".hero .horizonLines",
  ]) {
    await expect(page.locator(selector).first()).toHaveCSS(
      "animation-name",
      "none",
    );
  }
});
test("Wave motion pauses outside view and the lockup entrance runs once", async ({
  page,
}) => {
  await page.goto("/");
  const wave = page.locator(".hero .horizonLines");
  await expect(wave).toHaveCSS("animation-play-state", "running");
  const section = page.locator("#collaboration");
  await section.scrollIntoViewIfNeeded();
  await expect(wave).toHaveCSS("animation-play-state", "paused");
  await expect(section).toHaveClass(/revealed/);
  await section
    .locator(".starline")
    .evaluate((e) => Promise.all(e.getAnimations().map((a) => a.finished)));
  await page.evaluate(() => scrollTo(0, 0));
  await expect(wave).toHaveCSS("animation-play-state", "running");
  await section.scrollIntoViewIfNeeded();
  expect(
    await section
      .locator(".starline")
      .evaluate((e) => e.getAnimations().length),
  ).toBe(0);
});
