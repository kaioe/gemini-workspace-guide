const http = require("http");
const https = require("https");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");
const { PROFESSIONS, WORKFLOW_LIBRARY } = require("./assets/workflows.js");

const PORT = Number(process.env.PORT) || 8080;
const ROOT = __dirname;
const ASSETS_DIR = path.join(ROOT, "assets");
const INDEX_PATH = path.join(ROOT, "index.html");
const BASE_HTML = fs.readFileSync(INDEX_PATH, "utf8");

const OWNER_EMAIL = "kaioed@gmail.com";
let FIREBASE_API_KEY = "";
try {
  const fbCfg = JSON.parse(fs.readFileSync(path.join(ROOT, "firebase-applet-config.json"), "utf8"));
  FIREBASE_API_KEY = String(fbCfg.apiKey || "");
} catch {}

// In-memory live visitor telemetry (no PII, bounded size, pruned after 2.5 min)
const ONLINE_TTL_MS = 150000;
const MAX_SESSIONS = 2000;
const liveSessions = new Map();
const ownerTokenCache = new Map(); // sha256(token) -> expiresAtMs
const metrics24h = {
  windowStart: Date.now(),
  serverStartedAt: new Date().toISOString(),
  uniqueSids: new Set(),
  pageviews: 0,
  videoPlays: 0,
  professionHits: new Map(),
};

function resetMetricsIfExpired(now) {
  if (now - metrics24h.windowStart > 86400000) {
    metrics24h.windowStart = now;
    metrics24h.uniqueSids.clear();
    metrics24h.pageviews = 0;
    metrics24h.videoPlays = 0;
    metrics24h.professionHits.clear();
  }
}

function pruneLiveSessions(now) {
  for (const [sid, info] of liveSessions.entries()) {
    if (now - info.lastSeenMs > ONLINE_TTL_MS) {
      liveSessions.delete(sid);
    }
  }
}

function recordPing(payload) {
  const now = Date.now();
  resetMetricsIfExpired(now);
  pruneLiveSessions(now);

  const rawSid = String(payload.sid || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 64);
  if (rawSid.length < 6) return;

  const role = String(payload.role || "landing").replace(/[^a-zA-Z0-9 _-]/g, "").slice(0, 48) || "landing";
  const lang = payload.lang === "pt" ? "pt" : "en";
  const theme = payload.theme === "light" ? "light" : "dark";
  const plan = ["free", "ai_pro", "workspace"].includes(payload.plan) ? payload.plan : "free";
  const signedIn = Boolean(payload.signedIn);
  const event = String(payload.event || "heartbeat");

  if (!liveSessions.has(rawSid) && liveSessions.size >= MAX_SESSIONS) {
    const oldestKey = liveSessions.keys().next().value;
    if (oldestKey) liveSessions.delete(oldestKey);
  }
  const existing = liveSessions.get(rawSid);
  liveSessions.set(rawSid, {
    role,
    lang,
    theme,
    plan,
    signedIn,
    firstSeenMs: existing ? existing.firstSeenMs : now,
    lastSeenMs: now,
  });

  if (metrics24h.uniqueSids.size < 20000) metrics24h.uniqueSids.add(rawSid);
  if (event === "pageview" || !existing) {
    metrics24h.pageviews += 1;
  }
  if (event === "video_play") {
    metrics24h.videoPlays += 1;
  }
  if (event === "profession" || (!existing && role !== "landing")) {
    metrics24h.professionHits.set(role, (metrics24h.professionHits.get(role) || 0) + 1);
  }
}

function buildLiveStatsSnapshot() {
  const now = Date.now();
  resetMetricsIfExpired(now);
  pruneLiveSessions(now);

  let onlineSignedIn = 0;
  let onlineGuests = 0;
  const langSplit = { en: 0, pt: 0 };
  const themeSplit = { dark: 0, light: 0 };
  const planSplit = { free: 0, ai_pro: 0, workspace: 0 };
  const activeSessions = [];

  for (const info of liveSessions.values()) {
    if (info.signedIn) onlineSignedIn += 1;
    else onlineGuests += 1;
    langSplit[info.lang] = (langSplit[info.lang] || 0) + 1;
    themeSplit[info.theme] = (themeSplit[info.theme] || 0) + 1;
    planSplit[info.plan] = (planSplit[info.plan] || 0) + 1;
    activeSessions.push({
      role: info.role,
      lang: info.lang,
      theme: info.theme,
      plan: info.plan,
      signedIn: info.signedIn,
      idleSec: Math.max(0, Math.round((now - info.lastSeenMs) / 1000)),
    });
  }
  activeSessions.sort((a, b) => a.idleSec - b.idleSec);

  const topProfessions = [...metrics24h.professionHits.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);

  return {
    onlineTotal: liveSessions.size,
    onlineSignedIn,
    onlineGuests,
    activeSessions: activeSessions.slice(0, 25),
    unique24h: metrics24h.uniqueSids.size,
    pageviews24h: metrics24h.pageviews,
    videoPlays24h: metrics24h.videoPlays,
    topProfessions,
    langSplit,
    themeSplit,
    planSplit,
    serverStartedAt: metrics24h.serverStartedAt,
  };
}

function verifyOwnerToken(idToken) {
  return new Promise((resolve) => {
    if (!idToken || typeof idToken !== "string" || idToken.length > 4096 || !FIREBASE_API_KEY) {
      resolve(false);
      return;
    }
    const tokenHash = crypto.createHash("sha256").update(idToken).digest("hex");
    const cachedExp = ownerTokenCache.get(tokenHash);
    const now = Date.now();
    if (cachedExp && cachedExp > now) {
      resolve(true);
      return;
    }

    const body = JSON.stringify({ idToken });
    const req = https.request(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(FIREBASE_API_KEY)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(body),
        },
        timeout: 6000,
      },
      (res) => {
        let data = "";
        res.on("data", (chunk) => {
          data += chunk;
          if (data.length > 65536) req.destroy();
        });
        res.on("end", () => {
          try {
            const parsed = JSON.parse(data);
            const user = parsed && Array.isArray(parsed.users) ? parsed.users[0] : null;
            const ok = Boolean(
              user &&
              String(user.email || "").toLowerCase() === OWNER_EMAIL &&
              user.emailVerified === true
            );
            if (ok) {
              if (ownerTokenCache.size > 50) ownerTokenCache.clear();
              ownerTokenCache.set(tokenHash, now + 300000);
            }
            resolve(ok);
          } catch {
            resolve(false);
          }
        });
      }
    );
    req.on("error", () => resolve(false));
    req.on("timeout", () => { req.destroy(); resolve(false); });
    req.write(body);
    req.end();
  });
}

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
  ".pdf": "application/pdf",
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
  const wfParam = (reqUrl.searchParams.get("wf") || "").trim();
  if (!profParam && !wfParam) return BASE_HTML;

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

  const wfList = match && WORKFLOW_LIBRARY[match.id]?.[lang] ? WORKFLOW_LIBRARY[match.id][lang] : [];
  const wfMatch = wfParam ? wfList.find((w) => w.id === wfParam) : null;

  if (!roleName && !wfMatch) return BASE_HTML;

  const subtitle = match ? match.subtitle[lang] : "";
  const wfCount = wfList.length || 8;

  const title = wfMatch
    ? `${wfMatch.title} — Gemini × Workspace (${roleName || "Playbook"})`
    : lang === "pt"
      ? `Gemini × Google Workspace para ${roleName} — Guia Interativo`
      : `Gemini × Google Workspace for ${roleName} — Executive Playbook`;
  const desc = wfMatch
    ? `${wfMatch.summary} (${lang === "pt" ? "Economize" : "Save"} ~${wfMatch.timeSaved})`
    : lang === "pt"
      ? `${wfCount} prompts prontos do Gemini para ${roleName}${subtitle ? ` (${subtitle})` : ""} integrando Gmail, Google Agenda e Google Drive.`
      : `${wfCount} ready-to-use Gemini prompts for ${roleName}${subtitle ? ` (${subtitle})` : ""} connecting Gmail, Google Calendar, and Google Drive.`;
  const qs = new URLSearchParams();
  if (match || roleName) qs.set("profession", match ? match.id : roleName);
  if (wfMatch) qs.set("wf", wfMatch.id);
  if (lang === "pt") qs.set("lang", "pt");
  const canonicalUrl = `https://automation-ai-guide.cloud.run/?${qs.toString()}`;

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

  if (
    decoded === "/" ||
    decoded === "/index.html" ||
    decoded === "/privacy" ||
    decoded === "/privacy-policy" ||
    decoded === "/terms" ||
    decoded === "/terms-of-use" ||
    decoded === "/consulting" ||
    decoded === "/planos"
  ) {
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
  const reqUrl = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);

  // Anonymous live presence & engagement heartbeat (no PII)
  if (reqUrl.pathname === "/api/ping") {
    if (req.method !== "POST") {
      res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Method Not Allowed");
      return;
    }
    let body = "";
    let tooLarge = false;
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 2048) {
        tooLarge = true;
        req.destroy();
      }
    });
    req.on("end", () => {
      if (tooLarge) return;
      try {
        const parsed = JSON.parse(body || "{}");
        if (parsed && typeof parsed === "object") recordPing(parsed);
      } catch {}
      res.writeHead(204, { "Cache-Control": "no-store" });
      res.end();
    });
    return;
  }

  // Owner-exclusive live telemetry endpoint (cryptographically verified Firebase ID token)
  if (reqUrl.pathname === "/api/owner/stats") {
    if (req.method !== "GET") {
      res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Method Not Allowed");
      return;
    }
    const authHeader = String(req.headers.authorization || "");
    const idToken = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
    verifyOwnerToken(idToken).then((isOwnerOk) => {
      if (!isOwnerOk) {
        res.writeHead(403, {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "no-store",
        });
        res.end(JSON.stringify({ error: "Forbidden" }));
        return;
      }
      const snapshot = buildLiveStatsSnapshot();
      res.writeHead(200, {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      });
      res.end(JSON.stringify(snapshot));
    });
    return;
  }

  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Method Not Allowed");
    return;
  }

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
