/* Tiny WordPress REST client ------------------------------------------------
   All methods return plain data and never throw to the caller — on failure
   they resolve to an empty array / null so the UI can fall back gracefully. */
(function () {
  const BASE = window.IOCPR.WP_BASE;

  /* Avoid stale browser/CDN caches of the media list (client-reported missing images). */
  const bust = () => String(Math.floor(Date.now() / 60000)); /* changes every minute */

  async function getOnce(path, params) {
    const url = new URL(BASE + path);
    if (params) Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
    /* Bust intermediary caches without custom headers (custom headers break WP CORS). */
    url.searchParams.set("_", bust());
    const res = await fetch(url.toString(), {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });
    if (!res.ok) throw Object.assign(new Error("HTTP " + res.status), { status: res.status });
    const data = await res.json();
    /* WordPress reports the page count, so callers can fetch the rest in parallel. */
    if (Array.isArray(data)) data.totalPages = parseInt(res.headers.get("X-WP-TotalPages"), 10) || 0;
    return data;
  }

  async function get(path, params, retries = 2) {
    let lastErr;
    for (let attempt = 0; attempt <= retries; attempt++) {
      try {
        return await getOnce(path, params);
      } catch (err) {
        lastErr = err;
        if (err.status >= 400 && err.status < 500) break; /* retrying will not help */
        if (attempt < retries) await new Promise((r) => setTimeout(r, 300 * (attempt + 1)));
      }
    }
    console.warn("[wp] request failed:", BASE + path, lastErr?.message || lastErr);
    return null;
  }

  /* One in-memory media fetch per page load (still no-store on the network). */
  let mediaAllPromise = null;

  const decode = (s) => {
    if (!s) return "";
    const t = document.createElement("textarea");
    t.innerHTML = s;
    return t.value;
  };
  const strip = (html) => decode((html || "").replace(/<[^>]*>/g, "")).trim();

  const shorten = (s, max) => (s.length <= max ? s : s.slice(0, max).replace(/\s+\S*$/, "") + "…");

  /* Only keep real IOCPR programme photos.
     Drops Woo placeholders, Avada/theme demo stock, and brand logo assets. */
  const hidden = new Set((window.IOCPR.HIDDEN_PHOTOS || []).map((n) => n.toLowerCase()));
  const isGalleryWorthy = (url) => {
    if (!url) return false;
    const file = url.split("/").pop().replace(/\.\w+$/, "").replace(/-scaled$/, "").toLowerCase();
    if (hidden.has(file) || hidden.has(file.replace(/-1$/, ""))) return false; /* "-1" is a second upload */
    // Real IOCPR uploads live under 2026/ and later; theme demo stock is under 2025/
    if (!(Number((/\/uploads\/(\d{4})\//i.exec(url) || [])[1]) >= 2026)) return false;
    if (/woocommerce-placeholder/i.test(url)) return false;
    if (/IOCRP-scaled|favicon|logo/i.test(url)) return false;
    return true;
  };

  const normalizeProject = (name) => {
    const raw = strip(name || "");
    if (!raw) return "";
    const cleaned = raw.replace(/^project\s*[:\-–—]\s*/i, "").trim();
    if (!cleaned) return "";
    if (/^(iocpr(\s+gallery)?(\s+image)?|image|photo|untitled)$/i.test(cleaned)) return "";
    if (/^whatsapp image/i.test(cleaned)) return "";
    if (/^img[_\s]?\d+/i.test(cleaned)) return "";
    return cleaned;
  };

  /* Slot-only portraits — Home/About slots only; never Gallery, Projects, or hero pools. */
  const isReservedAlt = (name) =>
    /^(lawlady|impact|nilantha(\s+kotikawatta)?|secretary\s+general|anusha\s+ediris(i)?nghe|udaya\s*kumara|udayakumara)$/i.test(
      String(name || "").trim()
    );

  /* Alt flags:
     - hero / Project | hero     → Home hero carousel
     - hero-f1, hero-f2, …       → Home hero, sorted first (f1, f2, …)
     - hero-1, hero-2            → About story carousel only */
  const parseAltMeta = (altText) => {
    const parts = strip(altText || "")
      .split("|")
      .map((s) => s.trim())
      .filter(Boolean);
    const flags = [];
    const nameParts = [];
    let heroRank = 0;
    let homeFeaturedRank = 0;
    let aboutHero = false;

    parts.forEach((p) => {
      const lower = p.toLowerCase();
      if (lower === "home" || lower === "gallery") {
        flags.push(lower);
        return;
      }

      /* About-only: hero-1 / hero-2 */
      const aboutMatch = /^hero-([12])$/i.exec(lower);
      if (aboutMatch) {
        flags.push("hero");
        heroRank = parseInt(aboutMatch[1], 10);
        aboutHero = true;
        return;
      }

      /* Home featured: hero-f1, hero-f2, … */
      const featuredMatch = /^hero-f(\d+)$/i.exec(lower);
      if (featuredMatch) {
        flags.push("hero");
        homeFeaturedRank = parseInt(featuredMatch[1], 10) || 1;
        return;
      }

      /* Plain hero (and any other hero-N, which has no slot of its own) */
      if (/^hero(-\d+)?$/i.test(lower)) {
        flags.push("hero");
        return;
      }

      nameParts.push(p);
    });

    const project = normalizeProject(nameParts.join(" "));
    return {
      project,
      flags,
      home: flags.includes("home") || (flags.includes("hero") && !aboutHero),
      hero: flags.includes("hero"),
      heroRank,
      homeFeaturedRank,
      aboutHero,
    };
  };

  /* Camera and phone file names make poor alt text for screen readers. */
  const altFor = (project, title) => {
    const known = window.IOCPR_PROJECTS?.match(project);
    if (known) return `${known.name}, ${known.altKey}`;
    if (project) return project;
    if (!title || /^(photo|img|image|whatsapp|dsc|screenshot)\b|^\W*\d|\d{4,}|_n$/i.test(title)) return "IOCPR programme photo";
    return title;
  };

  const srcsetFor = (m) => {
    const d = m.media_details || {};
    const list = ["medium", "medium_large", "large", "1536x1536"]
      .map((k) => d.sizes?.[k])
      .filter((s) => s?.source_url && s.width)
      .map((s) => `${s.source_url} ${s.width}w`);
    if (list.length && d.width && d.width <= 1600) list.push(`${m.source_url} ${d.width}w`);
    return list.join(", ");
  };

  /* The library holds many photos uploaded twice (WordPress adds "-1" to the
     second file name). Keep one copy, preferring the one with an Alt Text. */
  const dedupe = (items) => {
    const kept = [];
    const seen = new Map();
    items.forEach((m) => {
      const file = m.src.split("/").pop().replace(/\.\w+$/, "").toLowerCase();
      const keys = m.width
        ? [`${m.width}x${m.height}:${m.bytes}`, `${m.width}x${m.height}:${file.replace(/-1$/, "")}`]
        : [m.src];
      const at = keys.map((k) => seen.get(k)).find((i) => i !== undefined);
      if (at === undefined) {
        keys.forEach((k) => seen.set(k, kept.length));
        kept.push(m);
        return;
      }
      keys.forEach((k) => seen.set(k, at));
      const old = kept[at];
      const score = (x) => (x.project ? 2 : 0) + (x.flags.length ? 1 : 0);
      if (score(m) > score(old)) kept[at] = m;
    });
    return kept;
  };

  const mapMedia = (m) => {
    const rawAlt = strip(m.alt_text || "");
    const meta = parseAltMeta(rawAlt);
    const title = strip(m.title?.rendered);
    /* Alt Text decides the project; numbered titles such as "research (4)" are the fallback. */
    const project = meta.project
      || window.IOCPR_PROJECTS?.matchTitle(title)?.altKey
      || window.IOCPR_PROJECTS?.matchFile(m.source_url)?.altKey
      || "";
    const reserved = isReservedAlt(project);
    return {
      id: m.id,
      src: m.source_url,
      srcset: srcsetFor(m),
      width: m.media_details?.width || 0,
      height: m.media_details?.height || 0,
      bytes: m.media_details?.filesize || 0,
      thumb: m.media_details?.sizes?.medium_large?.source_url
        || m.media_details?.sizes?.large?.source_url
        || m.source_url,
      project,
      flags: meta.flags,
      home: meta.home && !reserved,
      hero: meta.hero && !reserved,
      heroRank: meta.heroRank || 0,
      homeFeaturedRank: meta.homeFeaturedRank || 0,
      aboutHero: !!meta.aboutHero,
      reserved,
      alt: altFor(project, title),
      title,
      date: m.date || "",
    };
  };

  /* Courses are WordPress posts in the "courses" category. Cached so News
     can skip them and the Courses page can read them once. */
  let courseCatPromise = null;
  function courseCategoryId() {
    if (!courseCatPromise) {
      courseCatPromise = get("/wp/v2/categories", { slug: "courses", _fields: "id,slug,count" })
        .then((data) => (Array.isArray(data) && data[0]?.id) || 0)
        .catch(() => 0);
    }
    return courseCatPromise;
  }

  window.WP = {
    decode,
    strip,

    /* Latest blog posts with featured image, author and category.
       Posts filed under Courses stay on the Courses page. */
    async posts(perPage = 6) {
      const courseId = await courseCategoryId();
      const data = await get("/wp/v2/posts", {
        per_page: perPage,
        _embed: "wp:featuredmedia,wp:term",
        _fields: "id,slug,date,link,title,excerpt,categories,_links,_embedded",
      });
      if (!Array.isArray(data)) return [];
      /* "Hello world!" is the sample post every new WordPress install creates. */
      return data.filter((p) => p.slug !== "hello-world" && !(courseId && (p.categories || []).includes(courseId))).map((p) => {
        const media = p._embedded?.["wp:featuredmedia"]?.[0];
        const terms = p._embedded?.["wp:term"]?.[0] || [];
        return {
          id: p.id,
          link: p.link,
          date: p.date,
          title: strip(p.title?.rendered),
          excerpt: shorten(strip(p.excerpt?.rendered), 180),
          image: media?.source_url || null,
          category: terms[0]?.name ? decode(terms[0].name) : "News",
        };
      });
    },

    /* Image media library — used for the gallery.
       Pass perPage=0 (or omit page looping via mediaAll) to fetch every page. */
    async media(perPage = 24, page = 1) {
      const data = await get("/wp/v2/media", {
        per_page: Math.min(Math.max(perPage, 1), 100),
        page,
        media_type: "image",
        _fields: "id,source_url,alt_text,title,media_details,date",
      });
      if (!Array.isArray(data)) return [];
      return data
        .filter((m) => m.source_url && isGalleryWorthy(m.source_url))
        .map(mapMedia);
    },

    /* Fetch every gallery-worthy image across all WP media pages */
    async mediaAll() {
      if (mediaAllPromise) return mediaAllPromise;
      mediaAllPromise = (async () => {
        const load = (page) =>
          get("/wp/v2/media", {
            per_page: 100,
            page,
            media_type: "image",
            _fields: "id,source_url,alt_text,title,media_details,date",
          });
        const first = await load(1);
        if (!first) { mediaAllPromise = null; return []; }
        const pages = Math.min(first.totalPages || 1, 20);
        const rest = await Promise.all(Array.from({ length: pages - 1 }, (_, i) => load(i + 2)));
        return dedupe(
          [first, ...rest]
            .flatMap((data) => (Array.isArray(data) ? data : []))
            .filter((m) => m.source_url && isGalleryWorthy(m.source_url))
            .map(mapMedia)
        );
      })();
      try {
        return await mediaAllPromise;
      } catch (err) {
        mediaAllPromise = null;
        console.warn("[wp] mediaAll failed:", err?.message || err);
        return [];
      }
    },

    /* Gallery images only — excludes reserved slot portraits (lawlady, leaders, …). */
    async mediaForGallery(perPage = 0) {
      const imgs = perPage > 0 ? await this.media(perPage) : await this.mediaAll();
      return imgs.filter((m) => !m.reserved);
    },

    /* Images for homepage supporting sections: only | home / | hero (no untagged fallback). */
    async mediaForHome(limit = 24) {
      const imgs = await this.mediaAll();
      const pool = imgs.filter((m) => !m.reserved && (m.home || m.hero));
      const heroes = pool.filter((m) => m.hero);
      const rest = pool.filter((m) => !m.hero);
      return [...heroes, ...rest].slice(0, limit);
    },

    /* Home hero — "| hero" and "hero-f1"… ; excludes About-only hero-1 / hero-2.
       Featured ranks (hero-f1, hero-f2, …) sort to the front. */
    async mediaForHero(limit = 0) {
      const imgs = await this.mediaAll();
      const heroes = imgs
        .filter((m) => m.hero && !m.aboutHero && !m.reserved)
        .sort((a, b) => {
          const fa = a.homeFeaturedRank > 0 ? a.homeFeaturedRank : 999;
          const fb = b.homeFeaturedRank > 0 ? b.homeFeaturedRank : 999;
          if (fa !== fb) return fa - fb;
          return 0;
        });
      return limit > 0 ? heroes.slice(0, limit) : heroes;
    },

    /* About story carousel — only hero-1 then hero-2. */
    async mediaForAboutHero() {
      const imgs = await this.mediaAll();
      return imgs
        .filter((m) => m.aboutHero)
        .sort((a, b) => (a.heroRank || 99) - (b.heroRank || 99));
    },

    /* Course posts — category slug "courses". Empty until an editor creates it.
       Scheduling fields are read from the post body by courses.js. */
    async coursePosts() {
      const courseId = await courseCategoryId();
      if (!courseId) return [];
      const data = await get("/wp/v2/posts", {
        categories: courseId,
        per_page: 100,
        _embed: "wp:featuredmedia",
        _fields: "id,slug,date,link,title,excerpt,content,_links,_embedded",
      });
      if (!Array.isArray(data)) return [];
      return data.filter((p) => p.slug !== "hello-world").map((p) => {
        const media = p._embedded?.["wp:featuredmedia"]?.[0];
        const thumb = media?.media_details?.sizes?.medium_large?.source_url
          || media?.media_details?.sizes?.large?.source_url
          || media?.source_url
          || null;
        return {
          id: p.id,
          slug: p.slug,
          link: p.link,
          title: strip(p.title?.rendered),
          excerpt: strip(p.excerpt?.rendered),
          html: p.content?.rendered || "",
          image: media?.source_url && thumb ? {
            src: media.source_url,
            thumb,
            srcset: "",
            alt: strip(media.alt_text) || strip(p.title?.rendered),
          } : null,
        };
      });
    },

    /* A single page's rendered content by slug (optional, for prose pages) */
    async pageBySlug(slug) {
      const data = await get("/wp/v2/pages", { slug, _fields: "id,title,content" });
      if (!Array.isArray(data) || !data.length) return null;
      return { title: strip(data[0].title?.rendered), html: data[0].content?.rendered || "" };
    },
  };
})();
