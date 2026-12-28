/* News — WordPress posts: the latest as a lead story, the rest as a list.
   Until a real article is published, the page points to recent projects. */
(function () {
  const mount = document.querySelector("[data-news]");
  if (!mount) return;
  const { esc, icon, imgAttrs } = window.IOCPR_UI;
  const CATALOG = window.IOCPR_PROJECTS;
  const PROJECTS = CATALOG.listed();

  const fmtDate = (iso) => {
    const d = new Date(iso);
    return isNaN(d) ? "" : d.toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" });
  };
  const meta = (p) => `<p class="news-meta">${esc(p.category)} · ${fmtDate(p.date)}</p>`;
  const photo = (p) => (p.image ? `<div class="photo"><img src="${esc(p.image)}" alt="" loading="lazy" /></div>` : "");

  function articles(posts) {
    const [lead, ...rest] = posts;
    return `
      <a class="news-lead${lead.image ? "" : " news-lead--text"}" href="${esc(lead.link)}" target="_blank" rel="noopener">
        ${photo(lead)}
        <div>${meta(lead)}<h2>${esc(lead.title)}</h2><p>${esc(lead.excerpt)}</p>
          <span class="text-link">Read the article ${icon("arrow")}</span></div>
      </a>
      ${rest.length ? `<ul class="news-list">${rest.map((p) => `
        <li><a href="${esc(p.link)}" target="_blank" rel="noopener">${photo(p) || '<div class="photo"></div>'}
          <div>${meta(p)}<h3>${esc(p.title)}</h3></div>${icon("arrow")}</a></li>`).join("")}</ul>` : ""}`;
  }

  async function fallback() {
    const picks = PROJECTS.slice(0, 4);
    mount.innerHTML = `
      <div class="empty">
        <h2>Our first articles are on the way</h2>
        <p>Until then, see what we have been doing on the ground, or watch programme highlights on our YouTube channel.</p>
        <a class="btn btn--primary" href="${esc(window.IOCPR.ORG.social.youtube)}" target="_blank" rel="noopener">${icon("youtube")} Watch on YouTube</a>
      </div>
      <h2 style="margin-top:var(--section)">Recent projects</h2>
      <ul class="news-list" style="margin-top:24px">${picks.map((p) => `
        <li><a href="projects.html#${p.slug}"><div class="photo" data-pick="${p.slug}"></div>
          <div><h3>${esc(p.name)}</h3><p class="news-meta">${esc(p.meta)}</p></div>${icon("arrow")}</a></li>`).join("")}</ul>`;
    const media = await window.WP.mediaAll();
    picks.forEach((p) => {
      const hit = CATALOG.photos(p, media)[0];
      if (hit) mount.querySelector(`[data-pick="${p.slug}"]`).innerHTML = `<img ${imgAttrs(hit, "140px")} alt="" loading="lazy" />`;
    });
  }

  (async () => {
    mount.innerHTML = '<div class="skeleton" style="height:360px"></div>';
    const posts = await window.WP.posts(parseInt(mount.dataset.news, 10) || 12);
    if (posts.length) mount.innerHTML = articles(posts);
    else fallback();
  })();
})();
