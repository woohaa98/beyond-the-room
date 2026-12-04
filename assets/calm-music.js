/* Beyond the Room: Calm music for every tool.
   A small music button that opens a choice of calm sounds. Every sound is
   made on this device with Web Audio: no audio files, nothing downloaded,
   nothing stored, nothing sent. Off until the person turns it on.
   Tools can call window.BTRCalm.play(id) / .stop() / .open(), and listen for
   the "btr:calm" event ({ detail: { playing, track } }). */
(function () {
  "use strict";
  if (window.BTRCalm) return;

  var TRACKS = [
    { id: "chords", name: "Gentle chords", icon: "🎹", desc: "Slow, warm chords" },
    { id: "bowls", name: "Singing bowls", icon: "🔔", desc: "Soft, ringing tones" },
    { id: "musicbox", name: "Music box", icon: "🎶", desc: "A slow, light melody" },
    { id: "waves", name: "Soft waves", icon: "🌊", desc: "Quiet surf, far off" },
    { id: "rain", name: "Gentle rain", icon: "🌧️", desc: "Light rain on a window" }
  ];
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- audio engine ---------------- */
  var AC = null, master = null, verb = null, cur = null, track = "chords", vol = 0.6, playing = false;

  function ctx() {
    if (AC) { if (AC.state === "suspended") AC.resume(); return true; }
    var C = window.AudioContext || window.webkitAudioContext; if (!C) return false;
    try {
      try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (_) {}
      AC = new C();
      master = AC.createGain(); master.gain.value = 0.0001;
      var comp = AC.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 3;
      master.connect(comp); comp.connect(AC.destination);
      verb = AC.createConvolver(); verb.buffer = impulse(4); var wet = AC.createGain(); wet.gain.value = 0.5;
      verb.connect(wet); wet.connect(master);
      return true;
    } catch (_) { AC = null; return false; }
  }
  function impulse(secs) {
    var len = AC.sampleRate * secs, b = AC.createBuffer(2, len, AC.sampleRate);
    for (var c = 0; c < 2; c++) { var x = b.getChannelData(c); for (var i = 0; i < len; i++) x[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3); }
    return b;
  }
  function noise(kind, secs) {
    var len = AC.sampleRate * secs, b = AC.createBuffer(2, len, AC.sampleRate), fade = AC.sampleRate * 0.5;
    for (var c = 0; c < 2; c++) {
      var x = b.getChannelData(c), last = 0, b0 = 0, b1 = 0, b2 = 0;
      for (var i = 0; i < len; i++) {
        var w = Math.random() * 2 - 1;
        if (kind === "brown") { last = (last + 0.02 * w) / 1.02; x[i] = last * 3.2; }
        else if (kind === "pink") { b0 = 0.997 * b0 + w * 0.029591; b1 = 0.985 * b1 + w * 0.032534; b2 = 0.95 * b2 + w * 0.048056; x[i] = (b0 + b1 + b2 + w * 0.05) * 0.8; }
        else x[i] = w * 0.5;
      }
      for (var j = 0; j < fade; j++) { var k = j / fade; x[j] = x[j] * k + x[len - fade + j] * (1 - k); }
    }
    var s = AC.createBufferSource(); s.buffer = b; s.loop = true; s.loopEnd = (len - fade) / AC.sampleRate; return s;
  }
  function ramp(p, v, secs, at) { var t = at || AC.currentTime; p.cancelScheduledValues(t); p.setValueAtTime(Math.max(p.value, 0.0001), t); p.exponentialRampToValueAtTime(Math.max(v, 0.0001), t + secs); }
  function tone(out, f, t, opts) {
    var o = AC.createOscillator(), e = AC.createGain(); o.type = opts.type || "sine"; o.frequency.value = f;
    e.gain.setValueAtTime(0.0001, t); e.gain.exponentialRampToValueAtTime(opts.peak, t + opts.attack);
    if (opts.hold) e.gain.setValueAtTime(opts.peak, t + opts.attack + opts.hold);
    e.gain.exponentialRampToValueAtTime(0.0001, t + opts.attack + (opts.hold || 0) + opts.decay);
    o.connect(e); e.connect(out); o.start(t); o.stop(t + opts.attack + (opts.hold || 0) + opts.decay + 0.1);
  }

  /* each track returns { stop() } and plays into its own bus */
  var MAKERS = {
    chords: function (bus) {
      var C = [[130.81, 196.00, 329.63, 493.88], [110.00, 164.81, 261.63, 392.00], [87.31, 130.81, 220.00, 329.63], [98.00, 146.83, 220.00, 293.66]];
      var lp = AC.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 1600; lp.connect(bus); lp.connect(verb);
      var next = AC.currentTime + 0.1, i = 0;
      function tick() { while (next < AC.currentTime + 1.5) { C[i % 4].forEach(function (f, k) { tone(lp, f, next, { peak: k === 0 ? 0.05 : 0.032, attack: 2.4, hold: 5.6, decay: 3 }); tone(lp, f * 1.003, next, { peak: 0.012, attack: 2.4, hold: 5.6, decay: 3 }); }); i++; next += 8; } }
      tick(); var id = setInterval(tick, 400); return { stop: function () { clearInterval(id); } };
    },
    bowls: function (bus) {
      var F = [196.0, 261.63, 293.66, 392.0, 220.0], P = [[1, 1], [2.76, 0.45], [5.4, 0.18], [8.93, 0.07]];
      var out = AC.createGain(); out.gain.value = 2.2; out.connect(bus); out.connect(verb);
      var next = AC.currentTime + 0.2, last = -1;
      function strike(t) {
        var k; do { k = Math.floor(Math.random() * F.length); } while (k === last); last = k;
        P.forEach(function (p) { var f = F[k] * p[0]; tone(out, f - 0.4, t, { peak: 0.05 * p[1], attack: 0.02, decay: 11 / Math.sqrt(p[0]) }); tone(out, f + 0.4, t, { peak: 0.05 * p[1], attack: 0.02, decay: 11 / Math.sqrt(p[0]) }); });
      }
      function tick() { while (next < AC.currentTime + 1.5) { strike(next); next += 6 + Math.random() * 4; } }
      tick(); var id = setInterval(tick, 400); return { stop: function () { clearInterval(id); } };
    },
    musicbox: function (bus) {
      var S = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5], B = [130.81, 110.0, 87.31, 98.0];
      var lp = AC.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 3200; var mg = AC.createGain(); mg.gain.value = 2; lp.connect(mg); mg.connect(bus); mg.connect(verb);
      var next = AC.currentTime + 0.2, pos = 2, n = 0;
      function tick() {
        while (next < AC.currentTime + 1.5) {
          pos = Math.max(0, Math.min(S.length - 1, pos + [-2, -1, -1, 1, 1, 2][Math.floor(Math.random() * 6)]));
          tone(lp, S[pos], next, { type: "triangle", peak: 0.045, attack: 0.01, decay: 2.2 });
          tone(lp, S[pos] * 2, next, { peak: 0.008, attack: 0.01, decay: 1.2 });
          if (n % 8 === 0) tone(lp, B[(n / 8) % 4], next, { peak: 0.035, attack: 0.6, hold: 3, decay: 4 });
          n++; next += [0.9, 1.2, 1.2, 1.6, 2.4][Math.floor(Math.random() * 5)];
        }
      }
      tick(); var id = setInterval(tick, 300); return { stop: function () { clearInterval(id); } };
    },
    waves: function (bus) {
      var src = noise("brown", 6), lp = AC.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 300; lp.Q.value = 0.3;
      var g = AC.createGain(); g.gain.value = 0.05; src.connect(lp); lp.connect(g); g.connect(bus); src.start();
      var next = AC.currentTime + 0.1;
      function tick() { while (next < AC.currentTime + 2) { ramp(g.gain, 0.3, 4, next); ramp(lp.frequency, 650, 4, next); g.gain.exponentialRampToValueAtTime(0.08, next + 10); lp.frequency.exponentialRampToValueAtTime(260, next + 10); next += 10 + Math.random() * 2; } }
      tick(); var id = setInterval(tick, 500); return { stop: function () { clearInterval(id); try { src.stop(AC.currentTime + 3); } catch (_) {} } };
    },
    rain: function (bus) {
      var src = noise("pink", 6), hp = AC.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 500;
      var lp = AC.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 5000;
      var g = AC.createGain(); g.gain.value = 0.22; src.connect(hp); hp.connect(lp); lp.connect(g); g.connect(bus); src.start();
      var drops = AC.createGain(); drops.gain.value = 1; drops.connect(bus);
      var next = AC.currentTime + 0.1;
      function drop(t) {
        var o = AC.createOscillator(), e = AC.createGain(); o.type = "sine"; var f = 1800 + Math.random() * 2600; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 0.6, t + 0.05);
        e.gain.setValueAtTime(0.0001, t); e.gain.exponentialRampToValueAtTime(0.006 + Math.random() * 0.01, t + 0.004); e.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
        o.connect(e); e.connect(drops); o.start(t); o.stop(t + 0.08);
      }
      function tick() { while (next < AC.currentTime + 1) { drop(next); next += 0.05 + Math.random() * 0.25; } }
      tick(); var id = setInterval(tick, 300); return { stop: function () { clearInterval(id); try { src.stop(AC.currentTime + 3); } catch (_) {} } };
    }
  };

  function startTrack(id) {
    var bus = AC.createGain(); bus.gain.value = 0.0001; bus.connect(master);
    var t = MAKERS[id](bus); ramp(bus.gain, 1, 3);
    return { id: id, bus: bus, t: t };
  }
  function endTrack(c, secs) { if (!c) return; ramp(c.bus.gain, 0.0001, secs); c.t.stop(); setTimeout(function () { try { c.bus.disconnect(); } catch (_) {} }, secs * 1000 + 3500); }

  function play(id) {
    if (id && MAKERS[id]) track = id;
    if (!ctx()) { note("Calm music isn't available in this browser."); return false; }
    if (cur && cur.id === track && playing) return true;
    endTrack(cur, 1.5); cur = startTrack(track);
    ramp(master.gain, vol * 0.9, 2);
    playing = true; sync(); emit(); return true;
  }
  function stop(secs) {
    if (!playing) return;
    playing = false; var c = cur; cur = null; endTrack(c, secs || 1.5);
    sync(); emit();
  }
  function emit() { try { document.dispatchEvent(new CustomEvent("btr:calm", { detail: { playing: playing, track: track } })); } catch (_) {} }
  document.addEventListener("visibilitychange", function () { if (!AC) return; if (document.hidden) AC.suspend(); else if (playing) AC.resume(); });

  /* ---------------- UI ---------------- */
  var css = ".calm-fab{position:fixed;right:18px;bottom:22px;z-index:60;display:inline-flex;align-items:center;gap:8px;padding:10px 16px 10px 13px;min-height:46px;border-radius:999px;border:1px solid #E3DCCF;background:#FFFCF6;color:#2C3A4D;font:500 14.5px/1 'DM Sans',-apple-system,sans-serif;box-shadow:0 6px 22px rgba(15,27,45,.12);cursor:pointer}" +
    ".calm-fab:hover{border-color:#C9B48E}.calm-fab[aria-expanded=true]{border-color:#0E7C72}" +
    ".calm-fab .eq{display:inline-flex;gap:2px;align-items:flex-end;height:14px;width:14px}.calm-fab .eq i{width:3px;height:4px;border-radius:1px;background:#0E7C72}" +
    ".calm-fab.on .eq i{animation:calm-eq 1.2s ease-in-out infinite}.calm-fab.on .eq i:nth-child(2){animation-delay:.3s}.calm-fab.on .eq i:nth-child(3){animation-delay:.6s}" +
    "@keyframes calm-eq{0%,100%{height:4px}50%{height:14px}}" +
    ".calm-panel{position:fixed;right:18px;bottom:78px;z-index:61;width:300px;max-width:calc(100vw - 36px);padding:16px 16px 14px;border-radius:16px;background:#FFFCF6;border:1px solid #E3DCCF;box-shadow:0 16px 44px rgba(15,27,45,.18);font-family:'DM Sans',-apple-system,sans-serif;color:#0F1B2D}" +
    ".calm-panel[hidden]{display:none}.calm-panel h2{margin:0 0 2px;font-size:16px;font-weight:600}.calm-panel .sub{margin:0 0 12px;font-size:12.5px;color:#657083}" +
    ".calm-list{display:grid;gap:6px;margin:0 0 12px}.calm-list button{appearance:none;display:flex;align-items:center;gap:10px;width:100%;text-align:left;padding:9px 12px;border-radius:10px;border:1px solid #E6E1D8;background:#fff;font:inherit;color:inherit;cursor:pointer}" +
    ".calm-list button:hover{border-color:#C9B48E}.calm-list button[aria-pressed=true]{border-color:#0E7C72;background:#EEF6F4;box-shadow:inset 0 0 0 1px #0E7C72}" +
    ".calm-list .ic{font-size:18px;width:24px;text-align:center}.calm-list b{display:block;font-size:14.5px;font-weight:600}.calm-list small{display:block;font-size:12.5px;color:#657083}" +
    ".calm-row{display:flex;align-items:center;gap:10px}.calm-row label{font-size:13px;color:#657083}.calm-row input{flex:1;accent-color:#0E7C72}" +
    ".calm-row .off{white-space:nowrap;appearance:none;font:inherit;font-size:13.5px;padding:7px 12px;border-radius:8px;border:1px solid #E6E1D8;background:#fff;cursor:pointer;color:#0F1B2D}" +
    ".calm-note{margin:8px 0 0;font-size:12.5px;color:#8E2F2F}.calm-note:empty{display:none}" +
    "@media (max-width:760px){.calm-fab{right:12px;bottom:calc(96px + env(safe-area-inset-bottom));padding:10px 13px}.calm-fab .lbl{display:none}.calm-panel{right:12px;bottom:calc(150px + env(safe-area-inset-bottom))}}" +
    ".m-bar.has-calm{grid-template-columns:auto 1fr auto auto!important}.m-bar .calm-fab.in-bar[aria-expanded=true]{background:#EEF6F4;color:#0F1B2D;border-color:#0E7C72}.calm-fab.in-bar:not(.on) .eq{display:none}.calm-fab.in-bar:not(.on)::before{content:\"🎵\";font-size:16px}.calm-fab.in-bar{position:static;box-shadow:none;padding:0 11px;min-height:34px;height:34px;border-color:#DFE3E9}" +
    "@media (max-width:760px){.calm-panel.from-bar{top:62px;bottom:auto}}" +
    "@media print{.calm-fab,.calm-panel{display:none!important}}" +
    (reduce ? ".calm-fab.on .eq i{animation:none;height:10px}" : "");

  var fab, panel;
  function build() {
    if (fab) return;
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    fab = document.createElement("button"); fab.type = "button"; fab.className = "calm-fab"; fab.setAttribute("aria-expanded", "false"); fab.setAttribute("aria-controls", "calm-panel");
    fab.innerHTML = '<span class="eq" aria-hidden="true"><i></i><i></i><i></i></span><span class="lbl">Calm music</span>';
    fab.setAttribute("aria-label", "Calm music");
    panel = document.createElement("div"); panel.className = "calm-panel"; panel.id = "calm-panel"; panel.hidden = true; panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "Calm music");
    panel.innerHTML = '<h2>Calm music</h2><p class="sub">Play something soft while you reflect. Made on your device; nothing is sent.</p>' +
      '<div class="calm-list" role="group" aria-label="Choose a sound">' + TRACKS.map(function (t) { return '<button type="button" data-calm="' + t.id + '" aria-pressed="false"><span class="ic" aria-hidden="true">' + t.icon + '</span><span><b>' + t.name + '</b><small>' + t.desc + '</small></span></button>'; }).join("") + '</div>' +
      '<div class="calm-row"><label for="calm-vol">Volume</label><input type="range" id="calm-vol" min="0.1" max="1" step="0.05" value="' + vol + '"><button type="button" class="off" data-calm-off>Turn off</button></div><p class="calm-note" id="calm-note" role="status"></p>';
    document.body.appendChild(panel);
    /* on phones, sit in the top bar (next to About) so it never covers the tool's content */
    var bar = document.querySelector(".m-bar"), narrow = window.matchMedia && window.matchMedia("(max-width: 760px)").matches;
    if (bar && narrow) { fab.classList.add("in-bar"); panel.classList.add("from-bar"); bar.classList.add("has-calm"); bar.insertBefore(fab, bar.querySelector("button")); }
    else document.body.appendChild(fab);
    fab.addEventListener("click", function () { panel.hidden ? open() : close(); });
    panel.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.hasAttribute("data-calm-off")) { stop(); return; }
      var id = b.getAttribute("data-calm"); if (!id) return;
      if (playing && track === id) stop(); else play(id);
    });
    panel.querySelector("#calm-vol").addEventListener("input", function (e) { vol = +e.target.value; if (AC && playing) ramp(master.gain, vol * 0.9, 0.3); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) { close(); fab.focus(); } });
    document.addEventListener("click", function (e) { if (Date.now() - openedAt < 300) return; if (!panel.hidden && !panel.contains(e.target) && !fab.contains(e.target)) close(); });
    sync();
  }
  var openedAt = 0;
  function open() { build(); openedAt = Date.now(); panel.hidden = false; fab.setAttribute("aria-expanded", "true"); var b = panel.querySelector('[aria-pressed="true"]') || panel.querySelector("[data-calm]"); if (b) b.focus(); }
  function close() { if (!panel) return; panel.hidden = true; fab.setAttribute("aria-expanded", "false"); }
  function note(t) { var n = panel && panel.querySelector("#calm-note"); if (n) n.textContent = t; }
  function sync() {
    if (!fab) return;
    fab.classList.toggle("on", playing);
    fab.querySelector(".lbl").textContent = playing ? (TRACKS.filter(function (t) { return t.id === track; })[0] || {}).name : "Calm music";
    panel.querySelectorAll("[data-calm]").forEach(function (b) { b.setAttribute("aria-pressed", String(playing && b.getAttribute("data-calm") === track)); });
  }

  window.BTRCalm = { play: function (id) { build(); return play(id); }, stop: stop, open: open, isPlaying: function () { return playing; }, track: function () { return track; }, tracks: TRACKS };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build); else build();
})();
