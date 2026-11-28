import { createHmac, timingSafeEqual } from "node:crypto";

const COOKIE_NAME = "portfolio_admin_session";
const SESSION_SECONDS = 8 * 60 * 60;
const MAX_BODY_BYTES = 16 * 1024;

function digest(value, secret) {
  return createHmac("sha256", secret).update(value).digest();
}

function secureEqual(left, right, secret) {
  return timingSafeEqual(digest(left, secret), digest(right, secret));
}

function createSession(email, secret) {
  const payload = Buffer.from(JSON.stringify({
    email,
    expiresAt: Date.now() + SESSION_SECONDS * 1000,
  })).toString("base64url");
  const signature = createHmac("sha256", secret).update(payload).digest("base64url");
  return `${payload}.${signature}`;
}

function isValidSession(token, email, secret) {
  if (!token) return false;
  const [payload, signature, extra] = token.split(".");
  if (!payload || !signature || extra) return false;
  const expected = createHmac("sha256", secret).update(payload).digest("base64url");
  const actualBytes = Buffer.from(signature);
  const expectedBytes = Buffer.from(expected);
  if (actualBytes.length !== expectedBytes.length || !timingSafeEqual(actualBytes, expectedBytes)) return false;

  try {
    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return session.email === email && session.expiresAt > Date.now();
  } catch {
    return false;
  }
}

function readCookie(request, name) {
  const cookies = request.headers.cookie || "";
  const entry = cookies.split(";").map((value) => value.trim()).find((value) => value.startsWith(`${name}=`));
  return entry ? decodeURIComponent(entry.slice(name.length + 1)) : "";
}

async function readJsonBody(request) {
  if (request.body && typeof request.body === "object") return request.body;
  if (typeof request.body === "string") return JSON.parse(request.body);

  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) throw new Error("Request body is too large.");
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

function send(response, status, body, cookie) {
  response.statusCode = status;
  response.setHeader("Content-Type", "application/json; charset=utf-8");
  response.setHeader("Cache-Control", "no-store");
  if (cookie) response.setHeader("Set-Cookie", cookie);
  response.end(JSON.stringify(body));
}

export function createAdminHandler(env = process.env) {
  return async function handleAdminRequest(request, response) {
    const email = env.ADMIN_EMAIL?.trim().toLowerCase();
    const password = env.ADMIN_PASSWORD;
    const secret = env.ADMIN_SESSION_SECRET;
    if (!email || !password || !secret) {
      send(response, 503, { error: "Set ADMIN_EMAIL, ADMIN_PASSWORD, and ADMIN_SESSION_SECRET in the server environment." });
      return;
    }

    if (request.method !== "POST") {
      send(response, 405, { error: "Method not allowed." });
      return;
    }

    let body;
    try {
      body = await readJsonBody(request);
    } catch (error) {
      send(response, 400, { error: error.message || "Invalid request body." });
      return;
    }

    if (body.action === "session") {
      const valid = isValidSession(readCookie(request, COOKIE_NAME), email, secret);
      send(response, 200, { authenticated: valid });
      return;
    }

    if (body.action === "login") {
      const submittedEmail = String(body.email || "").trim().toLowerCase();
      const submittedPassword = String(body.password || "");
      if (!secureEqual(submittedEmail, email, secret) || !secureEqual(submittedPassword, password, secret)) {
        send(response, 401, { error: "Incorrect email or password." });
        return;
      }

      const token = createSession(email, secret);
      const secure = env.VERCEL === "1" || request.headers["x-forwarded-proto"] === "https";
      const cookie = `${COOKIE_NAME}=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${SESSION_SECONDS}${secure ? "; Secure" : ""}`;
      send(response, 200, { authenticated: true }, cookie);
      return;
    }

    if (body.action === "logout") {
      const secure = env.VERCEL === "1" || request.headers["x-forwarded-proto"] === "https";
      const cookie = `${COOKIE_NAME}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0${secure ? "; Secure" : ""}`;
      send(response, 200, { authenticated: false }, cookie);
      return;
    }

    send(response, 400, { error: "Unknown admin action." });
  };
}

export default function handler(request, response) {
  return createAdminHandler()(request, response);
}
