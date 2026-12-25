const { test, expect } = require("@playwright/test");
async function preview(page, width = 1440) {
  await page.setViewportSize({ width, height: 940 });
  await page.goto("/");
  const demo = page.locator(".cyloo-demo");
  await demo.scrollIntoViewIfNeeded();
  const button = (name) => demo.getByRole("button", { name, exact: true });
  return {
    demo,
    button,
    click: (name) => button(name).click(),
    input: demo.getByLabel("Demo prompt", { exact: true }),
  };
}
test("CRM navigation, independent theme and scoped commands", async ({
  page,
}) => {
  const { demo, click, input } = await preview(page);
  const initial = await page.locator("html").getAttribute("data-theme");
  await click("Toggle demo theme");
  await expect(demo).toHaveAttribute(
    "data-mode",
    initial === "dark" ? "light" : "dark",
  );
  await expect(page.locator("html")).toHaveAttribute("data-theme", initial);
  for (const name of [
    "Create",
    "Notifications",
    /Demo profile/,
    "Demo attachments",
    "Composer settings",
    "Model setup",
    "Simulate voice",
  ]) {
    await click(name);
    await expect(demo.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
  }
  await demo.locator(".cd-workspace").click();
  await page.keyboard.press("Escape");
  await click("Toggle demo sidebar");
  await expect(demo.locator(".cd-toggle")).toHaveAttribute(
    "aria-expanded",
    "false",
  );
  await click("Toggle demo sidebar");
  for (const item of await demo.locator("nav button").all()) {
    await item.click();
    await expect(item).toHaveAttribute("aria-current", "page");
    if ((await item.getAttribute("title")) !== "Home")
      await expect(demo.locator(".cd-card strong").first()).toContainText(
        await item.getAttribute("title"),
      );
  }
  await click("Cyloo CRM Home");
  await input.press("Control+k");
  await demo.getByLabel("Find command").fill("lead");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(input).toHaveValue(/sales lead/);
});
test("CRM local workflows and reset", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("request", (r) => {
    if (r.method() !== "GET" || r.url().includes("privateMarker"))
      errors.push(r.method());
  });
  const { demo, click, input, button } = await preview(page);
  await expect(button("Submit demo prompt")).toBeDisabled();
  await click("Create new invoice");
  await input.press("Enter");
  await expect(demo.getByText("Subtotal · AED 8,200")).toBeVisible();
  await demo.getByLabel("Amount 1").fill("100.25");
  await expect(demo.getByText("Subtotal · AED 1,900.25")).toBeVisible();
  await click("Confirm demo invoice");
  await expect(demo.locator(".cd-card")).toContainText("DEMO-1048 saved");
  await click("Home");
  await click("Create new lead");
  await click("Submit demo prompt");
  await demo.getByLabel("Company", { exact: true }).fill("privateMarker");
  await click("Confirm demo lead");
  await click("View pipeline");
  await expect(demo.locator(".cd-card")).toContainText("privateMarker");
  await click("Home");
  await click("Manage today's tasks");
  await input.press("Enter");
  await demo.getByRole("checkbox").first().check();
  await expect(demo.getByText("2 of 3 tasks complete")).toBeVisible();
  await click("Home");
  await click("Next quick actions");
  await click("Automate follow-up");
  await input.press("Enter");
  await demo.getByLabel("Enable simulation").check();
  await click("Home");
  await input.fill("privateMarker");
  await input.press("Shift+Enter");
  await input.press("Enter");
  await expect(demo.locator(".cd-card")).toContainText(
    "selected sample workflows",
  );
  await click("Reset demo");
  await expect(demo.locator(".cd-usage")).toContainText("0 requests");
  expect(errors).toEqual([]);
});
test("CRM drawer and interrupted tour on mobile", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const { click, input, demo } = await preview(page, 320);
  await click("Toggle demo sidebar");
  await click("Customers");
  await demo.getByLabel("Filter Customers").fill("Dune");
  await click("‹ Back to Home");
  await click("Play demo");
  await click("Pause");
  await click("Resume");
  await input.fill("Keep my text");
  await expect(demo.getByText("Play demo")).toBeVisible();
  await expect(input).toHaveValue("Keep my text");
});
test("Guided CRM tour reaches the local pipeline", async ({ page }) => {
  const { click, demo } = await preview(page);
  await click("Play demo");
  await expect(demo.locator(".cd-card .cd-highlight")).toContainText(
    "Vista Works",
    { timeout: 18000 },
  );
});
