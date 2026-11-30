/* Páginas do funil de upsell do Glow Up Challenge (/glowup/up1, ds1, up2, up3, thank-you).
 * Só dispara PageView nos pixels da Meta. O widget da Hotmart fica na própria página e não é tocado.
 */
(function () {
  "use strict";
  // Mesmos pixels das landings: o novo (2102244953731891) e os dois de antes.
  var PIXELS = ["2102244953731891", "1817580416258631", "1525335515584061"];

  (function (w, d, tag, src) {
    if (w.fbq) return;
    var f = (w.fbq = function () {
      f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments);
    });
    if (!w._fbq) w._fbq = f;
    f.push = f;
    f.loaded = true;
    f.version = "2.0";
    f.queue = [];
    var s = d.createElement(tag);
    s.async = true;
    s.src = src;
    var first = d.getElementsByTagName(tag)[0];
    first.parentNode.insertBefore(s, first);
  })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");

  PIXELS.forEach(function (id) {
    window.fbq("init", id);
  });
  window.fbq("track", "PageView");
})();
