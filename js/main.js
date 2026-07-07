(function () {
  "use strict";

  /* Header shadow on scroll */
  var header = document.querySelector(".site-header");
  var onScroll = function () {
    if (window.scrollY > 8) header.classList.add("is-scrolled");
    else header.classList.remove("is-scrolled");
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Mobile menu toggle */
  var toggle = document.getElementById("menu-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Abrir menu");
      });
    });
  }

  /* FAQ accordion — first question starts expanded */
  document.querySelectorAll(".accordion__trigger").forEach(function (trigger) {
    var panel = trigger.parentElement.nextElementSibling;
    trigger.addEventListener("click", function () {
      var isOpen = trigger.getAttribute("aria-expanded") === "true";

      document.querySelectorAll(".accordion__trigger").forEach(function (t) {
        t.setAttribute("aria-expanded", "false");
        t.parentElement.nextElementSibling.style.maxHeight = null;
      });

      if (!isOpen) {
        trigger.setAttribute("aria-expanded", "true");
        panel.style.maxHeight = panel.scrollHeight + "px";
      }
    });
    if (trigger.getAttribute("aria-expanded") === "true") {
      panel.style.maxHeight = "600px";
    }
  });

  /* Click-to-play VSL video (keeps the ~4MB file out of the initial load) */
  var player = document.getElementById("video-player");
  if (player) {
    var playBtn = player.querySelector(".video-player__play");
    playBtn.addEventListener("click", function () {
      var video = document.createElement("video");
      video.src = "assets/video/vsl.mp4";
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      player.appendChild(video);
      player.classList.add("is-playing");
    });
  }

  /* Carousel — "Nossa estrutura" photo carousel, prev/next scroll by one slide.
     Loops around: past the last slide it wraps to the first, and vice-versa. */
  var track = document.getElementById("carousel-track");
  if (track) {
    var prevBtn = document.querySelector(".carousel__nav--prev");
    var nextBtn = document.querySelector(".carousel__nav--next");
    var scrollByStep = function (dir) {
      var slide = track.querySelector(".carousel__slide");
      if (!slide) return;
      var gap = parseFloat(getComputedStyle(track).columnGap) || 16;
      var step = slide.getBoundingClientRect().width + gap;
      var maxScroll = track.scrollWidth - track.clientWidth;
      var atEnd = track.scrollLeft >= maxScroll - 4;
      var atStart = track.scrollLeft <= 4;

      if (dir === 1 && atEnd) {
        track.scrollTo({ left: 0, behavior: "smooth" });
      } else if (dir === -1 && atStart) {
        track.scrollTo({ left: maxScroll, behavior: "smooth" });
      } else {
        track.scrollBy({ left: dir * step, behavior: "smooth" });
      }
    };
    if (prevBtn) prevBtn.addEventListener("click", function () { scrollByStep(-1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { scrollByStep(1); });
  }

  /* Reveal-on-scroll: each group (a heading, or the cards inside one grid)
     cascades independently, so items stagger in relative to their own siblings. */
  var STEP_MS = 90;
  var revealContainers = document.querySelectorAll(".cards-3, .cards-2, .carousel__track");
  revealContainers.forEach(function (container) {
    Array.prototype.forEach.call(container.children, function (el, i) {
      el.classList.add("reveal");
      el.style.setProperty("--d", Math.min(i, 4) * STEP_MS + "ms");
    });
  });
  document.querySelectorAll(".section h2, .sobre__media, .sobre__content").forEach(function (el) {
    el.classList.add("reveal");
  });
  var revealTargets = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    revealTargets.forEach(function (el) { io.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* Lightbox — click to enlarge gallery and "sobre" photos */
  var lightbox = document.getElementById("lightbox");
  if (lightbox) {
    var lightboxImg = lightbox.querySelector(".lightbox__img");
    var closeBtn = lightbox.querySelector(".lightbox__close");
    var lastFocused = null;

    var openLightbox = function (img) {
      lastFocused = document.activeElement;
      lightboxImg.src = img.getAttribute("data-full") || img.currentSrc || img.src;
      lightboxImg.alt = img.alt || "";
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    };
    var closeLightbox = function () {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      lightboxImg.src = "";
      if (lastFocused) lastFocused.focus();
    };

    document.querySelectorAll("img.js-lightbox").forEach(function (img) {
      img.setAttribute("tabindex", "0");
      img.setAttribute("role", "button");
      img.setAttribute("aria-label", "Ampliar imagem: " + (img.alt || ""));
      img.addEventListener("click", function () { openLightbox(img); });
      img.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(img); }
      });
    });

    closeBtn.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && lightbox.classList.contains("is-open")) closeLightbox();
    });
  }

  /* Footer year */
  var anoEl = document.getElementById("ano");
  if (anoEl) anoEl.textContent = new Date().getFullYear();
})();
