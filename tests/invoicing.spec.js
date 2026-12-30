const { test, expect } = require("@playwright/test");
const {
  phases,
  remaining,
  milestone,
  dubaiStart,
} = require("../lib/uae-e-invoicing-regulations");
test("Dubai day boundaries keep appointment dates separate from implementation", () => {
  const jan = Date.parse("2026-12-31T20:00:00Z");
  expect(dubaiStart("2027-01-01")).toBe(jan);
  expect(milestone(jan - 1).phase.phaseId).toBe("large");
  expect(milestone(jan, [phases[0]])).toBeUndefined();
  expect(milestone(jan).day).toBe("2027-03-31");
  expect(milestone(dubaiStart("2026-10-30") + 7200000).kind).toBe(
    "Appoint an ASP",
  );
  expect(milestone(dubaiStart("2026-10-31")).day).toBe("2027-01-01");
  expect(milestone(dubaiStart("2027-04-01")).day).toBe("2027-07-01");
  expect(milestone(dubaiStart("2027-07-01")).day).toBe("2027-10-01");
  expect(milestone(dubaiStart("2027-10-01"))).toBeUndefined();
  expect(remaining(jan, jan + 1)).toEqual(["00", "00", "00", "00"]);
  expect(remaining(jan, jan - 90061000)).toEqual(["01", "01", "01", "01"]);
});
test("Live dates roll forward, pause and respect scope", async ({ page }) => {
  await page.clock.install({ time: new Date("2026-12-30T20:00:00Z") });
  await page.goto("/");
  const clock = page.locator("#countdown");
  await expect(clock).toContainText("1 January 2027");
  await clock.getByText("Pause countdown").click();
  await page.clock.fastForward(86410000);
  await expect(clock).toContainText("1 January 2027");
  await clock.getByText("Resume live countdown").click();
  await expect(clock).toContainText("31 March 2027");
  const select = clock.getByRole("combobox");
  await select.selectOption("large");
  await expect(clock).toContainText("milestone has been reached");
  await select.selectOption("unsure");
  await expect(clock).not.toContainText("2027");
  await page.locator("#implementation-timeline button").last().click();
  await expect(select).toHaveValue("public");
  await page.clock.fastForward(100 * 86400000);
  await expect(clock).toContainText("1 October 2027");
});
for (const [org, revenue, transaction, expected] of [
  [
    "Business",
    "AED 50 million or more",
    "Business to business",
    "1 January 2027",
  ],
  ["Business", "Below AED 50 million", "Business to government", "1 July 2027"],
  ["Government entity", null, "Business to government", "1 October 2027"],
  ["Business", "Below AED 50 million", "Business to consumer only", "B2C-only"],
  ["Unsure", "Unsure", "Unsure", "Confirm your scope"],
])
  test("Private assessment · " + expected, async ({ page }) => {
    await page.goto("/e-invoicing#readiness-assessment");
    const tool = page.locator("#readiness-assessment");
    for (const name of [
      "Check your readiness",
      org,
      revenue,
      "ERP system",
      transaction,
      "Currently evaluating",
      "Need technical guidance",
    ].filter(Boolean))
      await tool.getByRole("button", { name, exact: true }).click();
    await expect(tool).toContainText(expected);
    await expect(tool.locator("input")).toHaveCount(0);
    await expect(tool.getByText("Book a consultation")).toHaveAttribute(
      "href",
      "/e-invoicing#demo",
    );
    await tool.getByText("Start again").click();
    await expect(tool.getByText("Check your readiness")).toBeVisible();
  });
test("Flagship demo links, metadata and sales handoff", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(
    "Cyloo | UAE E-Invoicing & Intelligent Business Software",
  );
  await page.locator(".hero").getByText("Book a demo").click();
  await expect(page).toHaveURL("/e-invoicing#demo");
  await expect(page).toHaveTitle("UAE E-Invoicing Software | Cyloo");
  await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
    "href",
    "https://cyloo-website-kcg4.vercel.app/e-invoicing",
  );
  await expect(page.locator("#demo form")).toBeInViewport();
  const form = page.locator("#demo form");
  await form.locator("button").click();
  await expect(form.locator("#full_name")).toBeFocused();
  await form.locator("#full_name").fill("Demo QA");
  await form.locator("#work_email").fill("demo@example.com");
  await form.locator("#system").fill("Sample application");
  await form.locator("#message").fill("Discuss invoice review");
  if (await form.getByText("Prepare email").count()) {
    await form.locator("button").click();
    const draft = new URL(
      await form.getByText("Open email app").getAttribute("href"),
    );
    expect(draft.pathname).toBe("sales@cyloo.ai");
    expect(draft.searchParams.get("body")).toContain("Sample application");
    expect(draft.searchParams.get("body")).toContain("Discuss invoice review");
    await expect(form.getByRole("status")).toContainText(
      "Nothing has been sent",
    );
  }
  expect(await (await page.request.get("/sitemap.xml")).text()).toContain(
    "https://cyloo-website-kcg4.vercel.app/e-invoicing<",
  );
});
test("Machine-readable fields, keyboard tabs, diagram movement and FAQ", async ({
  page,
}) => {
  await page.goto("/e-invoicing");
  await page
    .locator(".hero")
    .getByRole("button", { name: /Structure/ })
    .click();
  await expect(page.locator(".hero")).toContainText("TaxExclusiveAmount");
  const tabs = page.locator("#product-platform [role=tab]");
  await tabs.first().focus();
  await page.keyboard.press("End");
  await expect(tabs.last()).toBeFocused();
  await expect(page.locator("#module-view")).toContainText("overdue");
  const network = page.locator("#invoice-data-flow");
  await network.scrollIntoViewIfNeeded();
  const signals = network.locator("path[pathLength]");
  await expect(signals).toHaveCount(5);
  await expect(signals.first()).toHaveCSS("animation-play-state", "running");
  const offsets = () =>
    signals.evaluateAll((list) =>
      list.map((el) => getComputedStyle(el).strokeDashoffset),
    );
  const start = await offsets();
  await expect
    .poll(async () => (await offsets()).every((o, i) => o !== start[i]))
    .toBeTruthy();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(signals.first()).toHaveCSS("animation-name", "none");
  const faq = page.locator("#faq details");
  await expect(faq).toHaveCount(18);
  await faq.nth(8).locator("summary").press("Enter");
  await expect(faq.nth(8).locator("p")).toContainText("No.");
});
for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920])
  test("Invoice layouts " + width, async ({ page }) => {
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await page.setViewportSize({ width, height: 844 });
    for (const route of ["/", "/e-invoicing"]) {
      await page.goto(route);
      for (const theme of ["dark", "light"]) {
        await page.emulateMedia({ colorScheme: theme });
        await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
        await page
          .locator(".hero")
          .getByRole("button", { name: /Structure/ })
          .click();
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
        ).toBeLessThanOrEqual(width);
        expect(
          await page.evaluate(() =>
            Array.from(
              document.querySelectorAll(
                "main a[href],header a[href],footer a[href]",
              ),
            )
              .filter(
                (a) =>
                  a.pathname === location.pathname &&
                  a.hash &&
                  !document.getElementById(a.hash.slice(1)),
              )
              .map((a) => a.href),
          ),
        ).toEqual([]);
        if (width <= 430) {
          const action = await page
            .locator(".hero")
            .getByRole("button", { name: /Exchange/ })
            .boundingBox();
          const wa = await page.locator(".whatsapp").boundingBox();
          expect(action.x + action.width).toBeLessThanOrEqual(wa.x);
        }
      }
    }
    expect(errors).toEqual([]);
  });
