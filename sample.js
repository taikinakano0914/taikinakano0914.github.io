// Size the scrollable news box so exactly the first 3 items are visible;
// the rest stay in the box but require scrolling to reach.
function adjustNewsHeight() {
  var container = document.querySelector(".scrollable-list");
  if (!container) return;

  var items = container.querySelectorAll("li");
  if (items.length <= 3) {
    container.style.maxHeight = "none";
    return;
  }

  // Measure unclipped first, so the previous computed height doesn't
  // affect this measurement.
  container.style.maxHeight = "none";
  var containerTop = container.getBoundingClientRect().top;
  var thirdItemBottom = items[2].getBoundingClientRect().bottom;
  container.style.maxHeight = (thirdItemBottom - containerTop) + "px";
}

window.addEventListener("load", adjustNewsHeight);
window.addEventListener("resize", adjustNewsHeight);

// Night mode: a saved choice (from the button) wins; otherwise follow the system setting.
// Applied immediately (this script loads in <head>) to avoid a flash.
var darkQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

function savedTheme() {
  try {
    return localStorage.getItem("theme");
  } catch (e) {
    return null;
  }
}

function applyTheme(dark) {
  if (dark) {
    document.documentElement.setAttribute("data-theme", "dark");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
}

function updateThemeIcon() {
  var icon = document.querySelector("#theme-toggle i");
  if (!icon) return;
  var dark = document.documentElement.getAttribute("data-theme") === "dark";
  icon.className = dark ? "fa fa-sun-o" : "fa fa-moon-o";
}

function toggleTheme() {
  var goingLight = document.documentElement.getAttribute("data-theme") === "dark";
  applyTheme(!goingLight);
  try {
    localStorage.setItem("theme", goingLight ? "light" : "dark");
  } catch (e) {}
  updateThemeIcon();
}

(function () {
  var saved = savedTheme();
  applyTheme(saved ? saved === "dark" : !!(darkQuery && darkQuery.matches));
})();

if (darkQuery) {
  var onSystemChange = function (e) {
    if (savedTheme()) return;
    applyTheme(e.matches);
    updateThemeIcon();
  };
  if (darkQuery.addEventListener) {
    darkQuery.addEventListener("change", onSystemChange);
  } else if (darkQuery.addListener) {
    darkQuery.addListener(onSystemChange);
  }
}

document.addEventListener("DOMContentLoaded", updateThemeIcon);
