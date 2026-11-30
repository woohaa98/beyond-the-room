/* Beyond the Room app bridge.
   On the website this file only adds two optional helpers for breathing tools:
   a read-aloud voice guide and gentle vibration (where the device supports it).
   Inside the Beyond the Room phone app (Capacitor), it also swaps web-only actions for native ones:
     - Print or Save as PDF  -> the phone's print sheet
     - Download a card       -> save to Photos (or the share sheet)
     - Calendar reminder file -> real reminders on the phone (local notifications)
     - Share                 -> the phone's share sheet
     - Therapist links       -> open the right tool inside the app
   Everything happens on the device. Nothing is tracked, stored remotely, or sent anywhere. */
(function () {
  "use strict";
  var W = window;
  var Cap = W.Capacitor;
  var native = !!(Cap && typeof Cap.isNativePlatform === "function" && Cap.isNativePlatform());
  var P = function (name) { return native && Cap.Plugins ? Cap.Plugins[name] : null; };

  /* ---------- preferences for this visit only (not saved) ---------- */
  var prefs = { voice: false, vibe: false };
  try { var raw = sessionStorage.getItem("btr-cues"); if (raw) prefs = Object.assign(prefs, JSON.parse(raw)); } catch (e) {}
  function savePrefs() { try { sessionStorage.setItem("btr-cues", JSON.stringify(prefs)); } catch (e) {} }

  /* ---------- vibration ---------- */
  var canVibe = native ? !!P("Haptics") : typeof navigator.vibrate === "function";
  function vibe(kind) {
    if (!prefs.vibe) return;
    try {
      var H = P("Haptics");
      if (H) {
        if (kind === "in") { H.impact({ style: "MEDIUM" }); setTimeout(function () { H.impact({ style: "LIGHT" }); }, 350); }
        else { H.impact({ style: "LIGHT" }); }
        return;
      }
      if (navigator.vibrate) navigator.vibrate(kind === "in" ? [30, 120, 30] : [60]);
    } catch (e) {}
  }

  /* ---------- read aloud (the device's own voice; works offline) ---------- */
  /* Only voices that run on the device are used, so the spoken words never leave the phone or computer. */
  var synth = W.speechSynthesis;
  var voice = null;
  function pickVoice() {
    if (!synth || !synth.getVoices) return;
    var vs = synth.getVoices().filter(function (v) { return v.localService && /^en/i.test(v.lang); });
    var pref = ["Samantha", "Ava", "Allison", "Karen", "Moira", "Serena", "Aria", "Jenny", "Zira"];
    voice = null;
    for (var i = 0; i < pref.length && !voice; i++) voice = vs.filter(function (v) { return v.name.indexOf(pref[i]) > -1; })[0] || null;
    if (!voice) voice = vs[0] || null;
  }
  if (synth) { pickVoice(); if (synth.addEventListener) synth.addEventListener("voiceschanged", function () { pickVoice(); mountControls(); }); }
  function hasVoice() { return !!voice || !!P("TextToSpeech"); }
  function speak(text, force) {
    if (!prefs.voice && !force) return;
    try {
      if (synth && W.SpeechSynthesisUtterance && voice) {
        synth.cancel();
        var u = new SpeechSynthesisUtterance(text);
        try { u.voice = voice; } catch (e) {} u.lang = voice.lang;
        u.rate = 0.82; u.pitch = 0.95; u.volume = 0.95;
        synth.speak(u); return;
      }
      var T = P("TextToSpeech"); if (T) T.speak({ text: text, rate: 0.85, pitch: 0.95, lang: "en-US" });
    } catch (e) {}
  }
  function stopVoice() { try { if (synth) synth.cancel(); var T = P("TextToSpeech"); if (T) T.stop(); } catch (e) {} }

  /* ---------- breathing cues: tools call BTR.breath("in" | "out", optional words) ---------- */
  var lastPhase = "", lastAt = 0;
  function breath(phase, words) {
    var now = Date.now();
    if (phase === lastPhase && now - lastAt < 1500) return;
    lastPhase = phase; lastAt = now;
    vibe(phase);
    speak(words || (phase === "in" ? "Breathe in" : "And out, slowly"));
  }

  /* ---------- the Voice guide / Vibration switches, shown next to [data-breath-cues] ---------- */
  function cueControls(host) {
    if (!host) return;
    var existing = host.querySelector(".btr-cues");
    if (existing) { if (existing.querySelector('[data-cue="voice"]') || !hasVoice() || host.getAttribute("data-breath-cues") === "vibe") return; existing.remove(); }
    var only = host.getAttribute("data-breath-cues");
    var showVoice = hasVoice() && only !== "vibe", showVibe = canVibe && only !== "voice";
    if (!showVoice && !showVibe) return;
    var box = document.createElement("div");
    box.className = "btr-cues";
    box.setAttribute("role", "group"); box.setAttribute("aria-label", "Breathing guide options");
    var html = "";
    if (showVoice) html += '<button type="button" data-cue="voice" aria-pressed="' + prefs.voice + '">' + ico.voice + "<span>Voice guide</span></button>";
    if (showVibe) html += '<button type="button" data-cue="vibe" aria-pressed="' + prefs.vibe + '">' + ico.vibe + "<span>Vibration</span></button>";
    box.innerHTML = html;
    box.addEventListener("click", function (e) {
      var b = e.target.closest("[data-cue]"); if (!b) return;
      var k = b.getAttribute("data-cue"); prefs[k] = !prefs[k]; savePrefs();
      document.querySelectorAll('.btr-cues [data-cue="' + k + '"]').forEach(function (x) { x.setAttribute("aria-pressed", prefs[k]); });
      if (k === "voice" && !prefs.voice) stopVoice();
      if (k === "voice" && prefs.voice) speak("Voice guide on.");
      if (k === "vibe" && prefs.vibe) vibe("in");
    });
    host.appendChild(box);
  }
  var ico = {
    voice: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 8v4h3l4 3V5L6 8H3z"/><path d="M13 7.5a3.5 3.5 0 0 1 0 5M15 5a7 7 0 0 1 0 10"/></svg>',
    vibe: '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="6.5" y="3" width="7" height="14" rx="1.6"/><path d="M3.5 7v6M16.5 7v6M1.5 8.5v3M18.5 8.5v3"/></svg>'
  };
  function mountControls() { document.querySelectorAll("[data-breath-cues]").forEach(cueControls); }
  var mo = W.MutationObserver ? new MutationObserver(function () { mountControls(); }) : null;

  /* ---------- small on-screen confirmation ---------- */
  function toast(msg) {
    var t = document.createElement("div"); t.className = "btr-toast"; t.setAttribute("role", "status"); t.textContent = msg;
    document.body.appendChild(t); setTimeout(function () { t.classList.add("out"); }, 3200); setTimeout(function () { t.remove(); }, 3800);
  }

  W.BTR = W.BTR || {};
  W.BTR.native = native;
  W.BTR.breath = breath;
  W.BTR.speak = speak;
  W.BTR.vibe = vibe;
  W.BTR.prefs = prefs;
  W.BTR.toast = toast;

  function ready(fn) { if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn); else fn(); }
  ready(function () {
    if (native) document.documentElement.classList.add("btr-app");
    mountControls();
    if (mo) mo.observe(document.body, { childList: true, subtree: true });
  });
  W.addEventListener("pagehide", stopVoice);

  if (!native) return;

  /* ================= inside the app only ================= */
  var blobs = {};
  var origCreate = URL.createObjectURL.bind(URL);
  URL.createObjectURL = function (obj) { var u = origCreate(obj); if (obj instanceof Blob) blobs[u] = obj; return u; };

  function toBase64(blob) {
    return new Promise(function (res, rej) { var r = new FileReader(); r.onload = function () { res(String(r.result)); }; r.onerror = rej; r.readAsDataURL(blob); });
  }
  function writeCache(name, dataUrl) {
    var FS = P("Filesystem"); if (!FS) return Promise.reject(new Error("no filesystem"));
    return FS.writeFile({ path: name, data: dataUrl.split(",")[1], directory: "CACHE" }).then(function (r) { return r.uri; });
  }
  function shareFiles(files, text, title) {
    var S = P("Share"); if (!S) return Promise.reject(new Error("no share"));
    return Promise.all(files.map(function (f, i) { return toBase64(f).then(function (d) { return writeCache(f.name || "beyond-the-room-" + i, d); }); }))
      .then(function (uris) { return S.share({ title: title || "", text: text || "", files: uris }); });
  }

  /* print -> the phone's print sheet (also offers Save to Files as PDF) */
  var origPrint = W.print ? W.print.bind(W) : null;
  W.print = function () {
    var PR = P("Printer");
    if (PR && PR.printWebView) { PR.printWebView({ name: document.title }).catch(function () {}); return; }
    if (origPrint) origPrint();
  };

  /* share -> the phone's share sheet */
  if (P("Share")) {
    navigator.canShare = function () { return true; };
    navigator.share = function (data) {
      data = data || {};
      if (data.files && data.files.length) return shareFiles(Array.prototype.slice.call(data.files), data.text, data.title);
      return P("Share").share({ title: data.title || "", text: data.text || "", url: data.url || undefined });
    };
  }

  /* downloads: cards -> Photos, calendar files -> reminders, anything else -> share sheet */
  function handleDownload(a) {
    var href = a.getAttribute("href") || "", name = a.getAttribute("download") || "beyond-the-room";
    var blob = blobs[href];
    var get = blob ? Promise.resolve(blob) : (/^data:/.test(href) ? Promise.resolve(dataUrlToBlob(href)) : null);
    if (!get) return false;
    get.then(function (b) {
      if (/\.ics$/i.test(name) || /calendar/i.test(b.type)) return b.text().then(icsToReminders);
      if (/^image\//.test(b.type)) return savePhoto(b, name);
      var f = new File([b], name, { type: b.type }); return shareFiles([f]);
    }).catch(function () { toast("Couldn't save that on this phone."); });
    return true;
  }
  function dataUrlToBlob(u) {
    var parts = u.split(","), mime = (parts[0].match(/data:([^;]+)/) || [])[1] || "application/octet-stream";
    var bin = atob(parts[1]), arr = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return new Blob([arr], { type: mime });
  }
  function savePhoto(blob, name) {
    var M = P("Media");
    return toBase64(blob).then(function (d) {
      if (M && M.savePhoto) return M.savePhoto({ path: d, fileName: name.replace(/\.png$/i, "") }).then(function () { toast("Saved to your Photos."); });
      return shareFiles([new File([blob], name, { type: blob.type })]);
    });
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[download]");
    if (a && handleDownload(a)) e.preventDefault();
  }, true);
  var origClick = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () {
    if (this.hasAttribute("download") && handleDownload(this)) return;
    return origClick.call(this);
  };

  /* calendar file -> phone reminders (the .ics stays the website's way to do this) */
  function icsToReminders(text) {
    var LN = P("LocalNotifications"); if (!LN) return;
    var lines = text.replace(/\r\n[ \t]/g, "").split(/\r?\n/), get = function (k) { var l = lines.filter(function (x) { return x.indexOf(k + ":") === 0 || x.indexOf(k + ";") === 0; })[0]; return l ? l.slice(l.indexOf(":") + 1) : ""; };
    var unesc = function (s) { return s.replace(/\\n/g, "\n").replace(/\\([,;\\])/g, "$1"); };
    var start = get("DTSTART"), m = start.match(/(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})/);
    if (!m) return;
    var first = new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], 0);
    if (/Z$/.test(start)) first = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], 0));
    var trig = (lines.filter(function (x) { return x.indexOf("TRIGGER:") === 0; })[0] || "").match(/(-?)PT(\d+)M/);
    if (trig) first = new Date(first.getTime() + (trig[1] ? -1 : 1) * (+trig[2]) * 60000);
    var rr = get("RRULE"), count = 1, daily = /FREQ=DAILY/.test(rr);
    var c = rr.match(/COUNT=(\d+)/); if (daily) count = Math.min(c ? +c[1] : 14, 30);
    var title = unesc(get("SUMMARY")) || "Beyond the Room";
    var body = unesc(get("DESCRIPTION")).split("\n")[0] || "A gentle reminder from Beyond the Room.";
    var base = Math.floor(Date.now() / 1000) % 100000 * 100, now = Date.now(), list = [];
    for (var i = 0; i < count; i++) {
      var at = new Date(first.getTime() + i * 864e5);
      if (at.getTime() > now) list.push({ id: base + i, title: title, body: body, schedule: { at: at, allowWhileIdle: true } });
    }
    if (!list.length) { toast("That time has already passed today."); return; }
    return LN.requestPermissions().then(function (p) {
      if (p && p.display && p.display !== "granted") { toast("Reminders are off. You can turn them on in Settings."); return; }
      return LN.schedule({ notifications: list }).then(function () {
        var t = first.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
        toast(list.length > 1 ? "Reminder set: daily at " + t + " for " + list.length + " days." : "Reminder set for " + first.toLocaleString([], { weekday: "short", hour: "numeric", minute: "2-digit" }) + ".");
      });
    });
  }

  /* therapist links (https://beyondtheroomtherapy.com/tools/...?from=Name) open inside the app */
  var AppP = P("App");
  if (AppP && AppP.addListener) {
    AppP.addListener("appUrlOpen", function (ev) {
      try {
        var u = new URL(ev.url);
        if (/beyondtheroomtherapy\.com$/.test(u.hostname)) location.href = u.pathname + u.search + u.hash;
      } catch (e) {}
    });
  }
})();
