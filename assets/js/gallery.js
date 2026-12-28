/* Gallery — programme photos from the WordPress media library, one project at
   a time, with a full-screen viewer and "show more" paging. Photos that are
   not linked to a project are not shown. */
(function () {
  const mount = document.querySelector("[data-gallery]");
  if (!mount) return;
  const { esc, imgAttrs, lightbox } = window.IOCPR_UI;
  const CATALOG = window.IOCPR_PROJECTS;
  const PROJECTS = CATALOG.listed();
  const PAGE = 25;

  const filters = document.querySelector("[data-gallery-filters]");
  const more = document.querySelector("[data-gallery-more]");
  const moreBtn = more.querySelector("button");
  const count = more.querySelector("[data-gallery-count]");

  mount.innerHTML = '<div class="skeleton"></div>'.repeat(9);

  let all = [];
  let list = [];
  let shown = 0;

  const captionOf = (m) => CATALOG.match(m.project)?.name || "";

  function addPage() {
    const next = list.slice(shown, shown + PAGE);
    mount.insertAdjacentHTML("beforeend", next
      .map((m, i) => `
        <button type="button" data-i="${shown + i}" aria-label="Enlarge photo ${shown + i + 1}: ${esc(m.alt)}">
          <img ${imgAttrs(m, "(max-width: 640px) 50vw, (max-width: 1100px) 33vw, 300px")} alt="" loading="lazy" decoding="async" />
        </button>`)
      .join(""));
    const firstNew = mount.querySelector(`[data-i="${shown}"]`);
    shown += next.length;
    moreBtn.hidden = shown >= list.length;
    count.textContent = `Showing ${shown} of ${list.length} photos`;
    more.hidden = false;
    return firstNew;
  }

  function select(slug) {
    list = CATALOG.photos(PROJECTS.find((p) => p.slug === slug), all);
    shown = 0;
    mount.innerHTML = "";
    addPage();
    filters.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.slug === slug)));
  }

  mount.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-i]");
    if (btn) lightbox(list.map((m) => ({ src: m.src, alt: m.alt, caption: captionOf(m) })), Number(btn.dataset.i));
  });
  moreBtn.addEventListener("click", () => addPage()?.focus({ preventScroll: true }));
  filters.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (btn) select(btn.dataset.slug);
  });

  (async () => {
    all = await window.WP.mediaForGallery();
    const tabs = PROJECTS.filter((p) => CATALOG.photos(p, all).length);
    if (!tabs.length) {
      mount.outerHTML = `<div class="empty"><h2>Photos are unavailable right now</h2><p>Please try again in a few minutes, or read about our work on the projects page.</p><a class="btn btn--primary" href="projects.html">See our projects</a></div>`;
      return;
    }
    filters.innerHTML = tabs
      .map((p) => `<button type="button" class="filter" data-slug="${p.slug}" aria-pressed="false">${esc(p.label || p.name)}</button>`)
      .join("");
    select(tabs[0].slug);
  })();
})();
