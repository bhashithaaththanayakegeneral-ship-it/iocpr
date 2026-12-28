/* Simple i18n (English/Sinhala) -------------------------------------------
   Usage:
   - Add `data-i18n="key.path"` to elements whose text should translate.
   - For attributes (placeholder/aria-label/etc) use:
       data-i18n="key.path" data-i18n-attr="placeholder"
   - Language stored in localStorage key: iocpr_lang ("en" | "si")
*/
(function () {
  const STORAGE_KEY = "iocpr_lang";

  const DICT = {
    en: {
      nav: {
        home: "Home",
        about: "About",
        programs: "Programmes",
        courses: "Courses",
        projects: "Projects",
        impact: "Impact",
        gallery: "Gallery",
        news: "News",
        join: "Join us",
        contact: "Contact",
      },
      common: {
        joinUs: "Join us",
        getInvolved: "Get involved",
        contactUs: "Contact us",
        home: "Home",
        language: "Language",
        english: "English",
        sinhala: "සිංහල",
      },
      footer: {
        blurb:
          "International Organization for Crime Prevention and Rehabilitation. Working to prevent crime, rehabilitate offenders and build safer, more just communities.",
        explore: "Explore",
        aboutUs: "About us",
        ourPrograms: "Our programmes",
        ourImpact: "Our impact",
        newsHighlights: "News & highlights",
        getInvolved: "Get involved",
        volunteer: "Volunteer",
        partner: "Partner with us",
        rights: "All rights reserved.",
      },
      courses: {
        homeTitle: "Courses and training",
        homeLink: "Browse courses",
        homeEmpty: "There are no upcoming courses right now.",
        upcoming: "Upcoming",
        previous: "Previous",
        upcomingNote: "Courses and training that are still ahead.",
        previousNote: "Programmes already delivered — our workshops, training and courses to date.",
        viewDetails: "View details",
        register: "Register now",
        seePrevious: "See previous courses",
        seeUpcoming: "See upcoming courses",
        seeProject: "See on the projects page",
        backUpcoming: "Back to upcoming courses",
        backPrevious: "Back to previous courses",
        all: "All",
        categories: "Course categories",
        emptyUpcomingTitle: "No upcoming courses right now",
        emptyUpcomingBody: "When a course is scheduled, it appears here on its own. Completed programmes stay under Previous, and a course moves there after its date has passed.",
        emptyPreviousTitle: "No previous courses yet",
        emptyPreviousBody: "Courses move here automatically once their date has passed.",
        emptyFilter: "No courses in this category.",
        completed: "Completed",
        registrationOpen: "Registration open",
        registrationClosed: "Registration closed",
        fullyBooked: "Fully booked",
        cancelled: "Cancelled",
        upcomingBadge: "Upcoming",
        date: "Date",
        time: "Starts",
        duration: "Duration",
        where: "Where",
        online: "Online",
        hybrid: "Online and in person",
        inPerson: "In person",
        deadline: "Register by",
        highlights: "Highlights",
        photos: "Photographs",
      },
      pages: {
        courses: {
          title: "Courses — IOCPR",
          h1: "Courses and training programmes.",
          lead: "See what is coming up, and look back at the workshops and courses IOCPR has already delivered.",
        },
        news: {
          title: "News & Highlights — IOCPR",
          crumb: "Home / News",
          eyebrow: "News & highlights",
          h1: "Stories of prevention, reform and hope.",
          p: "Updates from our programmes, partnerships and the communities we serve.",
        },
      },
    },
    si: {
      nav: {
        home: "මුල් පිටුව",
        about: "අප ගැන",
        programs: "වැඩසටහන්",
        courses: "පාඨමාලා",
        projects: "ව්‍යාපෘති",
        impact: "ඵලදායීතාව",
        gallery: "ගැලරිය",
        news: "පුවත්",
        join: "එකතු වන්න",
        contact: "අප අමතන්න",
      },
      common: {
        joinUs: "එකතු වන්න",
        getInvolved: "සම්බන්ධ වන්න",
        contactUs: "අප අමතන්න",
        home: "මුල් පිටුව",
        language: "භාෂාව",
        english: "English",
        sinhala: "සිංහල",
      },
      footer: {
        blurb:
          "අන්තර්ජාතික අපරාධ වැළැක්වීම හා පුනරුත්ථාපනය සඳහා වූ සංවිධානය. අපරාධ වැළැක්වීම, වරදකරුවන් පුනරුත්ථාපනය කිරීම සහ ආරක්ෂිත, සාධාරණ සමාජ ගොඩනැගීම සඳහා කටයුතු කරයි.",
        explore: "අධ්‍යයනය කරන්න",
        aboutUs: "අප ගැන",
        ourPrograms: "අපගේ වැඩසටහන්",
        ourImpact: "අපගේ ඵලදායීතාව",
        newsHighlights: "පුවත් හා විශේෂාංග",
        getInvolved: "සම්බන්ධ වන්න",
        volunteer: "ස්වේච්ඡා සේවකයෙකු වන්න",
        partner: "අප සමඟ හවුල් වන්න",
        rights: "සියලු හිමිකම් ඇවිරිණි.",
      },
      courses: {
        homeTitle: "පාඨමාලා සහ පුහුණුව",
        homeLink: "පාඨමාලා බලන්න",
        homeEmpty: "දැනට ඉදිරි පාඨමාලා නැත.",
        upcoming: "ඉදිරි",
        previous: "පැවති",
        upcomingNote: "තවම පැවැත්වීමට ඇති පාඨමාලා සහ පුහුණු වැඩසටහන්.",
        previousNote: "දැනටමත් පවත්වා ඇති වැඩමුළු, පුහුණු සහ පාඨමාලා.",
        viewDetails: "විස්තර බලන්න",
        register: "දැන් ලියාපදිංචි වන්න",
        seePrevious: "පැවති පාඨමාලා බලන්න",
        seeUpcoming: "ඉදිරි පාඨමාලා බලන්න",
        seeProject: "ව්‍යාපෘති පිටුවේ බලන්න",
        backUpcoming: "ඉදිරි පාඨමාලා වෙත",
        backPrevious: "පැවති පාඨමාලා වෙත",
        all: "සියල්ල",
        categories: "පාඨමාලා වර්ග",
        emptyUpcomingTitle: "දැනට ඉදිරි පාඨමාලා නැත",
        emptyUpcomingBody: "පාඨමාලාවක් සැලසුම් කළ විට එය මෙහි ඉබේ පෙනේ. අවසන් වැඩසටහන් පැවති පාඨමාලා යටතේ පවතී. දිනය ගෙවී ගිය පසු පාඨමාලාවක් එහි යයි.",
        emptyPreviousTitle: "තවම පැවති පාඨමාලා නැත",
        emptyPreviousBody: "දිනය ගෙවී ගිය පසු පාඨමාලා මෙහි ඉබේ පෙනේ.",
        emptyFilter: "මෙම වර්ගයේ පාඨමාලා නැත.",
        completed: "අවසන්",
        registrationOpen: "ලියාපදිංචිය විවෘතයි",
        registrationClosed: "ලියාපදිංචිය අවසන්",
        fullyBooked: "ඉඩ නැත",
        cancelled: "අවලංගුයි",
        upcomingBadge: "ඉදිරි",
        date: "දිනය",
        time: "ආරම්භය",
        duration: "කාලය",
        where: "ස්ථානය",
        online: "මාර්ගගතව",
        hybrid: "මාර්ගගතව සහ ස්ථානයේ",
        inPerson: "ස්ථානයේ",
        deadline: "ලියාපදිංචි විය යුත්තේ",
        highlights: "විශේෂාංග",
        photos: "ඡායාරූප",
      },
      pages: {
        courses: {
          title: "පාඨමාලා — IOCPR",
          h1: "පාඨමාලා සහ පුහුණු වැඩසටහන්.",
          lead: "ඉදිරියට ඇති දෑ බලන්න, සහ IOCPR දැනටමත් පවත්වා ඇති වැඩමුළු සහ පාඨමාලා ආපසු බලන්න.",
        },
        news: {
          title: "පුවත් හා විශේෂාංග — IOCPR",
          crumb: "මුල් පිටුව / පුවත්",
          eyebrow: "පුවත් හා විශේෂාංග",
          h1: "වැළැක්වීම, ප්‍රතිසංස්කරණය සහ බලාපොරොත්තුවේ කතා.",
          p: "අපගේ වැඩසටහන්, හවුල්කාරීත්වයන් සහ අප සේවය කරන සමාජයන්ගෙන් යාවත්කාලීන තොරතුරු.",
        },
      },
    },
  };

  function get(obj, path) {
    return path.split(".").reduce((acc, k) => (acc && acc[k] != null ? acc[k] : undefined), obj);
  }

  function getLang() {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === "si" ? "si" : "en";
  }

  function setLang(lang) {
    localStorage.setItem(STORAGE_KEY, lang === "si" ? "si" : "en");
    applyI18n();
    document.dispatchEvent(new CustomEvent("iocpr:lang", { detail: { lang: getLang() } }));
  }

  function t(key) {
    const lang = getLang();
    return get(DICT[lang], key) ?? get(DICT.en, key) ?? null;
  }

  function applyI18n(root = document) {
    const lang = getLang();
    document.documentElement.lang = lang === "si" ? "si" : "en";

    root.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const attr = el.getAttribute("data-i18n-attr");
      const val = key ? t(key) : null;
      if (!val) return;
      if (attr) el.setAttribute(attr, val);
      else el.textContent = val;
    });

    // update any active language toggles
    root.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
      const btnLang = btn.getAttribute("data-lang-toggle");
      btn.setAttribute("aria-pressed", String(btnLang === lang));
      btn.classList.toggle("active", btnLang === lang);
    });
  }

  window.IOCPR_I18N = { t, getLang, setLang, applyI18n };
})();

