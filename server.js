// Rafiq server for Railway — static site + AI proxy. No dependencies.
// The Groq key is read from the GROQ_API_KEY environment variable and never sent to browsers.
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, "public");
const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const ALLOWED_MODELS = new Set([
  "llama-3.3-70b-versatile",
  "meta-llama/llama-4-scout-17b-16e-instruct",
]);
const MAX_TOKENS = 1024;
const MAX_BODY_BYTES = 6 * 1024 * 1024; // room for one photo
const RATE_LIMIT = 20; // AI requests per visitor per minute

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};

function send(res, status, body, type) {
  res.writeHead(status, {
    "Content-Type": type || "text/plain; charset=utf-8",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
  });
  res.end(body);
}
const sendJson = (res, status, obj) => send(res, status, JSON.stringify(obj), MIME[".json"]);

// Simple in-memory rate limiter, keyed by client IP
const hits = new Map();
function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT;
}
setInterval(() => {
  const now = Date.now();
  for (const [ip, times] of hits) if (times.every((t) => now - t >= 60_000)) hits.delete(ip);
}, 60_000).unref();

function clientIp(req) {
  return (req.headers["x-forwarded-for"] || "").split(",")[0].trim() || req.socket.remoteAddress;
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (c) => {
      size += c.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error("too_large"));
        req.destroy();
      } else chunks.push(c);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

async function handleChat(req, res) {
  const key = process.env.GROQ_API_KEY;
  if (!key) return sendJson(res, 503, { error: "AI is not configured" });
  if (rateLimited(clientIp(req))) return sendJson(res, 429, { error: "Too many requests" });

  let body;
  try {
    body = JSON.parse(await readBody(req));
  } catch (e) {
    return sendJson(res, e.message === "too_large" ? 413 : 400, { error: "Bad request" });
  }
  if (!ALLOWED_MODELS.has(body.model) || !Array.isArray(body.messages) || body.messages.length > 40) {
    return sendJson(res, 400, { error: "Bad request" });
  }

  try {
    const upstream = await fetch(GROQ_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + key },
      body: JSON.stringify({
        model: body.model,
        messages: body.messages,
        max_tokens: Math.min(Number(body.max_tokens) || 512, MAX_TOKENS),
      }),
    });
    const data = await upstream.json();
    if (!upstream.ok) console.error("Groq error", upstream.status, data?.error?.message);
    sendJson(res, upstream.ok ? 200 : 502, upstream.ok ? data : { error: "AI service error" });
  } catch (e) {
    console.error("Groq request failed", e.message);
    sendJson(res, 502, { error: "AI service unavailable" });
  }
}

function serveStatic(req, res, url) {
  let filePath = path.normalize(path.join(PUBLIC_DIR, decodeURIComponent(url.pathname)));
  if (!filePath.startsWith(PUBLIC_DIR)) return send(res, 403, "Forbidden");

  fs.stat(filePath, (err, stat) => {
    if (!err && stat.isDirectory()) filePath = path.join(filePath, "index.html");
    fs.readFile(filePath, (err2, data) => {
      if (err2) {
        // Single-page app: fall back to index.html for unknown routes
        return fs.readFile(path.join(PUBLIC_DIR, "index.html"), (err3, html) =>
          err3 ? send(res, 404, "Not found") : send(res, 200, html, MIME[".html"])
        );
      }
      send(res, 200, data, MIME[path.extname(filePath).toLowerCase()] || "application/octet-stream");
    });
  });
}

http
  .createServer((req, res) => {
    const url = new URL(req.url, "http://localhost");

    if (url.pathname === "/health") return send(res, 200, "ok");
    if (url.pathname === "/api/status") return sendJson(res, 200, { ai: Boolean(process.env.GROQ_API_KEY) });
    if (url.pathname === "/api/chat") {
      if (req.method !== "POST") return sendJson(res, 405, { error: "Method not allowed" });
      return handleChat(req, res);
    }
    if (url.pathname.startsWith("/api/")) return sendJson(res, 404, { error: "Not found" });

    serveStatic(req, res, url);
  })
  .listen(PORT, () => console.log(`Rafiq running on port ${PORT}`));
