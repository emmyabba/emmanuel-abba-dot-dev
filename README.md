# Emmanuel Abba — Portfolio

Static site (plain HTML + CSS + a little JS). No build step, no backend.

## Files
```
index.html        Hero, stats, logos, services, selected work, About, Skills
experience.html   Experience timeline (with filters)
projects.html     Project cards
education.html    Education, certifications, languages, publications
contact.html      Contact links
blog.html         Blog listing (one card per project write-up)
blog/*.html       One post per project — drafts written from the CV, ready for your review
css/luxe.css      Styling for the site (the "Luxe" design): style.css + a Luxe layer at the end (section L)
css/style.css     The plain base stylesheet. No page loads it (css/luxe.css already contains it); kept for reference
js/main.js        Light/dark toggle, phone menu, active nav, filters
assets/projects/  Cover image for each project (dark gold SVG illustrations; swap for screenshots)
luxe/             Old /luxe/ addresses: tiny pages that forward to the same page on the main site
assets/           favicon + app icons, logo (logo.svg + logo-original.png), og-image.jpg, photo
sitemap.xml       List of pages for search engines
robots.txt        Crawler rules + sitemap location
site.webmanifest  App name/icons for phones
```

## Before you publish
Email, LinkedIn and GitHub links are filled in on every page.

**CV:** the site has no CV download (removed 7 Nov 2026 at your request): no hero button, no Contact card, no footer link.

**Project links:** the placeholder "View project" links were removed (they showed up as broken pages in Google). Where you have a live link, each project card and blog post has a comment showing the line to add, e.g. `<a class="project-link" href="https://...">View project</a>`.

## Design: Luxe, with light and dark mode (main design since 7 Nov 2026)
- **Look:** emerald-black and champagne gold in dark mode; warm paper, emerald ink and bronze gold in light mode. Cormorant Garamond for headings, Montserrat for text.
- **Light/dark:** dark is the default (`<html lang="en" data-theme="dark">` on every page). The sun/moon button in the header switches mode; the choice is remembered on that browser. The small script in each page's `<head>` applies a saved "light" choice before the page draws, so there is no flash.
- **Colours:** dark tokens are in section **L1** of `css/luxe.css`, light tokens in section **L12**. Paragraphs use `--text-2`, small labels (dates, nav, captions) use `--muted`. Every text colour passes WCAG AA in both modes.
- **Project covers** are dark gold illustrations in both modes (they read as framed plates on the light background).
- **New pages** start from any existing page, so they get `data-theme="dark"`, the toggle and the stylesheet `css/luxe.css` (`../css/luxe.css` in `blog/`).

## Old addresses
The `luxe/` folder now only holds forwarding pages for the old `/luxe/...` addresses. Delete it once nobody uses those links.

## Home page sections
Hero, stats, organisation logos, **Selected work** (4 featured projects: one large lead project and three cards), **What I can help you with** (6 services), About, Skills (one short row per area), and a closing contact box.
- **Services:** edit the text inside each `<li class="card service">` in `index.html`. "Delivered for" names real projects; keep it factual.
- **Selected work:** the same four projects are featured at the top of `projects.html`. Keep the two in step if you change them.
- **Testimonials:** a ready-made section is in `index.html`, hidden inside a comment. Add genuine quotes (with permission), then delete the `HIDE-START` and `HIDE-END` lines to show it.

## Project images
Each project has an illustrated cover in `assets/projects/<project>.svg`, used on the project cards, the home page, the blog list and at the top of each post. To use a real screenshot instead, save it as `assets/projects/<project>.webp` (16:9, about 1280×720) and change `.svg` to `.webp` in the `src` of that project's images.

## Organisation logos
The home page's "Organisations that have used my services" shows the logos in **two slow carousels moving in opposite directions** (19 organisations: 10 in row 1, 9 in row 2).
- **How it works:** each row has its logos once for screen readers, then two hidden copies (`aria-hidden="true"`, `alt=""`) so the loop is seamless on wide screens. Styles are in section **L13** of `css/luxe.css`; the speed is `--marquee-dur` (higher = slower; row 1 80s, row 2 72s).
- **Stopping the motion:** rows pause on hover, the "Pause logos" button stops them (WCAG requirement for moving content), and visitors whose device asks for reduced motion see a still grid.
- **Adding an organisation:** add a full `<li class="org has-logo">` (with alt text and name) to a row's first list, and a short copy (`alt=""`, no name) to that row's two hidden lists. Logos are trimmed and compressed (max 440×168 px); originals go in `assets/logos/originals/`. Check each organisation's logo-use guidelines first.
- Logos load after the rest of the page (`js/main.js` section 6), so they don't slow the first view.

## Google Analytics (required on every page)
Every page carries the Google Analytics 4 tag (measurement ID `G-4GTG1XBVGX`) in its `<head>`, directly after the `<meta name="viewport">` line. **Any new page or blog post must include it too**; copy it from any existing page:

```html
  <!-- Google Analytics 4 (gtag.js). Same snippet on every page; measurement ID G-4GTG1XBVGX -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-4GTG1XBVGX"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-4GTG1XBVGX');
  </script>
```
Check it works: open the live site, then Google Analytics → Reports → Realtime.

## Checklist for a new page or post
1. Copy an existing page of the same kind (a main page, or a post in `blog/`) so the nav, footer and Google tag come with it.
2. Update `<title>`, the description and the SEO block (canonical URL, `og:` and `twitter:` lines).
3. Confirm the Google Analytics tag is in the `<head>`.
4. Add the page's URL to `sitemap.xml`.
5. For a blog post: add its card to `blog.html` and fix the Previous/Next links.

## SEO
Every page has a search title and description, a canonical URL, link-preview tags (LinkedIn, WhatsApp, X, Slack) and structured data (schema.org) describing you and each page. Also included: `sitemap.xml`, `robots.txt`, `site.webmanifest`, app icons and `assets/og-image.jpg` (the 1200×630 preview image).
- **Domain:** everything assumes `https://emmanuelabba.dev`. If your domain differs, find-and-replace it across all `.html` files, `sitemap.xml` and `robots.txt`.
- **After going live:** submit `https://emmanuelabba.dev/sitemap.xml` in Google Search Console and Bing Webmaster Tools, and check a page with Google's Rich Results Test and LinkedIn's Post Inspector.
- **Editing a page title/description:** change both `<title>` / `<meta name="description">` and the matching `og:` and `twitter:` lines in the SEO block of that page.
- **New page or post:** follow the checklist above.

## Preview locally
Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Deploy
- **GitHub Pages:** push this folder to a repo → Settings → Pages → deploy from branch `main`, folder `/ (root)`.
- **Netlify:** drag this folder onto app.netlify.com/drop.
- **Vercel:** `vercel` in this folder (framework: Other, no build command).

## Blog posts
- Each post in `blog/` uses only facts from the CV. Read them through and add anything the CV doesn't cover — screenshots, lessons learned, extra results. A comment near the top of each post body shows where and how to add an image.
- To add a post: copy any file in `blog/`, edit it, then add a matching card to `blog.html`. Update the Previous/Next links at the bottom of the neighbouring posts.
- Pages inside `blog/` use `../` in front of every link (`../css/luxe.css`, `../index.html` …) because they sit one folder deeper.

## Design rules (from the quality audit, 30 Oct 2026)
- **Motion:** only the hero animates, once, on page load (slide-in, no fade from invisible, so Google can measure load speed). Don't add scroll fade-ups or hover "lift" effects The one exception is the slow organisation logo carousel you asked for (7 Nov 2026).
- **Phones:** a Menu button opens the links; without JavaScript the links show as a scrollable row.
- **Hero photo:** phones load `assets/emmanuel-abba-440.webp`, larger screens `emmanuel-abba.webp`. If you change the photo, replace both.
- Target: Lighthouse mobile 95+ with largest paint under 2 s.

## Editing tips
- Logo: `assets/logo.svg` is a vector version of your logo, used in the top bar. It is pasted inline in the header of every page (search for `class="logo"`), so its black parts turn light in dark mode while the red mark stays red. Resize it with `.brand .logo { height }` in `css/luxe.css`. If you have the original vector file (SVG/AI/PDF) from your designer, swap its paths in for the sharpest result.
- Change your photo: replace `assets/emmanuel-abba.webp` and `assets/emmanuel-abba.png` (keep the names). A transparent-background cut-out looks best. Resize it with `.portrait { width }` in `css/luxe.css`.
- Change the accent colour: `--accent` in section L1 (dark) and L12 (light) of `css/luxe.css`.
- Add a job: copy one `<li data-tags="...">` block in `experience.html`. Roles that ended before 2024 keep their bullets inside `<details class="job-more">`, which visitors open with "What I did"; printing shows them all. `data-tags` can include `lms`, `dev`, `design` (they drive the filter buttons).
- Add a project: copy one `<article class="card project">` block in `projects.html`.
- The nav and footer are repeated on each page — if you change one, change it on every page (including the posts in `blog/`).
# emmanuel-abba-dot-dev
