import assert from "node:assert/strict";
import test from "node:test";
import { fromBase64Url, googleSyncAuth, sealJson, toBase64Url, unsealJson } from "../src/google-sync-auth.js";

const SECRET = "unit-test-sync-cookie-secret-32chars!!";

function makeFakeIdToken(claims) {
  const header = toBase64Url(new TextEncoder().encode(JSON.stringify({ alg: "RS256", typ: "JWT" })));
  const payload = toBase64Url(new TextEncoder().encode(JSON.stringify(claims)));
  return `${header}.${payload}.sig`;
}

test("sealJson and unsealJson encrypt, authenticate, and reject tampering", async () => {
  const sealed = await sealJson(SECRET, { kind: "sync_session", refreshToken: "rt_123", iat: 100 });
  assert.match(sealed, /^v1\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/);
  assert.ok(!sealed.includes("rt_123"), "Plaintext refresh token is never visible");

  const opened = await unsealJson(SECRET, sealed);
  assert.equal(opened.refreshToken, "rt_123");

  await assert.rejects(() => unsealJson("wrong-secret-at-least-16-chars", sealed));
  const flipChar = sealed.at(-6) === "A" ? "B" : "A";
  const tampered = `${sealed.slice(0, -6)}${flipChar}${sealed.slice(-5)}`;
  await assert.rejects(() => unsealJson(SECRET, tampered));
});

test("googleSyncAuth handles PKCE login, open-redirect blocking, callback, silent refresh, and logout", async (t) => {
  const env = {
    GOOGLE_SYNC_CLIENT_ID: "test-client-id.apps.googleusercontent.com",
    GOOGLE_SYNC_CLIENT_SECRET: "test-client-secret",
    SYNC_COOKIE_SECRET: SECRET,
    ALLOWED_ORIGINS: "https://nihongotoolkit.pages.dev",
    GOOGLE_OAUTH_AUTH_URL: "https://oauth.example.test/auth",
    GOOGLE_OAUTH_TOKEN_URL: "https://oauth.example.test/token",
    GOOGLE_OAUTH_REVOKE_URL: "https://oauth.example.test/revoke",
  };

  let tokenCalls = [];
  let revokedToken = null;
  let nextRefreshError = false;
  const originalFetch = globalThis.fetch;
  t.after(() => {
    globalThis.fetch = originalFetch;
  });

  globalThis.fetch = async (input, init) => {
    const url = String(input);
    const body = new URLSearchParams(String(init?.body || ""));
    if (url === "https://oauth.example.test/token") {
      tokenCalls.push(Object.fromEntries(body.entries()));
      if (body.get("grant_type") === "authorization_code") {
        assert.equal(body.get("code"), "auth_code_abc");
        assert.ok(body.get("code_verifier")?.length > 20, "PKCE verifier is sent");
        return Response.json({
          access_token: "ya29.initial_access_token",
          refresh_token: "1//initial_refresh_token",
          expires_in: 3599,
          scope: "openid email profile https://www.googleapis.com/auth/drive.appdata",
          id_token: makeFakeIdToken({ email: "learner@gmail.com", name: "Learner" }),
        });
      }
      if (body.get("grant_type") === "refresh_token") {
        if (nextRefreshError) {
          return Response.json({ error: "invalid_grant" }, { status: 400 });
        }
        assert.equal(body.get("refresh_token"), "1//initial_refresh_token");
        return Response.json({
          access_token: "ya29.refreshed_access_token",
          expires_in: 3599,
        });
      }
    }
    if (url === "https://oauth.example.test/revoke") {
      revokedToken = body.get("token");
      return new Response("", { status: 200 });
    }
    throw new Error(`Unexpected fetch: ${url}`);
  };

  // 1. Login blocks untrusted return_to origins and sets PKCE + state cookie
  const evilLogin = await googleSyncAuth(
    new Request("https://api.example.test/api/auth/google/login?return_to=https://evil.example/steal"),
    env,
  );
  assert.equal(evilLogin.status, 302);
  const authRedirect = new URL(evilLogin.headers.get("Location"));
  assert.equal(authRedirect.origin, "https://oauth.example.test");
  assert.equal(authRedirect.searchParams.get("access_type"), "offline");
  assert.equal(authRedirect.searchParams.get("code_challenge_method"), "S256");
  assert.match(authRedirect.searchParams.get("scope"), /drive\.appdata/);
  const stateParam = authRedirect.searchParams.get("state");
  const stateCookie = evilLogin.headers.getSetCookie()[0].split(";")[0];

  // 2. Callback verifies state, exchanges code, sets HttpOnly session cookie, and redirects to safe origin
  const callbackRes = await googleSyncAuth(
    new Request(`https://api.example.test/api/auth/google/callback?code=auth_code_abc&state=${stateParam}`, {
      headers: { Cookie: stateCookie },
    }),
    env,
  );
  assert.equal(callbackRes.status, 302);
  const finalRedirect = new URL(callbackRes.headers.get("Location"));
  assert.equal(finalRedirect.origin, "https://nihongotoolkit.pages.dev", "Open redirect blocked; fell back to allowed origin");
  assert.match(finalRedirect.hash, /^#nihon_sync=/);

  const handoff = JSON.parse(new TextDecoder().decode(fromBase64Url(finalRedirect.hash.slice("#nihon_sync=".length))));
  assert.equal(handoff.accessToken, "ya29.initial_access_token");
  assert.equal(handoff.user.email, "learner@gmail.com");
  assert.ok(handoff.sealedSession.startsWith("v1."));

  // 3. Silent token refresh works without user interaction via Bearer sealedSession
  const refreshRes = await googleSyncAuth(
    new Request("https://api.example.test/api/auth/google/token", {
      method: "POST",
      headers: {
        Origin: "https://nihongotoolkit.pages.dev",
        Authorization: `Bearer ${handoff.sealedSession}`,
      },
    }),
    env,
  );
  assert.equal(refreshRes.status, 200);
  const refreshed = await refreshRes.json();
  assert.equal(refreshed.accessToken, "ya29.refreshed_access_token");
  assert.equal(refreshed.user.email, "learner@gmail.com");

  // 4. Disallowed Origin is rejected with 403
  const forbiddenRes = await googleSyncAuth(
    new Request("https://api.example.test/api/auth/google/token", {
      method: "POST",
      headers: {
        Origin: "https://attacker.example",
        Authorization: `Bearer ${handoff.sealedSession}`,
      },
    }),
    env,
  );
  assert.equal(forbiddenRes.status, 403);

  // 5. Revoked refresh token returns 401 reauth_required
  nextRefreshError = true;
  const expiredRes = await googleSyncAuth(
    new Request("https://api.example.test/api/auth/google/token", {
      method: "POST",
      headers: {
        Origin: "https://nihongotoolkit.pages.dev",
        Authorization: `Bearer ${handoff.sealedSession}`,
      },
    }),
    env,
  );
  assert.equal(expiredRes.status, 401);
  assert.equal((await expiredRes.json()).code, "reauth_required");

  // 6. Logout revokes token with Google and clears cookie
  const logoutRes = await googleSyncAuth(
    new Request("https://api.example.test/api/auth/google/logout", {
      method: "POST",
      headers: {
        Origin: "https://nihongotoolkit.pages.dev",
        Authorization: `Bearer ${handoff.sealedSession}`,
      },
    }),
    env,
  );
  assert.equal(logoutRes.status, 200);
  assert.equal(revokedToken, "1//initial_refresh_token");
});
