/* =====================================================================
   Emmanuel Abba — Portfolio scripts
   Everything here is an enhancement: all content works without JS.
   1. Dark-mode toggle (remembers your choice)
   2. Phone menu
   3. Highlight the nav link for the section currently in view
   4. Experience filters (experience page only)
   5. Footer year
   6. Pause button for the organisation logo carousels (home page)
   7. Open folded roles when printing (experience page)
   ===================================================================== */
(function () {
  "use strict";

  var root = document.documentElement;

  /* ---------- 1. Dark-mode toggle ----------
     The site starts dark (<html data-theme="dark">). The saved choice is applied
     early by the small inline script in each page's <head> to avoid a flash. */
  // Where the choice is saved: "site-theme" (set on <html>), so choices saved by the
  // site's earlier design under "theme" don't override the dark default.
  var themeKey = root.getAttribute("data-theme-key") || "theme";
  var toggle = document.querySelector(".theme-toggle");
  if (toggle) {
    toggle.hidden = false; // the button is hidden in the HTML until JS is available
    var syncLabel = function () {
      var dark = root.getAttribute("data-theme") === "dark";
      toggle.setAttribute("aria-pressed", String(dark));
      toggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
      // Phone browser bar colour: pages that set data-dark / data-light on the theme-color meta follow the theme
      var meta = document.querySelector('meta[name="theme-color"][data-dark]');
      if (meta) meta.setAttribute("content", meta.getAttribute(dark ? "data-dark" : "data-light"));
    };
    syncLabel();
    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem(themeKey, next); } catch (e) { /* storage unavailable: ignore */ }
      syncLabel();
    });
  }

  /* ---------- 2. Phone menu ----------
     Shows the Menu button on small screens and opens/closes the link list.
     Closes on link click, Escape, or tapping outside. */
  var nav = document.querySelector(".nav");
  var menuBtn = document.querySelector(".menu-toggle");
  if (nav && menuBtn) {
    menuBtn.hidden = false;
    var setOpen = function (open) {
      nav.classList.toggle("is-open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
    };
    menuBtn.addEventListener("click", function () {
      setOpen(menuBtn.getAttribute("aria-expanded") !== "true");
    });
    nav.querySelectorAll(".nav-links a").forEach(function (a) {
      a.addEventListener("click", function () { setOpen(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) { setOpen(false); menuBtn.focus(); }
    });
    document.addEventListener("click", function (e) {
      if (nav.classList.contains("is-open") && !nav.contains(e.target)) setOpen(false);
    });
  }

  /* ---------- 3. Active-section highlighting ----------
     On pages with several sections (the home page), the nav link whose
     #hash matches the section in view gets .is-active. */
  var path = location.pathname.split("/").pop() || "index.html";
  var sectionLinks = Array.prototype.filter.call(
    document.querySelectorAll(".nav-links a"),
    function (a) {
      var url = new URL(a.href, location.href);
      var file = url.pathname.split("/").pop() || "index.html";
      return url.hash && file === path && document.querySelector(url.hash);
    }
  );

  if (sectionLinks.length && "IntersectionObserver" in window) {
    var byId = {};
    sectionLinks.forEach(function (a) { byId[new URL(a.href).hash.slice(1)] = a; });
    var pageLink = document.querySelector('.nav-links a[aria-current="page"]');

    var setActive = function (id) {
      sectionLinks.forEach(function (a) { a.classList.remove("is-active"); });
      if (id && byId[id]) {
        byId[id].classList.add("is-active");
        if (pageLink) pageLink.removeAttribute("aria-current"); // avoid two highlights
      } else if (pageLink) {
        pageLink.setAttribute("aria-current", "page");
      }
    };

    var visible = {};
    var sectionObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { visible[e.target.id] = e.isIntersecting; });
      // pick the first section (in document order) that is in view
      var current = null;
      document.querySelectorAll("main [id]").forEach(function (el) {
        if (!current && visible[el.id] && byId[el.id]) current = el.id;
      });
      setActive(current);
    }, { rootMargin: "-40% 0px -55% 0px" });

    document.querySelectorAll("main [id]").forEach(function (el) {
      if (byId[el.id]) sectionObs.observe(el);
    });
  }

  /* ---------- 4. Experience filters ----------
     Each timeline item has data-tags="lms dev design ...".
     Each filter button has data-filter="lms" (or "all"). */
  var filterBar = document.querySelector(".filters");
  if (filterBar) {
    filterBar.hidden = false;
    var items = document.querySelectorAll(".timeline > li");
    filterBar.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-filter]");
      if (!btn) return;
      var f = btn.getAttribute("data-filter");
      filterBar.querySelectorAll("button").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      items.forEach(function (li) {
        var tags = (li.getAttribute("data-tags") || "").split(" ");
        li.hidden = f !== "all" && tags.indexOf(f) === -1;
      });
    });
  }

  /* ---------- 5. Footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- 6. Logo carousel pause button ----------
     Lets visitors stop the moving logos (they also pause on hover). */
  var marquee = document.querySelector(".org-marquee");
  var mqBtn = document.querySelector(".marquee-toggle");
  // Logos load lazily so they don't slow the first view; once the page has finished
  // loading, fetch the rest so none pop in as the rows drift.
  if (marquee) {
    window.addEventListener("load", function () {
      marquee.querySelectorAll('img[loading="lazy"]').forEach(function (img) { img.loading = "eager"; });
    });
  }
  if (marquee && mqBtn) {
    mqBtn.hidden = false;
    var mqText = mqBtn.querySelector(".marquee-toggle-text");
    mqBtn.addEventListener("click", function () {
      var paused = mqBtn.getAttribute("aria-pressed") !== "true";
      mqBtn.setAttribute("aria-pressed", String(paused));
      marquee.classList.toggle("is-paused", paused);
      if (mqText) mqText.textContent = paused ? "Play logos" : "Pause logos";
    });
  }

  /* ---------- 7. Print the full experience ----------
     Older roles are folded on screen; printing opens them, then folds them back. */
  var folded = document.querySelectorAll(".job-more");
  if (folded.length) {
    var reopened = [];
    window.addEventListener("beforeprint", function () {
      reopened = Array.prototype.filter.call(folded, function (d) { return !d.open; });
      reopened.forEach(function (d) { d.open = true; });
    });
    window.addEventListener("afterprint", function () {
      reopened.forEach(function (d) { d.open = false; });
      reopened = [];
    });
  }
})();
