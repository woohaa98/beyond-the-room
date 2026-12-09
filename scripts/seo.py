#!/usr/bin/env python3
"""
Beyond the Room SEO builder and checker.

  python3 scripts/seo.py build   # update tool pages, share images and sitemap.xml
  python3 scripts/seo.py check   # fail if anything is missing or out of date (runs on pull requests)

Source of truth for each tool: scripts/seo/tools.json
Source of truth for each guide: resources/assets/library.js

What it writes into each tool page (between <!-- seo:... --> markers, so the rest of the page is untouched):
  - head: title, description, canonical, robots, Open Graph, Twitter card, JSON-LD
          (WebPage, WebApplication, BreadcrumbList, Organization, Person)
  - a searchable subtitle inside the H1
  - an "About this tool" section before the footer (purpose, audience, between-session use,
    frameworks, an evidence note, references, related tools)

Privacy: everything here is static text written by the site. Nothing a visitor types or chooses
ever reaches metadata, structured data, share images or the sitemap.
"""
import html, json, os, re, subprocess, sys, datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://beyondtheroomtherapy.com"
BRAND = "Beyond the Room"
TODAY = datetime.date.today().isoformat()

PERSON = {"@type": "Person", "@id": SITE + "/#person", "name": "Woohee (Elise) Kwak", "alternateName": "Elise Kwak",
          "jobTitle": "Counselor-in-training", "url": "https://wooheekwak.me", "sameAs": ["https://wooheekwak.me"]}
ORG = {"@type": "Organization", "@id": SITE + "/#organization", "name": BRAND, "alternateName": "Beyond the Room Therapy",
       "url": SITE + "/", "logo": SITE + "/assets/icons/icon-512.png", "email": "hello@beyondtheroomtherapy.com",
       "founder": {"@id": SITE + "/#person"}}

EVIDENCE_NOTE = ("The approaches named above come from published research and clinical practice. This interactive version is an "
                 "original adaptation by Beyond the Room for reflection and skill practice. It has not been tested on its own in "
                 "clinical research, and it does not diagnose, treat, or replace care from a qualified professional.")

# static, indexable pages (path, file). Tools and guides are added from their own data.
STATIC_PAGES = [("/", "index.html", "1.0"), ("/tools/", "tools/index.html", "0.9"), ("/resources/", "resources/index.html", "0.9"),
                ("/therapists/", "therapists/index.html", "0.9"), ("/privacy/", "privacy/index.html", "0.5"),
                ("/partners/", "partners/index.html", "0.4")]

esc = lambda s: html.escape(str(s), quote=True)
strip_tags = lambda s: re.sub(r"<[^>]+>", "", s)


def rd(p): return open(os.path.join(ROOT, p), encoding="utf-8").read()
def wr(p, s):
    full = os.path.join(ROOT, p)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    open(full, "w", encoding="utf-8").write(s)


def load_tools():
    return json.loads(rd("scripts/seo/tools.json"))["tools"]


def load_guides():
    js = "global.window={};require(%s);console.log(JSON.stringify(window.RESOURCE_LIBRARY.resources.map(r=>({id:r.id,page:r.page||'',status:r.status,lastReviewed:r.lastReviewed,title:r.title}))))" % json.dumps(os.path.join(ROOT, "resources/assets/library.js"))
    out = subprocess.run(["node", "-e", js], capture_output=True, text=True, check=True).stdout
    return [g for g in json.loads(out) if g.get("status") == "published"]


def title_of(t):
    return t.get("title") or f"{t['name']}: Free {t['subtitle']}"


def url_of(t): return f"{SITE}/tools/{t['slug']}.html"


# ---------------------------------------------------------------- head
def head_block(t, by_slug):
    url, title, desc = url_of(t), title_of(t) + " · " + BRAND, t["description"]
    img = f"{SITE}/assets/og/{t['slug']}.png"
    graph = [
        {"@type": "WebPage", "@id": url + "#webpage", "url": url, "name": title, "description": desc, "inLanguage": "en",
         "isPartOf": {"@id": SITE + "/#website"}, "breadcrumb": {"@id": url + "#breadcrumb"},
         "primaryImageOfPage": {"@type": "ImageObject", "url": img, "width": 1200, "height": 630},
         "mainEntity": {"@id": url + "#app"}, "author": {"@id": SITE + "/#person"}, "publisher": {"@id": SITE + "/#organization"}},
        {"@type": "WebApplication", "@id": url + "#app", "name": strip_tags(t["name"]), "alternateName": t["subtitle"], "url": url,
         "description": desc, "applicationCategory": "HealthApplication", "operatingSystem": "Any (runs in a web browser)",
         "browserRequirements": "Requires JavaScript", "isAccessibleForFree": True, "inLanguage": "en",
         "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"},
         "audience": [{"@type": "Audience", "audienceType": "Therapists and counselors"},
                      {"@type": "PeopleAudience", "audienceType": "Individuals seeking guided self-reflection"}],
         "keywords": ", ".join([t["keyword"]] + t.get("secondary", [])),
         "isBasedOn": t["approach"], "citation": [strip_tags(r) for r in t["refs"]],
         "creator": {"@id": SITE + "/#person"}, "publisher": {"@id": SITE + "/#organization"}, "image": img},
        {"@type": "BreadcrumbList", "@id": url + "#breadcrumb", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Home", "item": SITE + "/"},
            {"@type": "ListItem", "position": 2, "name": "Tools", "item": SITE + "/tools/"},
            {"@type": "ListItem", "position": 3, "name": strip_tags(t["name"]), "item": url}]},
        {"@type": "WebSite", "@id": SITE + "/#website", "name": BRAND, "alternateName": "Beyond the Room Therapy", "url": SITE + "/"},
        ORG, PERSON,
    ]
    ld = json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False).replace("</", "<\\/")
    alt = f"{strip_tags(t['name'])}: {t['subtitle']}. A free, private tool from Beyond the Room."
    lines = [
        "<!-- seo:head (generated by scripts/seo.py from scripts/seo/tools.json; edit there, then run the build) -->",
        f"<title>{esc(title)}</title>",
        f'<meta name="description" content="{esc(desc)}">',
        f'<link rel="canonical" href="{url}">',
        '<meta name="robots" content="index, follow, max-image-preview:large">',
        f'<meta name="author" content="Woohee (Elise) Kwak">',
        f'<meta property="og:site_name" content="{BRAND}">',
        '<meta property="og:locale" content="en_US">',
        f'<meta property="og:title" content="{esc(title)}">',
        f'<meta property="og:description" content="{esc(desc)}">',
        '<meta property="og:type" content="website">',
        f'<meta property="og:url" content="{url}">',
        f'<meta property="og:image" content="{img}">',
        '<meta property="og:image:width" content="1200">',
        '<meta property="og:image:height" content="630">',
        f'<meta property="og:image:alt" content="{esc(alt)}">',
        '<meta name="twitter:card" content="summary_large_image">',
        f'<meta name="twitter:title" content="{esc(title)}">',
        f'<meta name="twitter:description" content="{esc(desc)}">',
        f'<meta name="twitter:image" content="{img}">',
        f'<script type="application/ld+json">{ld}</script>',
        "<!-- /seo:head -->",
    ]
    return "\n".join(lines)


def about_block(t, by_slug):
    rel = [by_slug[s] for s in t["related"] if s in by_slug]
    rel_html = "".join(f'<li><a href="{r["slug"]}.html">{esc(strip_tags(r["name"]))}</a><span>{esc(r["subtitle"])}</span></li>' for r in rel)
    refs = "".join(f"<li>{r}</li>" for r in t["refs"])
    return f"""<!-- seo:about (generated by scripts/seo.py from scripts/seo/tools.json; edit there, then run the build) -->
<section class="about-tool" aria-labelledby="about-tool-h">
  <style>
    .about-tool {{ max-width: 760px; margin: 56px auto 0; padding: 22px 22px 18px; border-top: 1px solid #DFE3E9; color: #4A5568; font-size: 14.5px; line-height: 1.6; }}
    .about-tool h2 {{ font-family: var(--font-display, "Bricolage Grotesque", sans-serif); font-weight: 500; font-size: 19px; color: #0F1B2D; margin: 0 0 4px; }}
    .about-tool .at-sub {{ margin: 0 0 14px; color: #657083; }}
    .about-tool h3 {{ font-size: 13px; font-weight: 600; letter-spacing: .03em; text-transform: uppercase; color: #0E7C72; margin: 16px 0 4px; }}
    .about-tool p {{ margin: 0; }}
    .about-tool ul {{ margin: 4px 0 0; padding-left: 18px; }}
    .about-tool .at-refs li {{ font-size: 13px; color: #657083; margin: 2px 0; }}
    .about-tool .at-rel {{ list-style: none; padding: 0; display: grid; gap: 6px; }}
    .about-tool .at-rel a {{ color: #0E7C72; font-weight: 600; text-decoration: none; }}
    .about-tool .at-rel a:hover {{ text-decoration: underline; }}
    .about-tool .at-rel span {{ color: #657083; margin-left: 6px; }}
    .about-tool .at-by {{ margin-top: 16px; font-size: 13px; color: #657083; }}
    .about-tool .at-by a {{ color: inherit; }}
    h1 .h1-sub {{ display: block; margin-top: 10px; font-family: var(--font-body, "DM Sans", sans-serif); font-style: normal; font-size: clamp(15px, 2.2vw, 18px); font-weight: 500; letter-spacing: 0; line-height: 1.35; color: #657083; }}
    @media print {{ .about-tool {{ display: none !important; }} }}
  </style>
  <h2 id="about-tool-h">About this tool</h2>
  <p class="at-sub">{esc(strip_tags(t['name']))}: {esc(t['subtitle'])}. Free, private, about {t['minutes']} minutes.</p>
  <h3>Who it's for</h3>
  <p>{esc(t['audience'])}</p>
  <h3>Between sessions</h3>
  <p>{esc(t['use'])} Therapists can send it with one link. Nothing a client writes is collected.</p>
  <h3>Grounded in</h3>
  <p>{esc(t['approach'])}</p>
  <h3>A note on evidence</h3>
  <p>{esc(EVIDENCE_NOTE)}</p>
  <h3>References</h3>
  <ul class="at-refs">{refs}</ul>
  <h3>Related tools</h3>
  <ul class="at-rel">{rel_html}</ul>
  <p class="at-by">Created by <a href="https://wooheekwak.me" rel="author">Woohee (Elise) Kwak</a>, counselor-in-training and former Microsoft product leader. <a href="./">All free tools</a> · <a href="../resources/">Therapy resources</a> · <a href="../privacy/">Privacy</a></p>
</section>
<!-- /seo:about -->"""


def apply_tool(t, by_slug, s):
    # head: replace the marker block, or (first run) the contiguous block from <title> to the JSON-LD script
    hb = head_block(t, by_slug)
    if "<!-- seo:head" in s:
        s = re.sub(r"<!-- seo:head.*?<!-- /seo:head -->", lambda m: hb, s, count=1, flags=re.S)
    else:
        a = s.index("<title>"); b = s.index("</script>", s.index("application/ld+json")) + len("</script>")
        s = s[:a] + hb + s[b:]
    # searchable subtitle inside the H1 (the creative name stays first)
    sub = f'<span class="h1-sub">{esc(t["subtitle"])}</span>'
    if 'class="h1-sub"' in s:
        s = re.sub(r'<span class="h1-sub">.*?</span>', lambda m: sub, s, count=1)
    else:
        s = re.sub(r"(<h1[^>]*>.*?)(</h1>)", lambda m: m.group(1) + sub + m.group(2), s, count=1, flags=re.S)
    # about section before the footer
    ab = about_block(t, by_slug)
    if "<!-- seo:about" in s:
        s = re.sub(r"<!-- seo:about.*?<!-- /seo:about -->", lambda m: ab, s, count=1, flags=re.S)
    else:
        i = s.index('<footer class="disclaimer">')
        s = s[:i] + ab + "\n  " + s[i:]
    return s


def tools_hub_ld(tools):
    url = SITE + "/tools/"
    items = [{"@type": "ListItem", "position": i + 1, "url": url_of(t), "name": strip_tags(t["name"]) + ": " + t["subtitle"]} for i, t in enumerate(tools)]
    graph = [{"@type": "CollectionPage", "@id": url + "#webpage", "url": url, "name": "Free Therapy Tools for Between Sessions",
              "description": "Free, private, interactive therapy tools therapists can share with clients between sessions.", "inLanguage": "en",
              "isPartOf": {"@id": SITE + "/#website"}, "publisher": {"@id": SITE + "/#organization"}, "breadcrumb": {"@id": url + "#breadcrumb"},
              "mainEntity": {"@type": "ItemList", "numberOfItems": len(items), "itemListElement": items}},
             {"@type": "BreadcrumbList", "@id": url + "#breadcrumb", "itemListElement": [
                 {"@type": "ListItem", "position": 1, "name": "Home", "item": SITE + "/"}, {"@type": "ListItem", "position": 2, "name": "Tools", "item": url}]},
             {"@type": "WebSite", "@id": SITE + "/#website", "name": BRAND, "alternateName": "Beyond the Room Therapy", "url": SITE + "/"}, ORG]
    ld = json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False).replace("</", "<\\/")
    return f'<!-- seo:hub-ld --><script type="application/ld+json">{ld}</script><!-- /seo:hub-ld -->'


def apply_hub(tools, s):
    return re.sub(r"<!-- seo:hub-ld -->.*?<!-- /seo:hub-ld -->", lambda m: tools_hub_ld(tools), s, count=1, flags=re.S)


# ---------------------------------------------------------------- share images
def og_images(tools, only_missing=False):
    from PIL import Image, ImageDraw, ImageFont
    fdir = os.path.join(ROOT, "scripts/seo/fonts")
    os.makedirs(fdir, exist_ok=True)

    def font(name, size):
        ttf = os.path.join(fdir, name + ".ttf")
        if not os.path.exists(ttf):
            from fontTools.ttLib import TTFont
            f = TTFont(os.path.join(ROOT, "fonts", name + ".woff2")); f.flavor = None; f.save(ttf)
        return ImageFont.truetype(ttf, size)

    def wrap(d, text, f, width):
        words, lines, cur = text.split(), [], ""
        for w in words:
            test = (cur + " " + w).strip()
            if d.textlength(test, font=f) <= width: cur = test
            else: lines.append(cur); cur = w
        lines.append(cur); return lines

    def card(path, kicker, title, sub):
        W, H = 1200, 630
        im = Image.new("RGB", (W, H), "#F6F4EF"); d = ImageDraw.Draw(im)
        d.rectangle([0, 0, W, 14], fill="#0E7C72")
        d.ellipse([W - 360, -200, W + 160, 320], fill="#E3F2F0")
        d.ellipse([W - 250, H - 230, W + 90, H + 110], fill="#F4E6D8")
        fk, ft, fs, fb = font("dm-sans-latin-600-normal", 30), font("bricolage-grotesque-latin-500-normal", 76), font("dm-sans-latin-400-normal", 36), font("bricolage-grotesque-latin-700-normal", 34)
        x, y = 84, 92
        d.text((x, y), kicker.upper(), font=fk, fill="#0E7C72"); y += 70
        for ln in wrap(d, title, ft, 930)[:2]:
            # the display font has no arrow glyph: draw "→" as a line
            cx = x
            for k, part in enumerate(ln.split("→")):
                if k:
                    ay = y + 50; d.line([cx + 8, ay, cx + 66, ay], fill="#0E7C72", width=7)
                    d.line([cx + 46, ay - 18, cx + 68, ay], fill="#0E7C72", width=7); d.line([cx + 46, ay + 18, cx + 68, ay], fill="#0E7C72", width=7)
                    cx += 84
                d.text((cx, y), part.strip() if k else part.rstrip(), font=ft, fill="#0F1B2D"); cx += d.textlength((part.strip() if k else part.rstrip()) + " ", font=ft)
            y += 90
        y += 6
        for ln in wrap(d, sub, fs, 900)[:3]:
            d.text((x, y), ln, font=fs, fill="#4A5568"); y += 50
        d.text((x, H - 96), "Beyond the Room", font=fb, fill="#0F1B2D")
        d.text((x + d.textlength("Beyond the Room", font=fb) + 22, H - 90), "Free · Private · Nothing leaves your device", font=font("dm-sans-latin-400-normal", 26), fill="#657083")
        im.save(path, optimize=True)

    out = os.path.join(ROOT, "assets/og"); os.makedirs(out, exist_ok=True)
    for t in tools:
        p = os.path.join(out, t["slug"] + ".png")
        if only_missing and os.path.exists(p): continue
        card(p, "Free therapy tool", strip_tags(t["name"]), t["subtitle"])
    for slug, k, ti, su in [("site", "Free therapy tools", "Extend your care beyond the session.", "Interactive, private tools and guides therapists can share with clients between sessions."),
                            ("tools", "Free therapy tools", "Interactive tools for between sessions", "CBT, ACT, DBT, IFS-informed, grief, anxiety and self-compassion exercises."),
                            ("resources", "Therapy resources", "Free psychoeducation guides", "One-page guides on anxiety, depression, OCD, ADHD, PTSD, grief and more."),
                            ("therapists", "For therapists", "A free toolkit for your practice", "Send clients between-session tools in one link. Nothing is collected.")]:
        p = os.path.join(out, slug + ".png")
        if only_missing and os.path.exists(p): continue
        card(p, k, ti, su)


# ---------------------------------------------------------------- sitemap
def lastmod(path):
    full = os.path.join(ROOT, path)
    dirty = subprocess.run(["git", "status", "--porcelain", "--", full], capture_output=True, text=True, cwd=ROOT).stdout.strip()
    if dirty: return TODAY
    d = subprocess.run(["git", "log", "-1", "--format=%cs", "--", full], capture_output=True, text=True, cwd=ROOT).stdout.strip()
    return d or TODAY


def sitemap(tools, guides):
    rows = [(SITE + p, lastmod(f), pr) for p, f, pr in STATIC_PAGES]
    rows += [(url_of(t), lastmod(f"tools/{t['slug']}.html"), "0.8") for t in tools]
    rows += [((f"{SITE}/resources/{g['page']}" if g.get("page") else f"{SITE}/resources/resource.html?id={g['id']}"), g.get("lastReviewed") or lastmod("resources/assets/library.js"), "0.7") for g in guides]
    body = "".join(f"  <url><loc>{esc(u)}</loc><lastmod>{m}</lastmod><priority>{p}</priority></url>\n" for u, m, p in rows)
    return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + body + "</urlset>\n"


def locs(xml): return sorted(re.findall(r"<loc>(.*?)</loc>", xml))


# ---------------------------------------------------------------- checks
def tool_files():
    out = []
    for f in sorted(os.listdir(os.path.join(ROOT, "tools"))):
        if not f.endswith(".html") or f == "index.html": continue
        s = rd("tools/" + f)
        if re.search(r'<meta name="robots" content="[^"]*noindex', s): continue
        out.append(f[:-5])
    return out


def check(tools, guides):
    errs = []
    by_slug = {t["slug"]: t for t in tools}
    for slug in tool_files():
        if slug not in by_slug: errs.append(f"tools/{slug}.html has no entry in scripts/seo/tools.json")
    titles = {}
    for t in tools:
        p = f"tools/{t['slug']}.html"
        if not os.path.exists(os.path.join(ROOT, p)): errs.append(f"{p} listed in tools.json but missing"); continue
        s = rd(p)
        if apply_tool(t, by_slug, s) != s: errs.append(f"{p} is out of date: run python3 scripts/seo.py build")
        if len(t["description"]) > 160: errs.append(f"{p}: description is {len(t['description'])} characters (keep it under 160)")
        if title_of(t) in titles: errs.append(f"{p}: title duplicates {titles[title_of(t)]}")
        titles[title_of(t)] = p
        if not os.path.exists(os.path.join(ROOT, "assets/og", t["slug"] + ".png")): errs.append(f"assets/og/{t['slug']}.png is missing: run the build")
        if "/assets/count.js" not in s: errs.append(f"{p}: missing the visit counter script")
        for r in t["related"]:
            if r not in by_slug: errs.append(f"{p}: related tool '{r}' not found")
    if apply_hub(tools, rd("tools/index.html")) != rd("tools/index.html"): errs.append("tools/index.html structured data is out of date: run the build")
    want = sitemap(tools, guides)
    have = rd("sitemap.xml") if os.path.exists(os.path.join(ROOT, "sitemap.xml")) else ""
    if locs(want) != locs(have): errs.append("sitemap.xml URLs are out of date: run python3 scripts/seo.py build")
    for u in locs(have):
        if "#" in u or "from=" in u or "reply=" in u: errs.append(f"sitemap.xml: {u} must not carry a fragment or a therapist link")
    rob = rd("robots.txt")
    if "Sitemap: " + SITE + "/sitemap.xml" not in rob: errs.append("robots.txt must point to the sitemap")
    # internal links
    for dp, _, fs in os.walk(ROOT):
        if "/app" in dp.replace(ROOT, "") or "/.git" in dp or "node_modules" in dp: continue
        for f in fs:
            if not f.endswith(".html"): continue
            src = os.path.join(dp, f); s = open(src, encoding="utf-8").read()
            for h in re.findall(r'(?:href|src)="([^"]+)"', s):
                if re.match(r"(https?:|mailto:|tel:|#|data:|javascript:)", h) or "${" in h or "'" in h or "+" in h: continue
                path = h.split("#")[0].split("?")[0]
                if not path: continue
                tgt = os.path.normpath(os.path.join(ROOT, path.lstrip("/")) if path.startswith("/") else os.path.join(dp, path))
                if path.endswith("/") or os.path.isdir(tgt): tgt = os.path.join(tgt, "index.html")
                if not os.path.exists(tgt): errs.append(f"{os.path.relpath(src, ROOT)}: broken link {h}")
    return errs


def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else "check"
    tools, guides = load_tools(), load_guides()
    by_slug = {t["slug"]: t for t in tools}
    if mode == "build":
        for t in tools:
            p = f"tools/{t['slug']}.html"; s = rd(p); n = apply_tool(t, by_slug, s)
            if n != s: wr(p, n); print("updated", p)
        h = rd("tools/index.html"); nh = apply_hub(tools, h)
        if nh != h: wr("tools/index.html", nh); print("updated tools/index.html")
        og_images(tools, only_missing="--all-images" not in sys.argv)
        wr("sitemap.xml", sitemap(tools, guides)); print("wrote sitemap.xml")
        missing = [s for s in tool_files() if s not in by_slug]
        if missing: print("WARNING: no tools.json entry for", ", ".join(missing))
    errs = check(tools, guides)
    for e in errs: print("SEO CHECK:", e)
    if errs: sys.exit(1)
    print(f"SEO check passed: {len(tools)} tools, {len(guides)} guides, {len(locs(rd('sitemap.xml')))} sitemap URLs.")


if __name__ == "__main__":
    main()
