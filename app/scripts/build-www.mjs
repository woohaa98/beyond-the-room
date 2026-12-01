// Builds app/www from the website so the phone app and the site share one set of tools.
// Run from app/:  npm run build
// Copies the site's tools, library, privacy page, styles and fonts, then writes an app home screen.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const APP = path.resolve(here, "..");
const SITE = path.resolve(APP, "..");
const OUT = path.join(APP, "www");
const cfg = JSON.parse(fs.readFileSync(path.join(APP, "app.config.json"), "utf8"));

const REDIRECT_STUBS = new Set(["name-the-feeling.html", "rain-micropractice.html"]);
const SKIP_DIRS = new Set(["therapist-tools", "node_modules", ".git"]);

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

function copyDir(from, to, filter = () => true) {
  fs.mkdirSync(to, { recursive: true });
  for (const e of fs.readdirSync(from, { withFileTypes: true })) {
    if (SKIP_DIRS.has(e.name)) continue;
    const a = path.join(from, e.name), b = path.join(to, e.name);
    if (e.isDirectory()) copyDir(a, b, filter);
    else if (filter(a)) fs.copyFileSync(a, b);
  }
}
copyDir(path.join(SITE, "tools"), path.join(OUT, "tools"), (f) => !REDIRECT_STUBS.has(path.basename(f)));
copyDir(path.join(SITE, "resources"), path.join(OUT, "resources"));
copyDir(path.join(SITE, "assets"), path.join(OUT, "assets"));
copyDir(path.join(SITE, "fonts"), path.join(OUT, "fonts"));
copyDir(path.join(SITE, "privacy"), path.join(OUT, "privacy"));
fs.copyFileSync(path.join(SITE, "favicon.svg"), path.join(OUT, "favicon.svg"));
// The offline copy (sw.js) is for the website only; the app already has every file on the phone.

// ---- read the tool catalog and each tool's title and description ----
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(SITE, "assets/tool-catalog.js"), "utf8"), sandbox);
const catalog = sandbox.window.BTR_CATALOG;
const approachLabel = Object.fromEntries(catalog.approaches.map((a) => [a.key, a.label]));
const info = (id) => {
  const html = fs.readFileSync(path.join(SITE, "tools", id + ".html"), "utf8");
  const title = (html.match(/<title>([^<·]+)/) || [])[1]?.trim() || id;
  let desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  desc = desc.split(/(?<=\.)\s/)[0];
  const t = catalog.tools.find((x) => x.id === id) || {};
  return { id, title, desc, mins: t.mins, approach: (t.approaches || []).map((k) => approachLabel[k]).filter(Boolean).join(" · ") };
};
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

let groups;
if (cfg.show === "all") {
  groups = {};
  for (const a of catalog.approaches) {
    const ids = catalog.tools.filter((t) => t.approaches[0] === a.key).map((t) => t.id);
    if (ids.length) groups[a.label] = ids;
  }
} else groups = cfg.focus;

const missing = Object.values(groups).flat().filter((id) => !fs.existsSync(path.join(SITE, "tools", id + ".html")));
if (missing.length) { console.error("Missing tools in app.config.json:", missing.join(", ")); process.exit(1); }

const card = (t, big) => `
      <a class="tool${big ? " big" : ""}" href="tools/${t.id}.html">
        <span class="t-name">${esc(t.title)}</span>
        <span class="t-desc">${esc(t.desc)}</span>
        <span class="t-meta">${t.mins ? `About ${t.mins} min` : ""}${t.approach ? ` · ${esc(t.approach)}` : ""}</span>
      </a>`;
const sections = Object.entries(groups).map(([name, ids], i) => `
    <section>
      <h2>${esc(name)}</h2>
      <div class="list">${ids.map((id) => card(info(id), i === 0)).join("")}
      </div>
    </section>`).join("");

const home = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Beyond the Room</title>
<meta name="theme-color" content="#0F1B2D">
<link rel="icon" href="favicon.svg">
<link rel="stylesheet" href="assets/btr-theme.css">
<style>
  @font-face { font-family: "DM Sans"; src: url("fonts/dm-sans-latin-400-normal.woff2") format("woff2"); font-weight: 400; font-display: swap; }
  @font-face { font-family: "DM Sans"; src: url("fonts/dm-sans-latin-600-normal.woff2") format("woff2"); font-weight: 600; font-display: swap; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: "DM Sans", system-ui, sans-serif; color: #0F1B2D; background: #F3F5F8; -webkit-tap-highlight-color: transparent; }
  header { background: #0F1B2D; color: #fff; padding: calc(env(safe-area-inset-top) + 22px) 22px 22px; }
  .brand { display: flex; align-items: center; gap: 10px; font-family: "Bricolage Grotesque", "DM Sans", sans-serif; font-weight: 700; font-size: 22px; }
  .brand svg { width: 34px; height: 20px; }
  header p { margin: 10px 0 0; color: #C9D3DF; font-size: 15.5px; line-height: 1.5; }
  .private { display: flex; gap: 6px; align-items: center; margin-top: 12px !important; font-size: 13px !important; color: #7FD3C9 !important; }
  .private svg { width: 14px; height: 14px; stroke: currentColor; fill: none; stroke-width: 2; }
  main { padding: 6px 16px calc(env(safe-area-inset-bottom) + 28px); max-width: 640px; margin: 0 auto; }
  h2 { font-family: "Bricolage Grotesque", "DM Sans", sans-serif; font-size: 18px; margin: 24px 4px 10px; }
  .list { display: grid; gap: 10px; }
  .tool { display: grid; gap: 4px; padding: 16px 16px 14px; background: #fff; border: 1px solid #DFE3E9; border-radius: 12px; text-decoration: none; color: inherit; }
  .tool:active { background: #E3F2F0; }
  .tool.big { border-left: 3px solid #0E7C72; }
  .t-name { font-family: "Bricolage Grotesque", "DM Sans", sans-serif; font-weight: 700; font-size: 18px; }
  .t-desc { color: #3B4656; font-size: 15px; line-height: 1.45; }
  .t-meta { color: #657083; font-size: 13px; }
  .more { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 24px; }
  .more a { display: block; padding: 14px 16px; background: #fff; border: 1px solid #DFE3E9; border-radius: 12px; text-decoration: none; color: #0F1B2D; font-weight: 600; font-size: 15px; }
  .more a small { display: block; font-weight: 400; color: #657083; font-size: 13px; margin-top: 2px; }
  footer { margin-top: 26px; font-size: 13px; color: #657083; line-height: 1.55; padding: 0 4px; }
  footer a { color: #0F1B2D; }
</style>
<script src="assets/app-bridge.js" defer></script>
</head>
<body>
<header>
  <div class="brand"><svg viewBox="0 0 32 20" aria-hidden="true"><path d="M2 11 C 5 3, 9 18, 11 9 C 12.5 3, 6.5 4, 9 12 C 11 17, 15 10, 17 10 C 21 10, 23 6, 30 10" fill="none" stroke="#5FC4B8" stroke-width="2.2" stroke-linecap="round"/></svg>Beyond the Room</div>
  <p>Small, guided practices to carry the work of therapy into everyday life.</p>
  <p class="private"><svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="1.5"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/></svg>No account. Nothing is tracked or sent anywhere.</p>
</header>
<main>${sections}
  <div class="more">
    <a href="resources/index.html">Therapy Resources<small>Short guides to read</small></a>
    <a href="privacy/index.html">Privacy<small>How your answers stay yours</small></a>
  </div>
  <footer>
    <p>These tools support your care. They aren't therapy or crisis support. If you're having thoughts of harming yourself, in the U.S. call or text <a href="tel:988">988</a>, or call 911.</p>
    <p>Made by Woohee (Elise) Kwak. More at <a href="https://beyondtheroomtherapy.com">beyondtheroomtherapy.com</a>.</p>
  </footer>
</main>
</body>
</html>
`;
fs.writeFileSync(path.join(OUT, "index.html"), home);
const n = Object.values(groups).flat().length;
console.log(`Built app/www: ${n} tools on the home screen (${cfg.show}), all ${catalog.tools.length} tools bundled.`);
