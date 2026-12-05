const ALLOWED_ORIGINS = new Set(["https://geulrara.github.io", "http://127.0.0.1:3000", "http://localhost:3000"]);
const RECIPIENT = "geulrara@kakao.com";
const MAX_BODY_BYTES = 4096;
const STUDIES = {
  figma: "피그마 디자인",
  ai: "AI 일상·실무",
  calligraphy: "캘리그라피",
  reading: "입체독서",
};

class RequestError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function jsonResponse(body, status, origin) {
  const headers = new Headers({
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    Vary: "Origin",
  });
  if (ALLOWED_ORIGINS.has(origin)) {
    headers.set("Access-Control-Allow-Origin", origin);
    headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
    headers.set("Access-Control-Allow-Headers", "Content-Type");
    headers.set("Access-Control-Max-Age", "86400");
  }
  return new Response(body === null ? null : JSON.stringify(body), { status, headers });
}

async function readJsonBody(request) {
  const declaredLength = Number(request.headers.get("Content-Length"));
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    throw new RequestError(413, "요청 크기가 너무 큽니다.");
  }
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get("Content-Type") ?? "")) {
    throw new RequestError(415, "JSON 형식의 요청만 지원합니다.");
  }

  const reader = request.body?.getReader();
  if (!reader) throw new RequestError(400, "신청 정보를 확인해 주세요.");

  const chunks = [];
  let totalBytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > MAX_BODY_BYTES) {
        await reader.cancel();
        throw new RequestError(413, "요청 크기가 너무 큽니다.");
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const bytes = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    const body = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
    if (body === null || typeof body !== "object" || Array.isArray(body)) {
      throw new Error("Invalid body shape");
    }
    return body;
  } catch {
    throw new RequestError(400, "신청 정보를 확인해 주세요.");
  }
}

function validateApplication(body) {
  const name = typeof body.name === "string" ? body.name.trim().normalize("NFC") : "";
  const phone = typeof body.phone === "string" ? body.phone : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const studyName = STUDIES[body.studyId];

  if (
    !studyName ||
    name.length < 1 ||
    name.length > 50 ||
    /[\u0000-\u001f\u007f]/.test(name) ||
    !/^010\d{8}$/.test(phone) ||
    email.length > 254 ||
    !/^[^\s@]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email)
  ) {
    throw new RequestError(400, "신청 정보를 확인해 주세요.");
  }

  return { name, phone, email, studyName };
}

function isEmailAddress(value) {
  return typeof value === "string" && /^[^\s@]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(value);
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") ?? "";
    if (!ALLOWED_ORIGINS.has(origin)) {
      return jsonResponse({ success: false, error: "허용되지 않은 요청입니다." }, 403, origin);
    }

    const { pathname } = new URL(request.url);
    if (pathname !== "/api/applications") {
      return jsonResponse({ success: false, error: "요청 경로를 찾을 수 없습니다." }, 404, origin);
    }
    if (request.method === "OPTIONS") return jsonResponse(null, 204, origin);
    if (request.method !== "POST") {
      return jsonResponse({ success: false, error: "지원하지 않는 요청입니다." }, 405, origin);
    }

    if (!env.EMAIL || !env.RATE_LIMITER || !isEmailAddress(env.MAIL_FROM)) {
      return jsonResponse({ success: false, error: "신청 서버 설정이 완료되지 않았습니다." }, 503, origin);
    }

    const clientIp = request.headers.get("CF-Connecting-IP");
    if (!clientIp) {
      return jsonResponse({ success: false, error: "요청을 확인할 수 없습니다." }, 400, origin);
    }
    try {
      const rateLimit = await env.RATE_LIMITER.limit({ key: clientIp });
      if (!rateLimit.success) {
        return jsonResponse(
          { success: false, error: "신청 요청이 많습니다. 잠시 후 다시 시도해 주세요." },
          429,
          origin,
        );
      }
    } catch {
      console.error("Application rate limiter failed");
      return jsonResponse({ success: false, error: "신청 서버 설정이 완료되지 않았습니다." }, 503, origin);
    }

    let application;
    try {
      application = validateApplication(await readJsonBody(request));
    } catch (error) {
      if (error instanceof RequestError) {
        return jsonResponse({ success: false, error: error.message }, error.status, origin);
      }
      return jsonResponse({ success: false, error: "신청 정보를 확인해 주세요." }, 400, origin);
    }

    try {
      await env.EMAIL.send({
        from: env.MAIL_FROM,
        to: RECIPIENT,
        replyTo: application.email,
        subject: `[스터디 신청] ${application.studyName}`,
        text: [
          `신청 모임: ${application.studyName}`,
          `신청인: ${application.name}`,
          `연락처: ${application.phone}`,
          `이메일: ${application.email}`,
        ].join("\n"),
      });
    } catch (error) {
      const code =
        error && typeof error.code === "string" && /^[A-Z0-9_]{1,64}$/.test(error.code) ? error.code : "UNKNOWN";
      console.error("Application email delivery failed", code);
      return jsonResponse(
        { success: false, error: "이메일 전송에 실패했습니다. 잠시 후 다시 시도해 주세요." },
        502,
        origin,
      );
    }

    return jsonResponse({ success: true }, 202, origin);
  },
};
