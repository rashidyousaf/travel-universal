import { test, expect } from "@playwright/test";

test("all primary routes render with headings and page metadata", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const path of [
    "/",
    "/about",
    "/services",
    "/umrah-packages",
    "/international-tours",
    "/visit-visa",
    "/air-ticketing",
    "/destinations",
    "/contact",
    "/privacy-policy",
    "/destinations/turkey",
  ]) {
    await page.goto(path);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page).toHaveTitle(/Nice Way Travel/);
    expect(
      await page
        .locator('meta[name="description"]')
        .last()
        .getAttribute("content"),
    ).toBeTruthy();
  }
  expect(errors).toEqual([]);
  await page.goto("/not-a-page");
  await expect(page.locator("h1")).toContainText("detour");
});

test("responsive layouts and mobile navigation", async ({ page }) => {
  for (const width of [360, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await expect(page.locator("h1")).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
    if (width === 390) {
      await page.getByRole("button", { name: "Open menu" }).click();
      await page
        .locator("nav")
        .getByRole("link", { name: "About us", exact: true })
        .click();
      await expect(page).toHaveURL(/\/about$/);
      await expect(
        page.getByRole("button", { name: "Open menu" }),
      ).toHaveAttribute("aria-expanded", "false");
    }
  }
});

test("inquiry validation, query prefill, and safe placeholder handling", async ({
  page,
}) => {
  await page.goto("/contact?destination=Dubai&service=umrah&package=family");
  await expect(page.locator('select[name="destination"]')).toHaveValue("Dubai");
  await expect(page.locator('select[name="service"]')).toHaveValue("umrah");
  await page.getByRole("button", { name: "Plan my trip" }).click();
  expect(
    await page
      .locator('input[name="name"]')
      .evaluate((el) => el.validity.valueMissing),
  ).toBeTruthy();
  await page.locator('input[name="name"]').fill("Test Traveler");
  await page.locator('input[name="phone"]').fill("+923001234567");
  await page.locator('input[name="departure"]').fill("Lahore");
  await page.locator('input[name="date"]').fill("2027-12-01");
  await page.getByRole("button", { name: "Plan my trip" }).click();
  await expect(page.getByRole("status")).toContainText(
    "Sending is not available in this preview",
  );
});

test("configured inquiry opens an encoded WhatsApp message without sending it", async ({
  page,
}) => {
  await page.route("**/src/config/agency.config.js*", async (route) => {
    const response = await route.fetch();
    const body = (await response.text())
      .replace("configured: false", "configured: true")
      .replace('whatsapp: "+92XXXXXXXXXX"', 'whatsapp: "+923001234567"');
    await route.fulfill({ response, body });
  });
  await page.addInitScript(() => {
    window.open = (url) => {
      window.__inquiryUrl = url;
      return null;
    };
  });
  await page.goto("/contact?destination=Dubai&service=umrah&package=family");
  await page.locator('input[name="name"]').fill("Test & Traveler");
  await page.locator('input[name="phone"]').fill("+923001234567");
  await page.locator('input[name="departure"]').fill("Lahore");
  await page.locator('input[name="date"]').fill("2027-12-01");
  await page.getByRole("button", { name: "Plan my trip" }).click();
  const url = await page.evaluate(() => window.__inquiryUrl);
  expect(url).toContain("https://wa.me/923001234567?text=");
  expect(decodeURIComponent(url)).toContain("Test & Traveler");
  expect(decodeURIComponent(url)).toContain("Family Umrah");
  await expect(page.getByRole("status")).toContainText("Your inquiry is ready");
});

test("white-label colors and feature toggles apply throughout the site", async ({
  page,
}) => {
  await page.route("**/src/config/agency.config.js*", async (route) => {
    const response = await route.fetch();
    let body = await response.text();
    body = body
      .replaceAll("Nice Way Travel", "Atlas Travel")
      .replaceAll("#F58220", "#3478A2");
    for (const feature of [
      "showUmrah",
      "showVisa",
      "showFlights",
      "showHotels",
      "showInternationalTours",
      "showTestimonials",
      "showBookingForm",
    ])
      body = body.replace(
        new RegExp(`${feature}: true`, "g"),
        `${feature}: false`,
      );
    body = body.replace("showBlog: false", "showBlog: true");
    await route.fulfill({ response, body });
  });
  await page.goto("/");
  await expect(page).toHaveTitle(/Atlas Travel/);
  expect(
    await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue("--primary"),
    ),
  ).toBe("#3478A2");
  await expect(page.locator(".booking-search")).toHaveCount(0);
  await expect(page.locator(".umrah-section")).toHaveCount(0);
  await expect(page.locator(".testimonials")).toHaveCount(0);
  await expect(page.locator(".journal-grid")).toBeVisible();
  await expect(page.locator(".service-card")).toHaveCount(2);
  await expect(
    page.locator("nav").getByRole("link", { name: "Umrah packages" }),
  ).toHaveCount(0);
  await page.goto("/umrah-packages");
  await expect(page.locator("h1")).toContainText("detour");
});

test("desktop and mobile screenshots", async ({ page }) => {
  async function prepareScreenshot() {
    await page.evaluate(async () => {
      await document.fonts.ready;
      for (let y = 0; y < document.body.scrollHeight; y += 650) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 70));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForFunction(() =>
      [...document.images].every((img) => img.complete),
    );
    const missing = await page.evaluate(() =>
      [...document.images]
        .filter((img) => !img.naturalWidth)
        .map((img) => img.src),
    );
    expect(missing).toEqual([]);
    await page.waitForTimeout(600);
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  await prepareScreenshot();
  await page.screenshot({
    path: "test-results/home-desktop.png",
    fullPage: true,
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await prepareScreenshot();
  await page.screenshot({
    path: "test-results/home-mobile.png",
    fullPage: true,
  });
});
