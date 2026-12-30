const { test, expect } = require("@playwright/test");
const {
  resources,
  digitalGovernment,
  pending,
  adoption,
  adoptionTitle,
  publishable,
  allowedLogo,
  provider,
  starline,
} = require("../lib/trust");
test("Evidence, approval and exact claim are independent release conditions", () => {
  for (const claim of [...pending, adoption])
    expect(publishable({ ...claim, publishEnabled: true })).toBe(false);
  expect(publishable(provider)).toBe(true);
  expect(allowedLogo(starline)).toMatch(/starline-logo.png$/);
  for (const r of [...resources, digitalGovernment])
    expect(allowedLogo(r)).toBeNull();
  const sample = {
    ...adoption,
    verifiedValue: 17,
    verificationStatus: "verified",
    evidenceReference: "test only",
    lastVerifiedDate: "2026-12-30",
  };
  expect(adoptionTitle(sample)).toBe(adoption.fallbackCopy);
  expect(adoptionTitle({ ...sample, publishEnabled: true })).toMatch(/^17 /);
  expect(
    adoptionTitle({ ...sample, publishEnabled: true, lastVerifiedDate: null }),
  ).toBe(adoption.fallbackCopy);
  const badge = {
    ...pending[0],
    logoUsagePermission: true,
    logoAsset: "fixture",
    verifiedValue: "different claim",
    publishEnabled: true,
    verificationStatus: "verified",
    lastVerifiedDate: "2026-12-30",
    evidenceReference: "test only",
  };
  expect(allowedLogo(badge)).toBeNull();
});
test("Institutional references are text only and customer claims stay unpublished", async ({
  page,
}) => {
  for (const route of ["/", "/e-invoicing"]) {
    await page.goto(route);
    const directory = page.locator("#regulatory-ecosystem");
    await expect(directory.locator("img")).toHaveCount(0);
    expect(
      await directory
        .locator("a[target=_blank]")
        .evaluateAll((items) => items.map((a) => a.hostname)),
    ).toEqual(["mof.gov.ae", "tax.gov.ae", "peppol.org"]);
    await expect(page.locator("main")).not.toContainText(
      /5,?000\+|TDRA (registration|approval|approved|accredited)|accredited by federal|government approved|peppol certified/i,
    );
    await expect(directory).not.toContainText(/TDRA/);
    await expect(directory).toContainText("do not imply endorsement");
    const digitalLinks = page.locator('main a[href*="tdra.gov.ae"]');
    await expect(digitalLinks).toHaveCount(route === "/" ? 1 : 0);
    if (route === "/") {
      await expect(page.locator("#global-presence aside a")).toHaveAttribute(
        "href",
        digitalGovernment.evidenceReference,
      );
      await expect(page.locator("#global-presence dt").nth(1)).toHaveText(
        String(await page.locator(".product").count()),
      );
    }
    const diagram = page.locator("#invoice-data-flow");
    await expect(
      diagram.getByRole("button", { name: /Cyloo.*Supplier/ }),
    ).toHaveCount(1);
    await expect(
      diagram.getByRole("button", { name: /ASP/ }).getByRole("img"),
    ).toHaveCount(0);
  }
});
test("Trust sections, private readiness and onboarding destinations", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("#regulatory-ecosystem")).toContainText(
    adoption.fallbackCopy,
  );
  await expect(page.locator("#advantage a")).toHaveCount(6);
  await expect(page.locator("#getting-started li")).toHaveCount(3);
  await expect(page.locator("#collaboration")).toContainText(
    "Connected by innovation.",
  );
  for (const tab of await page.locator("#product-platform [role=tab]").all()) {
    await tab.click();
    await expect(page.locator("#module-view")).toContainText(
      await tab.innerText(),
    );
  }
  await page.getByRole("link", { name: /Get started with Cyloo/ }).click();
  await expect(page).toHaveURL(/e-invoicing#demo$/);
  await expect(page.locator("#demo form")).toBeInViewport();
});
test("Dubai is the sole labelled location and route motion can be paused", async ({
  page,
}) => {
  await page.goto("/#global-presence");
  const map = page.locator("#global-presence");
  await expect(map.locator("svg text")).toHaveText("Dubai, UAE");
  const route = map.locator("path[pathLength]").first();
  await expect(route).toHaveCSS("animation-play-state", "running");
  await map.getByRole("checkbox").press("Space");
  await expect(route).toHaveCSS("animation-play-state", "paused");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(route).toHaveCSS("animation-name", "none");
  await expect(map.locator("svg text")).toBeVisible();
});
