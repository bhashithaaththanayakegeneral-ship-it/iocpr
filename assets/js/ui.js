/* Shared UI: header, footer, mobile menu, photo carousel, lightbox, dialogs.
   Header/footer are rendered once here so every page stays in sync.
   Each page sets <body data-page="about"> to mark its current nav link. */
(function () {
  const ORG = window.IOCPR.ORG;
  const I18N = window.IOCPR_I18N;

  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icon = (name, cls = "") =>
    `<svg class="i${cls ? " " + cls : ""}" aria-hidden="true"><use href="assets/icons.svg#${name}"/></svg>`;

  const NAV = [
    ["about.html", "About", "about", "nav.about"],
    ["programs.html", "Programmes", "programs", "nav.programs"],
    ["courses.html", "Courses", "courses", "nav.courses"],
    ["projects.html", "Projects", "projects", "nav.projects"],
    ["gallery.html", "Gallery", "gallery", "nav.gallery"],
    ["contact.html", "Contact", "contact", "nav.contact"],
  ];

  const active = document.body.dataset.page || "";
  const link = ([href, label, key, i18nKey]) =>
    `<a href="${href}"${key === active ? ' aria-current="page"' : ""} data-i18n="${i18nKey}">${label}</a>`;

  const lang = I18N?.getLang?.() || "en";
  const langSwitch = `
    <div class="lang-switch" role="group" aria-label="${I18N?.t?.("common.language") || "Language"}">
      <button type="button" class="lang-btn${lang === "en" ? " active" : ""}" data-lang-toggle="en" aria-pressed="${lang === "en"}" aria-label="EN, English" lang="en">EN</button>
      <button type="button" class="lang-btn${lang === "si" ? " active" : ""}" data-lang-toggle="si" aria-pressed="${lang === "si"}" aria-label="සි, සිංහල" lang="si">සි</button>
    </div>`;
  const joinButton = `<a href="get-involved.html" class="btn btn--primary" data-i18n="common.getInvolved">Get involved</a>`;
  const brand = `
    <a href="index.html" class="brand" aria-label="${ORG.name} home">
      <img src="${ORG.logoSmall}" alt="" width="48" height="48" /><b>${ORG.name}</b>
    </a>`;

  /* ---------- Header ---------- */
  /* pathname keeps the skip link on this page even when 404.html sets <base> */
  const headerHTML = `
    <a class="skip-link" href="${esc(location.pathname + location.search)}#main">Skip to content</a>
    <header class="site-header" id="siteHeader">
      <div class="container nav">
        ${brand}
        <nav class="nav-links" aria-label="Primary">${NAV.map(link).join("")}</nav>
        <div class="nav-cta">
          ${langSwitch}
          ${joinButton}
          <button type="button" class="icon-btn nav-toggle" id="navToggle" aria-label="Open menu" aria-haspopup="dialog">${icon("menu")}</button>
        </div>
      </div>
    </header>
    <dialog class="drawer" id="drawer" aria-label="Menu">
      <div class="drawer__top">
        ${brand}
        <button type="button" class="icon-btn" data-close aria-label="Close menu">${icon("close")}</button>
      </div>
      <nav class="drawer__links" aria-label="Mobile">
        ${[["index.html", "Home", "home", "nav.home"], ...NAV].map(link).join("")}
      </nav>
      <div class="drawer__foot">${langSwitch}${joinButton}</div>
    </dialog>`;

  /* ---------- Footer ---------- */
  /* Bare placeholders such as https://facebook.com/ stay hidden until a real
     profile URL is set in config.js. */
  const isProfile = (url) => {
    try { return new URL(url).pathname.replace(/\/+$/, "") !== ""; } catch { return false; }
  };
  const social = Object.entries(ORG.social)
    .filter(([, url]) => isProfile(url))
    .map(([k, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${icon(k)}${ORG.socialNames?.[k] || k}</a>`)
    .join("");
  const phones = ORG.phones
    .map((p) => `<li><a href="tel:${p.tel}">${icon("phone")}${p.label}</a></li>`)
    .join("");

  const footerHTML = `
    <footer class="site-footer">
      <div class="container footer-grid">
        <div class="footer-brand">
          <img src="${ORG.logoSmall}" alt="${ORG.name} logo" width="76" height="76" loading="lazy" />
          <p data-i18n="footer.blurb">${ORG.full}. Working to prevent crime, rehabilitate offenders and build safer, more just communities.</p>
          <div class="social">${social}</div>
        </div>
        <div>
          <h2 data-i18n="footer.explore">Explore</h2>
          <ul class="foot-links">
            <li><a href="about.html" data-i18n="footer.aboutUs">About us</a></li>
            <li><a href="programs.html" data-i18n="footer.ourPrograms">Our programmes</a></li>
            <li><a href="courses.html" data-i18n="nav.courses">Courses</a></li>
            <li><a href="projects.html" data-i18n="nav.projects">Projects</a></li>
            <li><a href="impact.html" data-i18n="footer.ourImpact">Our impact</a></li>
            <li><a href="news.html" data-i18n="footer.newsHighlights">News &amp; highlights</a></li>
            <li><a href="gallery.html" data-i18n="nav.gallery">Gallery</a></li>
          </ul>
        </div>
        <div>
          <h2 data-i18n="footer.getInvolved">Get involved</h2>
          <ul class="foot-links">
            <li><a href="get-involved.html#volunteer" data-i18n="footer.volunteer">Volunteer</a></li>
            <li><a href="get-involved.html#partner" data-i18n="footer.partner">Partner with us</a></li>
            <li><a href="get-involved.html#fundraise">Fundraise</a></li>
          </ul>
        </div>
        <div class="footer-contact">
          <h2 data-i18n="common.contactUs">Contact us</h2>
          <ul class="foot-links">
            <li><a href="mailto:${ORG.email}">${icon("mail")}${ORG.email}</a></li>
            ${phones}
            <li><a href="contact.html#map">${icon("pin")}${ORG.address}</a></li>
          </ul>
        </div>
      </div>
      <div class="container foot-bottom">
        <span>© ${new Date().getFullYear()} ${ORG.name}. <span data-i18n="footer.rights">All rights reserved.</span></span>
        <span>${ORG.tagline}</span>
      </div>
    </footer>`;

  const hMount = document.getElementById("site-header");
  const fMount = document.getElementById("site-footer");
  if (hMount) hMount.outerHTML = headerHTML;
  if (fMount) fMount.outerHTML = footerHTML;
  I18N?.applyI18n?.();

  /* ---------- Header behaviour ---------- */
  const header = document.getElementById("siteHeader");
  const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  document.querySelectorAll("[data-lang-toggle]").forEach((btn) =>
    btn.addEventListener("click", () => I18N?.setLang?.(btn.dataset.langToggle))
  );

  /* ---------- Dialogs: native <dialog> handles focus trapping and Escape ---------- */
  function wireDialog(dialog) {
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog || e.target.closest("[data-close]")) dialog.close();
    });
  }
  const drawer = document.getElementById("drawer");
  if (drawer) {
    wireDialog(drawer);
    document.getElementById("navToggle")?.addEventListener("click", () => drawer.showModal());
    window.matchMedia("(min-width: 1101px)").addEventListener("change", (e) => e.matches && drawer.close());
  }
  document.querySelectorAll("dialog.reader").forEach(wireDialog);
  document.querySelectorAll("[data-open]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const dialog = document.getElementById(btn.dataset.open);
      dialog?.showModal();
      if (dialog) dialog.scrollTop = 0;
    })
  );

  /* ---------- Images ---------- */
  /* WordPress resizes are listed so phones do not download full-size originals. */
  const imgAttrs = (img, sizes) =>
    `src="${esc(img.thumb || img.src)}"${img.srcset ? ` srcset="${esc(img.srcset)}" sizes="${sizes}"` : ""}`;

  /* ---------- Lightbox ---------- */
  let box = null;
  let boxItems = [];
  let boxIndex = 0;
  function showBox(i) {
    boxIndex = (i + boxItems.length) % boxItems.length;
    const item = boxItems[boxIndex];
    const img = box.querySelector("img");
    img.src = item.src;
    img.alt = item.alt || "";
    box.querySelector("[data-pos]").textContent = `${boxIndex + 1} of ${boxItems.length}`;
    box.querySelector(".lightbox__cap").textContent = item.caption || "";
    box.querySelectorAll("[data-step]").forEach((b) => { b.style.visibility = boxItems.length > 1 ? "" : "hidden"; });
  }
  function lightbox(items, index = 0) {
    if (!items.length) return;
    if (!box) {
      box = document.createElement("dialog");
      box.className = "lightbox";
      box.setAttribute("aria-label", "Photo viewer");
      box.innerHTML = `
        <div class="lightbox__bar"><span data-pos aria-live="polite"></span>
          <button type="button" class="icon-btn" data-close aria-label="Close photo viewer">${icon("close")}</button></div>
        <div class="lightbox__stage">
          <button type="button" class="icon-btn" data-step="-1" aria-label="Previous photo">${icon("prev")}</button>
          <img alt="" />
          <button type="button" class="icon-btn" data-step="1" aria-label="Next photo">${icon("next")}</button>
        </div>
        <p class="lightbox__cap"></p>`;
      document.body.appendChild(box);
      box.addEventListener("click", (e) => {
        const step = e.target.closest("[data-step]");
        if (step) showBox(boxIndex + Number(step.dataset.step));
        else if (e.target.closest("[data-close]") || e.target.matches(".lightbox__stage")) box.close();
      });
      box.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") showBox(boxIndex + 1);
        if (e.key === "ArrowLeft") showBox(boxIndex - 1);
      });
      let x0 = null;
      box.addEventListener("touchstart", (e) => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
      box.addEventListener("touchend", (e) => {
        if (x0 === null) return;
        const dx = e.changedTouches[0].clientX - x0;
        if (Math.abs(dx) > 50) showBox(boxIndex + (dx < 0 ? 1 : -1));
        x0 = null;
      }, { passive: true });
    }
    boxItems = items;
    showBox(index);
    box.showModal();
  }

  /* ---------- Carousel ----------
     Native scroll-snap, so swiping works without script. It never auto-advances. */
  function carousel(root, images, { label = "Photos", sizes = "100vw", eager = false, zoom = false } = {}) {
    if (!root || !images?.length) return;
    const many = images.length > 1;
    root.setAttribute("role", "group");
    root.setAttribute("aria-label", label);
    root.innerHTML = `
      <div class="carousel__track"${many ? ` tabindex="0" role="group" aria-label="${esc(label)}, scrollable"` : ""}>
        ${images.map((img, i) => {
          const tag = `<img ${imgAttrs(img, sizes)} alt="${esc(img.alt)}" ${i === 0 && eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" draggable="false" />`;
          return `<div class="carousel__slide">${zoom ? `<button type="button" data-zoom="${i}" tabindex="${i ? -1 : 0}" aria-label="Enlarge photo ${i + 1} of ${images.length}">${tag}</button>` : tag}</div>`;
        }).join("")}
      </div>
      ${many ? `<div class="carousel__nav">
        <button type="button" data-step="-1" aria-label="Previous photo">${icon("prev")}</button>
        <span class="carousel__count" aria-live="polite">1 / ${images.length}</span>
        <button type="button" data-step="1" aria-label="Next photo">${icon("next")}</button>
      </div>` : ""}`;

    const track = root.querySelector(".carousel__track");
    if (zoom) {
      const items = images.map((m) => ({ src: m.src, alt: m.alt, caption: m.caption ?? label }));
      track.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-zoom]");
        if (btn) lightbox(items, Number(btn.dataset.zoom));
      });
    }
    if (!many) return;

    const count = root.querySelector(".carousel__count");
    let current = 0;
    track.addEventListener("scroll", () => {
      const i = Math.round(track.scrollLeft / track.clientWidth);
      if (i === current) return;
      current = i;
      count.textContent = `${i + 1} / ${images.length}`;
      track.querySelectorAll("[data-zoom]").forEach((b, n) => { b.tabIndex = n === i ? 0 : -1; });
    }, { passive: true });
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    root.querySelectorAll("[data-step]").forEach((b) =>
      b.addEventListener("click", () => {
        const next = (current + Number(b.dataset.step) + images.length) % images.length;
        const wraps = Math.abs(next - current) > 1;
        track.scrollTo({ left: next * track.clientWidth, behavior: calm.matches || wraps ? "instant" : "smooth" });
      })
    );
  }

  /* ---------- Video: load the YouTube player only when asked ---------- */
  document.querySelectorAll("[data-youtube]").forEach((el) =>
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const frame = document.createElement("div");
      frame.className = "video";
      frame.innerHTML = `<iframe src="https://www.youtube.com/embed/${esc(el.dataset.youtube)}?autoplay=1" title="IOCPR YouTube video"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
      el.replaceWith(frame);
      frame.querySelector("iframe").focus();
    })
  );

  window.IOCPR_UI = { esc, icon, imgAttrs, lightbox, carousel, wireDialog };
})();
