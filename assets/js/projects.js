/* Projects page — project details come from projects-data.js and show at once;
   photos are matched from WordPress by Alt Text and fill in after. */
(function () {
  const mount = document.querySelector("[data-projects]");
  if (!mount) return;
  const { esc, icon, carousel, wireDialog } = window.IOCPR_UI;
  const CATALOG = window.IOCPR_PROJECTS;
  const PROJECTS = CATALOG.listed();

  mount.innerHTML = PROJECTS.map(
    (p, i) => `
      <article class="project${i === 0 ? " project--lead" : ""}" id="${p.slug}">
        <div class="carousel" data-photos="${p.slug}"></div>
        <div class="project__body">
          <p class="project__type">${esc(p.tag)}</p>
          <h2>${esc(p.name)}</h2>
          <p>${esc(p.blurb)}</p>
          <p class="project__where">${icon("pin")}<span>${esc(p.meta)}</span></p>
          ${p.story ? `<div class="btn-row project__more">
            <button type="button" class="btn btn--secondary" data-story="${p.slug}" data-story-lang="en" aria-label="Read the full story: ${esc(p.name)}">Read the full story</button>
            ${p.story.si ? `<button type="button" class="btn btn--secondary" data-story="${p.slug}" data-story-lang="si" lang="si" aria-label="සිංහලෙන් කියවන්න: ${esc(p.story.si.title)}">සිංහලෙන් කියවන්න</button>` : ""}
          </div>` : ""}
        </div>
      </article>`
  ).join("");

  /* Full write-ups open in one shared reader dialog. */
  const block = (b) => Array.isArray(b)
    ? `<ul class="reader__list">${b.map((x) => `<li>${Array.isArray(x) ? `<b>${esc(x[0])}</b>${esc(x[1])}` : esc(x)}</li>`).join("")}</ul>`
    : `<p>${esc(b)}</p>`;
  const reader = document.createElement("dialog");
  reader.className = "reader";
  reader.setAttribute("aria-labelledby", "storyTitle");
  document.body.appendChild(reader);
  wireDialog(reader);
  mount.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-story]");
    if (!btn) return;
    const lang = btn.dataset.storyLang;
    const { title, body } = PROJECTS.find((p) => p.slug === btn.dataset.story).story[lang];
    reader.lang = lang;
    reader.innerHTML = `
      <div class="reader__bar"><h2 id="storyTitle">${esc(title)}</h2><button type="button" class="icon-btn" data-close aria-label="${lang === "si" ? "වසන්න" : "Close story"}">${icon("close")}</button></div>
      <div class="reader__body">${body.map(block).join("")}</div>`;
    reader.showModal();
    reader.scrollTop = 0;
  });

  /* Cards are added after load, so honour links such as projects.html#kolonna */
  const target = location.hash && document.getElementById(location.hash.slice(1));
  if (target) target.scrollIntoView({ behavior: "instant" });

  (async () => {
    const media = await window.WP.mediaAll();
    PROJECTS.forEach((p, i) => {
      const root = mount.querySelector(`[data-photos="${p.slug}"]`);
      const photos = CATALOG.photos(p, media);
      if (!photos.length) { root.hidden = true; return; }
      carousel(root, photos, { label: p.name, sizes: i ? "(max-width: 640px) 100vw, 50vw" : "(max-width: 900px) 100vw, 60vw", eager: i === 0, zoom: true });
    });
  })();
})();
