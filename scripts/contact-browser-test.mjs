import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";
import { chromium } from "playwright";

const root = fileURLToPath(new URL("../frontend", import.meta.url));
const server = await createServer({
  root, define: {
    "import.meta.env.VITE_TURNSTILE_SITE_KEY": JSON.stringify("browser-test"),
    "import.meta.env.VITE_CONTACT_SUPPORT_EMAIL": JSON.stringify("support@example.test")
  },
  server: { host: "127.0.0.1", port: 0, strictPort: false, hmr: false, watch: null }
});
let browser;
try {
  await server.listen();
  browser = await chromium.launch();
  const page = await browser.newPage();
  await page.route("https://challenges.cloudflare.com/turnstile/v0/api.js?*", (route) => route.fulfill({
    contentType: "text/javascript",
    body: "window.turnstile={render(target,options){window.contactTestVerification=options;document.querySelector(target).innerHTML='<input type=\"hidden\" name=\"cf-turnstile-response\" value=\"first-token\">';options.callback('test-token');return 'widget';},reset(){document.querySelector('[name=\"cf-turnstile-response\"]').value='new-token';window.contactTestVerification.callback('new-token');}};"
  }));
  const requests = [];
  let fail = true;
  await page.route("**/api/contact", async (route) => {
    const body = route.request().postDataJSON();
    requests.push(body);
    await route.fulfill({ status: fail ? 503 : 202, contentType: "application/json", body: JSON.stringify(fail ? { error: "Unavailable" } : { id: body.id, status: "received" }) });
  });
  const origin = `http://127.0.0.1:${server.httpServer.address().port}`;
  await page.goto(`${origin}/kanji/䐗`);
  await page.getByRole("link", { name: "Suggest a missing Japanese reading or English meaning" }).click();
  await page.locator('#contactSend:not([disabled])').waitFor();
  assert.equal(await page.locator('[name="subject"]').inputValue(), "Data Inconsistency");
  assert.match(await page.locator('[name="message"]').inputValue(), /Kanji: 䐗 \(U\+4417\)[\s\S]*Source or example of Japanese usage:/);
  assert.equal(requests.length, 0, "Opening the draft never submits it");
  await page.goto(`${origin}/contact`);
  await page.locator('#contactSend:not([disabled])').waitFor();
  assert.equal(await page.locator("header .navigation, header .study-appearance, header .study-support").count(), 3);
  assert.equal(await page.locator('select[name="subject"] option').count(), 6);
  for (const [width, theme, palette] of [[320, "light", "sakura"], [1280, "dark", "sumi"]]) {
    await page.setViewportSize({ width, height: 844 });
    await page.evaluate(([theme, palette]) => {
      document.documentElement.dataset.theme = theme;
      document.documentElement.dataset.colorTheme = palette;
    }, [theme, palette]);
    const subject = page.getByRole("combobox", { name: "Subject" });
    const style = await subject.evaluate((node) => {
      const css = getComputedStyle(node);
      return { height: css.height, radius: css.borderRadius, border: css.borderTopWidth,
        background: css.backgroundColor,
        fontSize: css.fontSize, weight: css.fontWeight,
        fits: node.getBoundingClientRect().right <= innerWidth && document.documentElement.scrollWidth <= innerWidth };
    });
    assert.equal(style.height, "38px");
    assert.equal(style.radius, "10px");
    assert.equal(style.border, "1px");
    assert.equal(style.background, await subject.evaluate((node) => {
      const probe = document.createElement("span");
      probe.style.backgroundColor = getComputedStyle(document.documentElement).getPropertyValue("--card");
      node.after(probe);
      const color = getComputedStyle(probe).backgroundColor;
      probe.remove();
      return color;
    }));
    assert.equal(style.fontSize, "13px");
    assert.equal(style.weight, "500");
    assert.equal(style.fits, true);
    assert.ok(await page.locator("#contactSend").evaluate((node) => {
      const form = node.closest("form");
      const right = form.getBoundingClientRect().right - parseFloat(getComputedStyle(form).paddingRight) - parseFloat(getComputedStyle(form).borderRightWidth);
      return Math.abs(right - node.getBoundingClientRect().right) <= 1;
    }), `Send button aligns with the right edge at ${width}px`);
    await page.locator('[name="email"]').focus();
    await page.keyboard.press("Tab");
    assert.equal(await subject.evaluate((node) => node === document.activeElement && node.matches(":focus-visible")), true);
    assert.equal(await subject.evaluate((node) => getComputedStyle(node).outlineStyle), "solid");
  }
  await page.locator("#contactSend").click();
  assert.equal(requests.length, 0);
  await page.locator('[name="name"]').fill("Test Visitor");
  await page.locator('[name="email"]').fill("visitor@example.test");
  await page.locator('[name="subject"]').selectOption("General Bug Report");
  await page.locator('[name="message"]').fill("Something needs fixing.");
  await page.locator("#contactSend").click();
  await page.waitForFunction(() => document.querySelector("#contactStatus").textContent.includes("could not accept"));
  assert.equal(await page.locator('[name="message"]').inputValue(), "Something needs fixing.");
  fail = false;
  await page.locator("#contactSend").click();
  await page.waitForFunction(() => document.querySelector("#contactSuccess").open);
  assert.match(await page.locator("#contactReference").textContent(), /^[0-9a-f-]{36}$/);
  assert.equal(await page.locator("#contactSupportEmail").textContent(), "support@example.test");
  assert.equal(await page.locator("#contactSpamTip").isHidden(), true);
  assert.equal(requests.length, 2);
  assert.equal(requests[0].subject, "General Bug Report");
  assert.equal(requests[0].id, requests[1].id);
  assert.equal(await page.locator('[name="message"]').inputValue(), "");
  await page.setViewportSize({ width: 390, height: 844 });
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  await page.keyboard.press("Escape");
  assert.equal(await page.evaluate(() => document.querySelector("#contactSuccess").open), false);
  assert.match(await page.locator("#contactStatus").textContent(), /Message received/);

  const shared = await browser.newContext({ reducedMotion: "reduce" });
  await shared.addInitScript(() => { window.__nihonAnalytics = { load() {} }; });
  await shared.route("https://challenges.cloudflare.com/turnstile/v0/api.js?*", (route) => route.fulfill({
    contentType: "text/javascript",
    body: "window.turnstile={render(){return 'widget';}};"
  }));
  const ui = await shared.newPage();
  for (const width of [320, 390, 1280]) {
    await ui.setViewportSize({ width, height: 844 });
    for (const path of ["/", "/kana", "/koza", "/contact", "/kanji/"]) {
      await ui.goto(`${origin}${path}`);
      const banner = ui.locator(".analytics-consent");
      if (await banner.isVisible()) await banner.locator('[data-consent="denied"]').click();
      const trigger = ui.locator(".analytics-consent-trigger");
      assert.equal(await trigger.isVisible(), true, `${path}: consent remains manageable`);
      assert.equal(await trigger.textContent(), "Privacy settings");
      assert.equal(await trigger.evaluate((node) => Boolean(node.closest("main, article, section"))), false, `${path}: consent is outside page content`);
      if (path === "/koza") assert.equal(await ui.locator(".koza-page-footer .analytics-consent-trigger").count(), 1);
      if (path === "/") assert.equal(await ui.locator(".home-footer-layout .analytics-consent-trigger").count(), 1);
      const header = ui.locator("header.study-header").first();
      assert.equal(await header.locator(".brand-name, .cw-brand-name").first().evaluate(
        (node) => node.scrollWidth <= node.clientWidth + 1
      ), true, `${path}: brand fits ${width}px`);
      assert.equal(await header.locator(".study-appearance > .study-support").count(), 1);
      assert.equal(await header.locator(".study-appearance > .study-theme").count(), 0);
      assert.equal(await header.locator(".study-appearance > .study-palette").count(), 1);
      const boxes = await header.locator(".study-sync, .study-palette, .study-support").evaluateAll((nodes) =>
        nodes.map((node) => {
          const box = node.getBoundingClientRect();
          return { left: box.left, right: box.right, top: box.top, bottom: box.bottom };
        }));
      assert.equal(boxes.length, 3);
      assert.ok(boxes[0].right <= boxes[1].left && boxes[1].right <= boxes[2].left, `${path}: header actions are ordered without overlap`);
      assert.ok(boxes.every((box) => box.left >= 0 && box.right <= width), `${path}: header actions fit ${width}px`);
      const overflow = await ui.evaluate(() => ({
        width: document.documentElement.scrollWidth,
        elements: [...document.querySelectorAll("body *")].filter((node) => node.getBoundingClientRect().right > innerWidth + 1)
          .slice(0, 8).map((node) => `${node.tagName}.${node.className}`),
        scrolling: [...document.querySelectorAll("body *")].filter((node) => node.clientWidth && node.scrollWidth > node.clientWidth + 1)
          .slice(0, 8).map((node) => `${node.tagName}.${node.className}:${node.clientWidth}/${node.scrollWidth}`),
      }));
      assert.ok(overflow.width <= width + 1, `${path} ${width}px: no horizontal overflow: ${JSON.stringify(overflow)}`);
      const summary = header.locator(".study-palette > summary");
      await summary.focus();
      await ui.keyboard.press("Enter");
      const panel = header.locator(".study-palette-panel");
      const panelBox = await panel.boundingBox();
      assert.ok(panelBox.x >= 0 && panelBox.x + panelBox.width <= width, `${path}: appearance menu fits ${width}px`);
      assert.equal(await panel.locator('[data-palette]').count(), 6);
      assert.equal(await panel.locator(".study-theme").isVisible(), true);
      const before = await ui.locator("html").getAttribute("data-theme");
      await panel.locator(".study-theme").click();
      assert.notEqual(await ui.locator("html").getAttribute("data-theme"), before);
      assert.equal(await header.locator(".study-palette").getAttribute("open"), null);
      await summary.click();
      await panel.locator('[data-palette="sakura"]').click();
      assert.equal(await ui.locator("html").getAttribute("data-color-theme"), "sakura");
      await summary.click();
      await ui.keyboard.press("Escape");
      assert.equal(await header.locator(".study-palette").getAttribute("open"), null);
    }
  }
  await ui.goto(`${origin}/koza`);
  await ui.locator(".analytics-consent-trigger").click();
  assert.equal(await ui.locator(".analytics-consent").evaluate((node) => node === document.activeElement), true);
  await ui.keyboard.press("Enter");
  assert.equal(await ui.evaluate(() => localStorage.getItem("nihon:analytics-consent-v1")), "denied", "Opening preferences does not change consent");
  await ui.locator('.analytics-consent [data-consent="granted"]').click();
  assert.equal(await ui.evaluate(() => localStorage.getItem("nihon:analytics-consent-v1")), "granted");
  assert.equal(await ui.locator(".analytics-consent-trigger").evaluate((node) => node === document.activeElement), true);
  await ui.locator(".analytics-consent-trigger").click();
  await ui.keyboard.press("Enter");
  assert.equal(await ui.evaluate(() => localStorage.getItem("nihon:analytics-consent-v1")), "granted", "Opening preferences does not revoke consent");
  await ui.locator('.analytics-consent [data-consent="denied"]').click();
  assert.equal(await ui.evaluate(() => localStorage.getItem("nihon:analytics-consent-v1")), "denied");
  await shared.close();
  console.log("Contact form browser checks passed.");
} finally {
  await browser?.close();
  await server.close();
}
