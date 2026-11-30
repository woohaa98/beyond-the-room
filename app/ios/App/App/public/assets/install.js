/* Beyond the Room: lets the site be added to a home screen and opened offline.
   Registers the offline copy (sw.js) and shows install help. Nothing is tracked or sent anywhere. */
(function () {
  try {
    var secure = location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1";
    var inApp = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
    if ("serviceWorker" in navigator && secure && !inApp) navigator.serviceWorker.register("/sw.js").catch(function () {});
  } catch (e) {}
  var deferred = null;
  var standalone = false;
  try { standalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true; } catch (e) {}
  var ua = navigator.userAgent || "";
  var ios = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var android = /android/i.test(ua);
  function boxes() { return document.querySelectorAll("[data-install-box]"); }
  function setup() {
    boxes().forEach(function (b) {
      if (standalone) { b.hidden = true; return; }
      b.setAttribute("data-platform", ios ? "ios" : android ? "android" : "desktop");
    });
  }
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault(); deferred = e;
    document.querySelectorAll("[data-install]").forEach(function (b) { b.hidden = false; });
  });
  window.addEventListener("appinstalled", function () { boxes().forEach(function (b) { b.hidden = true; }); });
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-install]");
    if (!b || !deferred) return;
    deferred.prompt();
    deferred.userChoice.then(function () { deferred = null; b.hidden = true; }, function () {});
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", setup); else setup();
})();
