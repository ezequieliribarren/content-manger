/* ==========================================================================
   Animaciones de scroll – Facundo Arlettaz
   Se enganchan SOLO por clases CSS, así en Elementor (versión gratis) alcanza
   con poner la clase en "Avanzado > Clases CSS" de cada widget/contenedor:

   .fa-split        Títulos: las palabras suben una por una.
   .fa-reveal       Aparece con fundido + desplazamiento hacia arriba.
   .fa-stagger      Los hijos directos aparecen en cascada.
   .fa-mask-reveal  La imagen se descubre con una máscara al entrar.
   .fa-parallax     Imagen de fondo con parallax suave.
   .fa-parallax-img Imagen dentro de un marco con parallax interno.
   .fa-scrub-text   El texto se "enciende" palabra por palabra al scrollear.
   .fa-draw         Un <svg> cuyo trazo se dibuja al scrollear.
   .fa-stack        Contenedor de tarjetas apiladas (hijos .fa-stack__item).
   .fa-steps__line  Línea de progreso de los pasos.

   Si el JS no carga, todo el contenido se ve igual (sin animación).
   ========================================================================== */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var docEl = document.documentElement;

  // Año del footer
  var y = document.querySelector("[data-year]");
  if (y) y.textContent = new Date().getFullYear();

  // Header: fondo al scrollear y se oculta al bajar
  var header = document.querySelector(".fa-header");
  var lastY = 0;
  function onScroll() {
    var cur = window.scrollY;
    if (header) {
      header.classList.toggle("is-scrolled", cur > 30);
      header.classList.toggle("is-hidden", cur > 400 && cur > lastY + 4);
      if (cur < lastY - 4) header.classList.remove("is-hidden");
    }
    lastY = cur;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (reduce || !window.gsap || !window.ScrollTrigger) return;

  var gsap = window.gsap;
  var ST = window.ScrollTrigger;
  gsap.registerPlugin(ST);
  docEl.classList.add("fa-js");

  /* ---------- Scroll suave (Lenis) ---------- */
  if (window.Lenis) {
    var lenis = new window.Lenis({ duration: 1.1, smoothWheel: true });
    lenis.on("scroll", ST.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    // Anclas internas con scroll suave
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        var id = a.getAttribute("href");
        if (id.length < 2) return;
        var target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        lenis.scrollTo(target, { offset: -70 });
      });
    });
  }

  /* ---------- Utilidad: partir texto en palabras sin romper <em>/<strong> ---------- */
  function splitWords(el, wrapClass) {
    var out = [];
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var parts = child.textContent.split(/(\s+)/);
          var frag = document.createDocumentFragment();
          parts.forEach(function (p) {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(" ")); return; }
            var span = document.createElement("span");
            span.className = wrapClass;
            if (wrapClass === "fa-word") {
              var inner = document.createElement("span");
              inner.textContent = p;
              span.appendChild(inner);
              out.push(inner);
            } else {
              span.textContent = p;
              out.push(span);
            }
            frag.appendChild(span);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1) {
          walk(child);
        }
      });
    })(el);
    return out;
  }

  // En Elementor la clase queda en el contenedor del widget: buscamos la <img> real.
  function imgOf(el) { return el.tagName === "IMG" ? el : el.querySelector("img"); }
  // En contenedores de Elementor los hijos reales están dentro de .e-con-inner.
  function kidsOf(el) {
    var inner = el.querySelector(":scope > .e-con-inner");
    return (inner || el).children;
  }

  /* ---------- Hero: entrada al cargar ---------- */
  var heroTl = gsap.timeline({ defaults: { ease: "expo.out" } });
  var heroTitle = document.querySelector(".fa-hero .fa-split");
  if (heroTitle) {
    var hw = splitWords(heroTitle, "fa-word");
    heroTitle.classList.add("is-done");
    heroTl.from(hw, { yPercent: 110, rotate: 4, duration: 1.3, stagger: 0.08 }, 0.15);
  }
  heroTl
    .from(".fa-hero .fa-reveal", { y: 30, autoAlpha: 0, duration: 1.1, stagger: 0.1 }, 0.35)
    .from(kidsOf(document.querySelector(".fa-hero .fa-stagger") || document.createElement("i")), { y: 20, autoAlpha: 0, duration: 0.9, stagger: 0.08 }, 0.8)
    .from(".fa-hero__photo", { clipPath: "inset(100% 0% 0% 0% round 999px 999px 28px 28px)", duration: 1.6, ease: "expo.inOut" }, 0)
    .from(".fa-hero__photo img", { scale: 1.3, duration: 2, ease: "expo.out" }, 0.3)
    .from(".fa-hero__badge", { x: -40, autoAlpha: 0, duration: 1 }, 1)
    .from(".fa-header__inner", { autoAlpha: 0, duration: 1.2, ease: "power2.out" }, 0.2);

  /* ---------- Títulos (fuera del hero) ---------- */
  gsap.utils.toArray(".fa-split").forEach(function (el) {
    if (el.classList.contains("is-done")) return;
    var words = splitWords(el, "fa-word");
    gsap.from(words, {
      yPercent: 110, rotate: 3, duration: 1.1, ease: "expo.out", stagger: 0.06,
      scrollTrigger: { trigger: el, start: "top 85%" }
    });
  });

  /* ---------- Reveal genérico ---------- */
  gsap.utils.toArray(".fa-reveal").forEach(function (el) {
    if (el.closest(".fa-hero")) return;
    gsap.from(el, {
      y: 40, autoAlpha: 0, duration: 1.1, ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 88%" }
    });
  });

  /* ---------- Cascada ---------- */
  gsap.utils.toArray(".fa-stagger").forEach(function (el) {
    if (el.closest(".fa-hero")) return;
    gsap.from(kidsOf(el), {
      y: 30, autoAlpha: 0, duration: 0.9, ease: "power3.out", stagger: 0.09,
      scrollTrigger: { trigger: el, start: "top 85%" }
    });
  });

  /* ---------- Máscara de imágenes ---------- */
  gsap.utils.toArray(".fa-mask-reveal").forEach(function (el) {
    if (el.closest(".fa-hero")) return;
    var img = el.querySelector("img, iframe");
    var tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 80%" } });
    tl.from(el, { clipPath: "inset(18% 18% 18% 18% round 28px)", duration: 1.5, ease: "expo.out" });
    if (img) tl.from(img, { scale: 1.25, duration: 1.8, ease: "expo.out" }, 0);
  });

  /* ---------- Parallax ---------- */
  gsap.utils.toArray(".fa-parallax").forEach(function (el) {
    var img = imgOf(el); if (!img) return;
    gsap.fromTo(img, { yPercent: -12 }, {
      yPercent: 0, ease: "none",
      scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true }
    });
  });
  gsap.utils.toArray(".fa-parallax-img").forEach(function (el) {
    var img = imgOf(el); if (!img) return;
    gsap.fromTo(img, { yPercent: -8 }, {
      yPercent: 4, ease: "none",
      scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true }
    });
  });

  /* ---------- Texto que se enciende ---------- */
  gsap.utils.toArray(".fa-scrub-text").forEach(function (el) {
    var words = splitWords(el, "fa-sword");
    gsap.to(words, {
      color: el.closest(".fa-booth, .fa-location, .fa-cta") ? "#fff9e9" : "#1a3350",
      stagger: 0.05, ease: "none",
      scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: 0.6 }
    });
  });

  /* ---------- Trazo SVG ---------- */
  gsap.utils.toArray(".fa-draw path").forEach(function (path) {
    var len = path.getTotalLength();
    gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
    gsap.to(path, {
      strokeDashoffset: 0, ease: "none",
      scrollTrigger: { trigger: path.closest("section") || path, start: "top 85%", end: "bottom 30%", scrub: 1 }
    });
  });

  /* ---------- Tarjetas apiladas: la de atrás se achica ---------- */
  var cards = gsap.utils.toArray(".fa-stack__item");
  cards.forEach(function (card, i) {
    var next = cards[i + 1];
    if (!next) return;
    gsap.to(card, {
      scale: 0.92, filter: "brightness(.85)", ease: "none",
      scrollTrigger: { trigger: next, start: "top 85%", end: "top 20%", scrub: true }
    });
  });

  /* ---------- Línea de los pasos ---------- */
  var line = document.querySelector(".fa-steps__line span");
  if (line) {
    gsap.to(line, {
      scaleX: 1, ease: "none",
      scrollTrigger: { trigger: ".fa-steps__list", start: "top 75%", end: "bottom 60%", scrub: 0.8 }
    });
  }

  /* ---------- Ondas del CTA reaccionan al scroll ---------- */
  var ctaWaves = document.querySelector(".fa-waves--cta");
  if (ctaWaves) {
    gsap.set(ctaWaves, { x: 0, y: 0, xPercent: -50, yPercent: -50 });
    gsap.fromTo(ctaWaves, { scale: 0.7 }, {
      scale: 1.15, ease: "none",
      scrollTrigger: { trigger: ".fa-cta", start: "top bottom", end: "bottom top", scrub: true }
    });
  }

  // Recalcular cuando cargan las imágenes (alturas finales)
  window.addEventListener("load", function () { ST.refresh(); });
})();
