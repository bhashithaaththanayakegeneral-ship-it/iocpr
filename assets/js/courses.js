/* Courses — Upcoming and Previous.
   The Courses page lists the previous-course flyer entries from projects-data.js.
   Programmes that already appear on Projects stay on Projects only.
   New courses are WordPress posts in the "courses" category and are filed by
   their date: a past end date is Previous, today or later is Upcoming.
   Register now is shown only while registration is actually open. */
(function () {
  const page = document.querySelector("[data-courses]");
  const preview = document.querySelector("[data-courses-preview]");
  if (!page && !preview) return;

  const { esc, icon, imgAttrs, carousel } = window.IOCPR_UI;
  const PROJECTS = window.IOCPR_PROJECTS;
  const t = (key) => window.IOCPR_I18N?.t(key) || "";
  const lang = () => window.IOCPR_I18N?.getLang?.() || "en";

  const MONTHS = {
    january: 1, february: 2, march: 3, april: 4, may: 5, june: 6,
    july: 7, august: 8, september: 9, october: 10, november: 11, december: 12,
  };

  const state = {
    courses: [],
    media: [],
    mediaReady: false,
    category: "all",
    scrollDetail: false,
    focusDetail: false,
    focusTab: "",
  };

  function todayISO() {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Colombo", year: "numeric", month: "2-digit", day: "2-digit",
    }).formatToParts(new Date());
    const get = (type) => parts.find((p) => p.type === type)?.value || "";
    return `${get("year")}-${get("month")}-${get("day")}`;
  }

  function iso(y, m, d) {
    y = Number(y); m = Number(m); d = Number(d);
    if (!y || m < 1 || m > 12 || d < 1 || d > 31) return "";
    const dt = new Date(Date.UTC(y, m - 1, d));
    if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) return "";
    return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  }

  /* "23–26 October 2026" or "5 October 2026" or "2026-10-05". */
  function findDates(when) {
    const text = String(when || "").trim();
    let m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
    if (m) {
      const day = iso(m[1], m[2], m[3]);
      return day ? { starts: day, ends: day } : null;
    }
    m = /(\d{1,2})\s+([A-Za-z]+)\s*[–—-]\s*(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/.exec(text);
    if (m && MONTHS[m[2].toLowerCase()] && MONTHS[m[4].toLowerCase()]) {
      const starts = iso(m[5], MONTHS[m[2].toLowerCase()], m[1]);
      const ends = iso(m[5], MONTHS[m[4].toLowerCase()], m[3]);
      return starts && ends ? { starts, ends } : null;
    }
    m = /(\d{1,2})\s*[–—-]\s*(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/.exec(text);
    if (m && MONTHS[m[3].toLowerCase()]) {
      const month = MONTHS[m[3].toLowerCase()];
      const starts = iso(m[4], month, m[1]);
      const ends = iso(m[4], month, m[2]);
      return starts && ends ? { starts, ends } : null;
    }
    m = /(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/.exec(text);
    if (m && MONTHS[m[2].toLowerCase()]) {
      const day = iso(m[3], MONTHS[m[2].toLowerCase()], m[1]);
      return day ? { starts: day, ends: day } : null;
    }
    return null;
  }

  function parseSchedule(meta) {
    const text = String(meta || "").replace(/\s+/g, " ").trim();
    if (!text) return { starts: "", ends: "", place: "" };
    const bits = text.split("·").map((s) => s.trim()).filter(Boolean);
    const found = findDates(bits[0] || "");
    if (found) return { ...found, place: bits.slice(1).join(" · ") };
    return { starts: "", ends: "", place: text };
  }

  function asDay(raw) {
    return findDates(String(raw || "").trim())?.starts || "";
  }

  function safeRegisterUrl(raw) {
    const v = String(raw || "").trim();
    if (/^https?:\/\/\S+$/i.test(v)) return v;
    if (/^mailto:[^\s]+$/i.test(v)) return v;
    if (/^contact$/i.test(v)) return "contact";
    return "";
  }

  function normStatus(raw) {
    const v = String(raw || "").toLowerCase().trim();
    if (/^(open|registration open)$/.test(v)) return "open";
    if (/^(closed|registration closed)$/.test(v)) return "closed";
    if (/^(full|fully booked|sold out)$/.test(v)) return "full";
    if (/^cancel/.test(v)) return "cancelled";
    if (/^(completed|previous|past|held)$/.test(v)) return "completed";
    if (/^(upcoming|scheduled)$/.test(v)) return "upcoming";
    return "";
  }

  function highlightsFromStory(story) {
    const body = story?.en?.body;
    if (!Array.isArray(body)) return [];
    const lists = body.filter((b) => Array.isArray(b) && b.length && b.every((x) => typeof x === "string"));
    if (lists.length) return lists[lists.length - 1].slice(0, 6);
    const paras = body.filter((b) => typeof b === "string" && b.length > 40);
    return paras.length ? [paras[paras.length - 1]] : [];
  }

  function htmlToLines(html) {
    const marked = String(html || "")
      .replace(/<hr[^>]*>/gi, "\n---\n")
      .replace(/<\s*br\s*\/?\s*>/gi, "\n")
      .replace(/<\/(p|div|h[1-6]|li|tr)>/gi, "\n")
      .replace(/<li[^>]*>/gi, "\n- ");
    const text = window.WP.decode(marked.replace(/<[^>]+>/g, "").replace(/\u00a0/g, " "));
    return text.split("\n").map((l) => l.trim()).filter(Boolean);
  }

  const FIELD = {
    date: "starts", "start date": "starts", starts: "starts", start: "starts",
    end: "ends", "end date": "ends", until: "ends",
    time: "startTime", "start time": "startTime",
    duration: "duration",
    place: "location", location: "location", venue: "location",
    format: "format",
    deadline: "deadline", "registration deadline": "deadline", "register by": "deadline",
    register: "registerUrl", registration: "registerUrl", "registration url": "registerUrl",
    status: "status",
    type: "category", category: "category",
    photos: "photos", gallery: "photos", project: "photos",
  };

  function parseCourseBody(html) {
    const out = { set: new Set(), highlights: [], prose: [] };
    let mode = "head";
    htmlToLines(html).forEach((line) => {
      if (line === "---") { mode = "prose"; return; }
      const highlight = /^highlights\s*:\s*(.*)$/i.exec(line);
      if (highlight && mode !== "highlights") {
        mode = "highlights";
        out.set.add("highlights");
        if (highlight[1]) out.highlights.push(highlight[1].replace(/^[–—-]\s*/, ""));
        return;
      }
      if (mode === "prose") { out.prose.push(line); return; }
      if (mode === "highlights") {
        if (/^[–—-]\s+/.test(line)) {
          out.highlights.push(line.replace(/^[–—-]\s+/, ""));
          return;
        }
        mode = "head";
      }
      const field = /^([A-Za-z][A-Za-z ]{0,32}):\s*(.+)$/.exec(line);
      const key = field && FIELD[field[1].toLowerCase()];
      if (key && mode === "head") {
        out.set.add(key);
        if (key === "starts") {
          const dates = findDates(field[2]);
          if (dates?.starts) out.starts = dates.starts;
          if (dates?.ends && dates.ends !== dates.starts) {
            out.ends = dates.ends;
            out.set.add("ends");
          }
        } else if (key === "ends" || key === "deadline") out[key] = asDay(field[2]);
        else if (key === "status") out.status = normStatus(field[2]);
        else if (key === "registerUrl") out.registerUrl = safeRegisterUrl(field[2]);
        else out[key] = field[2].trim();
        return;
      }
      mode = "prose";
      out.prose.push(line);
    });
    if (out.prose.length) out.set.add("description");
    return out;
  }

  function fromProject(p) {
    const extra = p.course || {};
    const parsed = parseSchedule(p.meta);
    const starts = asDay(extra.starts) || parsed.starts;
    const ends = asDay(extra.ends) || parsed.ends || starts;
    const highlights = Array.isArray(extra.highlights) && extra.highlights.length
      ? extra.highlights.map(String)
      : highlightsFromStory(p.story);
    return {
      slug: p.slug,
      title: p.name,
      description: p.blurb || "",
      category: extra.category || p.tag || "Course",
      starts,
      ends,
      startTime: String(extra.startTime || extra.time || "").trim(),
      duration: String(extra.duration || "").trim(),
      location: String(extra.location || parsed.place || "").trim(),
      format: String(extra.format || "").trim(),
      deadline: asDay(extra.deadline || extra.registerBy || ""),
      registerUrl: safeRegisterUrl(extra.registerUrl || extra.register || ""),
      status: normStatus(extra.status),
      highlights,
      project: p,
      image: null,
    };
  }

  function fromPost(post) {
    const fields = parseCourseBody(post.html);
    const starts = fields.starts || "";
    const ends = fields.ends || starts;
    return {
      set: fields.set,
      slug: post.slug,
      title: post.title,
      description: fields.prose.length ? fields.prose.join("\n\n") : (post.excerpt || ""),
      fromExcerpt: !fields.prose.length,
      category: fields.category || "Course",
      starts,
      ends,
      startTime: fields.startTime || "",
      duration: fields.duration || "",
      location: fields.location || "",
      format: fields.format || "",
      deadline: fields.deadline || "",
      registerUrl: fields.registerUrl || "",
      status: fields.status || "",
      highlights: fields.highlights || [],
      photos: fields.photos || "",
      project: null,
      image: post.image || null,
    };
  }

  function normKey(s) {
    return String(s || "").toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, " ").trim();
  }

  function mergeWp(target, wp) {
    ["starts", "ends", "startTime", "duration", "location", "format", "deadline", "registerUrl", "status", "category"].forEach((key) => {
      if (wp.set.has(key) && wp[key]) target[key] = wp[key];
    });
    if (wp.set.has("highlights") && wp.highlights.length) target.highlights = wp.highlights;
    if (wp.set.has("description") && wp.description && !wp.fromExcerpt) target.description = wp.description;
    if (wp.image) target.image = wp.image;
    if (!target.ends && target.starts) target.ends = target.starts;
  }

  function listedProject(wp) {
    return PROJECTS.listed().find((p) =>
      p.slug === wp.slug
      || normKey(p.name) === normKey(wp.title)
      || (wp.photos && (normKey(p.altKey) === normKey(wp.photos) || normKey(p.name) === normKey(wp.photos)))
    ) || null;
  }

  function build(projects, posts) {
    const list = projects.filter((p) => p.courseOnly).map(fromProject);
    (posts || []).forEach((post) => {
      const wp = fromPost(post);
      const match = list.find((p) =>
        p.slug === wp.slug
        || normKey(p.title) === normKey(wp.title)
        || (wp.photos && p.project && (normKey(p.project.altKey) === normKey(wp.photos) || normKey(p.project.name) === normKey(wp.photos)))
      );
      if (match) {
        mergeWp(match, wp);
        return;
      }
      if (listedProject(wp)) return;
      const gallery = wp.photos ? PROJECTS.match(wp.photos) : null;
      if (gallery && !gallery.courseOnly) return;
      list.push({ ...wp, project: gallery || null, ends: wp.ends || wp.starts });
    });
    return list;
  }

  /* A past end date is never Upcoming, even if status still says open. */
  function sectionOf(course, today) {
    const end = course.ends || course.starts;
    if (end && end < today) return "previous";
    if (course.status === "completed" || course.status === "cancelled") return "previous";
    if (end && end >= today) return "upcoming";
    if (course.status === "upcoming" || course.status === "open") return "upcoming";
    return "previous";
  }

  function registration(course, today) {
    if (course.section !== "upcoming") {
      return { open: false, reason: course.status === "cancelled" ? "cancelled" : "completed" };
    }
    if (course.status === "full") return { open: false, reason: "full" };
    if (course.status === "closed" || course.status === "cancelled" || course.status === "completed") {
      return { open: false, reason: "closed" };
    }
    if (course.deadline && course.deadline < today) return { open: false, reason: "closed" };
    if (!course.registerUrl) return { open: false, reason: "upcoming" };
    return { open: true, reason: "open" };
  }

  function derivedDuration(starts, ends) {
    if (!starts || !ends || ends <= starts) return "";
    const days = Math.round((Date.parse(ends + "T00:00:00Z") - Date.parse(starts + "T00:00:00Z")) / 86400000) + 1;
    if (!Number.isFinite(days) || days <= 1) return "";
    return lang() === "si" ? `දින ${days}` : `${days} days`;
  }

  function present(course) {
    const today = todayISO();
    const section = sectionOf(course, today);
    const view = {
      ...course,
      section,
      duration: course.duration || derivedDuration(course.starts, course.ends),
      format: normFormat(course.format, course.location),
    };
    view.reg = registration(view, today);
    return view;
  }

  function normFormat(format, location) {
    const v = `${format || ""} ${location || ""}`.toLowerCase();
    if (/hybrid/.test(format || "")) return "hybrid";
    if (/online|virtual|zoom|webinar/.test(v) && /hybrid/.test(v)) return "hybrid";
    if (/online|virtual|zoom|webinar/.test(format || "") || (!format && /online|virtual|zoom|webinar/.test(location || ""))) return "online";
    if (/hybrid/.test(v)) return "hybrid";
    if (location || /in[- ]person|on-?site/.test(format || "")) return "in-person";
    return "";
  }

  function formatDay(isoDate) {
    const [y, m, d] = String(isoDate || "").split("-").map(Number);
    if (!y || !m || !d) return "";
    return new Intl.DateTimeFormat(lang() === "si" ? "si-LK" : "en-GB", {
      day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
    }).format(new Date(Date.UTC(y, m - 1, d)));
  }

  function formatRange(start, end) {
    if (!start) return "";
    if (!end || end === start) return formatDay(start);
    const [y1, m1, d1] = start.split("-").map(Number);
    const [y2, m2, d2] = end.split("-").map(Number);
    if (y1 === y2 && m1 === m2 && lang() !== "si") {
      const month = new Intl.DateTimeFormat("en-GB", { month: "long", timeZone: "UTC" }).format(new Date(Date.UTC(y1, m1 - 1, 1)));
      return `${d1}–${d2} ${month} ${y1}`;
    }
    return `${formatDay(start)} – ${formatDay(end)}`;
  }

  function formatTime(raw) {
    const s = String(raw || "").trim();
    const m = /^(\d{1,2}):(\d{2})$/.exec(s);
    if (!m) return s;
    const h = Number(m[1]);
    if (h > 23) return s;
    if (lang() === "si") return `${String(h).padStart(2, "0")}:${m[2]}`;
    const ap = h >= 12 ? "PM" : "AM";
    return `${h % 12 || 12}:${m[2]} ${ap}`;
  }

  function whereLabel(course) {
    const place = course.location && !/^(online|virtual)$/i.test(course.location) ? course.location : "";
    if (course.format === "online") return place ? `${t("courses.online")} · ${place}` : t("courses.online");
    if (course.format === "hybrid") return place ? `${t("courses.hybrid")} · ${place}` : t("courses.hybrid");
    return place;
  }

  function badge(course) {
    if (course.section === "previous") {
      if (course.status === "cancelled") return ["cancelled", t("courses.cancelled")];
      return ["done", t("courses.completed")];
    }
    if (course.reg.open) return ["open", t("courses.registrationOpen")];
    if (course.reg.reason === "full") return ["full", t("courses.fullyBooked")];
    if (course.reg.reason === "closed") return ["closed", t("courses.registrationClosed")];
    return ["upcoming", t("courses.upcomingBadge")];
  }

  function registerHref(course) {
    if (course.registerUrl === "contact") {
      return `contact.html?subject=${encodeURIComponent(`Course registration: ${course.title}`)}`;
    }
    return course.registerUrl;
  }

  function isFlyer(course) {
    return !!course.project?.photoFiles?.length;
  }

  function photosFor(course) {
    let photos = [];
    if (state.media.length && course.project) photos = PROJECTS.photos(course.project, state.media);
    if (!photos.length && course.image) photos = [course.image];
    if (isFlyer(course)) photos = photos.filter((photo) => /previos-course-\d+/i.test(photo.src || ""));
    return photos.map((photo) => ({
      ...photo,
      alt: course.title,
      caption: isFlyer(course) ? "" : course.description,
    }));
  }

  function ordered(list, section) {
    const dated = (c) => (section === "previous" ? c.ends || c.starts : c.starts || c.ends) || "";
    return list.slice().sort((a, b) => {
      const da = dated(a);
      const db = dated(b);
      if (da && db && da !== db) return section === "previous" ? (da < db ? 1 : -1) : (da < db ? -1 : 1);
      if (da !== db) return da ? -1 : 1;
      return a.title.localeCompare(b.title);
    });
  }

  function hashSection() {
    const hash = decodeURIComponent(location.hash.slice(1));
    if (hash === "upcoming" || hash === "previous") return hash;
    return "";
  }

  function selectedSlug() {
    const hash = decodeURIComponent(location.hash.slice(1));
    if (!hash || hash === "upcoming" || hash === "previous") return "";
    return hash;
  }

  function facts(course) {
    const items = [];
    const when = [formatRange(course.starts, course.ends), course.startTime ? formatTime(course.startTime) : "", course.duration].filter(Boolean);
    if (when.length) items.push(["clock", when.join(" · ")]);
    const where = whereLabel(course);
    if (where) items.push(["pin", where]);
    if (course.section === "upcoming" && course.deadline) items.push(["clock", `${t("courses.deadline")} ${formatDay(course.deadline)}`]);
    return items;
  }

  function factList(course) {
    const items = facts(course);
    if (!items.length) return "";
    return `<ul class="course-facts">${items.map(([name, text]) => `<li>${icon(name)}<span>${esc(text)}</span></li>`).join("")}</ul>`;
  }

  function registerButton(course) {
    if (!course.reg.open) return "";
    const regHref = registerHref(course);
    const external = /^https?:\/\//i.test(regHref);
    return `<a class="btn btn--primary" href="${esc(regHref)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${esc(t("courses.register"))}</a>`;
  }

  function actions(course, forPreview) {
    const href = `${forPreview ? "courses.html" : ""}#${encodeURIComponent(course.slug)}`;
    const details = `<a class="btn ${course.reg.open ? "btn--secondary" : "btn--primary"}" href="${href}">${esc(t("courses.viewDetails"))}</a>`;
    return registerButton(course) + details;
  }

  function flyerIntro(courses) {
    const flyer = courses.find(isFlyer);
    if (!flyer) return "";
    const paras = flyer.description.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
    return `
      <section class="course-intro">
        <h2>${esc(flyer.title)}</h2>
        ${paras.map((p) => `<p>${esc(p)}</p>`).join("")}
      </section>`;
  }

  function card(course, { lead = false, preview = false } = {}) {
    const [kind, label] = badge(course);
    const open = !preview && course.slug === selectedSlug();
    const flyer = isFlyer(course);
    const href = `${preview ? "courses.html" : ""}#${encodeURIComponent(course.slug)}`;
    if (flyer) {
      return `
        <article class="course-card course-card--${course.section} course-card--flyer" id="course-${esc(course.slug)}"${open ? ' aria-current="true"' : ""}>
          <a class="photo" href="${href}" data-cover="${esc(course.slug)}" aria-label="${esc(course.title)}"></a>
        </article>`;
    }
    return `
      <article class="course-card course-card--${course.section}${lead ? " course-card--lead" : ""}" id="course-${esc(course.slug)}"${open ? ' aria-current="true"' : ""}>
        <div class="photo" data-cover="${esc(course.slug)}"></div>
        <div class="course-card__body">
          <div class="course-pills">
            <span class="badge">${esc(course.category)}</span>
            <span class="badge badge--${kind}">${esc(label)}</span>
          </div>
          <h3><a href="${href}">${esc(course.title)}</a></h3>
          <p class="course-card__blurb">${esc(course.description.replace(/\s+/g, " ").trim())}</p>
          ${factList(course)}
          <div class="course-card__actions">${actions(course, preview)}</div>
        </div>
      </article>`;
  }

  function detail(course) {
    const [kind, label] = badge(course);
    const paras = course.description.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
    const flyer = isFlyer(course);
    const highlights = flyer ? [] : (course.highlights || []).filter(Boolean);
    const back = course.section === "upcoming" ? "upcoming" : "previous";
    const project = course.project && !course.project.courseOnly
      ? `<a class="btn btn--secondary" href="projects.html#${esc(course.project.slug)}">${esc(t("courses.seeProject"))}</a>`
      : "";
    if (flyer) {
      return `
        <article class="course-detail course-detail--${course.section} course-detail--flyer" id="course-detail">
          <a class="text-link course-back" href="#${back}">${icon("prev")}${esc(t(back === "upcoming" ? "courses.backUpcoming" : "courses.backPrevious"))}</a>
          <div class="carousel" data-gallery="${esc(course.slug)}" hidden></div>
          <h2 id="course-detail-title" class="visually-hidden" tabindex="-1">${esc(course.title)}</h2>
        </article>`;
    }
    return `
      <article class="course-detail course-detail--${course.section}" id="course-detail">
        <div class="carousel" data-gallery="${esc(course.slug)}" hidden></div>
        <div class="course-detail__body">
          <a class="text-link course-back" href="#${back}">${icon("prev")}${esc(t(back === "upcoming" ? "courses.backUpcoming" : "courses.backPrevious"))}</a>
          <div class="course-pills">
            <span class="badge">${esc(course.category)}</span>
            <span class="badge badge--${kind}">${esc(label)}</span>
          </div>
          <h2 id="course-detail-title" tabindex="-1">${esc(course.title)}</h2>
          ${paras.map((p) => `<p>${esc(p)}</p>`).join("")}
          ${factList(course)}
          ${highlights.length ? `<div class="course-highlights"><h3>${esc(t("courses.highlights"))}</h3><ul>${highlights.map((item) => `<li>${icon("check")}<span>${esc(item)}</span></li>`).join("")}</ul></div>` : ""}
          ${registerButton(course) || project ? `<div class="btn-row">${registerButton(course)}${project}</div>` : ""}
        </div>
      </article>`;
  }

  function emptyBlock(section, filtered) {
    if (filtered) return `<div class="empty"><h2>${esc(t("courses.emptyFilter"))}</h2></div>`;
    if (section === "upcoming") {
      const toPrevious = state.courses.some((c) => present(c).section === "previous")
        ? `<a class="btn btn--primary" href="#previous">${esc(t("courses.seePrevious"))}</a>`
        : "";
      return `<div class="empty"><h2>${esc(t("courses.emptyUpcomingTitle"))}</h2><p>${esc(t("courses.emptyUpcomingBody"))}</p>${toPrevious}</div>`;
    }
    return `<div class="empty"><h2>${esc(t("courses.emptyPreviousTitle"))}</h2><p>${esc(t("courses.emptyPreviousBody"))}</p></div>`;
  }

  function mountPhotos(root) {
    root.querySelectorAll("[data-cover]").forEach((el) => {
      const course = state.courses.find((c) => c.slug === el.dataset.cover);
      const photo = course && photosFor(present(course))[0];
      if (!photo) {
        el.hidden = state.mediaReady;
        el.innerHTML = "";
        return;
      }
      el.hidden = false;
      el.innerHTML = `<img ${imgAttrs(photo, "(max-width: 900px) 100vw, 50vw")} alt="${esc(photo.alt || course.title)}" loading="lazy" decoding="async" />`;
    });
    root.querySelectorAll("[data-gallery]").forEach((el) => {
      const course = state.courses.find((c) => c.slug === el.dataset.gallery);
      const photos = course ? photosFor(present(course)) : [];
      if (photos.length < 1) { el.hidden = true; return; }
      el.hidden = false;
      carousel(el, photos, {
        label: t("courses.photos") ? `${course.title}. ${t("courses.photos")}` : course.title,
        sizes: "(max-width: 900px) 100vw, 60vw",
        eager: true,
        zoom: true,
      });
    });
  }

  let firstPaint = true;

  function renderPage() {
    const views = state.courses.map(present);
    const counts = {
      upcoming: views.filter((c) => c.section === "upcoming").length,
      previous: views.filter((c) => c.section === "previous").length,
    };
    const slug = selectedSlug();
    const opened = views.find((c) => c.slug === slug);
    let section = hashSection() || opened?.section || (counts.upcoming ? "upcoming" : "previous");
    if (state.section && state.section !== section) state.category = "all";
    state.section = section;

    const inSection = ordered(views.filter((c) => c.section === section), section);
    const cats = [...new Set(inSection.filter((c) => !isFlyer(c)).map((c) => c.category))].sort((a, b) => a.localeCompare(b));
    if (state.category !== "all" && !cats.includes(state.category)) state.category = "all";
    const shown = state.category === "all" ? inSection : inSection.filter((c) => !isFlyer(c) && c.category === state.category);

    const filters = cats.length > 1 ? `
      <div class="filters" role="group" aria-label="${esc(t("courses.categories"))}">
        ${[["all", t("courses.all")], ...cats.map((c) => [c, c])].map(([id, label]) =>
          `<button type="button" class="filter" data-course-cat="${esc(id)}" aria-pressed="${state.category === id}">${esc(label)}</button>`
        ).join("")}
      </div>` : "";

    const list = shown.length
      ? `<div class="course-grid">${shown.map((c, i) => card(c, { lead: i === 0 && !isFlyer(c) })).join("")}</div>`
      : emptyBlock(section, state.category !== "all");
    const intro = flyerIntro(inSection);

    page.innerHTML = `
      <div class="course-tabs" role="tablist" aria-label="${esc(t("courses.upcoming"))} / ${esc(t("courses.previous"))}">
        ${["upcoming", "previous"].map((id) => `
          <button type="button" class="course-tab" role="tab" id="tab-${id}" data-course-tab="${id}"
            aria-selected="${section === id}" aria-controls="course-panel" tabindex="${section === id ? "0" : "-1"}">
            ${esc(t("courses." + id))}<span class="course-tab__count">${counts[id]}</span>
          </button>`).join("")}
      </div>
      <div id="course-panel" role="tabpanel" aria-labelledby="tab-${section}">
        ${intro || `<p class="course-note">${esc(t(section === "upcoming" ? "courses.upcomingNote" : "courses.previousNote"))}</p>`}
        ${opened && opened.section === section && (state.category === "all" || opened.category === state.category) ? detail(opened) : ""}
        ${filters}
        ${list}
      </div>`;

    mountPhotos(page);

    const scroll = state.scrollDetail || (firstPaint && slug);
    firstPaint = false;
    state.scrollDetail = false;
    if (scroll) document.getElementById("course-detail")?.scrollIntoView({ block: "start" });
    if (state.focusDetail) {
      state.focusDetail = false;
      document.getElementById("course-detail-title")?.focus();
    }
    if (state.focusTab) {
      const tab = document.getElementById(`tab-${state.focusTab}`);
      state.focusTab = "";
      tab?.focus();
    }
  }

  function renderPreview() {
    const upcoming = ordered(state.courses.map(present).filter((c) => c.section === "upcoming"), "upcoming").slice(0, 2);
    if (!upcoming.length) {
      preview.innerHTML = `
        <div class="course-home-empty">
          <p>${esc(t("courses.homeEmpty"))}</p>
          <a class="text-link" href="courses.html#previous">${esc(t("courses.seePrevious"))} ${icon("arrow")}</a>
        </div>`;
      return;
    }
    preview.innerHTML = `<div class="course-grid">${upcoming.map((c) => card(c, { preview: true })).join("")}</div>`;
    mountPhotos(preview);
  }

  function render() {
    if (page) renderPage();
    if (preview) renderPreview();
  }

  if (page) {
    page.addEventListener("click", (e) => {
      const tab = e.target.closest("[data-course-tab]");
      if (tab) {
        const id = tab.dataset.courseTab;
        if (decodeURIComponent(location.hash.slice(1)) !== id) location.hash = id;
        return;
      }
      const filter = e.target.closest("[data-course-cat]");
      if (!filter) return;
      state.category = filter.dataset.courseCat;
      render();
    });
    page.addEventListener("keydown", (e) => {
      const tab = e.target.closest("[data-course-tab]");
      if (!tab || (e.key !== "ArrowRight" && e.key !== "ArrowLeft")) return;
      e.preventDefault();
      const next = tab.dataset.courseTab === "upcoming" ? "previous" : "upcoming";
      state.focusTab = next;
      if (decodeURIComponent(location.hash.slice(1)) !== next) location.hash = next;
      else render();
    });
    window.addEventListener("hashchange", () => {
      state.scrollDetail = !!selectedSlug();
      state.focusDetail = !!selectedSlug();
      render();
    });
  }

  document.addEventListener("iocpr:lang", () => render());

  window.IOCPR_COURSES = { build, todayISO, sectionOf, registration, parseCourseBody, parseSchedule };

  (async () => {
    let posts = [];
    try { posts = await window.WP.coursePosts(); } catch (err) { console.warn("[courses]", err); }
    state.courses = build(PROJECTS, posts);
    render();
    try { state.media = await window.WP.mediaAll(); } catch (err) { console.warn("[courses] photos", err); }
    state.mediaReady = true;
    render();
  })();
})();
