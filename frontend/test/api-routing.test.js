import test from "node:test";
import assert from "node:assert/strict";
import { createServer as createHttpServer } from "node:http";
import { createServer as createViteServer } from "vite";
import config from "../vite.config.js";

test("development proxies API paths and preserves their query strings", async () => {
  const viteConfig = config({ mode: "development", command: "serve", isPreview: false });
  assert.equal(viteConfig.server.proxy["/api"], "http://127.0.0.1:3000");
  const backend = createHttpServer((request, response) => {
    response.setHeader("Content-Type", "application/json");
    response.end(JSON.stringify({ url: request.url }));
  });
  await new Promise((resolve) => backend.listen(0, "127.0.0.1", resolve));
  let vite;
  try {
    vite = await createViteServer({
      configFile: false,
      server: {
        host: "127.0.0.1",
        port: 0,
        proxy: { "/api": `http://127.0.0.1:${backend.address().port}` },
      },
    });
    await vite.listen();
    for (const path of ["/api/words/batch?level=all&limit=100", "/api/kanji/batch?mode=meaning&level=5%2C4"]) {
      const response = await fetch(`http://127.0.0.1:${vite.httpServer.address().port}${path}`);
      assert.equal(response.status, 200);
      assert.equal((await response.json()).url, path);
    }
  } finally {
    if (vite) await vite.close();
    await new Promise((resolve, reject) => backend.close((error) => error ? reject(error) : resolve()));
  }
});

test("Cloudflare Pages builds require a valid Worker HTTPS origin", () => {
  const previousPages = process.env.CF_PAGES;
  const previousApi = process.env.VITE_API_BASE_URL;
  try {
    process.env.CF_PAGES = "1";
    for (const value of ["", "http://example.com", "https://example.com/api"]) {
      process.env.VITE_API_BASE_URL = value;
      assert.throws(() => config({ mode: "production", command: "build" }), /VITE_API_BASE_URL/);
    }
    process.env.VITE_API_BASE_URL = "https://worker.example.com";
    assert.doesNotThrow(() => config({ mode: "production", command: "build" }));
  } finally {
    if (previousPages === undefined) delete process.env.CF_PAGES;
    else process.env.CF_PAGES = previousPages;
    if (previousApi === undefined) delete process.env.VITE_API_BASE_URL;
    else process.env.VITE_API_BASE_URL = previousApi;
  }
});
