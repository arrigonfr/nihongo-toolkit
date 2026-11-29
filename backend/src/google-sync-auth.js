// @ts-check

const GOOGLE_AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth";
const GOOGLE_TOKEN_URL = "https://oauth2.googleapis.com/token";
const GOOGLE_REVOKE_URL = "https://oauth2.googleapis.com/revoke";
const DRIVE_APPDATA_SCOPE = "https://www.googleapis.com/auth/drive.appdata";
const OAUTH_SCOPES = `openid email profile ${DRIVE_APPDATA_SCOPE}`;

const STATE_COOKIE = "nihon_oauth_state";
const SESSION_COOKIE = "nihon_sync_session";
const STATE_MAX_AGE = 600;
const SESSION_MAX_AGE = 180 * 24 * 60 * 60;

/** @type {Map<string, Promise<CryptoKey>>} */
const derivedKeys = new Map();

/**
 * @param {Uint8Array} bytes
 */
export function toBase64Url(bytes) {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

/**
 * @param {string} value
 */
export function fromBase64Url(value) {
  if (!/^[A-Za-z0-9_-]+$/.test(value)) throw new Error("Invalid base64url token.");
  const padded = value.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((value.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

/**
 * @param {string} leftText
 * @param {string} rightText
 */
function constantTimeEqual(leftText, rightText) {
  const encoder = new TextEncoder();
  const left = encoder.encode(leftText);
  const right = encoder.encode(rightText);
  if (left.length !== right.length) return false;
  let diff = 0;
  for (let i = 0; i < left.length; i++) diff |= left[i] ^ right[i];
  return diff === 0;
}

/**
 * @param {string} secret
 */
function getAesKey(secret) {
  let pending = derivedKeys.get(secret);
  if (!pending) {
    pending = (async () => {
      const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`nihon-sync-v1:${secret}`));
      return crypto.subtle.importKey("raw", digest, { name: "AES-GCM" }, false, ["encrypt", "decrypt"]);
    })();
    if (derivedKeys.size >= 8) {
      const oldest = derivedKeys.keys().next().value;
      if (oldest !== undefined) derivedKeys.delete(oldest);
    }
    derivedKeys.set(secret, pending);
  }
  return pending;
}

/**
 * @param {string} secret
 * @param {Record<string, unknown>} payload
 */
export async function sealJson(secret, payload) {
  const key = await getAesKey(secret);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const plaintext = new TextEncoder().encode(JSON.stringify(payload));
  const ciphertext = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, plaintext));
  return `v1.${toBase64Url(iv)}.${toBase64Url(ciphertext)}`;
}

/**
 * @param {string} secret
 * @param {string} token
 * @returns {Promise<Record<string, any>>}
 */
export async function unsealJson(secret, token) {
  const parts = String(token || "").split(".");
  if (parts.length !== 3 || parts[0] !== "v1") throw new Error("Unsupported token format.");
  const iv = fromBase64Url(parts[1]);
  if (iv.byteLength !== 12) throw new Error("Invalid token IV.");
  const ciphertext = fromBase64Url(parts[2]);
  const key = await getAesKey(secret);
  const plaintext = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, ciphertext);
  const parsed = JSON.parse(new TextDecoder().decode(plaintext));
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("Invalid token payload.");
  return parsed;
}

/**
 * @param {Record<string, any>} env
 */
export function googleSyncConfigured(env) {
  return Boolean(
    typeof env?.GOOGLE_SYNC_CLIENT_ID === "string" &&
      env.GOOGLE_SYNC_CLIENT_ID.trim() &&
      typeof env?.GOOGLE_SYNC_CLIENT_SECRET === "string" &&
      env.GOOGLE_SYNC_CLIENT_SECRET.trim() &&
      typeof env?.SYNC_COOKIE_SECRET === "string" &&
      env.SYNC_COOKIE_SECRET.trim().length >= 16,
  );
}

/**
 * @param {URL} url
 * @param {Record<string, any>} env
 */
function allowedOriginsFor(url, env) {
  return [
    url.origin,
    ...String(env?.ALLOWED_ORIGINS || "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean),
  ];
}

/**
 * @param {string | null} header
 */
function parseCookies(header) {
  /** @type {Record<string, string>} */
  const out = {};
  if (!header) return out;
  for (const part of header.split(";")) {
    const eq = part.indexOf("=");
    if (eq <= 0) continue;
    const name = part.slice(0, eq).trim();
    const rawValue = part.slice(eq + 1).trim();
    if (name) {
      try {
        out[name] = decodeURIComponent(rawValue);
      } catch {
        out[name] = rawValue;
      }
    }
  }
  return out;
}

/**
 * @param {string} name
 * @param {string} value
 * @param {{ maxAge: number, secure: boolean, path?: string }} options
 */
function formatCookie(name, value, { maxAge, secure, path = "/api/auth/google" }) {
  const attrs = [
    `${name}=${encodeURIComponent(value)}`,
    `Path=${path}`,
    `Max-Age=${maxAge}`,
    "HttpOnly",
    "SameSite=Lax",
  ];
  if (secure) attrs.push("Secure");
  return attrs.join("; ");
}

/**
 * @param {string | null} candidate
 * @param {string[]} allowedOrigins
 * @param {URL} requestUrl
 */
function resolveReturnTo(candidate, allowedOrigins, requestUrl) {
  const defaultOrigin = allowedOrigins.find((origin) => origin !== requestUrl.origin) || requestUrl.origin;
  if (candidate) {
    try {
      const parsed = new URL(candidate);
      if ((parsed.protocol === "http:" || parsed.protocol === "https:") && allowedOrigins.includes(parsed.origin)) {
        parsed.hash = "";
        return parsed.toString();
      }
    } catch {}
  }
  return `${defaultOrigin}/`;
}

/**
 * @param {string} baseReturnTo
 * @param {string} fragmentKey
 * @param {string} fragmentValue
 * @param {string[]} cookies
 */
function redirectWithFragment(baseReturnTo, fragmentKey, fragmentValue, cookies = []) {
  const target = new URL(baseReturnTo);
  target.hash = `${fragmentKey}=${fragmentValue}`;
  const headers = new Headers({
    Location: target.toString(),
    "Cache-Control": "no-store",
  });
  for (const cookie of cookies) headers.append("Set-Cookie", cookie);
  return new Response(null, { status: 302, headers });
}

/**
 * @param {string | undefined} idToken
 */
function extractProfileFromIdToken(idToken) {
  if (typeof idToken !== "string") return { email: "", name: "", picture: "" };
  const parts = idToken.split(".");
  if (parts.length < 2) return { email: "", name: "", picture: "" };
  try {
    const claims = JSON.parse(new TextDecoder().decode(fromBase64Url(parts[1])));
    const email = typeof claims.email === "string" ? claims.email.slice(0, 160) : "";
    const name = typeof claims.name === "string" ? claims.name.slice(0, 120) : "";
    const picture =
      typeof claims.picture === "string" && /^https:\/\//i.test(claims.picture) ? claims.picture.slice(0, 500) : "";
    return { email, name, picture };
  } catch {
    return { email: "", name: "", picture: "" };
  }
}

/**
 * @param {string} verifier
 */
async function pkceChallenge(verifier) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier));
  return toBase64Url(new Uint8Array(digest));
}

/**
 * @param {Request} request
 * @param {Record<string, string>} cookies
 */
function readSealedSessionToken(request, cookies) {
  const auth = request.headers.get("Authorization") || "";
  const match = /^Bearer\s+(\S+)$/i.exec(auth.trim());
  if (match) return match[1];
  return cookies[SESSION_COOKIE] || "";
}

/**
 * @param {Request} request
 * @param {Record<string, any>} env
 * @param {{ waitUntil?: (promise: Promise<unknown>) => void }} [_ctx]
 */
export async function googleSyncAuth(request, env, _ctx) {
  const url = new URL(request.url);
  const allowed = allowedOriginsFor(url, env);
  const secure = url.protocol === "https:";
  const origin = request.headers.get("Origin");
  const corsHeaders = new Headers({ "Cache-Control": "no-store", Vary: "Origin" });

  if (origin) {
    if (!allowed.includes(origin)) {
      return Response.json({ error: "Origin is not allowed." }, { status: 403, headers: corsHeaders });
    }
    corsHeaders.set("Access-Control-Allow-Origin", origin);
    corsHeaders.set("Access-Control-Allow-Credentials", "true");
  }

  if (request.method === "OPTIONS") {
    corsHeaders.set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    corsHeaders.set("Access-Control-Allow-Headers", "Authorization, Content-Type");
    return new Response(null, { status: 204, headers: corsHeaders });
  }

  if (url.pathname === "/api/auth/google/status" && request.method === "GET") {
    return Response.json({ configured: googleSyncConfigured(env) }, { status: 200, headers: corsHeaders });
  }

  const redirectUri = String(env?.GOOGLE_SYNC_REDIRECT_URI || `${url.origin}/api/auth/google/callback`);
  const authEndpoint = String(env?.GOOGLE_OAUTH_AUTH_URL || GOOGLE_AUTH_URL);
  const tokenEndpoint = String(env?.GOOGLE_OAUTH_TOKEN_URL || GOOGLE_TOKEN_URL);
  const revokeEndpoint = String(env?.GOOGLE_OAUTH_REVOKE_URL || GOOGLE_REVOKE_URL);

  if (url.pathname === "/api/auth/google/login") {
    if (request.method !== "GET") {
      return Response.json({ error: "Method not allowed." }, { status: 405, headers: corsHeaders });
    }
    const returnTo = resolveReturnTo(url.searchParams.get("return_to"), allowed, url);
    if (!googleSyncConfigured(env)) {
      return redirectWithFragment(returnTo, "nihon_sync_error", "unconfigured");
    }
    const state = toBase64Url(crypto.getRandomValues(new Uint8Array(18)));
    const verifier = toBase64Url(crypto.getRandomValues(new Uint8Array(32)));
    const challenge = await pkceChallenge(verifier);
    const nowSec = Math.floor(Date.now() / 1000);
    const sealedState = await sealJson(env.SYNC_COOKIE_SECRET, {
      kind: "oauth_state",
      state,
      verifier,
      returnTo,
      exp: nowSec + STATE_MAX_AGE,
    });
    const googleUrl = new URL(authEndpoint);
    googleUrl.searchParams.set("client_id", env.GOOGLE_SYNC_CLIENT_ID.trim());
    googleUrl.searchParams.set("redirect_uri", redirectUri);
    googleUrl.searchParams.set("response_type", "code");
    googleUrl.searchParams.set("scope", OAUTH_SCOPES);
    googleUrl.searchParams.set("access_type", "offline");
    googleUrl.searchParams.set("prompt", "consent select_account");
    googleUrl.searchParams.set("include_granted_scopes", "true");
    googleUrl.searchParams.set("state", state);
    googleUrl.searchParams.set("code_challenge", challenge);
    googleUrl.searchParams.set("code_challenge_method", "S256");

    const headers = new Headers({
      Location: googleUrl.toString(),
      "Cache-Control": "no-store",
      "Set-Cookie": formatCookie(STATE_COOKIE, sealedState, { maxAge: STATE_MAX_AGE, secure }),
    });
    return new Response(null, { status: 302, headers });
  }

  if (url.pathname === "/api/auth/google/callback") {
    if (request.method !== "GET") {
      return Response.json({ error: "Method not allowed." }, { status: 405, headers: corsHeaders });
    }
    const fallbackReturn = resolveReturnTo(null, allowed, url);
    if (!googleSyncConfigured(env)) {
      return redirectWithFragment(fallbackReturn, "nihon_sync_error", "unconfigured");
    }
    const cookies = parseCookies(request.headers.get("Cookie"));
    const clearStateCookie = formatCookie(STATE_COOKIE, "", { maxAge: 0, secure });
    const rawStateCookie = cookies[STATE_COOKIE];
    if (!rawStateCookie) {
      return redirectWithFragment(fallbackReturn, "nihon_sync_error", "expired_state", [clearStateCookie]);
    }
    /** @type {Record<string, any>} */
    let oauthState;
    try {
      oauthState = await unsealJson(env.SYNC_COOKIE_SECRET, rawStateCookie);
    } catch {
      return redirectWithFragment(fallbackReturn, "nihon_sync_error", "invalid_state", [clearStateCookie]);
    }
    const returnTo = resolveReturnTo(oauthState.returnTo, allowed, url);
    const nowSec = Math.floor(Date.now() / 1000);
    const returnedState = url.searchParams.get("state") || "";
    if (
      oauthState.kind !== "oauth_state" ||
      typeof oauthState.state !== "string" ||
      typeof oauthState.verifier !== "string" ||
      typeof oauthState.exp !== "number" ||
      oauthState.exp < nowSec ||
      !returnedState ||
      !constantTimeEqual(returnedState, oauthState.state)
    ) {
      return redirectWithFragment(returnTo, "nihon_sync_error", "invalid_state", [clearStateCookie]);
    }
    const oauthError = url.searchParams.get("error");
    if (oauthError) {
      const code = oauthError === "access_denied" ? "cancelled" : "oauth_failed";
      return redirectWithFragment(returnTo, "nihon_sync_error", code, [clearStateCookie]);
    }
    const code = url.searchParams.get("code") || "";
    if (!code) {
      return redirectWithFragment(returnTo, "nihon_sync_error", "oauth_failed", [clearStateCookie]);
    }

    try {
      const tokenResponse = await fetch(tokenEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          code,
          client_id: env.GOOGLE_SYNC_CLIENT_ID.trim(),
          client_secret: env.GOOGLE_SYNC_CLIENT_SECRET.trim(),
          redirect_uri: redirectUri,
          grant_type: "authorization_code",
          code_verifier: oauthState.verifier,
        }),
        signal: AbortSignal.timeout(10000),
      });
      if (!tokenResponse.ok) {
        return redirectWithFragment(returnTo, "nihon_sync_error", "token_exchange_failed", [clearStateCookie]);
      }
      const tokenData = /** @type {Record<string, any>} */ (await tokenResponse.json());
      const accessToken = typeof tokenData.access_token === "string" ? tokenData.access_token : "";
      const refreshToken = typeof tokenData.refresh_token === "string" ? tokenData.refresh_token : "";
      const grantedScope = typeof tokenData.scope === "string" ? tokenData.scope : "";
      const expiresIn =
        typeof tokenData.expires_in === "number" && tokenData.expires_in > 0 ? Math.floor(tokenData.expires_in) : 3599;

      if (grantedScope && !grantedScope.split(/\s+/).includes(DRIVE_APPDATA_SCOPE)) {
        return redirectWithFragment(returnTo, "nihon_sync_error", "missing_drive_scope", [clearStateCookie]);
      }
      if (!accessToken || !refreshToken) {
        return redirectWithFragment(returnTo, "nihon_sync_error", "missing_refresh_token", [clearStateCookie]);
      }

      const user = extractProfileFromIdToken(tokenData.id_token);
      const sealedSession = await sealJson(env.SYNC_COOKIE_SECRET, {
        kind: "sync_session",
        refreshToken,
        user,
        iat: nowSec,
      });
      const sessionCookie = formatCookie(SESSION_COOKIE, sealedSession, { maxAge: SESSION_MAX_AGE, secure });
      const handoff = toBase64Url(
        new TextEncoder().encode(
          JSON.stringify({
            sealedSession,
            accessToken,
            expiresIn,
            user,
          }),
        ),
      );
      return redirectWithFragment(returnTo, "nihon_sync", handoff, [clearStateCookie, sessionCookie]);
    } catch {
      return redirectWithFragment(returnTo, "nihon_sync_error", "network_error", [clearStateCookie]);
    }
  }

  if (url.pathname === "/api/auth/google/token") {
    if (request.method !== "POST") {
      return Response.json({ error: "Method not allowed." }, { status: 405, headers: corsHeaders });
    }
    if (!googleSyncConfigured(env)) {
      return Response.json({ error: "Google sync is not configured." }, { status: 503, headers: corsHeaders });
    }
    const cookies = parseCookies(request.headers.get("Cookie"));
    const rawToken = readSealedSessionToken(request, cookies);
    if (!rawToken) {
      return Response.json({ error: "Not signed in.", code: "unauthenticated" }, { status: 401, headers: corsHeaders });
    }
    /** @type {Record<string, any>} */
    let session;
    try {
      session = await unsealJson(env.SYNC_COOKIE_SECRET, rawToken);
      if (session.kind !== "sync_session" || typeof session.refreshToken !== "string" || !session.refreshToken) {
        throw new Error("Invalid session kind.");
      }
    } catch {
      corsHeaders.append("Set-Cookie", formatCookie(SESSION_COOKIE, "", { maxAge: 0, secure }));
      return Response.json(
        { error: "Invalid sync session.", code: "reauth_required" },
        { status: 401, headers: corsHeaders },
      );
    }

    try {
      const response = await fetch(tokenEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          client_id: env.GOOGLE_SYNC_CLIENT_ID.trim(),
          client_secret: env.GOOGLE_SYNC_CLIENT_SECRET.trim(),
          refresh_token: session.refreshToken,
          grant_type: "refresh_token",
        }),
        signal: AbortSignal.timeout(10000),
      });
      if (!response.ok) {
        if (response.status === 400 || response.status === 401) {
          corsHeaders.append("Set-Cookie", formatCookie(SESSION_COOKIE, "", { maxAge: 0, secure }));
          return Response.json(
            { error: "Your Google sync session expired. Sign in again to continue syncing.", code: "reauth_required" },
            { status: 401, headers: corsHeaders },
          );
        }
        return Response.json(
          { error: "Could not refresh Google access right now. Will retry automatically." },
          { status: 502, headers: corsHeaders },
        );
      }
      const payload = /** @type {Record<string, any>} */ (await response.json());
      const accessToken = typeof payload.access_token === "string" ? payload.access_token : "";
      if (!accessToken) {
        return Response.json(
          { error: "Google returned an empty access token." },
          { status: 502, headers: corsHeaders },
        );
      }
      const expiresIn =
        typeof payload.expires_in === "number" && payload.expires_in > 0 ? Math.floor(payload.expires_in) : 3599;
      const updatedUser = payload.id_token ? extractProfileFromIdToken(payload.id_token) : null;
      const user = updatedUser?.email ? updatedUser : session.user || { email: "", name: "", picture: "" };

      /** @type {Record<string, any>} */
      const body = { accessToken, expiresIn, user };
      if (typeof payload.refresh_token === "string" && payload.refresh_token !== session.refreshToken) {
        const rotatedSealed = await sealJson(env.SYNC_COOKIE_SECRET, {
          kind: "sync_session",
          refreshToken: payload.refresh_token,
          user,
          iat: Math.floor(Date.now() / 1000),
        });
        body.sealedSession = rotatedSealed;
        corsHeaders.append(
          "Set-Cookie",
          formatCookie(SESSION_COOKIE, rotatedSealed, { maxAge: SESSION_MAX_AGE, secure }),
        );
      }
      return Response.json(body, { status: 200, headers: corsHeaders });
    } catch {
      return Response.json(
        { error: "Could not reach Google to refresh sync right now." },
        { status: 502, headers: corsHeaders },
      );
    }
  }

  if (url.pathname === "/api/auth/google/logout") {
    if (request.method !== "POST") {
      return Response.json({ error: "Method not allowed." }, { status: 405, headers: corsHeaders });
    }
    const cookies = parseCookies(request.headers.get("Cookie"));
    const rawToken = readSealedSessionToken(request, cookies);
    if (rawToken && googleSyncConfigured(env)) {
      try {
        const session = await unsealJson(env.SYNC_COOKIE_SECRET, rawToken);
        if (session.kind === "sync_session" && typeof session.refreshToken === "string") {
          const revokeTask = fetch(revokeEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams({ token: session.refreshToken }),
            signal: AbortSignal.timeout(4000),
          }).catch(() => {});
          if (_ctx?.waitUntil) _ctx.waitUntil(revokeTask);
          else await revokeTask;
        }
      } catch {}
    }
    corsHeaders.append("Set-Cookie", formatCookie(SESSION_COOKIE, "", { maxAge: 0, secure }));
    return Response.json({ ok: true }, { status: 200, headers: corsHeaders });
  }

  return Response.json({ error: "Not found." }, { status: 404, headers: corsHeaders });
}
