/* Beyond the Room visit and click counter.
   Counts anonymous page visits and taps with GoatCounter (beyondtheroom.goatcounter.com), so we can
   see which pages and tools people open, which buttons they use, and how they found the site. It never
   sends what you type or choose, uses no cookies and stores nothing on your device.

   Visits: the page path only (for example /tools/worry-time.html), the page title, and the name of the
   website you came from (for example google.com), never the full address. Addresses can hold a
   therapist's name or email (?from=...&reply=...), so the part after "?" or "#" is never sent.

   Clicks: only fixed names written into the site's code, never words on the screen or answers.
   - Links: where the link goes on this site (path only), or the other site's name (for example
     "goatcounter.com"). mailto: links count as "email link", with no address or message.
   - Tool buttons: the button's built-in action name (for example "next", "copy", "print",
     "share email", "calm music"). Answer buttons (chips, options, toggles, sliders) are never counted.
   Skipped when the browser asks not to be tracked, and when testing locally. */
(function () {
  try {
    var loc = window.location;
    if (loc.protocol !== "https:" || !/(^|\.)beyondtheroomtherapy\.com$/.test(loc.hostname)) return;
    if (navigator.doNotTrack === "1" || window.doNotTrack === "1" || navigator.globalPrivacyControl === true) return;

    var path = loc.pathname || "/";
    var send = function (q) {
      var img = new Image();
      img.referrerPolicy = "no-referrer";
      img.src = "https://beyondtheroom.goatcounter.com/count?" + q + "&rnd=" + Math.random().toString(36).slice(2);
    };

    /* the visit */
    var ref = "";
    if (document.referrer) {
      var r = new URL(document.referrer);
      if (r.hostname !== loc.hostname) ref = r.hostname;
    }
    send("p=" + encodeURIComponent(path) + "&t=" + encodeURIComponent(document.title || "") + "&r=" + encodeURIComponent(ref));

    /* clicks: one event name built only from code-defined values */
    var clean = function (s) { return String(s || "").replace(/[^a-z0-9 _/.\-]/gi, "").slice(0, 60); };
    var page = path.replace(/\.html$/, "").replace(/\/index$/, "/") || "/";
    var last = { name: "", at: 0 };
    document.addEventListener("click", function (e) {
      try {
        var el = e.target && e.target.closest && e.target.closest("a[href], button");
        if (!el) return;
        var what = "";
        if (el.tagName === "A") {
          var href = el.getAttribute("href") || "";
          if (/^mailto:/i.test(href)) what = "email link";
          else if (/^tel:/i.test(href)) what = "phone link";
          else if (href.charAt(0) === "#") return;
          else {
            var u = new URL(href, loc.href);
            what = u.hostname === loc.hostname ? "link " + clean(u.pathname.replace(/\.html$/, "")) : "out " + clean(u.hostname);
          }
        } else {
          if (el.hasAttribute("aria-pressed") && !el.classList.contains("calm-fab")) return; /* toggles are choices, never counted */
          var ds = el.dataset || {};
          if (ds.act) what = clean(ds.act);
          else if (ds.share) what = "share " + clean(ds.share);
          else if (el.classList.contains("calm-fab")) what = "calm music";
          else if (el.id === "ground-btn" || el.classList.contains("ground-btn")) what = "need a moment";
          else return; /* answer buttons (chips, options, choices) are never counted */
        }
        if (!what) return;
        var name = page + " · " + what, now = Date.now();
        if (name === last.name && now - last.at < 800) return;
        last = { name: name, at: now };
        send("p=" + encodeURIComponent(name) + "&t=" + encodeURIComponent(what) + "&e=true");
      } catch (_) { /* counting is optional */ }
    }, true);
  } catch (e) { /* counting is optional; the page works the same without it */ }
})();
