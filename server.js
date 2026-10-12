// Minimal static server for Railway — no dependencies.
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, "public");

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

http
  .createServer((req, res) => {
    const url = new URL(req.url, "http://localhost");

    if (url.pathname === "/health") return send(res, 200, "ok");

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
  })
  .listen(PORT, () => console.log(`Rafiq running on port ${PORT}`));
