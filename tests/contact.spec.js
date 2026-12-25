const { test, expect } = require("@playwright/test");

test("Office links and organisation metadata share the approved details", async ({
  page,
}) => {
  await page.goto("/");
  const footer = page.locator("footer");
  await expect(footer.locator("address")).toHaveText(
    "Office No. 703, Al-Zarooni Building P.O. Box: 186904, Al-Rigga Dubai, UAE",
    { useInnerText: true },
  );
  const phones = ["+971541693343", "+971509948336"];
  const urls = [
    "https://www.linkedin.com/company/145558752/",
    "https://www.instagram.com/cyloo.ai/",
    "https://www.facebook.com/people/Cylooai/61597350720069/",
    "https://x.com/cylooai",
    "https://www.pinterest.com/cylooai/",
    "https://www.threads.com/@cyloo.ai",
  ];
  for (const container of [footer, page.locator("#contact")]) {
    const calls = container.locator('a[href^="tel:"]');
    await expect(calls).toHaveCount(2);
    for (const [i, number] of phones.entries())
      await expect(calls.nth(i)).toHaveAttribute("href", "tel:" + number);
  }
  const social = footer
    .getByRole("navigation", { name: "Social profiles" })
    .getByRole("link");
  await expect(social).toHaveCount(6);
  for (const [i, url] of urls.entries()) {
    const a = social.nth(i);
    await expect(a).toHaveAttribute("href", url);
    await expect(a).toHaveAttribute("target", "_blank");
    await expect(a).toHaveAttribute("rel", "noopener noreferrer");
    await expect(a).toHaveAccessibleName(/Cyloo on /);
  }
  const org = await page
    .locator('script[type="application/ld+json"]')
    .evaluateAll((scripts) =>
      scripts
        .map((s) => JSON.parse(s.textContent))
        .filter((v) => v["@type"] === "Organization"),
    );
  expect(org).toHaveLength(1);
  expect(org[0]).toMatchObject({
    name: "Cyloo",
    url: "https://cyloo.ai",
    sameAs: urls,
    contactPoint: phones.map((telephone) => ({
      "@type": "ContactPoint",
      telephone,
    })),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Office No. 703, Al-Zarooni Building, Al-Rigga",
      addressLocality: "Dubai",
      addressRegion: "Dubai",
      addressCountry: "AE",
      postOfficeBoxNumber: "186904",
    },
  });
  expect(org[0].address).not.toHaveProperty("postalCode");
});
