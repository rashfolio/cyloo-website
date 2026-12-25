const { test, expect } = require("@playwright/test");
for (const width of [375, 768, 1440]) {
  test("Product navigation at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    if (width === 375) await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.screenshot({
      path: test.info().outputPath("home-" + width + ".png"),
    });
    const fits = async () =>
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
    await fits();
    await page.getByLabel("Next phase").click();
    await expect(page.locator(".controls")).toContainText("Think");
    await page.getByLabel("Toggle colour theme").click();
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await page.getByLabel("Toggle colour theme").click();
    for (const slug of ["crm", "erp", "e-invoicing", "property", "pos"]) {
      if (width <= 850) await page.getByLabel("Toggle menu").click();
      await page.locator("summary").click();
      await page.locator('nav a[href="/products/' + slug + '"]').click();
      await expect(page).toHaveURL("/products/" + slug);
      await expect(page.locator(".feature")).toHaveCount(4);
      await fits();
      const demo = page.locator(".producthero a").first();
      if ((await demo.innerText()) === "Use Demo")
        await expect(demo).toHaveAttribute("href", /^https:\/\//);
      else
        await expect(demo).toHaveAttribute(
          "href",
          /^mailto:sales@cyloo.ai\?subject=/,
        );
      await page.getByText("All products").click();
      await expect(page.locator(".product")).toHaveCount(5);
    }
  });
}

for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920, 2560]) {
  test("Theme and layout " + width, async ({ page }) => {
    test.setTimeout(90000);
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
    for (const slug of ["", "crm", "erp", "e-invoicing", "property", "pos"]) {
      await page.goto(slug ? "/products/" + slug : "/");
      if (!slug)
        await expect(page.locator("html")).toHaveAttribute(
          "data-theme",
          "dark",
        );
      for (const theme of ["dark", "light"]) {
        await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
        ).toBeLessThanOrEqual(width);
        expect(
          await page
            .locator("img")
            .evaluateAll(
              (images) =>
                images.filter((img) => img.complete && !img.naturalWidth)
                  .length,
            ),
        ).toBe(0);
        await page.getByLabel("Toggle colour theme").click();
      }
      if (!slug) {
        await page.getByRole("button", { name: "Retail and commerce" }).focus();
        await page.keyboard.press("Enter");
        await expect(page.locator("#context a")).toHaveAttribute(
          "href",
          "/products/pos",
        );
        expect(
          await page
            .locator('a[href*="#"]')
            .evaluateAll((links) =>
              links
                .filter(
                  (a) => a.hash && !document.getElementById(a.hash.slice(1)),
                )
                .map((a) => a.hash),
            ),
        ).toEqual([]);
      }
    }
    expect(errors).toEqual([]);
  });
}
