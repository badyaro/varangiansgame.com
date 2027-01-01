// The landing's touches (task 228 v4, 378). The page reads and works without this script: a screenshot is a link to its full file, the film
// a link to YouTube, and the bar shows the game's name.
(function () {
  "use strict";

  // The name in the bar repeats the logo under it: it stays hidden while the logo is on the screen and shows once the logo has scrolled away.
  function nameAfterLogo() {
    var bar = document.querySelector(".bar");
    var logo = document.querySelector(".cover .logo");
    if (!bar || !logo || !("IntersectionObserver" in window)) return;
    bar.classList.add("name-after-logo");
    new IntersectionObserver(function (entries) {
      bar.classList.toggle("logo-gone", !entries[0].isIntersecting);
      // the fade only after the first answer: no flash of the name on load
      requestAnimationFrame(function () { bar.classList.add("watched"); });
    }).observe(logo);
  }

  // A screenshot opens over the page at its full size: arrows and the buttons step through the six, Esc or a click beside the picture closes.
  function viewer() {
    var shots = document.querySelector(".shots");
    var dialog = document.querySelector(".viewer");
    if (!shots || !dialog || typeof dialog.showModal !== "function") return;
    var links = Array.prototype.slice.call(shots.querySelectorAll("a"));
    var picture = dialog.querySelector("img");
    var caption = dialog.querySelector("figcaption");
    var at = 0;

    function show(i) {
      at = (i + links.length) % links.length;
      var link = links[at];
      var img = link.querySelector("img");
      var text = link.parentNode.querySelector("figcaption");
      picture.src = link.getAttribute("href");
      picture.alt = img ? img.alt : "";
      caption.textContent = text ? text.textContent : "";
    }

    links.forEach(function (link, i) {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        show(i);
        dialog.showModal();
      });
    });
    dialog.querySelector(".prev").addEventListener("click", function () { show(at - 1); });
    dialog.querySelector(".next").addEventListener("click", function () { show(at + 1); });
    dialog.querySelector(".close").addEventListener("click", function () { dialog.close(); });
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(at - 1);
      if (e.key === "ArrowRight") show(at + 1);
    });
    dialog.addEventListener("close", function () {
      links[at].focus();
    });
  }

  // The film's picture gives way to YouTube's player at a press (task 378); a press with a key held opens YouTube as any link does.
  function film() {
    var link = document.querySelector("a.film");
    if (!link) return;
    link.addEventListener("click", function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      var player = document.createElement("iframe");
      player.className = "film-player";
      player.title = link.getAttribute("aria-label");
      player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      player.allowFullscreen = true;
      player.referrerPolicy = "strict-origin-when-cross-origin";
      player.src = "https://www.youtube-nocookie.com/embed/" + link.getAttribute("data-film") + "?autoplay=1&rel=0&hl=" + (document.documentElement.lang || "en");
      link.parentNode.replaceChild(player, link);
      player.focus();
    });
  }

  nameAfterLogo();
  viewer();
  film();
})();
