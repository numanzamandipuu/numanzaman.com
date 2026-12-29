# Website optimization log

Branch: `site-optimization`, started 2026-12-29. Undo any group with `git revert <commit>` (newest first).

## 1. Bugs and search ("Fix broken trailing-slash links...")
- Image and link paths now start with `/`. Before, thumbnails, the About photo and service links broke on URLs ending in `/`.
- One URL style, no trailing slash: `astro.config.mjs` and `vercel.json` (`/about/` redirects to `/about`).
- Each page has its own canonical URL, title, description and link-preview (Open Graph) tags. Set them with `title` and `description` on `<BaseLayout>`.
- System Design page: the "SolidWorks CAD Modeling" link now goes to `/services/cad`.
- One `<h1>` (the page title) and one `<main>` per page.
- Removed `src/pages/whatsapp.astro`, an exact copy of the contact page. The `/whatsapp` redirect in `vercel.json` stays.

## 2. Repository ("Stop tracking generated Astro output")
- `dist/` and `.astro/` are no longer in git. The files stay on disk and Vercel builds its own.

## 3. Speed and accessibility ("Optimize images, fonts, icons and scripts...")
- Site images moved to `src/assets/img`. Use `<Img file="portfolio/1.webp" alt="..." />` for resized, lazy-loaded WebP.
- Icons are inline SVGs: `<Icon name="box" />`, names from icons.getbootstrap.com.
- Fonts are self-hosted, only the weights in use.
- CSS and `main.js` moved to `src/styles` and `src/scripts`, so filenames change with content and visitors never get a stale copy.
- Swiper and GLightbox load only on pages that ask for them (`libs` on `<BaseLayout>`).
- Isotope, imagesLoaded, Waypoints, Bootstrap JS, the icon font and `@astrojs/db` removed. Filters and skill bars are now a few lines in `main.js`.
- Labels on icon links and form fields; menu, filters and FAQ work by keyboard; alt text on every image.

Homepage first load: about 1.1 MB before, about 250 KB after (images further down load on scroll).

## 4. Follow-up ("Remove unused files and set location to Rajshahi")
- Structured data address changed from Dhaka to Rajshahi, matching the contact page.
- Deleted unused files: `hero-img.png`, `hero-img.webp`, `certificates/profile-1.webp`, `certificates/profile-square-2.webp`, `misc/signature-1.webp`, `services/services-1..3.webp` and `backup main.css`. Get one back with `git checkout f770c72 -- "public/assets/img/hero-img.png"`.

## Checks
- 24 pages build; all 969 internal links and assets resolve.
- Checked in a browser: homepage, portfolio, a project page, about, services; desktop and phone widths; filters, lightbox, menu, FAQ, skill bars.
- Not checked: contact form submission, and the trailing-slash redirect (it only runs on Vercel).

## Open
- The 14 project pages could share one template.
