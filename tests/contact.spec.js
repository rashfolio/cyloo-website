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

test("Contact navigation, metadata, directions and local handoff", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await expect(page.getByText("Talk to us", { exact: true })).toHaveAttribute(
    "href",
    "/contact",
  );
  await page.getByLabel("Toggle menu").click();
  await page
    .locator("header nav")
    .getByText("Contact", { exact: true })
    .click();
  await expect(page.getByLabel("Toggle menu")).toHaveAttribute(
    "aria-expanded",
    "false",
  );
  await expect(page).toHaveURL("/contact");
  await expect(page).toHaveTitle(
    "Contact Cyloo | Intelligent Business Technology",
  );
  await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
    "href",
    "https://cyloo-website-kcg4.vercel.app/contact",
  );
  await expect(page.locator("footer a[href='/contact']")).toHaveCount(1);
  const map = new URL(
    await page
      .getByRole("link", { name: "Get directions" })
      .first()
      .getAttribute("href"),
  );
  expect(map.searchParams.get("destination")).toBe(
    "Office No. 703, Al-Zarooni Building, Al-Rigga, Dubai, UAE",
  );
  await expect(page.getByTitle(/Google Maps search for Cyloo/)).toHaveAttribute(
    "src",
    /www\.google\.com\/maps\?q=/,
  );
  const form = page.locator("form");
  await form.locator("button").click();
  await expect(form.locator("input:invalid")).toHaveCount(2);
  await page.getByLabel("Full name").fill("Sample Visitor");
  await page.getByLabel("Work email").fill("test@example.org");
  await page.getByLabel("How can we help?").selectOption("CRM");
  await page.getByLabel("Tell us more").fill("CRM & ERP");
  await page.getByLabel("Phone number").fill("+971 50 000 0000");
  if (await form.getByText("Prepare email").count()) {
    await form.locator("button").click();
    await expect(form.getByRole("status")).toContainText(
      "Nothing has been sent",
    );
    await expect(form.getByText("Open email app")).toHaveAttribute(
      "href",
      /^mailto:hello@cyloo.ai.*CRM%20%26%20ERP/,
    );
  }
});

test("Contact map is a lazy responsive interactive Google Maps embed", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/contact");
  const map = page.getByTitle(/Google Maps search for Cyloo Dubai Office/);
  await expect(map).toHaveAttribute("loading", "lazy");
  await expect(map).toHaveAttribute("allowfullscreen", "");
  const source = new URL(await map.getAttribute("src"));
  expect(source.hostname).toBe("www.google.com");
  expect(source.searchParams.get("output")).toBe("embed");
  const box = await map.boundingBox();
  expect(box.height).toBeGreaterThanOrEqual(280);
  expect(box.width).toBeLessThanOrEqual(390);
});
test("Every public page includes a single accessible WhatsApp shortcut", async ({
  page,
}) => {
  for (const path of [
    "/",
    "/contact",
    ...["crm", "property", "erp", "pos", "e-invoicing"].map(
      (s) => "/products/" + s,
    ),
  ]) {
    await page.goto(path);
    const link = page.getByRole("link", {
      name: "Chat with Cyloo on WhatsApp",
    });
    await expect(link).toHaveCount(1);
    await expect(link).toHaveAttribute("target", "_blank");
    const url = new URL(await link.getAttribute("href"));
    expect(url.origin + url.pathname).toBe("https://wa.me/971541693343");
    expect(url.searchParams.get("text")).toBe(
      "Hi Cyloo, I'd like to know more about your products and solutions.",
    );
    await link.focus();
    await expect(link).toBeFocused();
  }
});

test("The WhatsApp shortcut clears form actions and footer links", async ({
  page,
}) => {
  await page.goto("/contact");
  for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 820 });
    const covered = await page.evaluate(() => {
      const edge = document
        .querySelector(".whatsapp")
        .getBoundingClientRect().left;
      return [...document.querySelectorAll("form button,footer a")]
        .filter((a) => a.getBoundingClientRect().right > edge + 1)
        .map((a) => a.textContent);
    });
    expect(covered, String(width)).toEqual([]);
  }
});
