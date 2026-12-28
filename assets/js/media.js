/* Fills photo slots on Home, About, Programmes and Impact from WordPress.

   data-hero            Home hero carousel: photos tagged "hero", hero-f1 first
   data-hero="about"    About carousel: hero-1 / hero-2, else the Home hero photos
   data-photo="impact"  One photo by exact Alt Text, else falls back to
     data-photo-project / data-photo-id (a project's photo)
   data-leader="…"      Leadership portraits
   data-work="3"        Project previews */
(function () {
  const UI = window.IOCPR_UI;
  const CATALOG = window.IOCPR_PROJECTS;
  const PROJECTS = CATALOG.listed();
  if (!window.WP || !UI) return;

  const LEADERS = {
    nilantha: /^nilantha(\s+kotikawatta)?$/i,
    "secretary-general": /^secretary\s+general$/i,
    "anusha-edirisnghe": /^anusha\s+ediris(i)?nghe$/i,
    udayakumara: /^udaya\s*kumara$/i,
  };

  /* Project previews: text shows at once, photos follow. */
  const work = document.querySelector("[data-work]");
  const workCount = work ? parseInt(work.dataset.work, 10) || 3 : 0;
  let featured = PROJECTS.slice(0, workCount);
  const showWork = () => {
    work.innerHTML = featured
      .map((p) => `
        <a class="work__item" href="projects.html#${p.slug}">
          <div class="photo" data-work-photo="${p.slug}"></div>
          <div><h3>${UI.esc(p.name)}</h3><p>${UI.esc(p.meta)}</p></div>
        </a>`)
      .join("");
  };
  if (work) showWork();

  const place = (el, hit) => {
    if (!hit) return;
    if (hit.srcset) { el.sizes = el.dataset.sizes || "(max-width: 900px) 100vw, 50vw"; el.srcset = hit.srcset; }
    el.src = hit.thumb || hit.src;
  };

  (async () => {
    const media = await window.WP.mediaAll();
    if (!media.length) return;

    const hero = document.querySelector("[data-hero]");
    if (hero) {
      let photos = hero.dataset.hero === "about" ? await window.WP.mediaForAboutHero() : [];
      if (!photos.length) photos = await window.WP.mediaForHero();
      UI.carousel(hero, photos, { label: "IOCPR programme photos", sizes: "(max-width: 900px) 100vw, 60vw", eager: true });
    }

    document.querySelectorAll("[data-photo]").forEach((el) => {
      const { photo, photoProject, photoId } = el.dataset;
      let hit = photo && media.find((m) => m.project.toLowerCase() === photo.toLowerCase());
      if (!hit && photoProject) {
        const project = CATALOG.match(photoProject);
        const photos = project ? CATALOG.photos(project, media) : [];
        hit = photos.find((m) => String(m.id) === photoId) || photos[0];
      }
      place(el, hit);
    });

    document.querySelectorAll("[data-leader]").forEach((el) => {
      const test = LEADERS[el.dataset.leader];
      place(el, test && media.find((m) => test.test(m.project)));
    });

    /* A project whose photos are not uploaded yet gives its place to the next one. */
    if (featured.some((p) => !CATALOG.photos(p, media).length)) {
      featured = PROJECTS.filter((p) => CATALOG.photos(p, media).length).slice(0, workCount);
      showWork();
    }
    featured.forEach((p) => {
      const photo = CATALOG.photos(p, media)[0];
      const slot = work.querySelector(`[data-work-photo="${p.slug}"]`);
      if (photo && slot) slot.innerHTML = `<img ${UI.imgAttrs(photo, "(max-width: 640px) 100vw, 60vw")} alt="" loading="lazy" decoding="async" />`;
    });
  })();
})();
