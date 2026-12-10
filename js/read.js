/* Reading page: progress bar and buy buttons. Links come from js/config.js */
(function () {
  "use strict";
  if (window.top !== window.self && /\.github\.io$/.test(location.hostname)) { document.documentElement.textContent = ""; return; }
  var S = window.SITE || {}, L = ((S.books || [])[0] || {}).links || {}, box = document.getElementById("rBuy");
  [["amazon", "btn gold", "Buy on Amazon"], ["hoc", "btn ghost", "Buy in Pakistan (HOC)"], ["daastan", "btn ghost", "Order on Daastan"], ["goodreads", "btn ghost", "Goodreads"]].forEach(function (b) {
    if (!/^https:\/\//i.test(L[b[0]] || "")) return;
    var a = document.createElement("a");
    a.className = b[1]; a.textContent = b[2]; a.href = L[b[0]]; a.target = "_blank"; a.rel = "noopener noreferrer";
    box.appendChild(a);
  });
  var bar = document.getElementById("prog"), end = document.querySelector(".sealed");
  function move() {
    var max = end.offsetTop - window.innerHeight * 0.6;
    bar.style.transform = "scaleX(" + Math.max(0, Math.min(1, window.scrollY / max)) + ")";
  }
  window.addEventListener("scroll", move, { passive: true });
  window.addEventListener("resize", move); move();
})();
