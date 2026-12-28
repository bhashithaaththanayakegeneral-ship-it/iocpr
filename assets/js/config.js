/* Global site configuration ------------------------------------------------
   The WordPress backend powers dynamic sections (News + Gallery) via the
   public REST API. Change WP_BASE to point at a different WordPress install. */
window.IOCPR = {
  WP_BASE: "https://iocpr.online/wp-json",
  /* Contact Form 7 — shortcode hash 8c4c6a1; REST API needs numeric post ID */
  CF7: {
    formId: "3626",
  },
  /* Photos that stay in WordPress but never show on the site.
     Use the file name without its size (-1024x681) or extension (.jpg). */
  HIDDEN_PHOTOS: ["PHOTO-2026-07-28-21-41-02-7"],
  ORG: {
    name: "IOCPR",
    full: "International Organization for Crime Prevention and Rehabilitation",
    tagline: "A Hand to Reform, A World Without Crime.",
    email: "iocproffice@gmail.com",
    phones: [
      { label: "077 002 3624", tel: "+94770023624" },
      { label: "077 002 3654", tel: "+94770023654" },
    ],
    address: "Himbutana, Battaramulla, Sri Lanka",
    logo: "https://iocpr.online/wp-content/uploads/2026/07/IOCRP-scaled-1.png",
    logoSmall: "https://iocpr.online/wp-content/uploads/2026/07/IOCRP-scaled-1-150x150.png",
    founded: "2025",
    /* The footer only shows links that point at a real profile, so replace
       these bare addresses with full profile URLs to make them appear. */
    social: {
      facebook: "https://facebook.com/",
      instagram: "https://instagram.com/",
      linkedin: "https://linkedin.com/",
      youtube: "https://www.youtube.com/@iocprofficial",
    },
    socialNames: { facebook: "Facebook", instagram: "Instagram", linkedin: "LinkedIn", youtube: "YouTube" },
  },
};
