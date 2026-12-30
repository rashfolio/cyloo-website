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
  await expect(page.getByText("Talk to our team", { exact: true })).toHaveAttribute(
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
    "Al Zarooni Building, 71 Al Rigga Road, Dubai, UAE",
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
  await page.getByLabel("I'm interested in").selectOption("CRM");
  await page.getByLabel("How can we help?").fill("CRM & ERP");
  await page.getByLabel("Phone number").fill("+971 50 000 0000");
  if (await form.getByText("Prepare email").count()) {
    await form.locator("button").click();
    await expect(form.getByRole("status")).toContainText(
      "Nothing has been sent",
    );
    await expect(form.getByText("Open email app")).toHaveAttribute(
      "href",
      /^mailto:sales@cyloo.ai.*CRM%20%26%20ERP/,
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
      "Hello Cyloo, I would like to learn more about your UAE E-Invoicing platform and arrange a demo.",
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
      return [
        ...document.querySelectorAll(
          "form button,form input,form select,form textarea,footer a",
        ),
      ]
        .filter((a) => a.getBoundingClientRect().right > edge + 1)
        .map((a) => a.textContent);
    });
    expect(covered, String(width)).toEqual([]);
  }
});

test("Office map and actions resolve to one building, directory routes to approved mailboxes", async ({
  page,
}) => {
  await page.goto("/contact");
  const target = new URL(
    await page.locator("iframe").getAttribute("src"),
  ).searchParams.get("q");
  expect(target).toBe("Al Zarooni Building, 71 Al Rigga Road, Dubai, UAE");
  for (const [name, param] of [
    ["Get directions", "destination"],
    ["Open in Google Maps", "query"],
  ]) {
    const link = page.getByRole("link", { name });
    expect(
      new URL(await link.getAttribute("href")).searchParams.get(param),
    ).toBe(target);
  }
  expect(
    await page
      .locator("#teams a")
      .evaluateAll((links) => links.map((a) => a.href)),
  ).toEqual(
    ["hello", "sales", "sales", "support", "finance"].map(
      (s) => "mailto:" + s + "@cyloo.ai",
    ),
  );
  await expect(page.locator('main address a[href^="tel:"]')).toHaveCount(2);
  await expect(
    page.locator('main address a[href^="https://wa.me/"]'),
  ).toHaveAttribute("href", /^https:\/\/wa.me\/971541693343\?/);
});

test("Accessible errors, keyboard correction and topic-specific drafts", async ({
  page,
}) => {
  await page.goto("/contact");
  const form = page.locator("form");
  const submit = form.locator("button");
  await submit.click();
  const name = page.getByLabel("Full name");
  await expect(name).toBeFocused();
  await expect(name).toHaveAccessibleDescription("Enter your full name.");
  await expect(form.locator("[aria-invalid=true]")).toHaveCount(4);
  await name.fill("Example");
  await page.keyboard.press("Tab");
  const email = page.getByLabel("Work email");
  await expect(email).toBeFocused();
  await email.fill("name@localhost");
  await submit.click();
  await expect(email).toBeFocused();
  await email.fill("name@example.org");
  await page.getByLabel("How can we help?").fill("Test enquiry");
  const topic = form.locator("select");
  await expect(topic.locator("option:not(:disabled)")).toHaveCount(12);
  if ((await submit.innerText()) === "Prepare email") {
    for (const [label, box] of [
      ["Technical Support", "support"],
      ["Investment Opportunities", "hello"],
      ["Strategic Partnerships", "sales"],
      ["General Enquiry", "hello"],
    ]) {
      await topic.selectOption(label);
      await expect(form.getByRole("link")).toHaveCount(0);
      await submit.click();
      const draft = new URL(await form.getByRole("link").getAttribute("href"));
      expect(draft.pathname).toBe(box + "@cyloo.ai");
      expect(draft.searchParams.get("subject")).toContain(label);
      await expect(submit).toBeDisabled();
    }
  }
});
for (const colorScheme of ["light", "dark"])
  test(
    "Contact layout and reduced motion in " + colorScheme,
    async ({ page }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
      await page.goto("/contact");
      await expect(page.locator("html")).toHaveAttribute(
        "data-theme",
        colorScheme,
      );
      await page.evaluate(() => document.fonts.ready);
      for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920]) {
        await page.setViewportSize({ width, height: 844 });
        const issues = await page.evaluate(() =>
          [
            ...document.querySelectorAll(
              "html,main h1,main h2,form,main a,main p,form label,form select",
            ),
          ]
            .filter(
              (e) => e.clientWidth > 0 && e.scrollWidth > e.clientWidth + 1,
            )
            .map((e) => e.tagName),
        );
        expect(issues, String(width)).toEqual([]);
      }
      expect(
        await page
          .locator("form")
          .evaluate((el) => getComputedStyle(el).animationName),
      ).toBe("none");
    },
  );

test("Contact icons share their optical grid and preserve filled brand glyphs", async ({
  page,
}) => {
  await page.goto("/contact");
  const icons = page.locator("#teams svg");
  await expect(icons).toHaveCount(5);
  for (const [i, name] of [
    "mail",
    "briefcase-business",
    "handshake",
    "headset",
    "wallet",
  ].entries()) {
    await expect(icons.nth(i)).toHaveClass(new RegExp("lucide-" + name));
    await expect(icons.nth(i)).toHaveAttribute("width", "22");
  }
  for (const icon of await page.locator("main .lucide").all()) {
    await expect(icon).toHaveAttribute("stroke-width", "1.75");
    await expect(icon).toHaveAttribute("aria-hidden", "true");
  }
  const office = page.locator("main address a[href^='https://wa.me/']");
  const floating = page.locator(".whatsapp");
  await expect(office).toHaveAttribute(
    "href",
    await floating.getAttribute("href"),
  );
  await expect(office.locator("path")).toHaveAttribute(
    "d",
    await floating.locator("path").getAttribute("d"),
  );
  await expect(floating.locator("svg")).toHaveAttribute("width", "28");
  await expect(page.locator("main textarea")).toHaveCSS("min-height", "104px");
  for (const [index, brand] of [
    "linkedin",
    "instagram",
    "facebook",
    "x",
    "pinterest",
    "threads",
  ].entries()) {
    const link = page.locator(".socialLinks a").nth(index);
    await expect(link.locator("use")).toHaveAttribute(
      "href",
      "/brand/social.svg#" + brand,
    );
    await expect(link.locator("svg")).toHaveAttribute("fill", "currentColor");
    await expect(link).toHaveCSS("width", "44px");
  }
});
test("Map framing, accessible actions and shortcut clearance", async ({
  page,
}) => {
  await page.goto("/contact");
  await expect(page.locator("figcaption")).toContainText(
    "Al-Zarooni Building · Office 703",
  );
  for (const name of ["Get directions", "Open in Google Maps"]) {
    const action = page.getByRole("link", { name });
    await expect(action).toHaveAttribute("target", "_blank");
    await expect(action).toHaveAttribute("rel", "noopener noreferrer");
    await action.focus();
    await expect(action).toBeFocused();
    await expect(action.locator("svg")).toHaveAttribute("width", "16");
  }
  for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 844 });
    const map = await page.locator("iframe").boundingBox();
    const button = await page.locator(".whatsapp").boundingBox();
    expect(map.x + map.width).toBeLessThanOrEqual(button.x);
    expect(button.width).toBeGreaterThanOrEqual(width <= 850 ? 48 : 52);
    expect(button.height).toBe(button.width);
    expect(map.height).toBeCloseTo(
      Math.max(280, map.width * (width <= 620 ? 0.75 : 0.625)),
      0,
    );
  }
});
