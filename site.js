// Page behavior for every Legacy 1892 page: the year, the home video, and the phone menu.
(function () {
  var year = document.getElementById("current-year");
  if (year) year.textContent = String(new Date().getFullYear());

  var video = document.getElementById("heroVideo");
  if (video) {
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    var tryPlay = function () {
      var pending = video.play();
      if (pending && typeof pending.catch === "function") {
        pending.catch(function () {
          video.setAttribute("controls", "controls");
        });
      }
    };
    video.addEventListener("error", function () {
      video.classList.add("video-error");
    }, { once: true });
    var start = function () {
      if (video.readyState >= 2) tryPlay();
      else {
        video.addEventListener("canplay", tryPlay, { once: true });
        video.load();
      }
    };
    requestAnimationFrame(function () { requestAnimationFrame(start); });
  }

  var nav = document.querySelector('nav[aria-label="Primary"]');
  var toggle = document.querySelector(".nav-toggle");
  var navLinks = document.getElementById("primary-nav");
  if (!nav || !toggle || !navLinks) return;

  var mobileBreakpoint = 1024;
  var updateNavOffset = function () {
    document.documentElement.style.setProperty("--nav-offset", nav.offsetHeight + "px");
  };
  var setMenuState = function (open) {
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };

  toggle.addEventListener("click", function () {
    updateNavOffset();
    setMenuState(!nav.classList.contains("is-open"));
  });
  navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setMenuState(false);
    });
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setMenuState(false);
  });
  window.addEventListener("resize", function () {
    updateNavOffset();
    if (window.innerWidth > mobileBreakpoint) setMenuState(false);
  });
  updateNavOffset();
})();
