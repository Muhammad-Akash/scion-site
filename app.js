// Scion site — theme switch, interactive real-screenshot showcase, scroll reveal, mobile menu.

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
      // Private mode: switch still works for this page view.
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
    if (meta) meta.setAttribute("content", mode === "light" ? "#f8f8f6" : "#09090b");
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

  // Interactive real-app demonstration tabs
  var DEMOS = {
    chat: {
      img: "./assets/demo-chat-light.png",
      screenTheme: "light",
      alt: "Scion Android app showing live build progress checklist for Aurelia Studio",
      badge: "Live on Android",
      title: "Watch every step assemble in real time",
      desc: "Describe what you want in plain English or Bangla. Scion acknowledges your exact task, tracks each milestone with a live checklist, and lights up Ready when your preview is live.",
      prompt: "“make a simple html css landing page.”",
      points: [
        "Task-aware progress card tailored to every edit",
        "One-tap Preview, Copy, and Version History snapshots",
        "Voice dictation in English & বাংলা with live waveform",
      ],
    },
    website: {
      img: "./assets/demo-preview-aurelia.png",
      screenTheme: "light",
      alt: "Aurelia Studio editorial landing page built by Scion",
      badge: "Generated Website · HTML · CSS · JS",
      title: "Editorial landing pages with real photography",
      desc: "Not generic boilerplate. Scion pairs curated typography, warm color palettes, real photography, and responsive mobile-first layouts in a single self-contained build.",
      prompt: "“Aurelia Studio — editorial single-page design studio landing page”",
      points: [
        "Curated Google Fonts & custom CSS variable palettes",
        "Real topical photography — zero broken placeholders",
        "Clean responsive HTML/CSS/JS ready to deploy anywhere",
      ],
    },
    photoapp: {
      img: "./assets/demo-app-lumen.png",
      screenTheme: "dark",
      alt: "Lumen Photo Studio mobile app built with Scion",
      badge: "Generated Mobile App · React Native",
      title: "Interactive React Native apps right on your phone",
      desc: "Switch the hero pill to Mobile app and Scion writes real React Native screens with working bottom tabs, live photo pickers, filters, and touch-friendly controls.",
      prompt: "“Build a dark-mode photo editor app with filters and adjustments”",
      points: [
        "Real Expo React Native components & StyleSheet",
        "Multi-tab navigation with working state & local persistence",
        "Exports with full Expo scaffold (package.json, app.json, App.tsx)",
      ],
    },
    focusapp: {
      img: "./assets/demo-app-pomodoro.png",
      screenTheme: "dark",
      alt: "Focus Pomodoro Study Studio mobile app built with Scion",
      badge: "Generated Mobile App · React Native",
      title: "Complete tools with timers, charts & task lists",
      desc: "From study timers and habit trackers to split-bill calculators and Islamic prayer companions — Scion ships polished dark-mode apps you can test immediately.",
      prompt: "“Build a Pomodoro focus timer app with session stats and task list”",
      points: [
        "Interactive countdown ring, break modes & session counters",
        "Task manager with persistent localStorage state",
        "Preview inside a real phone frame or share via public link",
      ],
    },
    controls: {
      img: "./assets/demo-menu-light.png",
      screenTheme: "light",
      alt: "Scion workspace drawer with Bangla/English and Dark/Light switchers",
      badge: "Workspace & Bilingual UI",
      title: "Built for English & বাংলা from day one",
      desc: "Switch interface and build language between EN and বাংলা in one tap, toggle Dark or Light appearance, browse all your projects, inspect source files, or restore any version.",
      prompt: "Workspace Drawer · Projects · Files · Version History · Share",
      points: [
        "Instant EN / বাংলা language switch for UI, voice & builds",
        "Dark & Light appearance modes matching your phone",
        "One-tap Version History, Code Inspector & custom share slugs",
      ],
    },
  };

  var tabs = document.querySelectorAll(".demo-tab");
  var demoFrame = document.getElementById("demoFrame");
  var demoImg = document.getElementById("demoImg");
  var demoBadge = document.getElementById("demoBadge");
  var demoTitle = document.getElementById("demoTitle");
  var demoDesc = document.getElementById("demoDesc");
  var demoPrompt = document.getElementById("demoPrompt");
  var demoPoints = document.getElementById("demoPoints");

  function selectDemo(key) {
    var d = DEMOS[key];
    if (!d) return;
    Array.prototype.forEach.call(tabs, function (t) {
      var active = t.getAttribute("data-demo") === key;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", active ? "true" : "false");
    });
    if (demoFrame) {
      demoFrame.classList.toggle("dark-screen", d.screenTheme === "dark");
      demoFrame.classList.toggle("light-screen", d.screenTheme !== "dark");
    }
    if (demoImg) {
      demoImg.style.opacity = "0.25";
      setTimeout(function () {
        demoImg.src = d.img;
        demoImg.alt = d.alt;
        demoImg.style.opacity = "1";
      }, 110);
    }
    if (demoBadge) demoBadge.textContent = d.badge;
    if (demoTitle) demoTitle.textContent = d.title;
    if (demoDesc) demoDesc.textContent = d.desc;
    if (demoPrompt) demoPrompt.textContent = d.prompt;
    if (demoPoints) {
      demoPoints.innerHTML = d.points
        .map(function (p) {
          return "<li>" + p + "</li>";
        })
        .join("");
    }
  }

  Array.prototype.forEach.call(tabs, function (tab) {
    tab.addEventListener("click", function () {
      selectDemo(tab.getAttribute("data-demo"));
    });
  });

  // Clicking any gallery card jumps the showcase stage to that screen
  var shotCards = document.querySelectorAll(".shot-card[data-jump]");
  Array.prototype.forEach.call(shotCards, function (card) {
    card.addEventListener("click", function () {
      var key = card.getAttribute("data-jump");
      selectDemo(key);
      var stage = document.querySelector(".demo-stage");
      if (stage) stage.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  });

  // Scroll reveal
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -4% 0px" },
    );
    Array.prototype.forEach.call(reveals, function (el) {
      io.observe(el);
    });
  } else {
    Array.prototype.forEach.call(reveals, function (el) {
      el.classList.add("is-visible");
    });
  }

  // Only one FAQ answer open at a time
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

  // Honest download size from HEAD when served over HTTP(S)
  var apk = document.getElementById("apkLink");
  var note = document.getElementById("apkNote");
  if (apk && note && window.fetch && location.protocol.indexOf("http") === 0) {
    fetch(apk.getAttribute("href"), { method: "HEAD" })
      .then(function (res) {
        if (!res.ok) return;
        var len = Number(res.headers.get("content-length") || 0);
        if (len > 0) {
          note.textContent = "~" + Math.round(len / (1024 * 1024)) + " MB · Android 7+ (arm64-v8a & armeabi-v7a)";
        }
      })
      .catch(function () {});
  }
})();
