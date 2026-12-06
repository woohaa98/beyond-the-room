/* Beyond the Room: builds the compact phone layout for a tool page (see mobile-shell.css).
   Moves the long intro behind an "About" button and keeps a short privacy line in view.
   Nothing is stored or sent anywhere. */
(function () {
  function init() {
    var main = document.querySelector("main"), header = main && main.querySelector(":scope > header");
    if (!main || !header || document.querySelector(".m-bar")) return;
    var h1 = header.querySelector("h1");
    var hc = h1 ? h1.cloneNode(true) : null; if (hc) hc.querySelectorAll(".h1-sub").forEach(function (x) { x.remove(); });
    var title = hc ? hc.textContent.trim() : document.title.split("·")[0].trim();
    var priv = header.querySelector(".privacy-line");
    var saves = /saves on this device|saves only|progress saves/i.test((priv && priv.textContent) || document.body.textContent.slice(0, 4000));

    var bar = document.createElement("div");
    bar.className = "m-bar";
    bar.innerHTML = '<a href="./" aria-label="All tools">← Tools</a><span class="m-title"></span><button type="button" aria-expanded="false" aria-controls="m-about">About</button>';
    bar.querySelector(".m-title").textContent = title;

    var about = document.createElement("div");
    about.className = "m-about"; about.id = "m-about";
    header.querySelectorAll("p").forEach(function (p) {
      if (p.classList.contains("eyebrow") || p.classList.contains("privacy-line")) return;
      about.appendChild(p.cloneNode(true));
    });

    var line = document.createElement("p");
    line.className = "m-private";
    line.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="1.5"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/></svg><span></span>';
    line.querySelector("span").textContent = saves ? "Saves only on this device. Nothing is sent anywhere." : "Nothing you write is saved, tracked, or sent anywhere.";

    main.insertBefore(line, header.nextSibling);
    main.insertBefore(about, main.firstChild);
    main.insertBefore(bar, main.firstChild);

    var btn = bar.querySelector("button");
    btn.addEventListener("click", function () {
      var open = about.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open ? "Close" : "About";
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
