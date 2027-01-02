// How many come to the site, watch the film and ask for the demo (task 316, the operator 2026-12-31): GoatCounter, no cookies. The page works the
// same when it is blocked or down. Events carry the language of the page: film-play-en, demo-asked-en.
(function () {
  "use strict";

  // the account's name at goatcounter.com; the counter itself leaves out localhost and the pages opened from a disk
  var ACCOUNT = "varangians";

  var script = document.createElement("script");
  script.async = true;
  script.src = "https://gc.zgo.at/count.js";
  script.setAttribute("data-goatcounter", "https://" + ACCOUNT + ".goatcounter.com/count");
  document.head.appendChild(script);

  var told = {};

  // once a visit to the page: a film stopped and started again is one watching
  function tell(name) {
    if (told[name] || !window.goatcounter || !window.goatcounter.count) return;
    told[name] = true;
    window.goatcounter.count({ path: name + "-" + (document.documentElement.lang || "en"), title: name, event: true });
  }

  // the press alone: how far it was watched YouTube tells in its Studio (task 378)
  var film = document.querySelector("a.film");
  if (film) film.addEventListener("click", function () { tell("film-play"); });

  var demo = document.querySelector("a.demo-link");
  if (demo) demo.addEventListener("click", function () { tell("demo-got"); });

  var form = document.querySelector("form.notify");
  if (form) form.addEventListener("submit", function () { tell("demo-asked"); });
})();
