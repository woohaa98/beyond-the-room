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
    { id: "conceptualize", name: "Case Conceptualization", icon: "M12 3v4M12 17v4M3 12h4M17 12h4M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0", ready: true, blurb: "Rate, tap what you see, pick options, get a plan" },
    { id: "library", name: "5D Knowledge Library", icon: "M4 19V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zm0 0a2 2 0 0 0 2 2h13", ready: true, blurb: "The five dimensions in depth" },
    { id: "case", name: "Quick Case Example", icon: "M9 4h6l1 2h3v15H5V6h3zM9 11h6M9 15h4", ready: true, blurb: "A two-minute read" },
    { id: "session", name: "Session Preparation", icon: "M4 6h16v14H4zM4 10h16M9 3v5M15 3v5", phase: 4,
      plan: ["Session objectives from current priorities", "Exploratory questions, interventions and psychoeducation topics", "Practice review, alliance check-in and supervision notes"] },
    { id: "pharm", name: "Psychopharmacology", icon: "M10.5 3.5l10 10a4.2 4.2 0 0 1-6 6l-10-10a4.2 4.2 0 0 1 6-6zM7.5 9.5l6-6", phase: 4,
      plan: ["Searchable medication class reference with current, authoritative sources", "Therapy-relevant effects, consultation triggers and questions to ask", "Clear counselor versus prescriber roles; no dosing or medication advice"] },
    { id: "challenges", name: "Clinical Challenges", icon: "M12 3l9 16H3zM12 10v4M12 17h.01", phase: 4,
      plan: ["Common challenges, from insight without change to countertransference", "Possible explanations, assessment questions, responses and what to avoid", "Supervision and referral considerations"] },
    { id: "progress", name: "Progress Review", icon: "M4 20V10M10 20V4M16 20v-7M22 20H2", phase: 5,
      plan: ["Compare 5D capacities and client-defined outcomes over time", "Optional AI-assisted reasoning only with an approved privacy architecture"] }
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
  /* four core dimensions in a ring, Integrate wrapping them, the outcome at the center */
  var DIAGRAM = "<svg viewBox=\"0 0 640 640\" xmlns=\"http://www.w3.org/2000/svg\" class=\"x-diagram\" role=\"group\" aria-labelledby=\"x5-t\" aria-describedby=\"x5-d\"><title id=\"x5-t\">The Five Dimensions of Therapeutic Change</title><desc id=\"x5-d\">Regulate, Understand, Reconnect and Reorient are interconnected core dimensions in a ring. Integrate wraps around them, weaving the work into daily life. The outcome at the center is psychological flexibility and self-trust.</desc><defs><path id=\"x5-top\" d=\"M 44.0 320.0 A 276 276 0 0 1 596.0 320.0\"/></defs><a href=\"#library/integrate\" class=\"x-node\" data-d=\"integrate\"><circle cx=\"320.0\" cy=\"320.0\" r=\"276\" fill=\"none\" stroke=\"#ECE8F5\" stroke-width=\"34\"/><circle cx=\"320.0\" cy=\"320.0\" r=\"293.0\" fill=\"none\" stroke=\"#5B4A8A\" stroke-opacity=\".55\" stroke-width=\"1.5\"/><circle cx=\"320.0\" cy=\"320.0\" r=\"259.0\" fill=\"none\" stroke=\"#5B4A8A\" stroke-opacity=\".55\" stroke-width=\"1.5\"/><path d=\"M -6 -5 L 4 0 L -6 5\" transform=\"translate(546.1 478.3) rotate(125)\" fill=\"none\" stroke=\"#5B4A8A\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M -6 -5 L 4 0 L -6 5\" transform=\"translate(93.9 478.3) rotate(235)\" fill=\"none\" stroke=\"#5B4A8A\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M -6 -5 L 4 0 L -6 5\" transform=\"translate(93.9 161.7) rotate(305)\" fill=\"none\" stroke=\"#5B4A8A\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M -6 -5 L 4 0 L -6 5\" transform=\"translate(546.1 161.7) rotate(415)\" fill=\"none\" stroke=\"#5B4A8A\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text font-family=\"DM Sans, -apple-system, Segoe UI, Helvetica, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" letter-spacing=\"2.2\" fill=\"#5B4A8A\"><textPath href=\"#x5-top\" startOffset=\"50%\" text-anchor=\"middle\" dominant-baseline=\"middle\">INTEGRATE \u00b7 BRINGING IT ALL TOGETHER</textPath></text><circle cx=\"320.0\" cy=\"320.0\" r=\"276\" fill=\"none\" stroke=\"transparent\" stroke-width=\"34\"/></a><circle cx=\"320.0\" cy=\"320.0\" r=\"178\" fill=\"none\" stroke=\"#C9D3DE\" stroke-width=\"2\"/><line x1=\"320.0\" y1=\"320.0\" x2=\"320.0\" y2=\"142.0\" stroke=\"#C9D3DE\" stroke-width=\"2\"/><line x1=\"320.0\" y1=\"320.0\" x2=\"498.0\" y2=\"320.0\" stroke=\"#C9D3DE\" stroke-width=\"2\"/><line x1=\"320.0\" y1=\"320.0\" x2=\"320.0\" y2=\"498.0\" stroke=\"#C9D3DE\" stroke-width=\"2\"/><line x1=\"320.0\" y1=\"320.0\" x2=\"142.0\" y2=\"320.0\" stroke=\"#C9D3DE\" stroke-width=\"2\"/><circle cx=\"320.0\" cy=\"320.0\" r=\"86\" fill=\"#0F1B2D\"/><circle cx=\"320.0\" cy=\"320.0\" r=\"95\" fill=\"none\" stroke=\"#0F1B2D\" stroke-opacity=\".12\" stroke-width=\"8\"/><text font-family=\"DM Sans, -apple-system, Segoe UI, Helvetica, Arial, sans-serif\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"19\" font-weight=\"600\"><tspan x=\"320.0\" y=\"305.8\">Psychological</tspan><tspan x=\"320.0\" y=\"328.6\">Flexibility</tspan></text><text font-family=\"DM Sans, -apple-system, Segoe UI, Helvetica, Arial, sans-serif\" text-anchor=\"middle\" fill=\"#A9D9D3\" font-size=\"16\" x=\"320.0\" y=\"355.1\">& Self-Trust</text><a href=\"#library/regulate\" class=\"x-node\" data-d=\"regulate\"><circle cx=\"320.0\" cy=\"142.0\" r=\"66\" fill=\"#E3F2F0\" stroke=\"#0B6158\" stroke-width=\"2.5\" class=\"fd-dot\"/><text font-family=\"DM Sans, -apple-system, Segoe UI, Helvetica, Arial, sans-serif\" text-anchor=\"middle\" fill=\"#0B6158\" font-size=\"21\" font-weight=\"600\" x=\"320.0\" y=\"144.0\">Regulate</text><text font-family=\"DM Sans, -apple-system, Segoe UI, Helvetica, Arial, sans-serif\" text-anchor=\"middle\" fill=\"#3D4A5C\" font-size=\"16\" x=\"320.0\" y=\"167.0\">Safety</text></a><a href=\"#library/understand\" class=\"x-node\" data-d=\"understand\"><circle cx=\"498.0\" cy=\"320.0\" r=\"66\" fill=\"#E6ECF4\" stroke=\"#1F3A5F\" stroke-width=\"2.5\" class=\"fd-dot\"/><text font-family=\"DM Sans, -apple-system, Segoe UI, Helvetica, Arial, sans-serif\" text-anchor=\"middle\" fill=\"#1F3A5F\" font-size=\"21\" font-weight=\"600\" x=\"498.0\" y=\"322.0\">Understand</text><text font-family=\"DM Sans, -apple-system, Segoe UI, Helvetica, Arial, sans-serif\" text-anchor=\"middle\" fill=\"#3D4A5C\" font-size=\"16\" x=\"498.0\" y=\"345.0\">Awareness</text></a><a href=\"#library/reconnect\" class=\"x-node\" data-d=\"reconnect\"><circle cx=\"320.0\" cy=\"498.0\" r=\"66\" fill=\"#F7E9E5\" stroke=\"#9A4A3C\" stroke-width=\"2.5\" class=\"fd-dot\"/><text font-family=\"DM Sans, -apple-system, Segoe UI, Helvetica, Arial, sans-serif\" text-anchor=\"middle\" fill=\"#9A4A3C\" font-size=\"21\" font-weight=\"600\" x=\"320.0\" y=\"500.0\">Reconnect</text><text font-family=\"DM Sans, -apple-system, Segoe UI, Helvetica, Arial, sans-serif\" text-anchor=\"middle\" fill=\"#3D4A5C\" font-size=\"16\" x=\"320.0\" y=\"523.0\">Connection</text></a><a href=\"#library/reorient\" class=\"x-node\" data-d=\"reorient\"><circle cx=\"142.0\" cy=\"320.0\" r=\"66\" fill=\"#F6EEDB\" stroke=\"#7A5A12\" stroke-width=\"2.5\" class=\"fd-dot\"/><text font-family=\"DM Sans, -apple-system, Segoe UI, Helvetica, Arial, sans-serif\" text-anchor=\"middle\" fill=\"#7A5A12\" font-size=\"21\" font-weight=\"600\" x=\"142.0\" y=\"322.0\">Reorient</text><text font-family=\"DM Sans, -apple-system, Segoe UI, Helvetica, Arial, sans-serif\" text-anchor=\"middle\" fill=\"#3D4A5C\" font-size=\"16\" x=\"142.0\" y=\"345.0\">Direction</text></a></svg>";
  function diagram() { return DIAGRAM; }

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
      "<p>This workspace supports clinical reasoning across five interconnected domains of therapeutic change. A <b>case formulation</b> helps you understand why a client is struggling: what is presenting now, what made them vulnerable, what triggered it, what keeps it going and what protects them. The <b>5D Framework</b> then helps you identify which capacities may need strengthening. Regulate, Understand, Reconnect and Reorient are interconnected rather than sequential: clients work across several at once, and priorities shift. <b>Integrate</b> weaves that work into daily life. It draws on the other four, becomes the main focus later in treatment, and also happens in small loops throughout.</p>" +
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

  function library() {
    return '<h2 class="x-h2 first">5D Knowledge Library</h2><p class="x-lede">Open a dimension for what to look for, how to assess it, what helps, and how to tell it\'s working.</p>' +
      '<div class="x-dgrid">' + D.domains.map(function (d) {
        return '<a class="x-dcard" href="#library/' + d.id + '" style="--ink:' + d.ink + ";--wash:" + d.wash + '"><b>' + d.name + " <span>· " + d.key + "</span></b><em>" + esc(d.focus) + '</em><span class="x-cap">“' + esc(d.capacity) + "”</span></a>";
      }).join("") + "</div>";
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
    var c = D.cases[0];
    var focus = c.focus.map(function (f) {
      var d = DOM[f.domain];
      return '<div class="q-focus" style="--ink:' + d.ink + ";--wash:" + d.wash + '"><h4>' + d.name + " <span>· " + d.key + '</span></h4><p class="q-row"><b>Noticed</b><span>' + esc(f.obs.join("; ")) + '</span></p><p class="q-row"><b>Try</b><span>' + f.ints.map(intLink).join(", ") + '</span></p><p class="q-row"><b>Goal</b><span>' + esc(f.goal) + "</span></p></div>";
    }).join("");
    return '<h2 class="x-h2 first">Quick case example</h2><p class="x-lede">A two-minute read showing the flow. Alex is fictional.</p>' +
      '<ol class="q-flow">' +
      '<li><h3>The client</h3><p>' + esc(c.who) + "</p></li>" +
      '<li><h3>Why now</h3><dl class="q-form">' + c.formulation.map(function (r) { return "<dt>" + r[0] + "</dt><dd>" + esc(r[1]) + "</dd>"; }).join("") + "</dl></li>" +
      '<li><h3>Where the work is</h3><div class="q-snap">' + radar([{ label: "Clinician rating at intake", color: "#0B6158", vals: c.ratings }]) + '<div class="q-focuses">' + focus + "</div></div></li>" +
      '<li><h3>Rule out</h3><p>' + esc(c.ruleout) + "</p></li>" +
      '<li><h3>Twelve weeks later</h3><p>' + esc(c.later) + "</p></li></ol>" +
      '<p><a class="btn btn-primary" href="#conceptualize">Try it with your own case →</a></p>';
  }
  function soonPage(s) {
    return '<h2 class="x-h2 first">' + s.name + '</h2><p class="x-phase">Phase ' + s.phase + ": in development</p><p class=\"x-lede\">This part of the workspace is planned and not built yet. Here's what it will include:</p>" + ul(s.plan, "x-plan") +
      (s.demo ? '<p><a class="btn btn-secondary" href="#case/' + s.demo + '">See it in the fictional case</a></p>' : "") +
      '<div class="x-privnote"><h3>How client information will be handled</h3><p>Everything you type will stay in this browser tab only. Nothing is saved to the browser or sent anywhere, and closing the tab clears it. You will be able to print, save as PDF, or download a file to keep in your practice\'s own records system, then open that file here again to continue. Use de-identified information only.</p></div>';
  }
  function notFound() { return '<h2 class="x-h2 first">Not found</h2><p><a href="#home">Back to the overview</a></p>'; }

  /* ---------- guided builder: quick case conceptualization and plan summary
     State lives only in this variable. Nothing is saved to the browser or sent anywhere.
     Closing or reloading the tab clears it. Clinicians can download a file and open it again. */
  var OBS = D.observations || {};
  var S = blank();
  function blank() { return { step: 1, domains: [], ratings: {}, obs: {}, other: {}, picked: {} }; }
  function obsItem(dom, id) { return (OBS[dom] ? OBS[dom].items : []).filter(function (o) { return o.id === id; })[0]; }
  function chosen(dom) { return (S.obs[dom] || []).map(function (id) { return obsItem(dom, id); }).filter(Boolean); }
  function uniq(list) { return list.filter(function (x, i) { return list.indexOf(x) === i; }); }
  function focusOf(dom) {
    var list = chosen(dom);
    if (!list.length) return { explore: DOM[dom].mechanisms.slice(0, 3).map(function (m) { return m.t; }), ask: DOM[dom].questions.slice(0, 2), ruleout: [] };
    return { explore: uniq([].concat.apply([], list.map(function (o) { return o.explore; }))), ask: uniq([].concat.apply([], list.map(function (o) { return o.ask; }))), ruleout: uniq([].concat.apply([], list.map(function (o) { return o.ruleout; }))) };
  }
  function ranked(dom) {
    var score = {}, why = {};
    chosen(dom).forEach(function (o) { o.ints.forEach(function (x, i) { score[x] = (score[x] || 0) + 3 - Math.min(i, 2); (why[x] = why[x] || []).push(o.t); }); });
    var ids = Object.keys(score);
    if (!ids.length) ids = (DOM[dom].interventions || []).slice();
    return ids.filter(function (x) { return INT[x]; }).sort(function (a, b) { return (score[b] || 0) - (score[a] || 0); }).map(function (x) { return { id: x, why: why[x] || [] }; });
  }
  var STEPS = ["Dimensions", "Observations", "Focus & options", "Plan summary"];

  function stepper() {
    return '<ol class="b-steps">' + STEPS.map(function (t, i) {
      var n = i + 1, can = n === 1 || S.domains.length;
      return '<li><button type="button" data-step="' + n + '"' + (S.step === n ? ' aria-current="step"' : "") + (can ? "" : " disabled") + "><span>" + n + "</span>" + t + "</button></li>";
    }).join("") + "</ol>";
  }
  function navBtns(nextLabel) {
    var back = S.step > 1 ? '<button type="button" class="btn btn-quiet" data-go="' + (S.step - 1) + '">← Back</button>' : "<span></span>";
    var next = S.step < STEPS.length ? '<button type="button" class="btn btn-primary" data-go="' + (S.step + 1) + '"' + (S.domains.length ? "" : " disabled") + ">" + (nextLabel || "Next") + " →</button>" : "";
    return '<div class="b-nav">' + back + next + "</div>";
  }
  function rateSelect(dom) {
    var v = S.ratings[dom];
    return '<label class="b-rate"><span>Current capacity (your read)</span><select data-rate="' + dom + '"><option value=""' + (v == null ? " selected" : "") + ">Not assessed</option>" +
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) { return '<option value="' + n + '"' + (v === n ? " selected" : "") + ">" + n + " / 10</option>"; }).join("") + "</select></label>";
  }
  function head(d) { return "<h4>" + d.name + ' <span>· ' + d.key + "</span></h4>"; }
  function sty(d) { return ' style="--ink:' + d.ink + ";--wash:" + d.wash + '"'; }

  function conceptualize() {
    var h = '<h2 class="x-h2 first">Case Conceptualization</h2><p class="x-lede">Four quick steps: choose dimensions, tap what you observe, pick treatment options, and get a plan summary.</p>' +
      '<p class="b-deid">Use de-identified information only. Nothing is saved; download a file if you want to continue later.</p>' + stepper() + '<div class="b-body">';
    if (S.step === 1) {
      h += '<h3 class="b-h3">Which dimensions need attention?</h3><p class="x-note">Choose one or more. Two or three at a time is usually plenty. The rating is an optional, informal reflection, not a score.</p><div class="b-doms">' +
        D.domains.map(function (d) {
          var on = S.domains.indexOf(d.id) >= 0;
          return '<div class="b-dom' + (on ? " on" : "") + '"' + sty(d) + '><button type="button" class="b-dom-btn" aria-pressed="' + on + '" data-dom="' + d.id + '"><b>' + d.name + " <span>· " + d.key + "</span></b><em>" + esc(d.focus) + '</em><span class="b-check" aria-hidden="true"></span></button>' +
            (on ? '<div class="b-rates">' + rateSelect(d.id) + "</div>" : "") + "</div>";
        }).join("") + "</div>" + navBtns();
    } else if (S.step === 2) {
      h += '<h3 class="b-h3">What are you noticing?</h3><p class="x-note">Tap everything that fits.</p>' +
        S.domains.map(function (id) {
          var d = DOM[id], sel = S.obs[id] || [];
          return '<section class="b-sec"' + sty(d) + ">" + head(d) + '<div class="b-chips">' +
            (OBS[id] ? OBS[id].items : []).map(function (o) { return '<button type="button" class="b-chip" aria-pressed="' + (sel.indexOf(o.id) >= 0) + '" data-obs="' + id + '" data-o="' + o.id + '">' + esc(o.t) + "</button>"; }).join("") +
            '</div><label class="b-other"><span>Anything else (optional)</span><input type="text" data-other="' + id + '" value="' + esc(S.other[id] || "") + '" placeholder="A few words, no identifying details"></label></section>';
        }).join("") + navBtns("See focus and options");
    } else if (S.step === 3) {
      h += '<h3 class="b-h3">Focus and treatment options</h3><p class="x-note">What to explore, then options ordered by fit. Add the ones you want; two or three per dimension is enough to start.</p>' +
        S.domains.map(function (id) {
          var d = DOM[id], f = focusOf(id), picked = S.picked[id] || [];
          return '<section class="b-sec"' + sty(d) + ">" + head(d) +
            '<div class="b-focus2"><div><h5>Explore whether…</h5>' + ul(f.explore) + "</div>" + (f.ruleout.length ? "<div><h5>Rule out</h5>" + ul(f.ruleout) + "</div>" : "") + "</div>" +
            '<h5 class="b-opt-h">Treatment options</h5><ul class="b-opts">' +
            ranked(id).map(function (r) {
              var x = INT[r.id], m = MOD[x.modality], on = picked.indexOf(r.id) >= 0;
              return '<li class="b-opt' + (on ? " on" : "") + '"><div class="b-opt-main"><b>' + esc(x.name) + '</b> <span class="x-dim">' + esc(m.abbr) + "</span> " + ev(x.ev) +
                "<p>" + esc(x.rationale) + '</p><details><summary>How, and when to pause</summary><ol>' + x.steps.map(function (st) { return "<li>" + esc(st) + "</li>"; }).join("") + "</ol><h5>When to pause</h5>" + ul(x.cautions) + "</details></div>" +
                '<button type="button" class="btn ' + (on ? "btn-primary" : "btn-secondary") + ' b-add" aria-pressed="' + on + '" data-pick="' + id + '" data-x="' + x.id + '">' + (on ? "✓ Added" : "Add") + "</button></li>";
            }).join("") + "</ul></section>";
        }).join("") + '<p class="b-safety"><b>Safety first:</b> if there is risk of harm, a possible medical cause or acute instability, address that before formulation-driven work.</p>' + navBtns("See plan summary");
    } else {
      var rated = S.domains.some(function (id) { return S.ratings[id] != null; });
      h += '<div class="b-sumhead"><div><h3 class="b-h3">Plan summary</h3><p class="x-note">' + new Date().toLocaleDateString() + ' · de-identified draft for clinician review</p></div>' +
        '<div class="b-export no-print"><button type="button" class="btn btn-secondary" data-act="print" onclick="window.print()">Print or PDF</button><button type="button" class="btn btn-secondary" data-act="copy" id="b-copy">Copy text</button><button type="button" class="btn btn-quiet" data-act="download" id="b-dl">Download file</button><span class="b-status" id="b-status" role="status"></span></div></div>' +
        (rated ? '<div class="b-sumradar">' + radar([{ label: "Current capacity (your read)", color: "#0B6158", vals: (function () { var o = {}; D.domains.forEach(function (d) { o[d.id] = S.ratings[d.id] == null ? null : S.ratings[d.id]; }); return o; })() }]) + "</div>" : "") +
        S.domains.map(function (id, i) {
          var d = DOM[id], f = focusOf(id), r = S.ratings[id], picked = S.picked[id] || [], o = OBS[id] || {};
          var pres = chosen(id).map(function (x) { return x.t; }).concat(S.other[id] ? [S.other[id]] : []);
          return '<section class="b-sec b-sum"' + sty(d) + '><div class="b-sum-top">' + head(d) + '<span class="b-cap">' + (r == null ? "Not assessed" : r + " / 10") + "</span></div>" +
            '<dl class="b-dl">' +
            (pres.length ? "<dt>Noticed</dt><dd>" + esc(pres.join("; ")) + "</dd>" : "") +
            "<dt>Explore</dt><dd>" + esc(f.explore.join("; ")) + "</dd>" +
            (f.ruleout.length ? "<dt>Rule out</dt><dd>" + esc(f.ruleout.join("; ")) + "</dd>" : "") +
            "<dt>Interventions</dt><dd>" + (picked.length ? "<ul>" + picked.map(function (x) { return "<li>" + intLink(x) + ' <span class="x-dim">' + esc(MOD[INT[x].modality].abbr) + "</span></li>"; }).join("") + "</ul>" : '<button type="button" class="b-link" data-go="3">Choose options</button>') + "</dd>" +
            "<dt>Goal</dt><dd>" + esc(o.goal || d.capacity) + "</dd>" +
            "<dt>First objective</dt><dd>" + esc(o.objective || "") + "</dd>" +
            "<dt>Track with</dt><dd>" + d.measures.slice(0, 3).map(function (m) { return D.measures[m].abbr; }).join(", ") + "</dd></dl></section>";
        }).join("") +
        '<p class="x-note">A starting point for your clinical judgment, not a recommendation for a specific client. Discuss goals with the client and record the plan in your practice\'s own system.</p>' + navBtns();
    }
    return h + "</div>" + fileBar();
  }
  function fileBar() {
    return '<div class="b-file no-print"><span>Continue a saved plan:</span><label class="btn btn-quiet b-open">Open file<input type="file" id="b-open" accept=".json,application/json" hidden></label><button type="button" class="btn btn-quiet" data-act="clear" id="b-clear">Clear everything</button></div>';
  }

  function planText() {
    var out = ["5D PLAN SUMMARY (de-identified draft for clinician review)", new Date().toLocaleDateString(), ""];
    S.domains.forEach(function (id) {
      var d = DOM[id], f = focusOf(id), r = S.ratings[id], o = OBS[id] || {};
      var pres = chosen(id).map(function (x) { return x.t; }).concat(S.other[id] ? [S.other[id]] : []);
      out.push(d.name.toUpperCase() + " (" + d.key + ")  capacity: " + (r == null ? "not assessed" : r + "/10"));
      if (pres.length) out.push("Noticed: " + pres.join("; "));
      out.push("Explore: " + f.explore.join("; "));
      if (f.ruleout.length) out.push("Rule out: " + f.ruleout.join("; "));
      out.push("Interventions: " + ((S.picked[id] || []).map(function (x) { return INT[x].name + " (" + MOD[INT[x].modality].abbr + ")"; }).join("; ") || "none chosen"));
      out.push("Goal: " + (o.goal || d.capacity), "First objective: " + (o.objective || ""), "Track with: " + d.measures.slice(0, 3).map(function (m) { return D.measures[m].abbr; }).join(", "), "");
    });
    out.push("5D ratings are informal clinical reflections, not validated scores.");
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
    view.querySelectorAll("[data-rate]").forEach(function (sel) { sel.addEventListener("change", function () { S.ratings[sel.getAttribute("data-rate")] = sel.value === "" ? null : +sel.value; }); });
    view.querySelectorAll("[data-obs]").forEach(function (b) { b.addEventListener("click", function () {
      var dom = b.getAttribute("data-obs"), o = b.getAttribute("data-o"), list = S.obs[dom] = S.obs[dom] || [], i = list.indexOf(o);
      if (i >= 0) list.splice(i, 1); else list.push(o);
      b.setAttribute("aria-pressed", i < 0);
    }); });
    view.querySelectorAll("[data-other]").forEach(function (inp) { inp.addEventListener("input", function () { S.other[inp.getAttribute("data-other")] = inp.value.slice(0, 200); }); });
    view.querySelectorAll("[data-pick]").forEach(function (b) { b.addEventListener("click", function () {
      var dom = b.getAttribute("data-pick"), x = b.getAttribute("data-x"), list = S.picked[dom] = S.picked[dom] || [], i = list.indexOf(x);
      if (i >= 0) list.splice(i, 1); else list.push(x);
      var on = i < 0; b.setAttribute("aria-pressed", on); b.textContent = on ? "✓ Added" : "Add"; b.className = "btn " + (on ? "btn-primary" : "btn-secondary") + " b-add"; b.closest(".b-opt").classList.toggle("on", on);
    }); });
    var copy = document.getElementById("b-copy");
    if (copy) copy.addEventListener("click", function () {
      var t = planText();
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(function () { say("Copied."); }, function () { say("Couldn't copy. Try Print instead."); });
      else say("Couldn't copy. Try Print instead.");
    });
    var dl = document.getElementById("b-dl");
    if (dl) dl.addEventListener("click", function () { download("5d-plan.json", JSON.stringify({ kind: "5d-plan", version: 2, state: S }, null, 2), "application/json"); say("Downloaded. Open it here later to continue."); });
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
          ["obs", "other", "picked"].forEach(function (k) { if (st[k] && typeof st[k] === "object") n[k] = st[k]; });
          Object.keys(st.ratings || {}).forEach(function (k) { var v = st.ratings[k]; if (v && typeof v === "object") v = v.clinician; n.ratings[k] = typeof v === "number" ? v : null; });
          n.step = Math.min(STEPS.length, Math.max(1, +st.step || 1));
          S = n; rerender(true);
        } catch (e) { var el = view.querySelector(".b-file"), p = document.createElement("p"); p.className = "b-warn"; p.setAttribute("role", "alert"); p.textContent = "That file isn't a 5D plan from this workspace."; el.appendChild(p); }
      };
      r.readAsText(f);
    });
    var clear = document.getElementById("b-clear");
    if (clear) clear.addEventListener("click", function () {
      if (clear.getAttribute("data-sure") !== "1") { clear.setAttribute("data-sure", "1"); clear.textContent = "Tap again to clear everything"; return; }
      S = blank(); rerender(true);
    });
  }
  function rerender(top, focusSel) {
    var y = window.scrollY;
    route(true);
    if (top) { var b = view.querySelector(".b-steps") || view; window.scrollTo(0, b.getBoundingClientRect().top + window.scrollY - 90); var c = view.querySelector('[aria-current="step"]'); if (c) c.focus({ preventScroll: true }); }
    else { window.scrollTo(0, y); var f = focusSel && view.querySelector(focusSel); if (f) f.focus({ preventScroll: true }); }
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
    if (top === "plan" && !stay) { S.step = 4; }
    if (top === "profile" || top === "plan") { top = "conceptualize"; active = top; }
    if (top === "home") { html = home(); after = homeAfter; }
    else if (top === "conceptualize") { html = conceptualize(); after = builderAfter; }
    else if (top === "library" && parts[1]) { html = domainPage(parts[1]); active = "library"; }
    else if (top === "library") { html = library(); }
    else if (top === "approach") { html = approachPage(parts[1]); active = "library"; }
    else if (top === "intervention") { html = interventionPage(parts[1]); active = "library"; }
    else if (top === "case") { html = casePage(); }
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
