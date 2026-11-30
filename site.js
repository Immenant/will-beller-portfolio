/*
  Page transition into For Founders.
  Leaving: a lime panel wipes up over the current page, then we navigate.
  Arriving: the panel lifts off the top and the hero fades up underneath.
  Skipped for reduced motion and for modified clicks (new tab etc).
*/
(function () {
  var KEY = "ff-wipe";
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var onFounders = /\/for-founders(\.html)?$/.test(location.pathname);

  function overlay(state) {
    var o = document.createElement("div");
    o.className = "ff-wipe " + state;
    o.setAttribute("aria-hidden", "true");
    o.innerHTML =
      '<div class="ff-wipe-inner">' +
        '<span class="ff-wipe-eyebrow">Will Beller</span>' +
        '<span class="ff-wipe-title">For Founders<span class="ff-dot">.</span></span>' +
      "</div>";
    document.body.appendChild(o);
    return o;
  }

  // Leaving another page for For Founders
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href$="for-founders.html"]');
    if (!a || onFounders || reduce) return;
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target && a.target !== "_self") return;
    e.preventDefault();
    overlay("in");
    try { sessionStorage.setItem(KEY, "1"); } catch (_) {}
    setTimeout(function () { location.href = a.href; }, 720);
  });

  // Coming back with the back button: clear any leftover panel
  window.addEventListener("pageshow", function (e) {
    if (!e.persisted) return;
    var left = document.querySelectorAll(".ff-wipe");
    for (var i = 0; i < left.length; i++) left[i].remove();
  });

  // Arriving on For Founders after the wipe
  var root = document.documentElement;
  if (onFounders && root.classList.contains("ff-arriving")) {
    var o = overlay("out");
    root.classList.remove("ff-arriving");
    document.body.classList.add("ff-reveal");
    o.addEventListener("animationend", function (ev) {
      if (ev.target === o) o.remove();
    });
    setTimeout(function () {
      o.remove();
      document.body.classList.remove("ff-reveal");
    }, 2200);
  }
})();
