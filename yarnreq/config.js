// Worker base URL for the yarn requirement page.
//
// On localhost ONLY, a `yr_worker` localStorage key can point the page at `wrangler dev` so the
// whole flow can be tested without touching production data. Elsewhere the override is ignored.
(function () {
  var PROD = "https://square-flower-57b5.deepit.workers.dev";
  var isLocal = location.hostname === "localhost" || location.hostname === "127.0.0.1";
  window.YARNREQ_WORKER = (isLocal && localStorage.getItem("yr_worker")) || PROD;
})();
