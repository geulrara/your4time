import assert from "node:assert/strict";
import test from "node:test";
import worker from "./index.mjs";

const origin = "https://geulrara.github.io";

function makeRequest(body, options = {}) {
  return new Request("https://applications.example.workers.dev/api/applications", {
    method: options.method ?? "POST",
    headers: {
      Origin: options.origin ?? origin,
      "CF-Connecting-IP": options.ip ?? "192.0.2.10",
      ...(options.contentType === false ? {} : { "Content-Type": "application/json" }),
    },
    body: options.method === "OPTIONS" ? undefined : JSON.stringify(body),
  });
}

function makeEnv(overrides = {}) {
  const sentMessages = [];
  return {
    sentMessages,
    env: {
      MAIL_FROM: "noreply@example.org",
      EMAIL: { send: async (message) => sentMessages.push(message) },
      RATE_LIMITER: { limit: async () => ({ success: true }) },
      ...overrides,
    },
  };
}

const validApplication = {
  studyId: "figma",
  name: "홍길동",
  phone: "01012345678",
  email: "gildong@gmail.com",
};

test("sends a validated application only to the configured recipient", async () => {
  const { env, sentMessages } = makeEnv();
  const response = await worker.fetch(makeRequest(validApplication), env);

  assert.equal(response.status, 202);
  assert.equal(response.headers.get("Access-Control-Allow-Origin"), origin);
  assert.deepEqual(await response.json(), { success: true });
  assert.equal(sentMessages.length, 1);
  assert.equal(sentMessages[0].to, "geulrara@kakao.com");
  assert.equal(sentMessages[0].replyTo, validApplication.email);
  assert.match(sentMessages[0].text, /피그마 디자인/);
  assert.match(sentMessages[0].text, /홍길동/);
});

test("rejects invalid phone numbers without sending", async () => {
  const { env, sentMessages } = makeEnv();
  const response = await worker.fetch(makeRequest({ ...validApplication, phone: "0101234" }), env);

  assert.equal(response.status, 400);
  assert.equal(sentMessages.length, 0);
});

test("rejects unknown study IDs without sending", async () => {
  const { env, sentMessages } = makeEnv();
  const response = await worker.fetch(makeRequest({ ...validApplication, studyId: "unknown" }), env);

  assert.equal(response.status, 400);
  assert.equal(sentMessages.length, 0);
});

test("rejects an unapproved origin", async () => {
  const { env, sentMessages } = makeEnv();
  const response = await worker.fetch(makeRequest(validApplication, { origin: "https://attacker.example" }), env);

  assert.equal(response.status, 403);
  assert.equal(response.headers.get("Access-Control-Allow-Origin"), null);
  assert.equal(sentMessages.length, 0);
});

test("blocks sending when the rate limit is reached", async () => {
  const { env, sentMessages } = makeEnv({
    RATE_LIMITER: { limit: async () => ({ success: false }) },
  });
  const response = await worker.fetch(makeRequest(validApplication), env);

  assert.equal(response.status, 429);
  assert.equal(sentMessages.length, 0);
});

test("fails closed when the email or rate-limit binding is not configured", async () => {
  const { env, sentMessages } = makeEnv({ RATE_LIMITER: undefined });
  const response = await worker.fetch(makeRequest(validApplication), env);

  assert.equal(response.status, 503);
  assert.equal(sentMessages.length, 0);
});

test("rejects oversized request bodies", async () => {
  const { env, sentMessages } = makeEnv();
  const response = await worker.fetch(makeRequest({ ...validApplication, name: "가".repeat(2000) }), env);

  assert.equal(response.status, 413);
  assert.equal(sentMessages.length, 0);
});

test("returns a failure response when email delivery fails", async () => {
  const { env } = makeEnv({
    EMAIL: {
      send: async () => {
        const error = new Error("provider unavailable");
        error.code = "E_RATE_LIMIT_EXCEEDED";
        throw error;
      },
    },
  });
  const response = await worker.fetch(makeRequest(validApplication), env);

  assert.equal(response.status, 502);
  assert.equal((await response.json()).success, false);
});

test("answers preflight requests for the approved site", async () => {
  const { env } = makeEnv();
  const response = await worker.fetch(makeRequest({}, { method: "OPTIONS" }), env);

  assert.equal(response.status, 204);
  assert.equal(response.headers.get("Access-Control-Allow-Origin"), origin);
  assert.equal(response.headers.get("Access-Control-Allow-Methods"), "POST, OPTIONS");
});
