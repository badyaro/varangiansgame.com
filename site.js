// The landing's two touches (task 228 v4). The page reads and works without this script: a screenshot is a link to its full file,
// and the bar shows the game's name.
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

  nameAfterLogo();
  viewer();
})();
