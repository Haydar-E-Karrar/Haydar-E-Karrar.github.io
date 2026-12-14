/* Haydar E Karrar — installable app + "Install app" button.
   You should not need to edit this file. */
(function () {
  "use strict";
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("/sw.js", { scope: "/", updateViaCache: "none" }).catch(function () {});
    });
  }

  /* already opened as the installed app: no button */
  var standalone = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
  if (standalone) return;
  try { if (sessionStorage.getItem("hekInstallHide")) return; } catch (e) {}

  var ua = navigator.userAgent || "";
  var isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var isAndroid = /Android/i.test(ua);
  var inApp = /FBAN|FBAV|Instagram|Line\/|WhatsApp|Snapchat|TikTok|wv\)/i.test(ua);
  var deferred = null, btn = null, sheet = null;

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  function closeSheet() { if (sheet) { sheet.remove(); sheet = null; } }
  function help(lines) {
    closeSheet();
    sheet = el("div", "appsheet");
    sheet.setAttribute("role", "dialog"); sheet.setAttribute("aria-label", "Install the app");
    sheet.appendChild(el("p", "appsheet-t", "> install_app"));
    lines.forEach(function (l, i) { sheet.appendChild(el("p", "appsheet-l", (i + 1) + ". " + l)); });
    var ok = el("button", "appsheet-x", "Got it"); ok.type = "button"; ok.addEventListener("click", closeSheet);
    sheet.appendChild(ok);
    document.body.appendChild(sheet);
  }

  function show() {
    if (btn || !document.body) return;
    btn = el("div", "appbtn");
    var go = el("button", "appbtn-go", "⤓ Install app"); go.type = "button";
    var x = el("button", "appbtn-x", "×"); x.type = "button"; x.setAttribute("aria-label", "Hide");
    go.addEventListener("click", function () {
      if (deferred) {
        deferred.prompt();
        deferred.userChoice.then(function (c) { if (c.outcome === "accepted") hide(); deferred = null; }).catch(function () {});
      } else if (isIOS) {
        help(["Open this site in Safari", "Tap the Share button (square with an arrow)", "Scroll down and tap \"Add to Home Screen\"", "Tap \"Add\""]);
      } else if (inApp) {
        help(["Tap the ⋮ or ··· menu at the top", "Choose \"Open in Chrome\" or \"Open in browser\"", "Then tap Install app there"]);
      } else {
        help(["Open this site in Chrome", "Tap the ⋮ menu at the top right", "Tap \"Install app\" or \"Add to Home screen\""]);
      }
    });
    x.addEventListener("click", function () { hide(); try { sessionStorage.setItem("hekInstallHide", "1"); } catch (e) {} });
    btn.appendChild(go); btn.appendChild(x);
    document.body.appendChild(btn);
  }
  function hide() { closeSheet(); if (btn) { btn.remove(); btn = null; } }

  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferred = e; show(); });
  window.addEventListener("appinstalled", hide);

  /* phones where the browser never fires the event (iPhone, in-app browsers):
     show the button anyway, it opens step-by-step help */
  window.addEventListener("load", function () {
    setTimeout(function () { if (!deferred && (isIOS || isAndroid)) show(); }, 3500);
  });
})();
