const http = require("http");
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");
const { PROFESSIONS, WORKFLOW_LIBRARY } = require("./assets/workflows.js");

const PORT = Number(process.env.PORT) || 8080;
const ROOT = __dirname;
const ASSETS_DIR = path.join(ROOT, "assets");
const INDEX_PATH = path.join(ROOT, "index.html");
const BASE_HTML = fs.readFileSync(INDEX_PATH, "utf8");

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
  ".mp4": "video/mp4",
  ".webm": "video/webm",
};

const COMPRESSIBLE_EXTS = new Set([".html", ".css", ".js", ".json", ".svg"]);

function escapeAttr(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function renderDynamicHtml(reqUrl) {
  const profParam = (reqUrl.searchParams.get("profession") || "").trim();
  if (!profParam) return BASE_HTML;

  const lang = reqUrl.searchParams.get("lang") === "pt" ? "pt" : "en";
  const lower = profParam.toLowerCase();
  const match = PROFESSIONS.find(
    (p) =>
      p.id === lower ||
      p.name.en.toLowerCase() === lower ||
      p.name.pt.toLowerCase() === lower
  );

  const roleName = match
    ? match.name[lang]
    : profParam.replace(/[<>]/g, "").slice(0, 48);
  if (!roleName) return BASE_HTML;

  const subtitle = match ? match.subtitle[lang] : "";
  const wfCount = match && WORKFLOW_LIBRARY[match.id]?.[lang]?.length
    ? WORKFLOW_LIBRARY[match.id][lang].length
    : 8;

  const title = lang === "pt"
    ? `Gemini × Google Workspace para ${roleName} — Guia Interativo`
    : `Gemini × Google Workspace for ${roleName} — Executive Playbook`;
  const desc = lang === "pt"
    ? `${wfCount} prompts prontos do Gemini para ${roleName}${subtitle ? ` (${subtitle})` : ""} integrando Gmail, Google Agenda e Google Drive.`
    : `${wfCount} ready-to-use Gemini prompts for ${roleName}${subtitle ? ` (${subtitle})` : ""} connecting Gmail, Google Calendar, and Google Drive.`;
  const canonicalUrl = `https://automation-ai-guide.cloud.run/?profession=${encodeURIComponent(match ? match.id : roleName)}${lang === "pt" ? "&lang=pt" : ""}`;

  return BASE_HTML
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeAttr(title)}</title>`)
    .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${escapeAttr(title)}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${escapeAttr(desc)}$2`)
    .replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/, `$1${escapeAttr(canonicalUrl)}$2`)
    .replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, `$1${escapeAttr(title)}$2`)
    .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${escapeAttr(desc)}$2`);
}

function resolvePublicFile(urlPath) {
  let decoded;
  try {
    decoded = decodeURIComponent(urlPath);
  } catch {
    return null;
  }

  if (decoded === "/" || decoded === "/index.html") {
    return INDEX_PATH;
  }

  if (decoded === "/firebase-applet-config.json") {
    return path.join(ROOT, "firebase-applet-config.json");
  }

  if (decoded === "/sw.js") {
    return path.join(ROOT, "sw.js");
  }

  if (decoded === "/manifest.json") {
    return path.join(ROOT, "manifest.json");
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

  const securityHeaders = {
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "SAMEORIGIN",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
    "Vary": "Accept-Encoding",
  };

  // Serve index.html with dynamic per-profession Open Graph tags when ?profession= is provided
  if (filePath === INDEX_PATH && reqUrl.searchParams.get("profession")) {
    const htmlBuf = Buffer.from(renderDynamicHtml(reqUrl), "utf8");
    const acceptEncoding = String(req.headers["accept-encoding"] || "");
    const shouldGzip = req.method === "GET" && /\bgzip\b/i.test(acceptEncoding);
    const body = shouldGzip ? zlib.gzipSync(htmlBuf, { level: 6 }) : htmlBuf;
    const headers = {
      ...securityHeaders,
      "Content-Type": MIME_TYPES[".html"],
      "Cache-Control": "no-cache",
      "Content-Length": body.length,
    };
    if (shouldGzip) headers["Content-Encoding"] = "gzip";
    res.writeHead(200, headers);
    res.end(req.method === "HEAD" ? undefined : body);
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
      ...securityHeaders,
      "Content-Type": contentType,
      "Cache-Control": cacheControl,
    };

    const rangeHeader = req.headers.range;
    if (!shouldGzip && rangeHeader && /^bytes=\d*-\d*$/i.test(rangeHeader.trim())) {
      const match = rangeHeader.trim().match(/^bytes=(\d*)-(\d*)$/i);
      const start = match[1] ? parseInt(match[1], 10) : 0;
      const end = match[2] ? Math.min(parseInt(match[2], 10), stats.size - 1) : stats.size - 1;
      if (Number.isNaN(start) || Number.isNaN(end) || start > end || start >= stats.size) {
        res.writeHead(416, { "Content-Range": `bytes */${stats.size}` });
        res.end();
        return;
      }
      const chunkSize = end - start + 1;
      res.writeHead(206, {
        ...headers,
        "Accept-Ranges": "bytes",
        "Content-Range": `bytes ${start}-${end}/${stats.size}`,
        "Content-Length": chunkSize,
      });
      if (req.method === "HEAD") {
        res.end();
        return;
      }
      const rangeStream = fs.createReadStream(filePath, { start, end });
      rangeStream.on("error", () => res.end());
      rangeStream.pipe(res);
      return;
    }

    if (shouldGzip) {
      headers["Content-Encoding"] = "gzip";
    } else {
      headers["Accept-Ranges"] = "bytes";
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
