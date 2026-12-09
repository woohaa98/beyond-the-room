/* 5D Clinical Reasoning Workspace.
   Renders the data files in ./data into a small hash-routed app.
   Privacy: nothing is stored or sent. No localStorage, no network requests. */
(function () {
  "use strict";
  var D = window.FIVE_D;
  var DOM = {}; D.domains.forEach(function (d) { DOM[d.id] = d; });
  var MOD = {}; D.modalities.forEach(function (m) { MOD[m.id] = m; });
  var INT = {}; D.interventions.forEach(function (x) { INT[x.id] = x; });
  var view = document.getElementById("view");

  var SECTIONS = [
    { id: "home", name: "Overview", icon: "M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" },
    { id: "library", name: "Clinical Knowledge Library", icon: "M4 19V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zm0 0a2 2 0 0 0 2 2h13", ready: true },
    { id: "case", name: "Fictional Case Walkthrough", icon: "M9 4h6l1 2h3v15H5V6h3zM9 11h6M9 15h4", ready: true },
    { id: "conceptualize", name: "Case Conceptualization", icon: "M12 3v4M12 17v4M3 12h4M17 12h4M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0", ready: true, blurb: "Pick dimensions, tap what you observe, choose treatment options",
      plan: ["Structured, de-identified intake fields", "Case formulation builder (presenting, predisposing, precipitating, perpetuating and protective factors)", "Mechanism-based hypothesis map with competing hypotheses, confidence, missing information and alternative explanations"], demo: "case-5ps" },
    { id: "profile", name: "5D Clinical Profile", icon: "M12 3l8.5 6.2-3.2 10H6.7L3.5 9.2z", ready: true, blurb: "Rate capacities and compare over time",
      plan: ["0 to 10 or not assessed, client-reported and clinician-observed", "Observations, strengths, barriers, readiness and priority per domain", "Radar chart and five-domain diagram, baseline versus later reviews"], demo: "case-profile" },
    { id: "plan", name: "Treatment Planning", icon: "M5 4h14v16H5zM8 9h8M8 13h8M8 17h5", ready: true, blurb: "Edit, order and export your plan",
      plan: ["Editable goals with SMART objectives", "Suggested interventions you can approve, reject, edit and reorder", "Prioritization, pacing and readiness guidance", "Print, PDF and file export"], demo: "case-plan" },
    { id: "session", name: "Session Preparation", icon: "M4 6h16v14H4zM4 10h16M9 3v5M15 3v5", phase: 4,
      plan: ["Session objectives from current priorities", "Exploratory questions, interventions and psychoeducation topics", "Practice review, alliance check-in and supervision notes"], demo: "case-session" },
    { id: "pharm", name: "Psychopharmacology", icon: "M10.5 3.5l10 10a4.2 4.2 0 0 1-6 6l-10-10a4.2 4.2 0 0 1 6-6zM7.5 9.5l6-6", phase: 4,
      plan: ["Searchable medication class reference with current, authoritative sources", "Therapy-relevant effects, consultation triggers and questions to ask", "Clear counselor versus prescriber roles; no dosing or medication advice"] },
    { id: "challenges", name: "Clinical Challenges", icon: "M12 3l9 16H3zM12 10v4M12 17h.01", phase: 4,
      plan: ["15 common challenges, from insight without change to countertransference", "Possible explanations, assessment questions, responses and what to avoid", "Supervision and referral considerations, plus a fit-check reflection"] },
    { id: "progress", name: "Progress Review", icon: "M4 20V10M10 20V4M16 20v-7M22 20H2", phase: 5,
      plan: ["Compare symptoms, functioning, 5D capacities and client-defined outcomes over time", "Version history of the conceptualization", "Optional AI-assisted reasoning only with an approved privacy architecture"], demo: "case-history" }
  ];
  var EV = { E: ["Established", "Supported by randomized trials or meta-analyses for at least some presentations"], M: ["Emerging or mixed", "Some controlled evidence; results vary or trials are limited"], T: ["Theoretical or clinical", "A model, heuristic or clinical hypothesis with limited direct testing"] };

  /* ---------- helpers */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function ev(l) { return l ? '<span class="ev ev-' + l + '" title="' + esc(EV[l][1]) + '">' + EV[l][0] + "</span>" : ""; }
  function ul(list, cls) { return list && list.length ? '<ul' + (cls ? ' class="' + cls + '"' : "") + ">" + list.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : ""; }
  function chip(d) { return '<a class="dchip" href="#library/' + d.id + '" style="--ink:' + d.ink + ";--wash:" + d.wash + '">' + d.name + "</a>"; }
  function chips(ids) { return ids.map(function (i) { return chip(DOM[i]); }).join(" "); }
  function refList(keys) {
    keys = (keys || []).filter(function (k, i, a) { return D.refs[k] && a.indexOf(k) === i; });
    if (!keys.length) return "";
    return '<details class="x-refs"><summary>References (' + keys.length + ")</summary><ol>" + keys.map(function (k) { return "<li>" + esc(D.refs[k]) + "</li>"; }).join("") + "</ol></details>";
  }
  function fold(title, body, open, extra) { return body ? '<details class="fold"' + (open ? " open" : "") + "><summary>" + title + (extra || "") + "</summary><div class=\"fold-b\">" + body + "</div></details>" : ""; }
  function modLink(id) { var m = MOD[id]; return m ? '<a href="#approach/' + id + '">' + esc(m.name) + "</a>" : esc(id); }
  function intLink(id) { var x = INT[id]; return x ? '<a href="#intervention/' + id + '">' + esc(x.name) + "</a>" : esc(id); }
  function measureLine(id) { var m = D.measures[id]; return m ? "<li><b>" + esc(m.abbr) + "</b> " + esc(m.name) + ". " + esc(m.what) + "</li>" : ""; }
  function toolbar() { return '<div class="x-tools no-print"><button type="button" class="btn btn-quiet" data-act="print" onclick="window.print()">Print or save as PDF</button></div>'; }

  /* ---------- diagram */
  function diagram(size) {
    var cx = 320, cy = 320, R = 214, nr = 76, pts = [], s = [];
    D.domains.forEach(function (d, i) { var a = (-90 + 72 * i) * Math.PI / 180; pts.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); });
    s.push('<svg viewBox="0 0 640 640" class="x-diagram" role="group" aria-labelledby="x-dt"><title id="x-dt">The Five Dimensions of Therapeutic Change: five interconnected domains around psychological flexibility and self-trust</title>');
    s.push('<circle cx="320" cy="320" r="' + R + '" fill="none" stroke="#C9D3DE" stroke-width="2"/>');
    for (var i = 0; i < 5; i++) for (var j = i + 1; j < 5; j++) if (j - i === 2 || j - i === 3) s.push('<line x1="' + pts[i][0] + '" y1="' + pts[i][1] + '" x2="' + pts[j][0] + '" y2="' + pts[j][1] + '" stroke="#DCE2EA" stroke-width="1.5" stroke-dasharray="3 7"/>');
    pts.forEach(function (p) { s.push('<line x1="320" y1="320" x2="' + p[0] + '" y2="' + p[1] + '" stroke="#C9D3DE" stroke-width="2"/>'); });
    s.push('<circle cx="320" cy="320" r="106" fill="#0F1B2D"/><text text-anchor="middle" fill="#fff" font-size="22" font-weight="600"><tspan x="320" y="300">Psychological</tspan><tspan x="320" y="327">Flexibility</tspan></text><text x="320" y="360" text-anchor="middle" fill="#A9D9D3" font-size="19">&amp; Self-Trust</text>');
    D.domains.forEach(function (d, i) {
      var p = pts[i];
      s.push('<a href="#library/' + d.id + '" class="x-node" data-d="' + d.id + '"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + nr + '" fill="' + d.wash + '" stroke="' + d.ink + '" stroke-width="2.5"/><text x="' + p[0] + '" y="' + (p[1] + 2) + '" text-anchor="middle" fill="' + d.ink + '" font-size="19" font-weight="700" letter-spacing=".5">' + d.name.toUpperCase() + '</text><text x="' + p[0] + '" y="' + (p[1] + 28) + '" text-anchor="middle" fill="#3D4A5C" font-size="18">' + d.key + "</text></a>");
    });
    s.push("</svg>");
    return s.join("");
  }

  /* ---------- radar (null = not assessed, never drawn as a number) */
  function radar(series, opts) {
    opts = opts || {};
    var CX = 220, CY = 215, R = 140, h = [];
    function pt(i, v) { var a = (-90 + 72 * i) * Math.PI / 180; return [CX + R * v / 10 * Math.cos(a), CY + R * v / 10 * Math.sin(a)]; }
    [2, 4, 6, 8, 10].forEach(function (g) { h.push('<polygon points="' + D.domains.map(function (d, i) { return pt(i, g).join(","); }).join(" ") + '" fill="none" stroke="#DCE2EA"/>'); });
    D.domains.forEach(function (d, i) {
      var e = pt(i, 10), a = (-90 + 72 * i) * Math.PI / 180, lx = CX + (R + 24) * Math.cos(a), ly = CY + (R + 24) * Math.sin(a);
      var anchor = Math.abs(Math.cos(a)) < .2 ? "middle" : (Math.cos(a) > 0 ? "start" : "end");
      if (i === 0) ly -= 8; else if (ly > CY) ly += 12;
      var na = series.every(function (s) { return s.vals[d.id] == null; });
      h.push('<line x1="' + CX + '" y1="' + CY + '" x2="' + e[0] + '" y2="' + e[1] + '" stroke="#DCE2EA"' + (na ? ' stroke-dasharray="4 4"' : "") + "/>");
      h.push('<text x="' + lx + '" y="' + ly + '" text-anchor="' + anchor + '" font-size="15" font-weight="600" fill="' + d.ink + '">' + d.name + (na ? '<tspan x="' + lx + '" dy="17" font-size="12" font-weight="400" fill="#657083">not assessed</tspan>' : "") + "</text>");
    });
    series.forEach(function (s) {
      var full = D.domains.every(function (d) { return s.vals[d.id] != null; });
      if (full) h.push('<polygon points="' + D.domains.map(function (d, i) { return pt(i, s.vals[d.id]).join(","); }).join(" ") + '" fill="' + s.color + '" fill-opacity=".16" stroke="' + s.color + '" stroke-width="2.5"' + (s.dash ? ' stroke-dasharray="6 5"' : "") + ' stroke-linejoin="round"/>');
      else D.domains.forEach(function (d, i) {
        var n = D.domains[(i + 1) % 5], a = s.vals[d.id], b = s.vals[n.id];
        if (a != null && b != null) { var p = pt(i, a), q = pt((i + 1) % 5, b); h.push('<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '" stroke="' + s.color + '" stroke-width="2.5"' + (s.dash ? ' stroke-dasharray="6 5"' : "") + "/>"); }
      });
      D.domains.forEach(function (d, i) { var v = s.vals[d.id]; if (v != null) { var p = pt(i, v); h.push('<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="' + s.color + '" stroke="#fff" stroke-width="2"/>'); } });
    });
    var label = series.map(function (s) { return s.label + ": " + D.domains.map(function (d) { return d.name + " " + (s.vals[d.id] == null ? "not assessed" : s.vals[d.id]); }).join(", "); }).join(". ");
    var legend = '<ul class="x-legend">' + series.map(function (s) { return '<li><span style="border-color:' + s.color + (s.dash ? ";border-style:dashed" : "") + '"></span>' + esc(s.label) + "</li>"; }).join("") + "</ul>";
    return '<figure class="x-radar"><svg viewBox="-50 0 540 440" role="img" aria-label="' + esc(label) + '">' + h.join("") + "</svg>" + legend + "</figure>";
  }

  /* ---------- views */
  function home() {
    var cards = SECTIONS.filter(function (s) { return s.id !== "home"; }).map(function (s) {
      var ready = !!s.ready;
      return '<li><a href="#' + s.id + '" class="x-card' + (ready ? "" : " soon") + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + s.icon + '"/></svg><b>' + s.name + "</b><span>" + (ready ? (s.blurb || "Available now") : "Phase " + s.phase + ": in development") + "</span></a></li>";
    }).join("");
    return '<section class="x-intro"><div><h2>Understand not only what to do, but why, when and how</h2>' +
      "<p>This workspace supports clinical reasoning across five interconnected domains of therapeutic change. A <b>case formulation</b> helps you understand why a client is struggling: what is presenting now, what made them vulnerable, what triggered it, what keeps it going and what protects them. The <b>5D Framework</b> then helps you identify which capacities may need strengthening. The domains are not stages: clients work across several at once, and priorities shift over time.</p>" +
      '<p class="x-center"><b>At the center:</b> ' + esc(D.center.text) + "</p>" +
      '<div class="x-dpanel" id="x-dpanel" aria-live="polite"></div></div>' +
      '<figure class="x-dfig">' + diagram() + "<figcaption>Hover or focus a domain to preview it. Select it to open the library.</figcaption></figure></section>" +
      '<h2 class="x-h2">Workspace</h2><ul class="x-cards">' + cards + "</ul>" +
      '<h2 class="x-h2">Working principles</h2><ul class="x-principles">' +
      "<li><b>Safety first.</b> Risk assessment, crisis response, medical evaluation and stabilization come before formulation-driven work when indicated.</li>" +
      "<li><b>Hypotheses, not conclusions.</b> A symptom never implies a mechanism or diagnosis on its own. Hold competing explanations and gather evidence.</li>" +
      "<li><b>Cultural humility.</b> Ask how the client understands their difficulties. Systemic stressors are real, not distortions to correct.</li>" +
      "<li><b>Collaboration and consent.</b> Share the formulation with the client in their language, and agree on goals and pacing.</li>" +
      "<li><b>Scope and supervision.</b> Use approaches within your training. Bring uncertainty, countertransference and risk to supervision.</li>" +
      "<li><b>De-identified by default.</b> Use fictional or de-identified information here. Clinical records belong in your practice's own system.</li></ul>" +
      '<h2 class="x-h2">Evidence labels</h2><ul class="x-evkey">' + Object.keys(EV).map(function (k) { return "<li>" + ev(k) + " " + EV[k][1] + "</li>"; }).join("") + "</ul>" +
      '<p class="x-note">Labels describe the general research base of an approach or idea, not its fit for any particular client.</p>';
  }
  function homeAfter() {
    var panel = document.getElementById("x-dpanel");
    function show(id) { var d = DOM[id]; panel.style.setProperty("--ink", d.ink); panel.style.setProperty("--wash", d.wash); panel.innerHTML = "<p class=\"x-dp-k\">" + d.name + " · " + d.key + "</p><p><b>Focus:</b> " + esc(d.focus) + "</p><p class=\"x-dp-cap\">“" + esc(d.capacity) + "”</p>"; }
    document.querySelectorAll(".x-node").forEach(function (n) {
      n.addEventListener("mouseenter", function () { show(n.getAttribute("data-d")); });
      n.addEventListener("focus", function () { show(n.getAttribute("data-d")); });
    });
    show("regulate");
  }

  var libState = { tab: "domains", q: "", dom: "", ev: "" };
  function library() {
    var tabs = [["domains", "Domains"], ["approaches", "Approaches"], ["interventions", "Interventions"], ["measures", "Outcome measures"]];
    return '<h2 class="x-h2 first">Clinical Knowledge Library</h2><p class="x-lede">Reference material for each domain, the theoretical orientations, specific interventions and standardized outcome measures. Open only what you need.</p>' +
      '<div class="x-filters"><label class="x-search"><span class="sr-only">Search the library</span><input type="search" id="x-q" placeholder="Search: shame, rumination, exposure, values…" value="' + esc(libState.q) + '"></label>' +
      '<div class="x-fchips" role="group" aria-label="Filter by domain">' + D.domains.map(function (d) { return '<button type="button" class="fchip" aria-pressed="' + (libState.dom === d.id) + '" data-dom="' + d.id + '" style="--ink:' + d.ink + ";--wash:" + d.wash + '">' + d.name + "</button>"; }).join("") + "</div>" +
      '<div class="x-fchips" role="group" aria-label="Filter by evidence">' + Object.keys(EV).map(function (k) { return '<button type="button" class="fchip ev-f" aria-pressed="' + (libState.ev === k) + '" data-ev="' + k + '">' + EV[k][0] + "</button>"; }).join("") + "</div></div>" +
      '<div class="x-tabs" role="tablist">' + tabs.map(function (t) { return '<button type="button" role="tab" aria-selected="' + (libState.tab === t[0]) + '" data-tab="' + t[0] + '">' + t[1] + "</button>"; }).join("") + "</div>" +
      '<div id="x-lib" role="tabpanel"></div>';
  }
  function match(obj) {
    var q = libState.q.trim().toLowerCase();
    if (libState.dom && (obj.domains ? obj.domains.indexOf(libState.dom) < 0 : obj.id !== libState.dom)) return false;
    if (libState.ev && obj.ev && obj.ev !== libState.ev) return false;
    if (libState.ev && !obj.ev && libState.tab !== "domains") return false;
    if (!q) return true;
    return JSON.stringify(obj).toLowerCase().indexOf(q) >= 0;
  }
  function renderLib() {
    var box = document.getElementById("x-lib"), h = "", n = 0;
    if (libState.tab === "domains") {
      D.domains.forEach(function (d) {
        if (!match(d)) return; n++;
        h += '<a class="x-dcard" href="#library/' + d.id + '" style="--ink:' + d.ink + ";--wash:" + d.wash + '"><b>' + d.name + " <span>· " + d.key + "</span></b><em>" + esc(d.focus) + "</em><span class=\"x-cap\">“" + esc(d.capacity) + "”</span></a>";
      });
      h = '<div class="x-dgrid">' + h + "</div>";
    } else if (libState.tab === "approaches") {
      D.modalities.forEach(function (m) { if (!match(m)) return; n++; h += '<li><a href="#approach/' + m.id + '"><b>' + esc(m.name) + "</b> " + ev(m.ev) + "<span>" + esc(m.rationale) + '</span></a><div class="x-li-d">' + chips(m.domains) + "</div></li>"; });
      h = '<ul class="x-list">' + h + "</ul>";
    } else if (libState.tab === "interventions") {
      D.interventions.forEach(function (x) { if (!match(x)) return; n++; h += '<li><a href="#intervention/' + x.id + '"><b>' + esc(x.name) + "</b> " + ev(x.ev) + "<span>" + esc(MOD[x.modality].abbr) + " · " + esc(x.rationale) + '</span></a><div class="x-li-d">' + chips(x.domains) + "</div></li>"; });
      h = '<ul class="x-list">' + h + "</ul>";
    } else {
      Object.keys(D.measures).forEach(function (k) {
        var m = D.measures[k]; if (!match(m)) return; n++;
        h += "<li><div><b>" + esc(m.abbr) + "</b> " + esc(m.name) + "<span>" + esc(m.what) + '</span><span class="x-mref">' + esc(D.refs[m.ref] || "") + '</span></div><div class="x-li-d">' + chips(m.domains) + "</div></li>";
      });
      h = '<ul class="x-list x-measures">' + h + '</ul><p class="x-note">Standardized measures are validated instruments in their own right. Check licensing, norms and cultural validation before use.</p>';
    }
    box.innerHTML = n ? h : '<p class="x-empty">Nothing matches. Try a different word or clear a filter.</p>';
  }
  function libraryAfter() {
    var q = document.getElementById("x-q");
    q.addEventListener("input", function () { libState.q = q.value; renderLib(); });
    view.querySelectorAll("[data-tab]").forEach(function (b) { b.addEventListener("click", function () { libState.tab = b.getAttribute("data-tab"); view.querySelectorAll("[data-tab]").forEach(function (o) { o.setAttribute("aria-selected", o === b); }); renderLib(); }); });
    view.querySelectorAll("[data-dom]").forEach(function (b) { b.addEventListener("click", function () { var v = b.getAttribute("data-dom"); libState.dom = libState.dom === v ? "" : v; view.querySelectorAll("[data-dom]").forEach(function (o) { o.setAttribute("aria-pressed", o.getAttribute("data-dom") === libState.dom); }); renderLib(); }); });
    view.querySelectorAll("[data-ev]").forEach(function (b) { b.addEventListener("click", function () { var v = b.getAttribute("data-ev"); libState.ev = libState.ev === v ? "" : v; view.querySelectorAll("[data-ev]").forEach(function (o) { o.setAttribute("aria-pressed", o.getAttribute("data-ev") === libState.ev); }); renderLib(); }); });
    renderLib();
  }

  function domainPage(id) {
    var d = DOM[id]; if (!d) return notFound();
    var c = d.considerations;
    var mech = "<ul class=\"x-ev-list\">" + d.mechanisms.map(function (m) { return "<li>" + esc(m.t) + " " + ev(m.ev) + "</li>"; }).join("") + "</ul>";
    var treat = "<ul class=\"x-ev-list\">" + d.treatments.map(function (t) { return "<li>" + esc(t.t) + " " + ev(t.ev) + "</li>"; }).join("") + "</ul>";
    var cons = '<div class="x-cols">' + [["Biological", c.biological], ["Developmental", c.developmental], ["Relational", c.relational], ["Sociocultural", c.sociocultural]].map(function (p) { return "<div><h4>" + p[0] + "</h4>" + ul(p[1]) + "</div>"; }).join("") + "</div>";
    var others = D.domains.filter(function (o) { return o.id !== id; }).map(chip).join(" ");
    return '<p class="x-back no-print"><a href="#library">← Library</a></p>' +
      '<header class="x-dhead" style="--ink:' + d.ink + ";--wash:" + d.wash + '"><p class="eyebrow">Domain</p><h2>' + d.name + " <span>· " + d.key + "</span></h2><p><b>Therapeutic focus:</b> " + esc(d.focus) + '</p><p class="x-cap">Desired client capacity: “' + esc(d.capacity) + "”</p><p>" + esc(d.summary) + "</p></header>" + toolbar() +
      '<div class="x-folds" style="--ink:' + d.ink + ";--wash:" + d.wash + '">' +
      '<h3 class="x-group">Recognize</h3>' +
      fold("Client states and presenting symptoms", ul(d.states), true) +
      fold("Observable behavioral and emotional patterns", ul(d.patterns)) +
      fold("Potential underlying mechanisms", mech + '<p class="x-note">Mechanisms are hypotheses to test with this client, never conclusions from a symptom alone.</p>') +
      fold("Biological, developmental, relational and sociocultural considerations", cons) +
      '<h3 class="x-group">Assess</h3>' +
      fold("Clinical assessment areas", ul(d.assessment)) +
      fold("Differential diagnosis considerations", ul(d.differential)) +
      fold("Sample exploratory questions", ul(d.questions, "x-quotes")) +
      fold("Relevant standardized outcome measures", "<ul>" + d.measures.map(measureLine).join("") + "</ul>") +
      '<h3 class="x-group">Intervene</h3>' +
      fold("Relevant theoretical orientations", "<ul>" + d.orientations.map(function (m) { return "<li>" + modLink(m) + " " + ev(MOD[m] && MOD[m].ev) + "</li>"; }).join("") + "</ul>") +
      fold("Evidence-informed treatment options", treat) +
      fold("Specific interventions and techniques", "<ul>" + d.interventions.map(function (x) { return "<li>" + intLink(x) + " <span class=\"x-dim\">" + esc(MOD[INT[x].modality].abbr) + "</span></li>"; }).join("") + "</ul>") +
      fold("Sample in-session language", ul(d.language, "x-quotes")) +
      fold("Between-session practices", ul(d.practices)) +
      fold("Psychopharmacology considerations", ul(d.pharm) + '<p class="x-note">General considerations only. Counselors observe, ask and coordinate with the prescriber; they do not recommend, dose or adjust medication. A full reference arrives in Phase 4.</p>') +
      '<h3 class="x-group">Navigate and monitor</h3>' +
      fold("Common clinical challenges", ul(d.challenges)) +
      fold("Contraindications, precautions and readiness", ul(d.precautions)) +
      fold("Indicators of therapeutic progress", ul(d.progress)) +
      "</div>" + refList(d.refs.concat(d.treatments.reduce(function (a, t) { return a.concat(t.refs); }, []))) +
      '<p class="x-other no-print">Other domains: ' + others + "</p>";
  }

  function approachPage(id) {
    var m = MOD[id]; if (!m) return notFound();
    var ints = D.interventions.filter(function (x) { return x.modality === id; });
    return '<p class="x-back no-print"><a href="#library">← Library</a></p><header class="x-ihead"><p class="eyebrow">Theoretical orientation</p><h2>' + esc(m.name) + "</h2><p>" + ev(m.ev) + " " + chips(m.domains) + '</p><p class="x-evnote">' + esc(m.evNote) + "</p></header>" + toolbar() +
      '<div class="x-folds">' + fold("Therapeutic rationale", "<p>" + esc(m.rationale) + "</p>", true) + fold("Appropriate indications", ul(m.indications), true) + fold("Limitations", ul(m.limitations)) + fold("Required clinician competencies", ul(m.competencies)) + fold("Practical application", ul(m.application)) +
      (ints.length ? fold("Interventions in this library", "<ul>" + ints.map(function (x) { return "<li>" + intLink(x.id) + "</li>"; }).join("") + "</ul>") : "") + "</div>" + refList(m.refs);
  }
  function interventionPage(id) {
    var x = INT[id]; if (!x) return notFound();
    return '<p class="x-back no-print"><a href="#library">← Library</a></p><header class="x-ihead"><p class="eyebrow">Intervention · ' + modLink(x.modality) + "</p><h2>" + esc(x.name) + "</h2><p>" + ev(x.ev) + " " + chips(x.domains) + "</p></header>" + toolbar() +
      '<div class="x-folds">' + fold("Why: therapeutic rationale", "<p>" + esc(x.rationale) + "</p>", true) + fold("When: indications", ul(x.indications), true) + fold("When to pause: limitations and precautions", ul(x.cautions), true) + fold("Who: clinician competencies", ul(x.competencies)) + fold("How: practical application", "<ol>" + x.steps.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ol>", true) + fold("Sample language", ul(x.language, "x-quotes")) + "</div>" + refList(x.refs);
  }

  function casePage() {
    var c = D.cases[0], s = c.snapshot, p = c.fivePs, hy = c.hypotheses, pr = c.profile;
    var snap = [["Context", s.context], ["Presenting concerns", s.presenting], ["Onset, severity and frequency", s.severity], ["Functional impact", s.functioning], ["Mental health, treatment and medical history", s.history], ["Developmental and attachment history", s.developmental], ["Culture, identity and systemic influences", s.cultural], ["Current stressors and transitions", s.stressors], ["Strengths and protective factors", s.strengths], ["Client-defined goals and preferences", s.goals], ["Risk and safety", s.risk], ["Diagnoses and hypotheses", s.diagnoses]];
    var ps = [["Presenting", p.presenting, "What brings them now"], ["Predisposing", p.predisposing, "What made them vulnerable"], ["Precipitating", p.precipitating, "What triggered it"], ["Perpetuating", p.perpetuating, "What keeps it going"], ["Protective", p.protective, "What helps"]];
    var hyp = hy.items.map(function (h) {
      var d = DOM[h.domain];
      return '<li class="x-hyp" style="--ink:' + d.ink + ";--wash:" + d.wash + '"><div class="x-hyp-chain"><span>' + esc(hy.symptom) + "</span><i>→</i><span><b>" + esc(h.mech) + "</b></span><i>→</i>" + chip(d) + "<i>→</i><span>" + modLink(h.approach) + "</span><i>→</i><span>" + intLink(h.intervention) + "</span></div>" +
        '<div class="x-hyp-grid"><div><h4>Confidence</h4><p class="conf conf-' + h.conf.toLowerCase() + '">' + h.conf + "</p></div><div><h4>Supporting</h4>" + (ul(h.for) || "<p>None yet</p>") + "</div><div><h4>Conflicting</h4>" + (ul(h.against) || "<p>None yet</p>") + "</div><div><h4>Missing information</h4>" + ul(h.missing) + "</div><div><h4>Ask next</h4>" + ul(h.ask, "x-quotes") + "</div></div></li>";
    }).join("");
    var base = pr.versions[0], later = pr.versions[1];
    function vals(v, who) { var o = {}; D.domains.forEach(function (d) { o[d.id] = v.ratings[d.id][who]; }); return o; }
    var table = '<div class="x-tablewrap" tabindex="0" role="region" aria-label="5D ratings table"><table class="x-table"><thead><tr><th scope="col">Domain</th><th scope="col">' + base.label + '<br><span>client / clinician</span></th><th scope="col">' + later.label + '<br><span>client / clinician</span></th><th scope="col">Readiness now</th><th scope="col">Priority now</th></tr></thead><tbody>' +
      D.domains.map(function (d) { var a = base.ratings[d.id], b = later.ratings[d.id]; function f(x) { return x == null ? '<span class="na">n/a</span>' : x; }
        return '<tr><th scope="row" style="color:' + d.ink + '">' + d.name + "</th><td>" + f(a.client) + " / " + f(a.clinician) + "</td><td>" + f(b.client) + " / " + f(b.clinician) + "</td><td>" + esc(b.readiness) + "</td><td>" + (b.priority || "–") + "</td></tr>"; }).join("") + "</tbody></table></div>";
    var obs = '<ul class="x-obs">' + D.domains.map(function (d) { return '<li><b style="color:' + d.ink + '">' + d.name + "</b> " + esc(pr.observations[d.id]) + "</li>"; }).join("") + "</ul>";
    var plan = c.plan.map(function (g, i) {
      var d = DOM[g.domain];
      return '<article class="x-goal" style="--ink:' + d.ink + ";--wash:" + d.wash + '"><h4>Goal ' + (i + 1) + ": " + esc(g.problem) + " " + chip(d) + '</h4><dl class="x-dl">' +
        "<dt>Working hypothesis</dt><dd>" + esc(g.mechanism) + "</dd><dt>Client's words</dt><dd>" + esc(g.desired) + "</dd><dt>Long-term goal</dt><dd>" + esc(g.longTerm) + "</dd>" +
        "<dt>SMART objectives</dt><dd><ol>" + g.objectives.map(function (o) { return "<li>" + esc(o) + "</li>"; }).join("") + "</ol></dd>" +
        "<dt>Approach</dt><dd>" + modLink(g.approach) + "</dd><dt>Interventions</dt><dd>" + g.interventions.map(intLink).join(", ") + "</dd>" +
        "<dt>Rationale</dt><dd>" + esc(g.rationale) + "</dd><dt>Between sessions</dt><dd>" + esc(g.practices.join("; ")) + "</dd>" +
        "<dt>Anticipated challenges</dt><dd>" + esc(g.challenges.join("; ")) + "</dd><dt>Progress indicators</dt><dd>" + esc(g.indicators.join("; ")) + "</dd>" +
        "<dt>Measures</dt><dd>" + g.measures.map(function (m) { return D.measures[m].abbr; }).join(", ") + "</dd><dt>Review</dt><dd>" + esc(g.review) + "</dd></dl></article>";
    }).join("");
    var se = c.session;
    var sess = '<div class="x-cols">' + [["Current priorities", se.priorities], ["Session objectives", se.objectives], ["Exploratory questions", se.questions], ["Psychoeducation", se.psychoed]].map(function (x) { return "<div><h4>" + x[0] + "</h4>" + ul(x[1]) + "</div>"; }).join("") + "</div>" +
      '<dl class="x-dl"><dt>Practice review</dt><dd>' + esc(se.practiceReview) + "</dd><dt>Alliance check-in</dt><dd>" + esc(se.alliance) + "</dd><dt>Emerging hypotheses</dt><dd>" + esc(se.emerging) + "</dd><dt>For supervision</dt><dd>" + esc(se.supervision) + "</dd></dl>";
    var hist = '<ol class="x-timeline">' + c.history.map(function (v) { return "<li><b>" + esc(v.v) + "</b><span>" + esc(v.text) + "</span></li>"; }).join("") + "</ol>";
    var steps = [["case-snapshot", "1", "Organize client information", "<dl class=\"x-dl\">" + snap.map(function (x) { return "<dt>" + x[0] + "</dt><dd>" + esc(x[1]) + "</dd>"; }).join("") + "</dl>"],
      ["case-5ps", "2", "Case formulation: why is Alex struggling?", '<div class="x-5ps">' + ps.map(function (x) { return "<div><h4>" + x[0] + "<span>" + x[2] + "</span></h4>" + ul(x[1]) + "</div>"; }).join("") + "</div>"],
      ["case-map", "3", "Hypothesis map: one symptom, several possible mechanisms", '<p class="x-note">Competing hypotheses for the same symptom. Confidence reflects current evidence and will change.</p><ol class="x-hyps">' + hyp + '</ol><h4 class="x-h4">Alternative explanations to rule in or out</h4><ul class="x-alt">' + hy.alternatives.map(function (a) { return "<li><b>" + esc(a.t) + ".</b> " + esc(a.note) + "</li>"; }).join("") + "</ul>"],
      ["case-profile", "4", "5D clinical profile: which capacities need strengthening?", '<p class="x-note">' + esc(pr.note) + '</p><div class="x-profile">' + radar([{ label: base.label + " (clinician)", color: "#9AA6B6", dash: true, vals: vals(base, "clinician") }, { label: later.label + " (clinician)", color: "#0B6158", vals: vals(later, "clinician") }]) + "<div>" + table + "<h4 class=\"x-h4\">Clinician observations at intake</h4>" + obs + "</div></div>"],
      ["case-plan", "5", "Treatment plan: two goals, not ten", '<p class="x-note">Two concurrent goals keep the work focused. Reconnect and Reorient goals were added at the week-12 review as readiness grew.</p>' + plan],
      ["case-session", "6", se.label, sess],
      ["case-history", "7", "How the conceptualization evolved", hist]];
    return '<h2 class="x-h2 first">Fictional case walkthrough</h2><p class="x-lede">“Alex” is an invented composite used to demonstrate the full workflow, from intake to week 12. Every detail is fictional.</p>' + toolbar() +
      '<nav class="x-steps no-print" aria-label="Case steps"><ol>' + steps.map(function (st) { return '<li><a href="#case/' + st[0] + '"><span>' + st[1] + "</span>" + st[2] + "</a></li>"; }).join("") + "</ol></nav>" +
      steps.map(function (st) { return '<section class="x-step" id="' + st[0] + '"><h3><span>' + st[1] + "</span>" + st[2] + "</h3>" + st[3] + "</section>"; }).join("");
  }

  function soonPage(s) {
    return '<h2 class="x-h2 first">' + s.name + '</h2><p class="x-phase">Phase ' + s.phase + ": in development</p><p class=\"x-lede\">This part of the workspace is planned and not built yet. Here's what it will include:</p>" + ul(s.plan, "x-plan") +
      (s.demo ? '<p><a class="btn btn-secondary" href="#case/' + s.demo + '">See it in the fictional case</a></p>' : "") +
      '<div class="x-privnote"><h3>How client information will be handled</h3><p>Everything you type will stay in this browser tab only. Nothing is saved to the browser or sent anywhere, and closing the tab clears it. You will be able to print, save as PDF, or download a file to keep in your practice\'s own records system, then open that file here again to continue. Use de-identified information only.</p></div>';
  }
  function notFound() { return '<h2 class="x-h2 first">Not found</h2><p><a href="#home">Back to the overview</a></p>'; }

  /* ---------- guided builder (case conceptualization, profile, plan)
     State lives only in this variable. Nothing is saved to the browser or sent anywhere.
     Closing or reloading the tab clears it. Clinicians can download a file and open it again. */
  var OBS = D.observations || {};
  var S = blank();
  function blank() { return { step: 1, domains: [], ratings: {}, obs: {}, other: {}, picked: {}, plan: {}, baseline: null }; }
  function rating(id) { return S.ratings[id] || (S.ratings[id] = { client: null, clinician: null }); }
  function obsItem(dom, id) { return (OBS[dom] ? OBS[dom].items : []).filter(function (o) { return o.id === id; })[0]; }
  function chosen(dom) { return (S.obs[dom] || []).map(function (id) { return obsItem(dom, id); }).filter(Boolean); }
  function planFor(dom) {
    if (!S.plan[dom]) { var o = OBS[dom] || {}; S.plan[dom] = { desired: "", goal: o.goal || "", objectives: o.objective || "", practices: (DOM[dom].practices || []).slice(0, 2).join("\n"), review: "Every 4 weeks" }; }
    return S.plan[dom];
  }
  function ranked(dom) {
    var score = {}, why = {};
    chosen(dom).forEach(function (o) { o.ints.forEach(function (x, i) { score[x] = (score[x] || 0) + 3 - Math.min(i, 2); (why[x] = why[x] || []).push(o.t); }); });
    var ids = Object.keys(score);
    if (!ids.length) ids = (DOM[dom].interventions || []).slice();
    return ids.filter(function (x) { return INT[x]; }).sort(function (a, b) { return (score[b] || 0) - (score[a] || 0); }).map(function (x) { return { id: x, why: why[x] || [] }; });
  }
  var STEPS = ["Dimensions", "Observations", "Focus", "Treatment options", "Plan"];

  function stepper() {
    return '<ol class="b-steps">' + STEPS.map(function (t, i) {
      var n = i + 1, can = n === 1 || S.domains.length;
      return '<li><button type="button" data-step="' + n + '"' + (S.step === n ? ' aria-current="step"' : "") + (can ? "" : " disabled") + "><span>" + n + "</span>" + t + "</button></li>";
    }).join("") + "</ol>";
  }
  function navBtns(nextLabel) {
    var back = S.step > 1 ? '<button type="button" class="btn btn-quiet" data-go="' + (S.step - 1) + '">← Back</button>' : "<span></span>";
    var next = S.step < 5 ? '<button type="button" class="btn btn-primary" data-go="' + (S.step + 1) + '"' + (S.domains.length ? "" : " disabled") + ">" + (nextLabel || "Next") + " →</button>" : "";
    return '<div class="b-nav">' + back + next + "</div>";
  }
  function rateSelect(dom, who, label) {
    var v = rating(dom)[who];
    return '<label class="b-rate"><span>' + label + '</span><select data-rate="' + dom + '" data-who="' + who + '"><option value=""' + (v == null ? " selected" : "") + ">Not assessed</option>" +
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) { return '<option value="' + n + '"' + (v === n ? " selected" : "") + ">" + n + "</option>"; }).join("") + "</select></label>";
  }

  function conceptualize() {
    var h = '<h2 class="x-h2 first">Case Conceptualization</h2><p class="x-lede">Start from what you see. Choose where the work is, tap what you observe, and the workspace shows what to explore and the treatment options that fit. You choose what goes into the plan.</p>' +
      '<p class="b-deid">Use de-identified information only. Nothing here is saved; download a file if you want to continue later.</p>' + stepper() + '<div class="b-body">';
    if (S.step === 1) {
      h += '<h3 class="b-h3">Which dimensions need attention for this client?</h3><p class="x-note">Choose one or more. They aren\'t stages, and most clients need two or three at most at one time. Ratings are optional, informal reflections.</p><div class="b-doms">' +
        D.domains.map(function (d) {
          var on = S.domains.indexOf(d.id) >= 0;
          return '<div class="b-dom' + (on ? " on" : "") + '" style="--ink:' + d.ink + ";--wash:" + d.wash + '"><button type="button" class="b-dom-btn" aria-pressed="' + on + '" data-dom="' + d.id + '"><b>' + d.name + " <span>· " + d.key + "</span></b><em>" + esc(d.focus) + '</em><span class="x-cap">“' + esc(d.capacity) + '”</span><span class="b-check" aria-hidden="true"></span></button>' +
            (on ? '<div class="b-rates">' + rateSelect(d.id, "client", "Client-reported") + rateSelect(d.id, "clinician", "Your observation") + "</div>" : "") + "</div>";
        }).join("") + "</div>" + navBtns();
    } else if (S.step === 2) {
      h += '<h3 class="b-h3">What are you noticing?</h3><p class="x-note">Tap everything that fits. These are observations, not conclusions.</p>' +
        S.domains.map(function (id) {
          var d = DOM[id], sel = S.obs[id] || [];
          return '<section class="b-sec" style="--ink:' + d.ink + ";--wash:" + d.wash + '"><h4>' + d.name + ' <span>· ' + d.key + '</span></h4><div class="b-chips">' +
            (OBS[id] ? OBS[id].items : []).map(function (o) { return '<button type="button" class="b-chip" aria-pressed="' + (sel.indexOf(o.id) >= 0) + '" data-obs="' + id + '" data-o="' + o.id + '">' + esc(o.t) + "</button>"; }).join("") +
            '</div><label class="b-other"><span>Something else you notice (optional)</span><input type="text" data-other="' + id + '" value="' + esc(S.other[id] || "") + '" placeholder="In your own words, no identifying details"></label></section>';
        }).join("") + navBtns("See what to focus on");
    } else if (S.step === 3) {
      h += '<h3 class="b-h3">What to focus on</h3><p class="x-note">Possible mechanisms to explore, based on what you selected. Treat them as hypotheses: look for supporting and conflicting evidence before acting on them.</p>' +
        S.domains.map(function (id) {
          var d = DOM[id], list = chosen(id);
          var body;
          if (!list.length) body = '<p class="x-note">No observations selected. General areas for this dimension:</p>' + ul(d.mechanisms.map(function (m) { return m.t; })) + '<h5>Assessment areas</h5>' + ul(d.assessment);
          else {
            var ex = {}, ask = [], ro = [];
            list.forEach(function (o) { o.explore.forEach(function (e) { (ex[e] = ex[e] || []).push(o.t); }); o.ask.forEach(function (q) { if (ask.indexOf(q) < 0) ask.push(q); }); o.ruleout.forEach(function (r) { if (ro.indexOf(r) < 0) ro.push(r); }); });
            body = '<div class="b-focus"><div><h5>Explore whether…</h5><ul>' + Object.keys(ex).map(function (e) { return "<li>" + esc(e) + '<span class="b-from">From: ' + esc(ex[e].join("; ")) + "</span></li>"; }).join("") + "</ul></div>" +
              "<div><h5>Questions to ask</h5>" + ul(ask, "x-quotes") + "</div><div><h5>Also rule out</h5>" + (ul(ro) || "<p>Nothing specific</p>") + "</div></div>";
          }
          if (S.other[id]) body += '<p class="b-yours"><b>Your note:</b> ' + esc(S.other[id]) + "</p>";
          return '<section class="b-sec" style="--ink:' + d.ink + ";--wash:" + d.wash + '"><h4>' + d.name + ' <span>· ' + d.key + "</span></h4>" + body + "</section>";
        }).join("") + '<p class="b-safety"><b>Before planning:</b> if there is risk of harm, a possible medical cause, or acute instability, prioritize safety planning, medical evaluation or stabilization first.</p>' + navBtns("See treatment options");
    } else if (S.step === 4) {
      h += '<h3 class="b-h3">Treatment options</h3><p class="x-note">Ordered by how well each fits what you observed. Add the ones you find relevant; two or three per dimension is plenty to start.</p>' +
        S.domains.map(function (id) {
          var d = DOM[id], picked = S.picked[id] || [];
          return '<section class="b-sec" style="--ink:' + d.ink + ";--wash:" + d.wash + '"><h4>' + d.name + ' <span>· ' + d.key + '</span></h4><ul class="b-opts">' +
            ranked(id).map(function (r) {
              var x = INT[r.id], m = MOD[x.modality], on = picked.indexOf(r.id) >= 0;
              return '<li class="b-opt' + (on ? " on" : "") + '"><div class="b-opt-main"><b>' + esc(x.name) + "</b> " + ev(x.ev) + ' <span class="x-dim">' + esc(m.abbr) + "</span>" +
                "<p>" + esc(x.rationale) + "</p>" + (r.why.length ? '<p class="b-from">Fits: ' + esc(r.why.join("; ")) + "</p>" : "") +
                '<details><summary>When to pause, and how</summary><h5>When to pause</h5>' + ul(x.cautions) + "<h5>How</h5><ol>" + x.steps.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + '</ol><p><a href="#intervention/' + x.id + '">Full details in the library</a></p></details></div>' +
                '<button type="button" class="btn ' + (on ? "btn-primary" : "btn-secondary") + ' b-add" aria-pressed="' + on + '" data-pick="' + id + '" data-x="' + x.id + '">' + (on ? "✓ In plan" : "Add to plan") + "</button></li>";
            }).join("") + "</ul></section>";
        }).join("") + navBtns("Build the plan");
    } else {
      var n = S.domains.length;
      h += '<h3 class="b-h3">Treatment plan</h3><p class="x-note">Everything is editable. Write the desired outcome in the client\'s words, and review the plan together.</p>' +
        (n > 3 ? '<p class="b-warn">You have ' + n + " dimensions in this plan. Consider focusing on two or three at once so the client isn't overwhelmed. You can move to step 1 to remove some.</p>" : "") +
        S.domains.map(function (id, gi) {
          var d = DOM[id], p = planFor(id), picked = S.picked[id] || [];
          return '<section class="b-sec b-goal" style="--ink:' + d.ink + ";--wash:" + d.wash + '"><h4>Goal ' + (gi + 1) + ": " + d.name + ' <span>· ' + d.key + "</span></h4>" +
            (chosen(id).length || S.other[id] ? '<p class="b-from">Presenting: ' + esc(chosen(id).map(function (o) { return o.t; }).concat(S.other[id] ? [S.other[id]] : []).join("; ")) + "</p>" : "") +
            field(id, "desired", "Client-defined desired outcome", "In their words", 1) +
            field(id, "goal", "Long-term therapeutic goal", "", 2) +
            field(id, "objectives", "Short-term SMART objectives", "One per line: specific, measurable, achievable, relevant, time-bound", 4) +
            '<div class="b-field"><span>Interventions</span>' + (picked.length ? '<ol class="b-picked">' + picked.map(function (x, i) {
              return "<li><span>" + intLink(x) + ' <span class="x-dim">' + esc(MOD[INT[x].modality].abbr) + '</span></span><span class="b-ord"><button type="button" class="b-mini" data-move="' + id + '" data-x="' + x + '" data-dir="-1"' + (i ? "" : " disabled") + ' aria-label="Move ' + esc(INT[x].name) + ' up">↑</button><button type="button" class="b-mini" data-move="' + id + '" data-x="' + x + '" data-dir="1"' + (i < picked.length - 1 ? "" : " disabled") + ' aria-label="Move ' + esc(INT[x].name) + ' down">↓</button><button type="button" class="b-mini" data-drop="' + id + '" data-x="' + x + '" aria-label="Remove ' + esc(INT[x].name) + '">✕</button></span></li>';
            }).join("") + "</ol>" : '<p class="x-note">None chosen yet. <button type="button" class="b-link" data-go="4">Choose treatment options</button></p>') + "</div>" +
            field(id, "practices", "Between-session practices", "One per line", 2) +
            '<label class="b-field"><span>Review timeframe</span><select data-plan="' + id + '" data-k="review">' + ["Every 2 weeks", "Every 4 weeks", "Every 6 weeks", "Every 8 weeks", "At 12 weeks"].map(function (o) { return "<option" + (p.review === o ? " selected" : "") + ">" + o + "</option>"; }).join("") + "</select></label>" +
            '<details class="b-more"><summary>Progress indicators and measures to consider</summary>' + ul(d.progress) + "<ul>" + d.measures.map(measureLine).join("") + "</ul></details></section>";
        }).join("") +
        '<div class="b-export"><button type="button" class="btn btn-secondary" data-act="print" onclick="window.print()">Print or save as PDF</button><button type="button" class="btn btn-secondary" data-act="copy" id="b-copy">Copy plan text</button><button type="button" class="btn btn-secondary" data-act="download" id="b-dl">Download file</button><span class="b-status" id="b-status" role="status"></span></div>' +
        '<p class="x-note">Paste or upload the plan into your practice\'s own records system. Clinician review is required: this is a starting point, not a recommendation for a specific client.</p>' + navBtns();
    }
    h += "</div>" + fileBar();
    return h;
  }
  function field(dom, k, label, hint, rows) {
    var v = planFor(dom)[k] || "";
    return '<label class="b-field"><span>' + label + (hint ? ' <em>' + hint + "</em>" : "") + '</span><textarea rows="' + rows + '" data-plan="' + dom + '" data-k="' + k + '">' + esc(v) + "</textarea></label>";
  }
  function fileBar() {
    return '<div class="b-file no-print"><span>Continue a saved plan:</span><label class="btn btn-quiet b-open">Open file<input type="file" id="b-open" accept=".json,application/json" hidden></label><button type="button" class="btn btn-quiet" data-act="clear" id="b-clear">Clear everything</button></div>';
  }

  function planText() {
    var out = ["5D TREATMENT PLAN (de-identified draft)", "Prepared " + new Date().toLocaleDateString(), ""];
    S.domains.forEach(function (id, i) {
      var d = DOM[id], p = planFor(id), r = rating(id);
      out.push("GOAL " + (i + 1) + ": " + d.name.toUpperCase() + " (" + d.key + ")");
      out.push("Capacity (informal): client " + (r.client == null ? "not assessed" : r.client + "/10") + ", clinician " + (r.clinician == null ? "not assessed" : r.clinician + "/10"));
      var pres = chosen(id).map(function (o) { return o.t; }).concat(S.other[id] ? [S.other[id]] : []);
      if (pres.length) out.push("Presenting: " + pres.join("; "));
      if (p.desired) out.push("Client's desired outcome: " + p.desired);
      out.push("Long-term goal: " + p.goal, "Objectives:");
      p.objectives.split("\n").filter(Boolean).forEach(function (o) { out.push("  - " + o); });
      out.push("Interventions: " + ((S.picked[id] || []).map(function (x) { return INT[x].name + " (" + MOD[INT[x].modality].abbr + ")"; }).join("; ") || "to be chosen"));
      if (p.practices) out.push("Between sessions: " + p.practices.split("\n").filter(Boolean).join("; "));
      out.push("Review: " + p.review, "");
    });
    out.push("Informal 5D reflections are not validated scores. Clinician review required.");
    return out.join("\n");
  }
  var stat;
  function say(t) { var el = document.getElementById("b-status"); if (el) { el.textContent = t; clearTimeout(stat); stat = setTimeout(function () { el.textContent = ""; }, 2600); } }
  function download(name, text, type) {
    var a = document.createElement("a"), url = URL.createObjectURL(new Blob([text], { type: type }));
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function builderAfter() {
    view.querySelectorAll("[data-step],[data-go]").forEach(function (b) { b.addEventListener("click", function () { S.step = +(b.getAttribute("data-step") || b.getAttribute("data-go")); rerender(true); }); });
    view.querySelectorAll("[data-dom]").forEach(function (b) { b.addEventListener("click", function () {
      var id = b.getAttribute("data-dom"), i = S.domains.indexOf(id);
      if (i >= 0) S.domains.splice(i, 1); else { S.domains.push(id); S.domains.sort(function (a, c) { return D.domains.indexOf(DOM[a]) - D.domains.indexOf(DOM[c]); }); }
      rerender(false, '[data-dom="' + id + '"]');
    }); });
    view.querySelectorAll("[data-rate]").forEach(function (sel) { sel.addEventListener("change", function () { rating(sel.getAttribute("data-rate"))[sel.getAttribute("data-who")] = sel.value === "" ? null : +sel.value; }); });
    view.querySelectorAll("[data-obs]").forEach(function (b) { b.addEventListener("click", function () {
      var dom = b.getAttribute("data-obs"), o = b.getAttribute("data-o"), list = S.obs[dom] = S.obs[dom] || [], i = list.indexOf(o);
      if (i >= 0) list.splice(i, 1); else list.push(o);
      b.setAttribute("aria-pressed", i < 0);
    }); });
    view.querySelectorAll("[data-other]").forEach(function (inp) { inp.addEventListener("input", function () { S.other[inp.getAttribute("data-other")] = inp.value.slice(0, 300); }); });
    view.querySelectorAll("[data-pick]").forEach(function (b) { b.addEventListener("click", function () {
      var dom = b.getAttribute("data-pick"), x = b.getAttribute("data-x"), list = S.picked[dom] = S.picked[dom] || [], i = list.indexOf(x);
      if (i >= 0) list.splice(i, 1); else list.push(x);
      var on = i < 0; b.setAttribute("aria-pressed", on); b.textContent = on ? "✓ In plan" : "Add to plan"; b.className = "btn " + (on ? "btn-primary" : "btn-secondary") + " b-add"; b.closest(".b-opt").classList.toggle("on", on);
    }); });
    view.querySelectorAll("[data-plan]").forEach(function (f) { f.addEventListener(f.tagName === "SELECT" ? "change" : "input", function () { planFor(f.getAttribute("data-plan"))[f.getAttribute("data-k")] = f.value; }); });
    view.querySelectorAll("[data-move]").forEach(function (b) { b.addEventListener("click", function () {
      var dom = b.getAttribute("data-move"), x = b.getAttribute("data-x"), list = S.picked[dom], i = list.indexOf(x), j = i + +b.getAttribute("data-dir");
      list.splice(i, 1); list.splice(j, 0, x); rerender(false, '[data-move="' + dom + '"][data-x="' + x + '"][data-dir="' + b.getAttribute("data-dir") + '"]');
    }); });
    view.querySelectorAll("[data-drop]").forEach(function (b) { b.addEventListener("click", function () { var dom = b.getAttribute("data-drop"), list = S.picked[dom]; list.splice(list.indexOf(b.getAttribute("data-x")), 1); rerender(false); }); });
    var copy = document.getElementById("b-copy");
    if (copy) copy.addEventListener("click", function () {
      var t = planText();
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(function () { say("Copied."); }, function () { say("Couldn't copy. Try Print instead."); });
      else say("Couldn't copy. Try Print instead.");
    });
    var dl = document.getElementById("b-dl");
    if (dl) dl.addEventListener("click", function () {
      download("5d-plan.json", JSON.stringify({ kind: "5d-plan", version: 1, state: S }, null, 2), "application/json");
      say("Downloaded. Open it here later to continue.");
    });
    fileAfter();
  }
  function fileAfter() {
    var open = document.getElementById("b-open");
    if (open) open.addEventListener("change", function () {
      var f = open.files && open.files[0]; if (!f) return;
      var r = new FileReader();
      r.onload = function () {
        try {
          var data = JSON.parse(r.result);
          if (!data || data.kind !== "5d-plan" || !data.state || !Array.isArray(data.state.domains)) throw new Error("bad");
          var st = data.state, n = blank();
          n.domains = st.domains.filter(function (id) { return DOM[id]; });
          ["ratings", "obs", "other", "picked", "plan"].forEach(function (k) { if (st[k] && typeof st[k] === "object") n[k] = st[k]; });
          n.baseline = st.baseline || null; n.step = Math.min(5, Math.max(1, +st.step || 1));
          S = n; rerender(true);
        } catch (e) { alertInline("That file isn't a 5D plan from this workspace."); }
      };
      r.readAsText(f);
    });
    var clear = document.getElementById("b-clear");
    if (clear) clear.addEventListener("click", function () {
      if (clear.getAttribute("data-sure") !== "1") { clear.setAttribute("data-sure", "1"); clear.textContent = "Tap again to clear everything"; return; }
      S = blank(); rerender(true);
    });
  }
  function alertInline(t) { var el = view.querySelector(".b-file"); if (el) { var p = document.createElement("p"); p.className = "b-warn"; p.setAttribute("role", "alert"); p.textContent = t; el.appendChild(p); } }
  function rerender(top, focusSel) {
    var y = window.scrollY;
    route(true);
    if (top) { var b = view.querySelector(".b-steps") || view; window.scrollTo(0, b.getBoundingClientRect().top + window.scrollY - 90); var c = view.querySelector('[aria-current="step"]'); if (c) c.focus({ preventScroll: true }); }
    else { window.scrollTo(0, y); var f = focusSel && view.querySelector(focusSel); if (f) f.focus({ preventScroll: true }); }
  }

  /* ---------- 5D clinical profile */
  function profilePage() {
    var cur = { client: {}, clinician: {} };
    D.domains.forEach(function (d) { var r = rating(d.id); cur.client[d.id] = r.client; cur.clinician[d.id] = r.clinician; });
    var series = [{ label: "Clinician observation", color: "#0B6158", vals: cur.clinician }, { label: "Client-reported", color: "#9A4A3C", dash: true, vals: cur.client }];
    if (S.baseline) series.unshift({ label: "Baseline (" + S.baseline.label + ") clinician", color: "#9AA6B6", dash: true, vals: S.baseline.clinician });
    return '<h2 class="x-h2 first">5D Clinical Profile</h2><p class="x-lede">Rate current capacity in each dimension, from the client\'s report and from your own observation. Leave anything you haven\'t assessed as “Not assessed”: it is never counted as zero.</p>' +
      '<p class="b-deid">Informal clinical reflections, not validated assessment scores. These ratings are shared with Case Conceptualization.</p>' +
      '<div class="x-profile"><div>' + radar(series) + "</div><div>" +
      '<table class="x-table b-ptable"><thead><tr><th scope="col">Dimension</th><th scope="col">Client-reported</th><th scope="col">Your observation</th></tr></thead><tbody>' +
      D.domains.map(function (d) { return '<tr><th scope="row" style="color:' + d.ink + '">' + d.name + '<br><span class="x-dim">' + d.key + "</span></th><td>" + rateSelect(d.id, "client", '<span class="sr-only">' + d.name + " client-reported</span>") + "</td><td>" + rateSelect(d.id, "clinician", '<span class="sr-only">' + d.name + " your observation</span>") + "</td></tr>"; }).join("") +
      "</tbody></table>" +
      '<div class="b-export"><button type="button" class="btn btn-secondary" data-act="baseline" id="b-base">' + (S.baseline ? "Update baseline to now" : "Mark these as baseline") + "</button>" + (S.baseline ? '<button type="button" class="btn btn-quiet" data-act="unbaseline" id="b-unbase">Remove baseline</button>' : "") + '<button type="button" class="btn btn-quiet" data-act="print" onclick="window.print()">Print</button></div>' +
      '<p class="x-note">Mark a baseline at intake, then update ratings at each review to compare. Download the plan file from Case Conceptualization to keep both.</p></div></div>' +
      '<p><a class="btn btn-secondary" href="#conceptualize">Continue to Case Conceptualization →</a></p>' + fileBar();
  }
  function profileAfter() {
    view.querySelectorAll("[data-rate]").forEach(function (sel) { sel.addEventListener("change", function () { rating(sel.getAttribute("data-rate"))[sel.getAttribute("data-who")] = sel.value === "" ? null : +sel.value; rerender(false, '[data-rate="' + sel.getAttribute("data-rate") + '"][data-who="' + sel.getAttribute("data-who") + '"]'); }); });
    var b = document.getElementById("b-base");
    b.addEventListener("click", function () { var snap = { label: new Date().toLocaleDateString(), clinician: {}, client: {} }; D.domains.forEach(function (d) { var r = rating(d.id); snap.clinician[d.id] = r.clinician; snap.client[d.id] = r.client; }); S.baseline = snap; rerender(false, "#b-base"); });
    var u = document.getElementById("b-unbase"); if (u) u.addEventListener("click", function () { S.baseline = null; rerender(false, "#b-base"); });
    fileAfter();
  }

  /* ---------- router */
  function nav(active) {
    document.getElementById("x-nav").innerHTML = SECTIONS.map(function (s) {
      return '<li><a href="#' + s.id + '"' + (s.id === active ? ' aria-current="page"' : "") + '><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + s.icon + '"/></svg><span>' + s.name + "</span>" + (s.phase && !s.ready ? '<em>P' + s.phase + "</em>" : "") + "</a></li>";
    }).join("");
  }
  function route(stay) {
    stay = stay === true;
    var h = decodeURIComponent(location.hash.replace(/^#/, "")) || "home", parts = h.split("/"), top = parts[0], html, after, active = top, anchor = null;
    if (top === "plan" && !stay) { S.step = 5; }
    if (top === "home") { html = home(); after = homeAfter; }
    else if (top === "conceptualize" || top === "plan") { html = conceptualize(); after = builderAfter; }
    else if (top === "profile") { html = profilePage(); after = profileAfter; }
    else if (top === "library" && parts[1]) { html = domainPage(parts[1]); active = "library"; }
    else if (top === "library") { html = library(); after = libraryAfter; }
    else if (top === "approach") { html = approachPage(parts[1]); active = "library"; }
    else if (top === "intervention") { html = interventionPage(parts[1]); active = "library"; }
    else if (top === "case") { html = casePage(); anchor = parts[1]; }
    else { var s = SECTIONS.filter(function (x) { return x.id === top; })[0]; html = s ? soonPage(s) : notFound(); }
    nav(active);
    view.innerHTML = html;
    if (after) after();
    if (stay) return;
    var el = anchor && document.getElementById(anchor);
    if (el) el.scrollIntoView({ block: "start" }); else if (!route.first) { view.focus({ preventScroll: true }); window.scrollTo(0, document.querySelector(".x-shell").offsetTop - 70); }
    route.first = false;
  }
  /* print with every section expanded, then restore */
  var closed = [];
  window.addEventListener("beforeprint", function () { closed = [].slice.call(view.querySelectorAll("details:not([open])")); closed.forEach(function (d) { d.open = true; }); });
  window.addEventListener("afterprint", function () { closed.forEach(function (d) { d.open = false; }); closed = []; });
  window.addEventListener("beforeunload", function (e) { if (S.domains.length) { e.preventDefault(); e.returnValue = ""; } });
  route.first = true;
  window.addEventListener("hashchange", route);
  route();
})();
