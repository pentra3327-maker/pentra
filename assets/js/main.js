/* =====================================================================
   PENTRA — interactions (static port of App.tsx behaviour)
   ===================================================================== */
(function () {
  "use strict";

  var TICKER_ITEMS = [
    "ADAPTIVE DEFENSE", "MACHINE SPEED RESPONSE", "ZERO DWELL TIME",
    "BUILT IN JORDAN", "SERVING MENA", "ADIS LEARNS", "ADIS DETECTS", "ADIS DEFENDS",
    "BEHAVIORAL INTELLIGENCE", "AUTONOMOUS RESPONSE", "MENA-FIRST SECURITY"
  ];

  document.addEventListener("DOMContentLoaded", function () {
    initYear();
    initTicker();
    initMobileNav();
    initNavbarScroll();
    initReveal();
    initFlipCards();
  });

  /* ----- Footer year ----- */
  function initYear() {
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  }

  /* ----- Ticker (duplicated for seamless loop) ----- */
  function initTicker() {
    var track = document.querySelector("[data-ticker]");
    if (!track) return;
    var items = TICKER_ITEMS.concat(TICKER_ITEMS);
    var html = "";
    items.forEach(function (item) {
      html += '<span><span class="px-8">' + item + '</span><span class="text-[#7C3AED]">/</span></span>';
    });
    track.innerHTML = html;
  }

  /* ----- Mobile navigation ----- */
  function initMobileNav() {
    var toggle = document.querySelector("[data-nav-toggle]");
    var menu = document.querySelector("[data-mobile-menu]");
    if (!toggle || !menu) return;
    var iconMenu = toggle.querySelector("[data-icon-menu]");
    var iconClose = toggle.querySelector("[data-icon-close]");

    function setOpen(open) {
      menu.classList.toggle("hidden", !open);
      toggle.setAttribute("aria-expanded", String(open));
      if (iconMenu) iconMenu.classList.toggle("hidden", open);
      if (iconClose) iconClose.classList.toggle("hidden", !open);
    }

    toggle.addEventListener("click", function () {
      setOpen(menu.classList.contains("hidden"));
    });
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setOpen(false); });
    });
  }

  /* ----- Navbar scroll state (scrollY > 80, like the original) ----- */
  function initNavbarScroll() {
    var nav = document.querySelector("[data-navbar]");
    if (!nav) return;
    var scrolledClasses = ["bg-[#06090f]/96", "backdrop-blur-md", "border-b", "border-[#1a2640]"];
    function onScroll() {
      var scrolled = window.scrollY > 80;
      nav.classList.toggle("bg-transparent", !scrolled);
      scrolledClasses.forEach(function (c) { nav.classList.toggle(c, scrolled); });
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ----- Scroll reveal + counters ----- */
  function initReveal() {
    var targets = document.querySelectorAll(".reveal, .reveal-stagger");

    if (!("IntersectionObserver" in window)) {
      targets.forEach(function (t) { t.classList.add("in-view"); });
      document.querySelectorAll("[data-count]").forEach(animateCounter);
      return;
    }

    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.07 });
    targets.forEach(function (t) { revealObs.observe(t); });

    var countObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        countObs.unobserve(entry.target);
      });
    }, { threshold: 0.5 });
    document.querySelectorAll("[data-count]").forEach(function (el) { countObs.observe(el); });

    // Reveal anything already in view on load (above-the-fold safety net)
    function revealInView() {
      var vh = window.innerHeight || document.documentElement.clientHeight;
      targets.forEach(function (t) {
        if (t.classList.contains("in-view")) return;
        if (t.getBoundingClientRect().top < vh * 0.93) {
          t.classList.add("in-view");
          revealObs.unobserve(t);
        }
      });
      document.querySelectorAll("[data-count]").forEach(function (el) {
        if (el.dataset.counted) return;
        if (el.getBoundingClientRect().top < vh * 0.93) animateCounter(el);
      });
    }
    revealInView();
    window.addEventListener("load", revealInView);
  }

  function animateCounter(el) {
    if (el.dataset.counted) return;
    el.dataset.counted = "true";

    var end = parseFloat(el.getAttribute("data-count") || "0");
    var suffix = el.getAttribute("data-suffix") || "";
    var isFloat = !Number.isInteger(end);
    var duration = 1800;
    var step = end / (duration / 16);
    var cur = 0;

    var t = setInterval(function () {
      cur += step;
      if (cur >= end) { cur = end; clearInterval(t); }
      el.textContent = (isFloat ? cur.toFixed(1) : Math.floor(cur).toString()) + suffix;
    }, 16);
  }

  /* ----- Flip cards (hover via CSS; click toggles on touch) ----- */
  function initFlipCards() {
    document.querySelectorAll("[data-flip]").forEach(function (card) {
      card.addEventListener("click", function () {
        card.classList.toggle("is-flipped");
      });
      // Links inside the card must not trigger a flip
      card.querySelectorAll("[data-flip-link]").forEach(function (link) {
        link.addEventListener("click", function (e) { e.stopPropagation(); });
      });
    });
  }
})();
