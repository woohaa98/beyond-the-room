/* =============================================================
   Therapy Resources · page logic (no dependencies, no tracking)
   Nothing a visitor types or clicks is stored or sent anywhere.
   ============================================================= */
(function () {
  "use strict";
  var LIB = window.RESOURCE_LIBRARY;
  var params = new URLSearchParams(location.search);
  var PREVIEW = params.has("preview");

  var ICON = {
    pdf: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v8m0 0L5 7m3 3l3-3M3 12.5h10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    print: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 6V2.5h7V6M4.5 11H3a1 1 0 01-1-1V7a1 1 0 011-1h10a1 1 0 011 1v3a1 1 0 01-1 1h-1.5M4.5 9.5h7v4h-7z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>',
    back: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3L5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    view: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9m0 0L8.5 4.5M12 8l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function visible(r) { return r.status === "published" || (PREVIEW && r.status === "review"); }
  function cat(id) { return LIB.categories.find(function (c) { return c.id === id; }); }
  function q(p) { return PREVIEW ? p + (p.indexOf("?") > -1 ? "&" : "?") + "preview" : p; }

  document.querySelectorAll("[data-disclaimer]").forEach(function (el) { el.textContent = LIB.disclaimer; });
  if (PREVIEW) {
    var b = document.getElementById("preview-banner");
    if (b) b.hidden = false;
  }


  /* -----------------------------------------------------------
     Condition guides: icons, brain map, and the five-part layout
     ----------------------------------------------------------- */
  var CI = {
    depression: '<path d="M7 17.5h9.5a3.5 3.5 0 000-7 5 5 0 00-9.6-1.2A4 4 0 007 17.5z"/><path d="M9 21l-.6 1.2M13 21l-.6 1.2M17 21l-.6 1.2"/>',
    anxiety: '<path d="M12 12.2c0-.9.8-1.6 1.7-1.4 1.2.2 1.8 1.6 1.2 2.7-.8 1.6-3 1.9-4.4 1-2-1.3-2.1-4.1-.5-5.7 2.2-2.2 6-1.8 7.6.8 1.9 3 .5 7-2.8 8.2-4 1.4-8.3-1-9-5.1C5 9.3 7.8 5.5 11.8 5"/>',
    bipolar: '<path d="M2.5 12c2.2-6 4.3-6 6.4 0s4.3 6 6.4 0 4.3-6 6.2 0"/><path d="M2.5 19.5h19" opacity=".45"/>',
    adhd: '<circle cx="12" cy="12" r="2.2"/><path d="M12 3.5v3M12 17.5v3M3.5 12h3M17.5 12h3M6 6l2.1 2.1M15.9 15.9L18 18M6 18l2.1-2.1M15.9 8.1L18 6"/>',
    ptsd: '<path d="M12 3l7 3v5.5c0 4.4-3 7.9-7 9.5-4-1.6-7-5.1-7-9.5V6z"/><path d="M9 12.2l2.1 2.1L15.3 10"/>',
    ocd: '<path d="M17 7.5A6.5 6.5 0 106.6 15"/><path d="M17.5 3.5v4.2h-4.2"/>',
    what: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.2M12 7.6v.2"/>',
    develop: '<path d="M12 21v-8.5"/><path d="M12 13c0-3.6-2.6-6-6.5-6 0 3.8 2.6 6 6.5 6zM12 11.2c0-3.4 2.4-5.7 6.2-5.7 0 3.6-2.4 5.7-6.2 5.7z"/>',
    recognize: '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>',
    treat: '<path d="M12 20s-7-4.3-7-9.6A3.9 3.9 0 0112 8a3.9 3.9 0 017 2.4C19 15.7 12 20 12 20z"/>',
    brain: '<path d="M9.5 4.5a3 3 0 00-3 3v.3A3.2 3.2 0 004 11a3.2 3.2 0 001.6 2.8A3.3 3.3 0 009 18.6a2.8 2.8 0 003 1.4V5.7a2.9 2.9 0 00-2.5-1.2zM14.5 4.5a3 3 0 013 3v.3A3.2 3.2 0 0120 11a3.2 3.2 0 01-1.6 2.8 3.3 3.3 0 01-3.4 4.8 2.8 2.8 0 01-3 1.4"/>',
    myths: '<path d="M4 6.5h9.5M4 11h6.5M4 15.5h5"/><path d="M14 15.5l2.2 2.2L21 13"/>',
    feel: '<path d="M12 19.5s-7-4.2-7-9.4A3.8 3.8 0 0112 7.8a3.8 3.8 0 017 2.3c0 5.2-7 9.4-7 9.4z"/>',
    think: '<path d="M5 11a6.5 5.5 0 1113 0 6.5 5.5 0 01-9.3 5L5 17.5l1.2-3.3A5.2 5.2 0 015 11z"/>',
    body: '<circle cx="12" cy="5" r="2.2"/><path d="M12 8v6.5M8 10.5l4-1.5 4 1.5M9.5 21l2.5-6.5 2.5 6.5"/>',
    act: '<path d="M5 12h12.5M13.5 7.5L18 12l-4.5 4.5"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    up: '<path d="M12 19V5.5M6.5 11L12 5.5 17.5 11"/>',
    down: '<path d="M12 5v13.5M6.5 13l5.5 5.5 5.5-5.5"/>',
    mixed: '<path d="M8 4.5v15M4.5 8L8 4.5 11.5 8M16 19.5v-15M12.5 16l3.5 3.5 3.5-3.5"/>',
    replay: '<path d="M4.5 12a7.5 7.5 0 102.2-5.3"/><path d="M4 4v4h4"/>',
    therapy: '<path d="M4 5.5h10a1.5 1.5 0 011.5 1.5v5A1.5 1.5 0 0114 13.5H8.5L5 16.5v-3H4A1.5 1.5 0 012.5 12V7A1.5 1.5 0 014 5.5z"/><path d="M18 9.5h1.5A1.5 1.5 0 0121 11v5a1.5 1.5 0 01-1.5 1.5H19v2.8l-3.3-2.8H11"/>',
    meds: '<rect x="3.5" y="8.5" width="17" height="7" rx="3.5" transform="rotate(-35 12 12)"/><path d="M9.7 8.8l4.6 6.4"/>',
    daily: '<circle cx="12" cy="12" r="3.5"/><path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M5.6 18.4l1.6-1.6M16.8 7.2l1.6-1.6"/>'
  };
  function ci(name, cls) {
    return '<svg class="' + (cls || "ci") + '" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + (CI[name] || CI.what) + "</svg>";
  }

  /* Simplified side view of the brain (front on the left). Highlights are drawn per guide. */
  var REGIONS = {
    pfc:      { x: 112, y: 138, name: "Prefrontal cortex", lx: 112, ly: 98, a: "middle" },
    acc:      { x: 196, y: 118, name: "Anterior cingulate", lx: 196, ly: 82, a: "middle" },
    insula:   { x: 262, y: 176, name: "Insula", lx: 290, ly: 158, a: "start" },
    striatum: { x: 200, y: 172, name: "Reward system", lx: 160, ly: 210, a: "end" },
    amygdala: { x: 214, y: 236, name: "Amygdala", lx: 188, ly: 300, a: "end" },
    hippo:    { x: 268, y: 248, name: "Hippocampus", lx: 262, ly: 318, a: "middle" },
    hypothal: { x: 248, y: 214, name: "Hypothalamus", lx: 372, ly: 200, a: "start" },
    dmn:      { x: 150, y: 104, x2: 330, y2: 108, name: "Default mode network", lx: 330, ly: 72, a: "middle" }
  };
  function brainSVG(regs, label) {
    var h = '<svg viewBox="0 0 520 340" class="brain-map" role="img" aria-label="' + esc(label) + '">' +
      '<path d="M318 246c4 30 0 58-6 82h28c4-26 8-52 6-84z" fill="#E9EDF3" stroke="#9FB3CC" stroke-width="2"/>' +
      '<path d="M352 244c28-10 80-8 92 18 8 22-24 36-52 34-30-2-46-26-40-52z" fill="#E9EDF3" stroke="#9FB3CC" stroke-width="2"/>' +
      '<path d="M60 175C52 118 92 66 160 50c50-18 130-20 180-2 52 14 92 48 100 98 8 46-12 80-48 90-16 4-32 8-48 8-18 34-64 40-102 26-32 12-80 12-114-8-40-18-64-48-68-87z" fill="#F7F9FB" stroke="#9FB3CC" stroke-width="2.2"/>' +
      '<g fill="none" stroke="#C9D3DE" stroke-width="2" stroke-linecap="round">' +
        '<path d="M248 44c-8 40 10 80-2 120"/><path d="M146 206c50-16 112-14 186 8"/><path d="M106 96c32 10 42 40 32 72"/>' +
        '<path d="M298 60c10 30 0 60 30 80"/><path d="M372 84c10 28 30 46 50 64"/><path d="M180 62c-4 24 8 40 0 60"/><path d="M380 180c18 8 34 10 52 6"/>' +
      "</g>" +
      '<text x="76" y="30" class="bm-dir">Front</text><text x="444" y="30" class="bm-dir" text-anchor="end">Back</text>';
    var pins = "";
    regs.forEach(function (key, i) {
      var r = REGIONS[key]; if (!r) return;
      var n = i + 1;
      h += '<ellipse cx="' + r.x + '" cy="' + r.y + '" rx="30" ry="22" fill="#4FA89E" opacity=".22"/>';
      if (r.x2) h += '<ellipse cx="' + r.x2 + '" cy="' + r.y2 + '" rx="30" ry="22" fill="#4FA89E" opacity=".22"/><path d="M' + (r.x + 14) + " " + r.y + "Q240 70 " + (r.x2 - 14) + " " + r.y2 + '" fill="none" stroke="#0E7C72" stroke-width="2" stroke-dasharray="4 5"/>';
      pins += '<line x1="' + r.x + '" y1="' + r.y + '" x2="' + r.lx + '" y2="' + (r.ly + (r.ly < r.y ? 6 : -16)) + '" stroke="#0F1B2D" stroke-width="1.2" opacity=".45"/>';
      pins += '<circle cx="' + r.x + '" cy="' + r.y + '" r="13" fill="#0F1B2D"/><text x="' + r.x + '" y="' + (r.y + 5) + '" text-anchor="middle" class="bm-n">' + n + "</text>";
      if (r.x2) pins += '<circle cx="' + r.x2 + '" cy="' + r.y2 + '" r="13" fill="#0F1B2D"/><text x="' + r.x2 + '" y="' + (r.y2 + 5) + '" text-anchor="middle" class="bm-n">' + n + "</text>";
      pins += '<text x="' + r.lx + '" y="' + r.ly + '" text-anchor="' + r.a + '" class="bm-l">' + esc(r.name) + "</text>";
    });
    return h + pins + "</svg>";
  }

  var SECTIONS = [["what", "What it is"], ["develop", "How it develops"], ["recognize", "How it's recognized"], ["treat", "How it's treated"], ["brain", "Brain science"]];

  function renderCondition(r, c) {
    var all = LIB.resources.filter(function (x) { return x.kind === "condition" && visible(x); });
    var d = r.develop, rc = r.recognize, t = r.treat, b = r.brain;
    function sec(id, n, title, inner) {
      return '<section class="cond-sec" id="sec-' + id + '" aria-labelledby="h-' + id + '"><h2 id="h-' + id + '"><span class="cond-ic">' + ci(id) + '</span><span class="cond-n">' + n + "</span>" + title + "</h2>" + inner + "</section>";
    }
    function items(list) { return "<ul>" + list.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>"; }
    function cards(list, cls) { return '<ul class="' + cls + '">' + list.map(function (h) { return "<li><strong>" + esc(h.title) + "</strong><span>" + esc(h.text) + "</span></li>"; }).join("") + "</ul>"; }
    var note = rc.note ? '<p class="note"><strong>' + esc(rc.note.label) + "</strong> " + esc(rc.note.text) + "</p>" : "";
    var numbered = b.regions.filter(function (k) { return REGIONS[k]; });

    var html =
      '<header class="sheet-head cond-head"><div><p class="eyebrow">' + c.letter + " · " + esc(c.title) + "</p>" +
        '<h1><span class="cond-hero-ic">' + ci(r.icon) + "</span>" + esc(r.title) + "</h1></div>" +
        '<p class="framework">' + esc(r.framework) + "</p></header>" +
      '<p class="cond-lens"><strong>A note before you read.</strong> This guide is for understanding, not self-diagnosis. A diagnosis describes a pattern of experiences, not who you are. If something here sounds familiar, it can be a starting point for a conversation with a doctor or therapist.</p>' +
      '<div class="glance" aria-label="At a glance">' + r.glance.map(function (g) { return '<div class="glance-tile"><span>' + esc(g.label) + "</span><p>" + esc(g.value) + "</p></div>"; }).join("") + "</div>" +
      '<nav class="cond-steps no-print" aria-label="Sections of this guide"><ol>' + SECTIONS.map(function (s, i) {
        return '<li><a href="#sec-' + s[0] + '"><span class="cs-ic">' + ci(s[0]) + '</span><span class="cs-t"><small>' + (i + 1) + "</small>" + esc(s[1]) + "</span></a></li>";
      }).join("") + "</ol></nav>" +
      sec("what", 1, "What it is", '<p class="cond-what">' + esc(r.what) + "</p>") +
      sec("develop", 2, "How it develops",
        "<p>" + esc(d.intro) + "</p>" +
        '<figure class="dev-map"><div class="dev-cols">' + d.cols.map(function (col, i) {
          return '<div class="dev-col" data-tone="' + col.tone + '"><h3>' + esc(col.title) + "</h3>" + items(col.items) + "</div>" + (i < d.cols.length - 1 ? '<span class="dev-plus" aria-hidden="true">+</span>' : "");
        }).join("") + '</div><div class="dev-arrow" aria-hidden="true"></div><p class="dev-out">' + esc(d.outcome) + "</p><figcaption>" + esc(d.caption) + "</figcaption></figure>" +
        cards(d.points, "cond-points")) +
      sec("recognize", 3, "How it's recognized",
        '<h3 class="cond-sub">Signs people often notice</h3><div class="sign-grid">' + rc.groups.map(function (g) {
          return '<div class="sign-card"><h4>' + ci(g.icon, "ci ci-sm") + esc(g.title) + "</h4>" + items(g.items) + "</div>";
        }).join("") + "</div>" +
        '<h3 class="cond-sub">How a professional identifies it</h3><ol class="id-path">' + rc.steps.map(function (s) {
          return "<li><strong>" + esc(s.title) + "</strong><span>" + esc(s.text) + "</span></li>";
        }).join("") + "</ol>" + note) +
      sec("treat", 4, "How it's treated",
        "<p>" + esc(t.intro) + '</p><div class="treat-cols">' +
        [["therapy", "Therapy", t.therapy], ["meds", "Medication", t.meds], ["daily", "Daily life", t.daily]].map(function (col) {
          return '<div class="treat-col" data-kind="' + col[0] + '"><h3>' + ci(col[0], "ci ci-sm") + col[1] + "</h3>" + cards(col[2], "treat-list") + "</div>";
        }).join("") + "</div>" +
        (t.medNote ? '<p class="note note-quiet"><strong>About medication.</strong> ' + esc(t.medNote) + "</p>" : "")) +
      sec("brain", 5, "What brain science shows",
        "<p>" + esc(b.intro) + '</p><figure class="figure brain-fig">' + brainSVG(numbered, "Simplified side view of the brain highlighting: " + numbered.map(function (k) { return REGIONS[k].name; }).join(", ")) +
        "<figcaption>" + esc(b.caption) + "</figcaption></figure>" +
        '<ul class="brain-points">' + b.points.map(function (p) {
          var n = p.region ? numbered.indexOf(p.region) + 1 : 0;
          return '<li class="' + (n ? "" : "bp-general") + '">' + (n ? '<span class="bp-n" aria-hidden="true">' + n + "</span>" : '<span class="bp-n bp-dot" aria-hidden="true">' + ci("brain", "ci ci-xs") + "</span>") +
            "<div><strong>" + esc(p.title) + (n ? ' <em class="bp-reg">' + esc(REGIONS[p.region].name) + "</em>" : "") + "</strong><span>" + esc(p.text) + "</span></div></li>";
        }).join("") + "</ul>") +
      '<section class="cond-sec" aria-labelledby="h-myths"><h2 id="h-myths"><span class="cond-ic">' + ci("myths") + '</span>Common myths</h2><ul class="myths">' + r.myths.map(function (m) {
        return '<li><p class="myth"><span>Myth</span>' + esc(m.myth) + '</p><p class="fact"><span>Fact</span>' + esc(m.fact) + "</p></li>";
      }).join("") + "</ul></section>" +
      '<div class="pair">' +
        '<section class="reflect" aria-labelledby="h-reflect"><div class="block" style="margin:0"><h2 id="h-reflect">Reflection question</h2></div><p>' + esc(r.reflection) + "</p></section>" +
        '<section class="takeaway" aria-labelledby="h-take"><div class="block" style="margin:0"><h2 id="h-take">Key takeaway</h2></div><p>' + esc(r.takeaway) + "</p></section>" +
      "</div>" +
      (r.crisis ? '<p class="cond-crisis">If you\u2019re having thoughts of suicide or of not wanting to be here, please reach out now. In the U.S., call or text <strong>988</strong> (Suicide &amp; Crisis Lifeline), or call 911 in an emergency.</p>' : "") +
      (all.length > 1 ? '<nav class="cond-other no-print" aria-label="Other condition guides"><p class="eyebrow">Other condition guides</p><ul>' + all.filter(function (x) { return x.id !== r.id; }).map(function (x) {
        return '<li><a href="' + q("resource.html?id=" + x.id) + '">' + ci(x.icon) + "<span>" + esc(x.short || x.title) + "</span></a></li>";
      }).join("") + "</ul></nav>" : "") +
      '<section class="block refs" aria-labelledby="h-refs"><h2 id="h-refs">References</h2><ol>' + r.references.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ol></section>" +
      '<footer class="sheet-foot"><p>' + esc(LIB.disclaimer) + "</p><p>Beyond the Room · beyondtheroomtherapy.com/resources</p></footer>" +
      '<p class="review-meta">Last reviewed ' + esc(r.lastReviewed) + (r.status === "review" ? " · Draft in review" : "") + "</p>";
    sheet.classList.add("cond");
    sheet.innerHTML = html;
    document.documentElement.dataset.diagramReady = "1";
    /* Keep the stepper just under the site nav, whatever its height */
    var stepper = sheet.querySelector(".cond-steps"), siteNav = document.querySelector(".site-nav");
    function placeStepper() {
      if (!stepper || !siteNav) return;
      var h = Math.round(siteNav.getBoundingClientRect().height);
      stepper.style.top = h + "px";
      sheet.querySelectorAll(".cond-sec").forEach(function (el) { el.style.scrollMarginTop = (h + stepper.offsetHeight + 12) + "px"; });
    }
    placeStepper(); window.addEventListener("resize", placeStepper);
    /* Highlight the stepper item for the section in view */
    var links = sheet.querySelectorAll(".cond-steps a");
    if ("IntersectionObserver" in window && links.length) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          links.forEach(function (l) { l.classList.toggle("is-on", l.getAttribute("href") === "#" + e.target.id); });
        });
      }, { rootMargin: "-40% 0px -55% 0px" });
      SECTIONS.forEach(function (s) { var el = document.getElementById("sec-" + s[0]); if (el) io.observe(el); });
    }
  }

  /* -----------------------------------------------------------
     Landing page
     ----------------------------------------------------------- */
  var listRoot = document.getElementById("library");
  if (listRoot) {
    var items = LIB.resources.filter(visible);
    var activeCat = "all";
    var input = document.getElementById("search");
    var count = document.getElementById("result-count");
    var filters = document.getElementById("filters");

    filters.innerHTML = '<button type="button" class="chip" data-cat="all" aria-pressed="true">All topics</button>' +
      LIB.categories.map(function (c) {
        return '<button type="button" class="chip" data-cat="' + c.id + '" aria-pressed="false">' + esc(c.title) + "</button>";
      }).join("");

    function card(r) {
      var c = cat(r.category), href = q(r.page || "resource.html?id=" + r.id);
      return '<li class="card" data-tone="' + c.tone + '">' +
        (r.status === "review" ? '<span class="badge badge-review">In review</span>' : "") +
        (r.kind === "condition"
          ? '<div class="card-thumb cond-thumb" aria-hidden="true">' + ci(r.icon, "ci ci-xl") + "</div>"
          : '<div class="card-thumb" aria-hidden="true"><img src="' + r.diagram + '" alt="" loading="lazy" width="640" height="320"></div>') +
        '<p class="card-tag">' + esc(c.title) + "</p>" +
        '<h3><a href="' + href + '">' + esc(r.title) + "</a></h3>" +
        '<p class="desc">' + esc(r.description) + "</p>" +
        '<div class="card-actions">' +
          '<a class="btn btn-primary" href="' + href + '" aria-label="View resource: ' + esc(r.title) + '">View Resource ' + ICON.view + "</a>" +
          '<a class="btn btn-secondary" href="pdf/' + r.id + '.pdf" download aria-label="Download PDF: ' + esc(r.title) + '">' + ICON.pdf + " PDF</a>" +
        "</div></li>";
    }

    function haystack(r) {
      return [r.title, r.description, r.framework, cat(r.category).title].concat(r.tags || []).join(" ").toLowerCase();
    }

    function render() {
      var term = input.value.trim().toLowerCase();
      var words = term.split(/\s+/).filter(Boolean);
      var shown = 0;
      var html = LIB.categories.map(function (c) {
        if (activeCat !== "all" && activeCat !== c.id) return "";
        var inCat = items.filter(function (r) { return r.category === c.id; });
        var matches = inCat.filter(function (r) {
          var h = haystack(r);
          return words.every(function (w) { return h.indexOf(w) > -1; });
        });
        shown += matches.length;
        if (words.length && !matches.length) return "";
        var body = matches.length
          ? '<ul class="cards">' + matches.map(card).join("") + "</ul>"
          : '<p class="in-development">Resources for this topic are in development.</p>';
        return '<section class="category" data-tone="' + c.tone + '" aria-labelledby="cat-' + c.id + '">' +
          '<div class="category-head"><span class="category-letter" aria-hidden="true">' + c.letter + '</span><h2 id="cat-' + c.id + '">' + esc(c.title) + "</h2></div>" +
          '<p class="category-blurb">' + esc(c.blurb) + "</p>" + body + "</section>";
      }).join("");
      if (words.length && !shown) {
        html = '<p class="no-results">No resources match “' + esc(term) + '” yet. Try a broader word, like “anxiety” or “couples.”</p>';
      }
      listRoot.innerHTML = html;
      count.textContent = words.length || activeCat !== "all"
        ? shown + (shown === 1 ? " resource" : " resources") + (words.length ? " found" : " in this category")
        : items.length + (items.length === 1 ? " resource" : " resources") + " available";
    }

    /* Visual navigator for the condition guides */
    var condNav = document.getElementById("cond-nav");
    var condItems = items.filter(function (r) { return r.kind === "condition"; }).concat(items.filter(function (r) { return r.navIcon; }));
    if (condNav && items.some(function (r) { return r.kind === "condition"; })) {
      condNav.hidden = false;
      condNav.innerHTML = '<div class="cn-head"><p class="eyebrow">Start here</p><h2 id="cn-h">Understanding common conditions</h2>' +
        '<p>How each one develops, how it\u2019s recognized, how therapy and medication help, and what brain science shows. Written for anyone, no background needed.</p></div>' +
        '<ul class="cn-tiles">' + condItems.map(function (r) {
          return '<li><a href="' + q("resource.html?id=" + r.id) + '"><span class="cn-ic">' + ci(r.icon || r.navIcon) + '</span><b>' + esc(r.short || r.title) + "</b><span>" + esc(r.hint || "") + "</span></a></li>";
        }).join("") + "</ul>";
    }

    input.addEventListener("input", render);
    filters.addEventListener("click", function (e) {
      var btn = e.target.closest(".chip");
      if (!btn) return;
      activeCat = btn.dataset.cat;
      filters.querySelectorAll(".chip").forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
      render();
    });
    if (params.get("topic")) { input.value = params.get("topic"); }
    render();
  }

  /* -----------------------------------------------------------
     Resource page
     ----------------------------------------------------------- */
  var sheet = document.getElementById("sheet");
  if (sheet) {
    var id = params.get("id");
    var r = LIB.resources.find(function (x) { return x.id === id; });
    if (r && r.page && visible(r)) { location.replace(r.page); return; }
    var back = document.getElementById("back-link");
    if (back) back.href = q("./");

    if (!r || !visible(r)) {
      document.title = "Resource not found · Therapy Resources";
      sheet.outerHTML = '<div class="not-found"><h1 style="font-family:var(--serif);font-weight:400">This resource isn\'t available yet.</h1><p><a href="' + q("./") + '">Browse all therapy resources</a></p></div>';
      document.querySelectorAll(".toolbar .actions").forEach(function (a) { a.hidden = true; });
      return;
    }

    var c = cat(r.category);
    document.title = r.title + " · Free Therapy Resource · Beyond the Room";
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", r.description);
    /* help search engines treat each guide as its own page */
    try {
      var url = "https://beyondtheroomtherapy.com/resources/resource.html?id=" + encodeURIComponent(r.id);
      var canon = document.querySelector('link[rel="canonical"]');
      if (!canon) { canon = document.createElement("link"); canon.rel = "canonical"; document.head.appendChild(canon); }
      canon.href = url;
      [["og:title", r.title + " · Beyond the Room"], ["og:description", r.description], ["og:url", url], ["og:type", "article"]].forEach(function (p) {
        var m = document.querySelector('meta[property="' + p[0] + '"]');
        if (!m) { m = document.createElement("meta"); m.setAttribute("property", p[0]); document.head.appendChild(m); }
        m.setAttribute("content", p[1]);
      });
      /* structured data for this guide: written by the site, never anything a reader types */
      var ld = document.createElement("script"); ld.type = "application/ld+json";
      var site = "https://beyondtheroomtherapy.com";
      ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": [
        { "@type": "Article", "@id": url + "#article", "headline": r.title, "description": r.description, "url": url, "inLanguage": "en",
          "articleSection": c.title, "keywords": (r.tags || []).join(", "), "isAccessibleForFree": true,
          "dateModified": r.lastReviewed || undefined, "image": site + "/assets/og/resources.png",
          "author": { "@type": "Person", "@id": site + "/#person", "name": "Woohee (Elise) Kwak", "url": "https://wooheekwak.me" },
          "publisher": { "@type": "Organization", "@id": site + "/#organization", "name": "Beyond the Room", "url": site + "/" },
          "isPartOf": { "@type": "WebSite", "@id": site + "/#website", "name": "Beyond the Room", "url": site + "/" },
          "citation": (r.references || []).map(function (x) { return String(x).replace(/<[^>]+>/g, ""); }) },
        { "@type": "BreadcrumbList", "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": site + "/" },
          { "@type": "ListItem", "position": 2, "name": "Therapy resources", "item": site + "/resources/" },
          { "@type": "ListItem", "position": 3, "name": r.title, "item": url }] }] }).replace(/</g, "\\u003c");
      document.head.appendChild(ld);
    } catch (_) {}
    sheet.dataset.tone = c.tone;

    /* Email to a client: opens the therapist's own email app (mailto). Nothing is sent by the site. */
    var mail = document.getElementById("email-link");
    if (mail) {
      var link = "https://beyondtheroomtherapy.com/resources/resource.html?id=" + encodeURIComponent(r.id);
      var body = "Hi,\n\nHere's a guide I thought might be helpful to read before our next session:\n\n" +
        r.title + "\n" + r.description + "\n\n" + link + "\n\n" +
        "You can read it online, download a PDF, or print it. It's free, and you don't need to sign up or share any information. We can talk about anything that stood out when we meet.\n";
      mail.href = "mailto:?subject=" + encodeURIComponent("A guide for you: " + r.title) + "&body=" + encodeURIComponent(body);
    }
    var pdf = document.getElementById("pdf-link");
    pdf.href = "pdf/" + r.id + ".pdf";
    pdf.setAttribute("download", r.id + ".pdf");
    document.getElementById("print-btn").addEventListener("click", function () { window.print(); });

    if (r.kind === "condition") renderCondition(r, c);
    else {
    function block(n, cls, title, inner) {
      return '<section class="block ' + cls + '" aria-labelledby="h-' + cls + '"><h2 id="h-' + cls + '"><span class="num" aria-hidden="true">' + n + "</span>" + title + "</h2>" + inner + "</section>";
    }
    var note = r.note ? '<p class="note' + (r.note.tone ? " " + r.note.tone : "") + '"><strong>' + esc(r.note.label) + (/[?.!]$/.test(r.note.label) ? "" : ".") + "</strong> " + esc(r.note.text) + "</p>" : "";

    sheet.innerHTML =
      '<header class="sheet-head"><div><p class="eyebrow">' + c.letter + " · " + esc(c.title) + "</p><h1>" + esc(r.title) + "</h1></div>" +
        '<p class="framework">' + esc(r.framework) + "</p></header>" +
      block(1, "what", "What is it?", "<p>" + esc(r.what) + "</p>") +
      block(2, "how", "How does it work?",
        '<figure class="figure"><div class="diagram" id="diagram"><img src="' + r.diagram + '" alt="' + esc(r.diagramAlt) + '" width="640" height="360"></div>' +
        "<figcaption>" + esc(r.diagramCaption) + "</figcaption></figure>") +
      block(3, "why", "Why does it happen?", r.why.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + note) +
      block(4, "help", "What can help?", '<ul class="helps">' + r.help.map(function (h) {
        return "<li><strong>" + esc(h.title) + "</strong><span>" + esc(h.text) + "</span></li>";
      }).join("") + "</ul>") +
      '<div class="pair">' +
        '<section class="reflect" aria-labelledby="h-reflect"><div class="block" style="margin:0"><h2 id="h-reflect"><span class="num" aria-hidden="true">5</span>Reflection question</h2></div><p>' + esc(r.reflection) + "</p></section>" +
        '<section class="takeaway" aria-labelledby="h-take"><div class="block" style="margin:0"><h2 id="h-take"><span class="num" aria-hidden="true">6</span>Key takeaway</h2></div><p>' + esc(r.takeaway) + "</p></section>" +
      "</div>" +
      block(7, "refs", "References", "<ol>" + r.references.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ol>") +
      '<footer class="sheet-foot"><p>' + esc(LIB.disclaimer) + "</p><p>Beyond the Room · beyondtheroomtherapy.com/resources</p></footer>" +
      '<p class="review-meta">Last reviewed ' + esc(r.lastReviewed) + (r.status === "review" ? " · Draft in review" : "") + "</p>";

    }

    /* Related interactive tools (web only; not part of the printed page or PDF) */
    var relTools = (r.tools || []).map(function (t) { return LIB.tools && LIB.tools[t]; }).filter(Boolean);
    if (relTools.length) {
      var rel = document.createElement("section");
      rel.className = "related-tools no-print";
      rel.setAttribute("aria-labelledby", "rt-h");
      rel.innerHTML = '<p class="eyebrow">Interactive Tools</p><h2 id="rt-h">Try it in practice</h2>' +
        '<p class="rt-sub">A guided exercise that puts this guide into practice. Private by design: nothing you enter leaves your device.</p>' +
        '<ul class="rt-list">' + relTools.map(function (t) {
          return '<li><a href="' + esc(t.href) + '"><b>' + esc(t.title) + "</b><span>" + esc(t.blurb) + "</span><em>Open the tool →</em></a></li>";
        }).join("") + "</ul>";
      sheet.parentNode.insertBefore(rel, sheet.nextSibling);
    }

    /* Inline the SVG so it uses the page fonts and scales crisply.
       Falls back to the <img> already in place if this fails. */
    var holder = document.getElementById("diagram");
    if (!holder) { /* condition guides draw their own visuals */ }
    else if (window.fetch && location.protocol !== "file:") {
      fetch(r.diagram).then(function (res) { return res.ok ? res.text() : Promise.reject(); }).then(function (svgText) {
        holder.innerHTML = svgText;
        var svg = holder.querySelector("svg");
        if (!svg) return;
        svg.setAttribute("role", "img");
        svg.setAttribute("aria-label", r.diagramAlt);
        svg.removeAttribute("width"); svg.removeAttribute("height");
        document.documentElement.dataset.diagramReady = "1";
      }).catch(function () { document.documentElement.dataset.diagramReady = "1"; });
    } else {
      document.documentElement.dataset.diagramReady = "1";
    }
  }
})();
