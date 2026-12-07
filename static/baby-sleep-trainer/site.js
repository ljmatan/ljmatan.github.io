(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Mobile navigation
  var toggle = document.querySelector("[data-nav-toggle]");
  var nav = document.querySelector("[data-nav]");
  if (toggle && nav) {
    var setNav = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    };
    toggle.addEventListener("click", function () {
      setNav(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setNav(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setNav(false);
    });
    document.addEventListener("click", function (event) {
      if (!nav.contains(event.target) && !toggle.contains(event.target)) setNav(false);
    });
  }

  // Live Flutter demo: remove the loader once the iframe has painted.
  var screen = document.querySelector(".phone-screen");
  var frame = document.querySelector("[data-demo-frame]");
  var loader = document.querySelector("[data-demo-loader]");
  if (screen && frame) {
    var loaded = false;
    var finish = function () {
      if (loaded) return;
      loaded = true;
      screen.classList.add("is-loaded");
    };
    frame.addEventListener("load", finish);
    // If something blocks the frame, leave a useful message and a way out.
    window.setTimeout(function () {
      if (loaded) return;
      if (loader) {
        var note = loader.querySelector("p");
        if (note) {
          note.innerHTML = "The demo is taking longer than usual. <a href=\"app/\" target=\"_blank\" rel=\"noopener\">Open it in a new tab</a>.";
        }
      }
    }, 18000);
  }

  // Gentle reveal, disabled when the visitor prefers reduced motion.
  if (!reduceMotion && "IntersectionObserver" in window) {
    var items = document.querySelectorAll(
      ".feature, .steps li, .screen-grid figure, .preset-card, .guidance-card, .testing-card, .facts-grid > div"
    );
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    items.forEach(function (item) {
      item.classList.add("reveal");
      observer.observe(item);
    });
  }

  var year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
})();
