const { test, expect } = require("@playwright/test");

test("Invoice transmission advances, accepts manual selection and resumes", async ({
  page,
}) => {
  await page.goto("/");
  const demo = page.locator(".hero [data-step]");
  await expect(demo).toHaveAttribute("data-running", "true");
  await expect(demo).toHaveAttribute("data-step", "1", { timeout: 7500 });
  await demo.getByRole("button", { name: /Exchange/ }).press("Enter");
  await expect(demo).toHaveAttribute("data-running", "false");
  await expect(demo).toContainText("Sample exchange complete");
  await demo.getByRole("button", { name: "Resume illustration" }).click();
  await expect(demo).toHaveAttribute("data-running", "true");
  await page.locator("footer").scrollIntoViewIfNeeded();
  await expect(demo).toHaveAttribute("data-running", "false");
});

test("Reduced motion retains legible stage selection and matching fields", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [320, 1440]) {
    await page.setViewportSize({ width, height: 860 });
    await page.goto("/e-invoicing");
    const demo = page.locator(".hero [data-step]");
    await expect(demo.getByRole("button")).toHaveCount(3);
    const exchange = demo.getByRole("button", { name: /Exchange/ });
    await exchange.click();
    await expect(exchange).toHaveAttribute("aria-pressed", "true");
    expect(await exchange.evaluate((b) => b.scrollWidth <= b.clientWidth)).toBe(
      true,
    );
    await expect(demo).toHaveAttribute("data-running", "false");
    const comparison = page.locator("#why-e-invoicing");
    await comparison.getByRole("button", { name: /Net amount/ }).focus();
    await expect(
      comparison.getByRole("button", { name: /TaxExclusiveAmount/ }),
    ).toHaveAttribute("aria-pressed", "true");
    await expect(comparison.locator("[aria-pressed=true]")).toHaveCount(2);
  }
});

test("Inspect parallel exchange branches, pause and change modules by keyboard", async ({
  page,
}) => {
  await page.goto("/#invoice-data-flow");
  const network = page.locator("#invoice-data-flow");
  await expect(network.locator("button svg path + path").first()).toHaveCSS(
    "stroke-dasharray",
    "none",
  );
  await network.getByRole("button", { name: /Supplier ASP/ }).press("Enter");
  await expect(network.locator("g[data-selected=true]")).toHaveCount(3);
  await expect(network).toContainText("reports tax data in parallel");
  await network.getByRole("button", { name: "Pause data flow" }).click();
  await expect(network.locator("path[pathLength]").first()).toHaveCSS(
    "animation-play-state",
    "paused",
  );
  const modules = page.locator("#product-platform");
  await modules.getByRole("tab").first().press("ArrowDown");
  await expect(modules.getByRole("tabpanel")).toContainText("Receivables");
});
