// Worker base URL for the loom plan status page.
//
// On localhost ONLY, an `lp_worker` localStorage key can point the page at `wrangler dev` so the
// page can be tested without production data. Elsewhere the override is ignored.
(function () {
  var PROD = "https://square-flower-57b5.deepit.workers.dev";
  var isLocal = location.hostname === "localhost" || location.hostname === "127.0.0.1";
  window.LOOMPLAN_WORKER = (isLocal && localStorage.getItem("lp_worker")) || PROD;
})();
