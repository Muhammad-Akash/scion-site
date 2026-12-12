// Scion site — the only script. Theme switch, mobile menu, year. No dependencies.

(function () {
  "use strict";

  var ROOT = document.documentElement;
  var STORAGE_KEY = "scion_site_theme";

  function readStored() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function store(mode) {
    try {
      localStorage.setItem(STORAGE_KEY, mode);
    } catch (e) {
      // Private mode: the switch still works for this page view.
    }
  }

  function preferred() {
    var stored = readStored();
    if (stored === "dark" || stored === "light") return stored;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";
  }

  function apply(mode) {
    ROOT.setAttribute("data-theme", mode);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", mode === "light" ? "#f8f8f6" : "#0d0d0d");
    var toggle = document.getElementById("themeToggle");
    if (toggle) toggle.setAttribute("aria-pressed", mode === "light" ? "true" : "false");
  }

  apply(preferred());

  var toggle = document.getElementById("themeToggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = ROOT.getAttribute("data-theme") === "light" ? "dark" : "light";
      apply(next);
      store(next);
    });
  }

  // Follow the system only while the visitor has not picked a side.
  if (window.matchMedia) {
    var mq = window.matchMedia("(prefers-color-scheme: light)");
    var onChange = function (e) {
      if (!readStored()) apply(e.matches ? "light" : "dark");
    };
    if (mq.addEventListener) mq.addEventListener("change", onChange);
    else if (mq.addListener) mq.addListener(onChange);
  }

  // Mobile menu
  var menuBtn = document.getElementById("menuBtn");
  var nav = document.getElementById("nav");

  function closeMenu() {
    if (!nav || !menuBtn) return;
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  }

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target && e.target.tagName === "A") closeMenu();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 720) closeMenu();
    });
  }

  // Only one FAQ answer open at a time, so the section never turns into a wall.
  var faq = document.querySelector(".faq");
  if (faq) {
    var items = faq.querySelectorAll("details");
    Array.prototype.forEach.call(items, function (item) {
      item.addEventListener("toggle", function () {
        if (!item.open) return;
        Array.prototype.forEach.call(items, function (other) {
          if (other !== item) other.open = false;
        });
      });
    });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Honest download size, when the file is served from the same origin.
  var apk = document.getElementById("apkLink");
  var note = document.getElementById("apkNote");
  if (apk && note && window.fetch) {
    fetch(apk.getAttribute("href"), { method: "HEAD" })
      .then(function (res) {
        if (!res.ok) return;
        var len = Number(res.headers.get("content-length") || 0);
        if (len > 0) note.textContent = "~" + Math.round(len / (1024 * 1024)) + " MB · Android 7+";
      })
      .catch(function () {
        // The static fallback text stays if HEAD is not allowed.
      });
  }
})();
