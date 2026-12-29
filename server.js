const http = require("http");
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");

const PORT = Number(process.env.PORT) || 8080;
const ROOT = __dirname;
const ASSETS_DIR = path.join(ROOT, "assets");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
};

const COMPRESSIBLE_EXTS = new Set([".html", ".css", ".js", ".json", ".svg"]);

function resolvePublicFile(urlPath) {
  let decoded;
  try {
    decoded = decodeURIComponent(urlPath);
  } catch {
    return null;
  }

  if (decoded === "/" || decoded === "/index.html") {
    return path.join(ROOT, "index.html");
  }

  if (decoded === "/firebase-applet-config.json") {
    return path.join(ROOT, "firebase-applet-config.json");
  }

  if (decoded === "/sw.js") {
    return path.join(ROOT, "sw.js");
  }

  if (decoded.startsWith("/assets/")) {
    const resolved = path.resolve(ROOT, "." + decoded);
    if (resolved.startsWith(ASSETS_DIR + path.sep)) {
      return resolved;
    }
  }

  return null;
}

const server = http.createServer((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Method Not Allowed");
    return;
  }

  const reqUrl = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  const filePath = resolvePublicFile(reqUrl.pathname);

  if (!filePath) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not Found");
    return;
  }

  fs.stat(filePath, (statErr, stats) => {
    if (statErr || !stats.isFile()) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not Found");
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";
    const isNoCache =
      reqUrl.pathname === "/sw.js" ||
      reqUrl.pathname === "/firebase-applet-config.json" ||
      ext === ".html" ||
      ext === ".js" ||
      ext === ".css";
    const cacheControl = isNoCache ? "no-cache" : "public, max-age=86400";
    const acceptEncoding = String(req.headers["accept-encoding"] || "");
    const shouldGzip =
      req.method === "GET" &&
      COMPRESSIBLE_EXTS.has(ext) &&
      stats.size > 1024 &&
      /\bgzip\b/i.test(acceptEncoding);

    const headers = {
      "Content-Type": contentType,
      "Cache-Control": cacheControl,
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "SAMEORIGIN",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
      "Vary": "Accept-Encoding",
    };

    if (shouldGzip) {
      headers["Content-Encoding"] = "gzip";
    } else {
      headers["Content-Length"] = stats.size;
    }

    res.writeHead(200, headers);

    if (req.method === "HEAD") {
      res.end();
      return;
    }

    const stream = fs.createReadStream(filePath);
    stream.on("error", () => {
      if (!res.headersSent) {
        res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      }
      res.end("Internal Server Error");
    });

    if (shouldGzip) {
      const gzip = zlib.createGzip({ level: 6 });
      gzip.on("error", () => res.end());
      stream.pipe(gzip).pipe(res);
    } else {
      stream.pipe(res);
    }
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Server listening on http://0.0.0.0:${PORT}`);
});
