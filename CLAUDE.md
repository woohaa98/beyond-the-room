# Beyond the Room site rules

Product site for the Beyond the Room framework by Woohee (Elise) Kwak, served by GitHub Pages from `main` at beyondtheroomtherapy.com. It hosts the interactive tools (`tools/`), the Therapy Resources library (`resources/`), the For Therapists toolkit (`therapists/`), the privacy page (`privacy/`) and the partner page (`partners/`). Work on a branch and open a pull request. Nothing merges to `main` (which publishes the site) without Elise's explicit approval, and any clinical or psychoeducational content gets her review first.

The site is installable (`manifest.webmanifest`, `assets/install.js`, `sw.js`). When adding a page or tool, add it to `CORE` in `sw.js` and bump the `CACHE` version so phones pick up changes.

## Privacy guardrails (apply to every page and tool)

1. **Collect nothing personal.** No accounts, form submissions, server endpoints, analytics (other than the visit counter in rule 9), tracking pixels, cookies, or error reporting. No `fetch`, `XMLHttpRequest`, `sendBeacon` or WebSockets that send what a person types. The allowed `fetch` uses are `resources/assets/app.js`, which reads this site's own diagram files, and `sw.js`, the offline copy that caches this site's own pages and assets (same-site GETs only; nothing is sent, and it never stores what a person types).
2. **No third parties that see visitors**, except the GoatCounter visit counter (rule 9). No external scripts, embeds, CDNs or web fonts. Fonts are self-hosted (`fonts/`, `resources/assets/fonts/`, `tools/assets/`). Plain outbound links are fine.
3. **Save only on the device.** If a tool saves progress, use `localStorage` on that browser only, wrapped in try/catch, and the tool must work without it.
4. **One-tap erase.** Any tool that saves must have a visible "Erase my answers" button that clears everything it stored.
5. **Say it plainly.** Every tool states near the top that nothing leaves the device, using wording like "Nothing you write is saved, tracked, or sent anywhere" (no saving) or "Your progress saves on this device. Nothing is sent anywhere unless you choose to share it" (with saving).
6. **The person shares, not the site.** Results leave a tool only by the person's own action: print, Save as PDF, copy text, or a `mailto:` link that opens their own email app for them to review and send. Contact happens only through `mailto:` links.
7. **No clinical records.** Clinical measures and anything tied to a named client belong in the practice's own systems, never on this site.
8. **Crisis line.** Tools touching distress link to 988 or the existing grounding pattern, and never present themselves as therapy or crisis support. Keep the 988 note in the footer.
9. **Anonymous visit and click counter only.** Every page loads `/assets/count.js` (self-hosted, deferred). It sends GoatCounter (beyondtheroom.goatcounter.com) only the page path, the title and the referring site's hostname, as an image request, plus click events named from code-defined values only: a link's same-site path or external hostname, or a button's `data-act`/`data-share` name. Never count answer buttons (anything with `aria-pressed`, chips, options) or screen text. Keep every `data-act` value a fixed word, never built from content. Never send query strings, fragments, full referrer URLs or anything a person types or chooses (therapist links carry names and emails in `?from=&reply=`). It skips Do Not Track, Global Privacy Control and non-production hosts. Add it to every new page. Tool privacy lines say "Nothing you write is saved, tracked, or sent anywhere".

Therapist links use `?from=Name&reply=email`; tools show the therapist's name only when opened from such a link.

Before merging, check: `grep -rnE "googleapis|gstatic|gtag|analytics|goatcounter|fetch\(|sendBeacon|XMLHttpRequest" --include=*.html --include=*.js --include=*.css .` returns nothing new (allowed: the `resources/assets/app.js` diagram fetch, the same-site cache in `sw.js`, `assets/count.js`, comments, and privacy prose).

The public-facing version of these rules is `privacy/index.html`. Keep the two in step.
