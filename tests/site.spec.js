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
    await expect(page.locator("#philosophy li")).toHaveCount(4);
    await expect(page.locator("#philosophy button")).toHaveCount(0);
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

for (const width of [
  320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1440, 1536, 1920, 2560,
]) {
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

test("Workflow stories, enquiry, navigation and discovery", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("tab", { name: "Business operations" }).click();
  await expect(
    page.locator(".stories [aria-hidden=false][role=tabpanel]"),
  ).toContainText("Clarity across every operation.");
  await page.getByRole("tab", { name: "Connected intelligence" }).click();
  await expect(
    page.locator(".stories [aria-hidden=false][role=tabpanel]"),
  ).toContainText("Intelligence where it matters.");
  for (const button of await page.locator(".industryRow button").all()) {
    await button.click();
    await expect(page.locator("#context h3")).toHaveText(
      await button.innerText(),
    );
  }
  await page.getByText("Start a conversation").click();
  await page.getByText("Prepare email").click();
  await expect(page.locator("input:invalid")).toHaveCount(2);
  await page.getByLabel("Your name").fill("Example");
  await page.getByLabel("Email address").fill("sample@example.org");
  await page.getByLabel("How can we help?").fill("CRM & ERP");
  await page.getByText("Prepare email").click();
  await expect(page.getByText("Open email app")).toHaveAttribute(
    "href",
    /^mailto:sales@cyloo.ai.*CRM%20%26%20ERP/,
  );
  await page.keyboard.press("Escape");
  await expect(page.locator("dialog")).not.toBeVisible();
  await page.locator(".product").first().click();
  await expect(page).toHaveURL("/products/crm");
  await page.goBack();
  await expect(page.locator(".product")).toHaveCount(5);
  await page.goForward();
  await expect(page).toHaveURL("/products/crm");
  await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
    "href",
    "https://cyloo-website-kcg4.vercel.app/products/crm",
  );
  expect((await page.goto("/missing-page"))?.status()).toBe(404);
  await expect(page.getByText("Page not found")).toBeVisible();
});
test("Keyboard workflows retain focus and panel height", async ({ page }) => {
  await page.goto("/");
  const tabs = page.getByRole("tab");
  await tabs.first().focus();
  const h = await page.locator(".panels").evaluate((el) => el.clientHeight);
  for (const [key, i] of [
    ["ArrowLeft", 2],
    ["Home", 0],
    ["ArrowRight", 1],
    ["End", 2],
  ]) {
    await page.keyboard.press(key);
    await expect(tabs.nth(i)).toBeFocused();
    await expect(tabs.nth(i)).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tabpanel")).toHaveCount(1);
    expect(
      await page.locator(".panels").evaluate((el) => el.clientHeight),
    ).toBe(h);
  }
  await page.locator("summary").focus();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await expect(page.locator("nav a").first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.locator("summary")).toBeFocused();
});

test("Cognitive loop follows scroll and temporary stage previews", async ({
  page,
}) => {
  await page.goto("/#about");
  const loop = page.locator("#philosophy [data-stage]");
  const words = loop.locator("li > span");
  const active = async (i) =>
    expect(loop).toHaveAttribute("data-stage", String(i + 1));
  const scroll = async (i) => {
    await loop.locator("ol").evaluate((el, i) => {
      const rect = el.getBoundingClientRect();
      window.scrollBy(
        0,
        rect.top -
          innerHeight * 0.78 +
          ((rect.height + innerHeight * 0.5) * (i + 0.5)) / 4,
      );
    }, i);
    await active(i);
  };
  for (const i of [0, 1, 2, 3, 2, 1, 0, 3, 0]) await scroll(i);
  await words.nth(2).hover();
  await active(2);
  await page.mouse.move(0, 0);
  await active(0);
  await page.keyboard.press("Tab");
  await words.first().focus();
  await page.keyboard.press("ArrowDown");
  await active(1);
  await page.keyboard.press("End");
  await active(3);
  await page.keyboard.press("Tab");
  await expect(words.last()).not.toBeFocused();
});

test("Marketing typography uses real Geist weights and a two-line desktop hero", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const styles = await page.evaluate(() => {
    const hero = document.querySelector(".hero h1");
    const headings = [
      ...document.querySelectorAll(
        "h1,h2,h3,.links,.type-control,#philosophy li",
      ),
    ].filter((el) => !el.closest(".cyloo-demo,.story h3"));
    return {
      font: [...document.fonts].some(
        (f) =>
          f.family === "GeistSans" &&
          f.weight === "100 900" &&
          f.status === "loaded",
      ),
      realWeights: headings.every((el) => {
        const style = getComputedStyle(el);
        return (
          style.fontFamily.includes("GeistSans") &&
          style.fontWeight === "500" &&
          style.fontSynthesisWeight === "none"
        );
      }),
      lines: Math.round(
        hero.clientHeight / parseFloat(getComputedStyle(hero).lineHeight),
      ),
      display: getComputedStyle(hero).fontSize,
      section: getComputedStyle(document.querySelector("#products h2"))
        .fontSize,
    };
  });
  expect(styles).toEqual({
    font: true,
    realWeights: true,
    lines: 2,
    display: "72px",
    section: "56px",
  });
});
