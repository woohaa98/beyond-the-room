/* Beyond the Room offline copy.
   Keeps a copy of this site's own pages, styles, fonts, and pictures on this device, so the tools open
   even without a connection. It only handles requests to this site. It never sees or stores what you
   type in a tool, and it never sends anything anywhere. */
const CACHE = "btr-offline-v23";
const CORE = [
  "/",
  "/tools/",
  "/therapists/",
  "/privacy/",
  "/partners/",
  "/resources/",
  "/resources/resource.html",
  "/resources/five-dimensions.html",
  "/therapists/5d/",
  "/therapists/5d/5d.css",
  "/therapists/5d/5d.js",
  "/therapists/5d/data/refs.js",
  "/therapists/5d/data/domains.js",
  "/therapists/5d/data/modalities.js",
  "/therapists/5d/data/interventions.js",
  "/therapists/5d/data/measures.js",
  "/therapists/5d/data/case-example.js",
  "/therapists/5d/data/observations.js",
  "/tools/best-possible-self.html",
  "/tools/daily-nourishment.html",
  "/tools/drop-the-rope.html",
  "/tools/gentle-start-up.html",
  "/tools/kind-boundaries.html",
  "/tools/life-chapters.html",
  "/tools/meet-the-feeling.html",
  "/tools/parts-of-me.html",
  "/tools/ride-the-wave.html",
  "/tools/road-not-taken.html",
  "/tools/roots-and-messages.html",
  "/tools/self-compassion-break.html",
  "/tools/practice-of-self-love.html",
  "/tools/small-steps.html",
  "/tools/staying-well-plan.html",
  "/tools/even-if.html",
  "/tools/daily-mantra.html",
  "/tools/grief-gently.html",
  "/tools/trust-gently.html",
  "/tools/untangle-the-pattern.html",
  "/tools/values-clarification.html",
  "/tools/worry-time.html",
  "/assets/btr-theme.css",
  "/assets/tool-catalog.js",
  "/assets/install.js",
  "/assets/count.js",
  "/assets/mobile-shell.css",
  "/assets/mobile-shell.js",
  "/assets/calm-music.js",
  "/assets/personalize.js",
  "/assets/icons/icon-192.png",
  "/assets/icons/apple-touch-icon.png",
  "/favicon.svg",
  "/manifest.webmanifest",
  "/tools/assets/fonts.css",
  "/resources/assets/style.css",
  "/resources/assets/app.js",
  "/resources/assets/library.js",
  "/fonts/bricolage-grotesque-latin-500-normal.woff2",
  "/fonts/bricolage-grotesque-latin-700-normal.woff2",
  "/fonts/dm-sans-latin-400-normal.woff2",
  "/fonts/dm-sans-latin-500-normal.woff2",
  "/fonts/dm-sans-latin-600-normal.woff2",
  "/tools/assets/dm-sans-latin-400-normal.woff2",
  "/tools/assets/dm-sans-latin-500-normal.woff2",
  "/resources/diagrams/anxiety-cycle.svg",
  "/resources/diagrams/attachment-styles.svg",
  "/resources/diagrams/brain-and-emotions.svg",
  "/resources/diagrams/four-horsemen.svg",
  "/resources/diagrams/perfectionism.svg",
  "/resources/diagrams/rumination.svg",
  "/resources/diagrams/uncertainty.svg",
  "/resources/diagrams/grief-dual-process.svg",
  "/resources/diagrams/turning-toward-emotions.svg",
  "/resources/diagrams/understanding-ocd.svg",
  "/resources/diagrams/values-vs-goals.svg"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => Promise.allSettled(CORE.map((u) => c.add(u)))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin) return;
  const isPage = req.mode === "navigate" || (req.headers.get("accept") || "").includes("text/html");
  /* pages, scripts and styles change when the site is updated, so always check for a fresh copy first */
  const isCode = /\.(js|css|json|webmanifest)$/.test(url.pathname);
  if (isPage || isCode) {
    /* pages: try the network first so updates arrive; use the saved copy when offline.
       Matching ignores ?from=&reply= so therapist links work offline too. */
    e.respondWith(
      fetch(req, { cache: "no-cache" }).then((res) => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(isPage ? url.pathname : req, copy)); } return res; })
        .catch(() => caches.match(isPage ? url.pathname : req, { ignoreSearch: true }).then((hit) => hit || caches.match(req, { ignoreSearch: true })).then((hit) => hit || (isPage ? caches.match("/tools/") : undefined)))
    );
    return;
  }
  /* fonts, pictures, PDFs: use the saved copy, and refresh it in the background */
  e.respondWith(
    caches.match(req).then((hit) => {
      const net = fetch(req).then((res) => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return res; }).catch(() => hit);
      return hit || net;
    })
  );
});
