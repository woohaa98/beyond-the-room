/* Beyond the Room visit counter.
   Counts anonymous page visits with GoatCounter (beyondtheroom.goatcounter.com), so we can see
   which pages and tools people open and how they found the site. It never sends what you type,
   uses no cookies and stores nothing on your device.

   What is sent: the page path only (for example /tools/worry-time.html), the page title, and the
   name of the website you came from (for example google.com), never the full address. Addresses
   can hold a therapist's name or email (?from=...&reply=...), so the part after "?" or "#" is
   never sent. Skipped when the browser asks not to be tracked, and when testing locally. */
(function () {
  try {
    var loc = window.location;
    if (loc.protocol !== "https:" || !/(^|\.)beyondtheroomtherapy\.com$/.test(loc.hostname)) return;
    if (navigator.doNotTrack === "1" || window.doNotTrack === "1" || navigator.globalPrivacyControl === true) return;

    var path = loc.pathname || "/";
    var ref = "";
    if (document.referrer) {
      var r = new URL(document.referrer);
      if (r.hostname !== loc.hostname) ref = r.hostname;
    }

    var q = "p=" + encodeURIComponent(path) +
      "&t=" + encodeURIComponent(document.title || "") +
      "&r=" + encodeURIComponent(ref) +
      "&rnd=" + Math.random().toString(36).slice(2);

    var img = new Image();
    img.referrerPolicy = "no-referrer";
    img.src = "https://beyondtheroom.goatcounter.com/count?" + q;
  } catch (e) { /* counting is optional; the page works the same without it */ }
})();
