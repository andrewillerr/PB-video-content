// Dev-server endpoints for posting clips to the Facebook Page "P The Dev" and Instagram pantong.dev as Reels.
// Sign-in is Facebook Login (OAuth); the Page token it yields never expires and is saved to .env.local.
// Needs META_APP_ID and META_APP_SECRET in .env.local (a Meta app in development mode is enough for your own Page).
//   GET  /api/meta/login     → redirects to Facebook's consent screen
//   GET  /api/meta/callback  → saves META_PAGE_ID, META_PAGE_TOKEN, META_IG_USER_ID to .env.local
//   GET  /api/meta/status    → { connected, pageId, igUserId }
//   POST /api/meta/post      { folder, caption, to?: ["facebook","instagram"] } → { facebook?, instagram? }
//        folder is a clip folder (videos/<NN-category>/<NN-topic>); posts the mp4 in its renders/
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const ROOT = path.resolve(import.meta.dirname, "..");
const GRAPH = "https://graph.facebook.com/v23.0";
const PAGE_NAME = "p the dev";
const SCOPES = ["pages_show_list", "pages_read_engagement", "pages_manage_posts", "business_management", "instagram_basic", "instagram_content_publish"];
const env = process.env;
let pendingState = null;

const json = (res, status, body) => {
  res.statusCode = status;
  res.setHeader("content-type", "application/json");
  res.end(JSON.stringify(body));
};
const readBody = (req) =>
  new Promise((resolve, reject) => {
    let s = "";
    req.on("data", (c) => (s += c));
    req.on("end", () => {
      try {
        resolve(JSON.parse(s || "{}"));
      } catch (e) {
        reject(e);
      }
    });
  });

async function graph(method, endpoint, params = {}) {
  const url = new URL(GRAPH + endpoint);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  const r = await fetch(url, { method });
  const body = await r.json();
  if (body.error) throw new Error(`Graph ${endpoint}: ${body.error.message}`);
  return body;
}

// rupload.facebook.com takes the whole file in one request when offset is 0
async function upload(uploadUrl, token, file) {
  // shortcut: reads the whole mp4 into memory, fine for short Reels; stream it if clips grow past a few hundred MB
  const data = fs.readFileSync(file);
  const r = await fetch(uploadUrl, {
    method: "POST",
    headers: { Authorization: `OAuth ${token}`, offset: "0", file_size: String(data.length) },
    body: data,
  });
  const body = await r.json();
  if (!r.ok || body.error || body.success === false) throw new Error(`upload: ${JSON.stringify(body)}`);
}

// replace or append KEY=value lines in .env.local, and mirror them into process.env
function saveEnv(values) {
  const file = path.join(ROOT, ".env.local");
  let text = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
  for (const [k, v] of Object.entries(values)) {
    const line = `${k}=${v}`;
    const re = new RegExp(`^${k}=.*$`, "m");
    text = re.test(text) ? text.replace(re, line) : text.replace(/\n?$/, "\n") + line + "\n";
    env[k] = v;
  }
  fs.writeFileSync(file, text);
}

const redirectUri = (req) => `http://${req.headers.host}/api/meta/callback`;

async function postFacebook(file, caption) {
  const { META_PAGE_ID: page, META_PAGE_TOKEN: token } = env;
  const { video_id, upload_url } = await graph("POST", `/${page}/video_reels`, { upload_phase: "start", access_token: token });
  await upload(upload_url, token, file);
  await graph("POST", `/${page}/video_reels`, { upload_phase: "finish", video_id, video_state: "PUBLISHED", description: caption, access_token: token });
  return { videoId: video_id };
}

async function postInstagram(file, caption) {
  const { META_IG_USER_ID: ig, META_PAGE_TOKEN: token } = env;
  const { id, uri } = await graph("POST", `/${ig}/media`, { media_type: "REELS", upload_type: "resumable", caption, access_token: token });
  await upload(uri, token, file);
  // Instagram transcodes before it will publish; give it up to 5 minutes
  for (let i = 0; i < 60; i++) {
    const { status_code } = await graph("GET", `/${id}`, { fields: "status_code", access_token: token });
    if (status_code === "FINISHED") break;
    if (status_code === "ERROR" || status_code === "EXPIRED") throw new Error(`Instagram processing ${status_code}`);
    if (i === 59) throw new Error("Instagram processing timed out");
    await new Promise((r) => setTimeout(r, 5000));
  }
  const { id: mediaId } = await graph("POST", `/${ig}/media_publish`, { creation_id: id, access_token: token });
  return { mediaId };
}

export default function metaApi() {
  return {
    name: "meta-api",
    configureServer(server) {
      server.middlewares.use("/api/meta/login", (req, res) => {
        if (!env.META_APP_ID || !env.META_APP_SECRET) return json(res, 500, { error: "set META_APP_ID and META_APP_SECRET in .env.local" });
        pendingState = crypto.randomBytes(16).toString("hex");
        const url = new URL("https://www.facebook.com/v23.0/dialog/oauth");
        url.searchParams.set("client_id", env.META_APP_ID);
        url.searchParams.set("redirect_uri", redirectUri(req));
        url.searchParams.set("state", pendingState);
        url.searchParams.set("scope", SCOPES.join(","));
        res.statusCode = 302;
        res.setHeader("location", url.toString());
        res.end();
      });
      server.middlewares.use("/api/meta/callback", async (req, res) => {
        try {
          const q = new URL(req.url, "http://x").searchParams;
          if (q.get("error")) throw new Error(q.get("error_description") || q.get("error"));
          if (!pendingState || q.get("state") !== pendingState) throw new Error("state mismatch, start again at /api/meta/login");
          pendingState = null;

          const short = await graph("GET", "/oauth/access_token", {
            client_id: env.META_APP_ID, client_secret: env.META_APP_SECRET, redirect_uri: redirectUri(req), code: q.get("code"),
          });
          // a Page token taken from a long-lived user token does not expire
          const long = await graph("GET", "/oauth/access_token", {
            grant_type: "fb_exchange_token", client_id: env.META_APP_ID, client_secret: env.META_APP_SECRET, fb_exchange_token: short.access_token,
          });
          const { data: pages } = await graph("GET", "/me/accounts", { fields: "id,name,access_token,instagram_business_account", access_token: long.access_token });
          const page = pages.find((p) => p.name.toLowerCase() === PAGE_NAME) ?? (pages.length === 1 ? pages[0] : null);
          if (!page) throw new Error(`Page "${PAGE_NAME}" not granted. Pages granted: ${pages.map((p) => p.name).join(", ") || "none"}`);
          if (!page.instagram_business_account) throw new Error(`Page "${page.name}" has no linked Instagram professional account`);

          saveEnv({ META_PAGE_ID: page.id, META_PAGE_TOKEN: page.access_token, META_IG_USER_ID: page.instagram_business_account.id });
          res.setHeader("content-type", "text/html; charset=utf-8");
          res.end(`<p>Connected ${page.name} and Instagram ${page.instagram_business_account.id}. You can close this tab.</p>`);
        } catch (e) {
          json(res, 500, { error: e.message });
        }
      });
      server.middlewares.use("/api/meta/status", (_req, res) => {
        json(res, 200, { connected: Boolean(env.META_PAGE_TOKEN), pageId: env.META_PAGE_ID ?? null, igUserId: env.META_IG_USER_ID ?? null });
      });
      server.middlewares.use("/api/meta/post", async (req, res) => {
        try {
          if (req.method !== "POST") throw new Error("POST only");
          if (!env.META_PAGE_TOKEN) throw new Error("not connected, open /api/meta/login");
          const { folder, caption = "", to = ["facebook", "instagram"] } = await readBody(req);
          const dir = path.resolve(ROOT, folder ?? "");
          if (!/^videos\/\d\d-[^/]+\/\d\d-[^/]+$/.test(path.relative(ROOT, dir))) throw new Error("folder must be videos/<NN-category>/<NN-topic>");
          const renders = path.join(dir, "renders");
          const mp4 = fs.existsSync(renders) && fs.readdirSync(renders).find((f) => f.endsWith(".mp4"));
          if (!mp4) throw new Error(`no mp4 in ${path.relative(ROOT, renders)}, render the clip first`);
          const file = path.join(renders, mp4);

          const out = {};
          if (to.includes("facebook")) out.facebook = await postFacebook(file, caption);
          if (to.includes("instagram")) out.instagram = await postInstagram(file, caption);
          json(res, 200, out);
        } catch (e) {
          json(res, 500, { error: e.message });
        }
      });
    },
  };
}
