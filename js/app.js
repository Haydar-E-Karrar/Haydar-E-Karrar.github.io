/* Haydar E Karrar — turns on the installable app. You should not need to edit this file. */
(function () {
  "use strict";
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("/sw.js", { scope: "/", updateViaCache: "none" }).catch(function () {});
    });
  }
})();
