# IOCPR — Website

Modern, responsive website for the **International Organization for Crime Prevention and Rehabilitation (IOCPR)**.

- **Frontend:** plain HTML + CSS + vanilla JavaScript — no build step.
- **Backend (headless CMS):** the WordPress site at `https://iocpr.online` via its public REST API.
- **Hosting:** Vercel (static).

> _“A Hand to Reform, A World Without Crime.”_

**Content editors:** see [`USER_GUIDE.md`](USER_GUIDE.md) for how to upload images in WordPress and set Alt Text so photos appear in Gallery, Projects, and Home.

---

## Project structure

```
iocpr-web/
├── USER_GUIDE.md         # How to upload & tag images in WordPress
├── index.html            # Home
├── about.html            # Story, mission, vision, values, leadership messages
├── programs.html         # The six core programmes
├── courses.html          # Upcoming and previous courses
├── projects.html         # Projects with photo carousels
├── impact.html           # How impact is measured
├── gallery.html          # Live photo gallery (WordPress media)
├── news.html             # Live news feed (WordPress posts)
├── get-involved.html     # Volunteer / partner / fundraise form
├── contact.html          # Contact form + map
├── 404.html              # Not-found page
├── vercel.json           # Clean URLs, caching & security headers
└── assets/
    ├── icons.svg         # Icon set, used as icons.svg#name
    ├── css/styles.css    # Full design system
    └── js/
        ├── config.js        # Site config, contact details, social links
        ├── i18n.js          # English / Sinhala strings
        ├── projects-data.js # Project titles and descriptions (edit projects here)
        ├── wp.js            # WordPress REST client (posts, media)
        ├── ui.js            # Header/footer, menu, carousel, lightbox, dialogs
        ├── media.js         # Fills photo slots on Home, About, Programmes, Impact
        ├── projects.js      # Projects page
        ├── courses.js       # Upcoming and previous courses
        ├── gallery.js       # Gallery filters and paging
        ├── news.js          # News page
        └── forms.js         # Contact / Get involved forms
```

When you change a CSS or JS file, raise the `?v=` number on its links in every
HTML page so returning visitors get the new version.

**Colour use:** `--brand` and `--accent` are too light for text on white. Use
`--brand-900` for links and buttons, and keep the light blues for shapes and dark
backgrounds.

The header and footer are injected by `ui.js` into the `#site-header` / `#site-footer`
placeholders, so the navigation stays consistent across every page — edit it in one place.

---

## How the WordPress backend is used

Dynamic sections load live from WordPress so the team can manage them in `wp-admin`:

| Section | Source endpoint |
|---------|-----------------|
| News & Highlights | `GET /wp-json/wp/v2/posts` |
| Gallery | `GET /wp-json/wp/v2/media?media_type=image` |
| Courses | Previous-course flyer programmes in `projects-data.js`, plus posts in the WordPress category `courses` |

All requests are read-only and fail gracefully — if the API is unreachable the
section shows a friendly placeholder instead of breaking the page.

To point the site at a different WordPress install, edit one line in
[`assets/js/config.js`](assets/js/config.js):

```js
WP_BASE: "https://iocpr.online/wp-json",
```

### CORS
The IOCPR WordPress install already sends CORS headers, so the browser can fetch
the REST API cross-origin. If you move to a WordPress host that blocks this, add
to the theme's `functions.php`:

```php
add_action('rest_api_init', function () {
  remove_filter('rest_pre_serve_request', 'rest_send_cors_headers');
  add_filter('rest_pre_serve_request', function ($value) {
    header('Access-Control-Allow-Origin: *');
    header('Access-Control-Allow-Methods: GET');
    return $value;
  });
});
```

---

## Run locally

No build needed — just serve the folder over HTTP (opening `file://` will block `fetch`):

```bash
cd iocpr-web
python3 -m http.server 5500
# then open http://localhost:5500
```

---

## Deploy to Vercel

1. Push this folder to a Git repository (GitHub/GitLab/Bitbucket).
2. In Vercel, **New Project → Import** the repo.
3. Framework preset: **Other**. Leave build command empty; output directory `.`.
4. Deploy. `vercel.json` enables clean URLs (`/about` instead of `/about.html`),
   long-term caching for assets, and basic security headers.

Or from the CLI:

```bash
npm i -g vercel
vercel        # preview
vercel --prod # production
```

---

## Forms

The Contact and Get involved forms post to **Contact Form 7** on the WordPress
site, using the form ID in `config.js` (`CF7.formId`). The form there needs the
fields `your-name`, `your-email`, `your-subject` and `your-message`.

> The Contact Form 7 plugin must be installed and active on the WordPress site.
> To check, open `https://iocpr.online/wp-json/` and look for `contact-form-7/v1`.

If WordPress cannot accept a message, the visitor is told it was not sent and is
offered a button that opens the same message in their email app.
