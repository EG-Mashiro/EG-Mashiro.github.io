// Personal webpage interactivity: dark-mode toggle, typing effect, year.
(function () {
  "use strict";

  // Dark-mode toggle (persisted in localStorage)
  const toggle = document.getElementById("theme-toggle");
  const stored = localStorage.getItem("theme");
  if (stored === "dark") {
    document.body.classList.add("dark");
    toggle.textContent = "☀️";
  }
  toggle.addEventListener("click", function () {
    const dark = document.body.classList.toggle("dark");
    toggle.textContent = dark ? "☀️" : "🌙";
    localStorage.setItem("theme", dark ? "dark" : "light");
  });

  // Typing effect in the hero
  const phrases = ["Yushan Dai", "a CS student", "a curious builder"];
  const el = document.getElementById("typed");
  let pi = 0, ci = 0, deleting = false;
  (function type() {
    const word = phrases[pi];
    ci += deleting ? -1 : 1;
    el.textContent = word.slice(0, ci);
    if (!deleting && ci === word.length) {
      deleting = true;
      setTimeout(type, 1400);
    } else if (deleting && ci === 0) {
      deleting = false;
      pi = (pi + 1) % phrases.length;
      setTimeout(type, 200);
    } else {
      setTimeout(type, deleting ? 40 : 90);
    }
  })();

  // Current year in the footer
  document.getElementById("year").textContent = new Date().getFullYear();
})();
