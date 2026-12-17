// GoatCounter analytics: optional and non-blocking.
// If the analytics service is unavailable, the Christmas experience still works.
(function () {
  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://gc.zgo.at/count.js';
  script.setAttribute('data-goatcounter', 'https://allniu.goatcounter.com/count');
  script.onerror = function () {
    // Analytics is optional; do not interrupt the main experience.
  };
  document.head.appendChild(script);
})();
