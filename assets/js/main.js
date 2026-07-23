/* Gentlemen's Barber Mölln — main.js (Vanilla, dependency-free) */
(function () {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Jahr im Footer ---------- */
  $$("[data-year]").forEach(el => (el.textContent = new Date().getFullYear()));

  /* ---------- Nav: Scroll-Zustand & Burger ---------- */
  const nav = $(".nav");
  const onScroll = () => nav && nav.classList.toggle("scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const burger = $(".burger");
  const links = $(".nav-links");
  if (burger && links) {
    const close = () => { burger.setAttribute("aria-expanded", "false"); links.classList.remove("open"); };
    burger.addEventListener("click", () => {
      const open = burger.getAttribute("aria-expanded") === "true";
      burger.setAttribute("aria-expanded", String(!open));
      links.classList.toggle("open", !open);
    });
    links.addEventListener("click", e => { if (e.target.closest("a")) close(); });
    window.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  }

  /* ---------- Öffnungsstatus (Mo–Fr 9–19, Sa 9–16, So zu) ---------- */
  const HOURS = { 1:[9,19], 2:[9,19], 3:[9,19], 4:[9,19], 5:[9,19], 6:[9,16], 0:null };
  const DAYS = ["Sonntag","Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag"];
  function openStatus () {
    const now = new Date();
    const d = now.getDay(), h = now.getHours() + now.getMinutes() / 60;
    const today = HOURS[d];
    if (today && h >= today[0] && h < today[1]) {
      return { open: true, text: "Jetzt geöffnet · bis " + String(today[1]).padStart(2, "0") + ":00 Uhr" };
    }
    // nächste Öffnung suchen
    for (let i = 0; i < 7; i++) {
      const nd = (d + i) % 7, hrs = HOURS[nd];
      if (!hrs) continue;
      if (i === 0 && h >= hrs[1]) continue;
      const label = i === 0 ? "heute" : i === 1 ? "morgen" : DAYS[nd];
      return { open: false, text: "Geschlossen · öffnet " + label + " um " + String(hrs[0]).padStart(2, "0") + ":00 Uhr" };
    }
    return { open: false, text: "Geschlossen" };
  }
  $$("[data-status]").forEach(el => {
    const s = openStatus();
    el.textContent = s.text;
    el.classList.toggle("open", s.open);
  });
  /* Heutige Zeile in Öffnungszeiten markieren */
  const map = { 1:"mo", 2:"mo", 3:"mo", 4:"mo", 5:"mo", 6:"sa", 0:"so" };
  const todayKey = map[new Date().getDay()];
  $$(".hours li[data-day='" + todayKey + "']").forEach(li => li.classList.add("today"));

  /* ---------- Scroll-Reveal ---------- */
  const revs = $$(".reveal");
  if (revs.length && "IntersectionObserver" in window && !reduced) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          const d = en.target.dataset.delay;
          if (d) en.target.style.transitionDelay = d + "ms";
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px" });
    revs.forEach(el => io.observe(el));
  } else {
    revs.forEach(el => el.classList.add("in"));
  }

  /* ---------- Magnetische Buttons (nur Desktop-Pointer) ---------- */
  if (!reduced && window.matchMedia("(pointer: fine)").matches) {
    $$(".btn").forEach(btn => {
      btn.addEventListener("pointermove", e => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) / r.width;
        const y = (e.clientY - r.top - r.height / 2) / r.height;
        btn.style.transform = "translate(" + (x * 7).toFixed(1) + "px," + (y * 6).toFixed(1) + "px)";
      });
      btn.addEventListener("pointerleave", () => (btn.style.transform = ""));
    });
  }

  /* ---------- Review-Karussell ---------- */
  const slides = $$(".quote-slide");
  if (slides.length > 1) {
    const dotsWrap = $(".q-dots");
    let i = 0, timer = null;
    slides.forEach((_, n) => {
      const b = document.createElement("button");
      b.type = "button";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-label", "Bewertung " + (n + 1));
      b.addEventListener("click", () => go(n, true));
      dotsWrap.appendChild(b);
    });
    const dots = $$("button", dotsWrap);
    function go (n, manual) {
      slides[i].classList.remove("active");
      dots[i].setAttribute("aria-selected", "false");
      i = (n + slides.length) % slides.length;
      slides[i].classList.add("active");
      dots[i].setAttribute("aria-selected", "true");
      if (manual) restart();
    }
    function restart () {
      clearInterval(timer);
      if (!reduced) timer = setInterval(() => go(i + 1), 7000);
    }
    $(".q-prev") && $(".q-prev").addEventListener("click", () => go(i - 1, true));
    $(".q-next") && $(".q-next").addEventListener("click", () => go(i + 1, true));
    const wrap = $(".quote-wrap");
    wrap.addEventListener("pointerenter", () => clearInterval(timer));
    wrap.addEventListener("pointerleave", restart);
    go(0); restart();
  }

  /* ---------- Lightbox (Galerie) ---------- */
  const lb = $(".lightbox");
  if (lb) {
    const lbImg = $("img", lb), lbCap = $(".lb-caption", lb);
    const items = $$("[data-lightbox]");
    let cur = 0, lastFocus = null;
    function show (n) {
      cur = (n + items.length) % items.length;
      const img = $("img", items[cur]);
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt;
      lbCap.textContent = img.alt;
    }
    function open (n) {
      lastFocus = document.activeElement;
      lb.classList.add("open");
      document.body.style.overflow = "hidden";
      show(n);
      $(".lb-close", lb).focus();
    }
    function close () {
      lb.classList.remove("open");
      document.body.style.overflow = "";
      if (lastFocus) lastFocus.focus();
    }
    items.forEach((btn, n) => btn.addEventListener("click", () => open(n)));
    $(".lb-close", lb).addEventListener("click", close);
    $(".lb-prev", lb).addEventListener("click", () => show(cur - 1));
    $(".lb-next", lb).addEventListener("click", () => show(cur + 1));
    lb.addEventListener("click", e => { if (e.target === lb) close(); });
    window.addEventListener("keydown", e => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(cur - 1);
      if (e.key === "ArrowRight") show(cur + 1);
    });
  }

  /* ---------- Google Maps: 2-Klick-Consent ---------- */
  $$("[data-map]").forEach(box => {
    const btn = $("button", box);
    btn && btn.addEventListener("click", () => {
      const f = document.createElement("iframe");
      f.src = box.dataset.map;
      f.title = "Google Maps – Anfahrt Gentlemen's Barber Mölln";
      f.loading = "lazy";
      f.referrerPolicy = "no-referrer-when-downgrade";
      f.allowFullscreen = true;
      box.innerHTML = "";
      box.appendChild(f);
    });
  });
})();
