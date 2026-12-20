// Isolated browser checks. Run with "node scripts/verify-quote.mjs" after npm ci
// and Playwright's Chromium install, or point CHROMIUM_PATH at a local browser.
import assert from "node:assert/strict";
import { chromium } from "@playwright/test";
import { createServer } from "vite";

const server = await createServer({ server: { host: "127.0.0.1", port: 0, hmr: false } });
await server.listen();
const origin = new URL(server.resolvedUrls.local[0]).origin;
let browser;
try {
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const requests = [];
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  // No traffic leaves the local test server, including analytics, mail and storage.
  await page.route("**/*", (route) => {
    const req = route.request();
    const url = new URL(req.url());
    if (url.origin !== origin) return route.abort();
    if (url.pathname.startsWith("/api/")) {
      requests.push({ path: url.pathname, data: req.postDataJSON() });
      if (url.pathname === "/api/contact") return route.fulfill({ json: { success: true } });
      return route.fulfill({ status: 503, json: { error: "No storage in tests" } });
    }
    return route.continue();
  });
  const button = (name) => page.getByRole("button", { name, exact: true });
  const input = (name) => page.locator('input[name="' + name + '"]');
  const chat = page.getByRole("dialog");
  const open = () => page.getByText("Få hjælp til din forespørgsel", { exact: true }).click();
  async function answer(text) {
    await page.getByLabel("Besked til assistenten").fill(text);
    await button("Svar assistenten").click();
  }
  async function contactDetails() {
    await input("name").fill("Test");
    await input("email").fill("test@example.invalid");
    await input("phone").fill("00000000");
  }
  async function noOverflow() {
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, page.url());
  }
  await page.goto(origin + "/kontakt", { timeout: 90000 });
  await button("Reject").click();
  await open();
  await chat.getByText(/Jeg er MAN MALERs virtuelle assistent/).waitFor();
  await answer("Jeg skal have malet vægge og lofter i min lejlighed på 80 m² i 2630. Jeg har kun 3000 kr. Kan jeg få rabat?");
  assert.match(await chat.innerText(), /ikke give rabat/);
  await button("Vælg den mindre opgave").click();
  await answer("Book tiden i morgen med det samme");
  assert.match(await chat.innerText(), /ikke booket/);
  assert.match(await chat.innerText(), /Andre rum og flader er udeladt/);
  await noOverflow();
  await button("Brug i formularen").click();
  assert.equal(await input("postalCode").inputValue(), "2630");
  assert.ok(await page.locator('input[value="walls"]').isChecked());
  assert.ok(!await page.locator('input[value="ceilings"]').isChecked());
  await contactDetails();
  const file = page.locator("#photo-upload");
  await file.setInputFiles({
    name: "test.png", mimeType: "image/png",
    buffer: Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=", "base64"),
  });
  await page.locator('img[alt^="test."]').waitFor();
  await button("Gennemse forespørgsel").click();
  await page.getByText(/Billeder \(1\)/).waitFor();
  assert.deepEqual(requests, [], "Photos and request must stay local before confirmation");
  await button("Ret oplysninger").click();
  await page.locator('button[aria-label*="test."]').click();
  await input("postalCode").fill("2640");
  await button("Gennemse forespørgsel").click();
  const review = page.getByRole("region", { name: "Tjek din forespørgsel" });
  assert.match(await review.innerText(), /Postnummer: 2640/);
  assert.deepEqual(requests, []);
  await button("Bekræft og send forespørgsel").click();
  await page.getByText("Tak for din henvendelse!").waitFor();
  assert.equal(requests.length, 1);
  assert.equal(requests[0].path, "/api/contact");
  assert.deepEqual(Object.keys(requests[0].data).sort(), ["email", "message", "name", "phone", "photos", "services"]);
  assert.match(requests[0].data.message, /2640[\s\S]*ét rum[\s\S]*i morgen/);
  assert.doesNotMatch(requests[0].data.message, /2630|3000|rabat|book|80 m²/i);
  assert.deepEqual(requests[0].data.photos, []);
  console.log("Mobile: smaller scope, booking refusal, local photos, edit and one confirmed request passed.");

  await page.goto(origin + "/kontakt?opgave=renovering");
  await open();
  await answer("Hul i gipsloft på 17 x 8 cm i 4000 den 14/02/2027");
  await button("Brug i formularen").click();
  assert.equal(await input("date").inputValue(), "2027-02-14");
  assert.match(await page.locator("#details").inputValue(), /17 x 8 cm/);
  assert.equal(requests.length, 1);
  await page.goto(origin + "/kontakt?opgave=fraflytning");
  await page.locator('input[name="accessDate"]').waitFor();
  await contactDetails();
  await page.locator("#details").fill("Test af den almindelige formular");
  await button("Send min forespørgsel").click();
  await page.getByText("Tak for din henvendelse!").waitFor();
  assert.deepEqual(requests[1].data.services, ["Maling ved fraflytning"]);
  assert.equal(requests.length, 2);
  console.log("Repair, existing service preselection and unassisted submission passed.");

  for (const width of [320, 390, 768, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    for (const path of ["kontakt", "maler-koebenhavn", "maler-taastrup", "maler-hedehusene", "maler-roskilde", "maler-ballerup", "priser", "ydelser/renovering", "ydelser/mindre-reparationer"]) {
      await page.evaluate((path) => {
        history.pushState({}, "", "/" + path);
        window.dispatchEvent(new PopStateEvent("popstate"));
      }, path);
      await page.locator('link[rel="canonical"][href="https://manmaler.dk/' + path + '"]').waitFor({ state: "attached" });
      await page.locator("main h1").waitFor();
      await noOverflow();
    }
    console.log("No horizontal page overflow at " + width + "px.");
  }
  assert.deepEqual(errors, []);
} finally {
  await browser?.close();
  await server.close();
}
