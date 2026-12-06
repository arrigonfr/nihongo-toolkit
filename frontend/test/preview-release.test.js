import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import config from "../vite.config.js";
import { editorialTools } from "../editorial-tools.js";

test("production includes the seven released tools in navigation and indexing", () => {
  const previous = process.env.EDITORIAL_PREVIEWS;
  process.env.EDITORIAL_PREVIEWS = "0";
  try {
  const production = config({ mode: "production", command: "build" });
  const index = new URL("../index.html", import.meta.url);
  const menu = production.plugins.find(plugin => plugin.name === "tool-navigation")
    .transformIndexHtml.handler(readFileSync(index, "utf8"), { filename: index.pathname }).html;
  for (const slug of Object.keys(editorialTools)) {
    assert.ok(production.build.rollupOptions.input.some(path => path.endsWith(`/${slug}.html`)));
    assert.ok(menu.includes(`href="./${slug}"`));
    const source = readFileSync(new URL(`../${slug}.html`, import.meta.url), "utf8");
    const result = production.plugins.find(plugin => plugin.name === "tool-navigation")
      .transformIndexHtml.handler(source, { filename: new URL(`../${slug}.html`, import.meta.url).pathname });
    assert.doesNotMatch(result.html, /noindex|nofollow/);
    assert.ok(result.tags.some(tag => tag.attrs?.src === "./src/page-views.js"));
    assert.ok(result.tags.some(tag => tag.attrs?.name === "description"));
  }
  } finally {
    if (previous === undefined) delete process.env.EDITORIAL_PREVIEWS;
    else process.env.EDITORIAL_PREVIEWS = previous;
  }
});
