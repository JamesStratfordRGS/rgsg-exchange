# The RGSG Exchange

Interactive revision tools for A Level Economics and Business (Edexcel 9EC0 and 9BS0).

## What's in this folder

- `index.html` – the home page
- `economics.html`, `business.html` – the two subject pages
- `economics-theme-1.html` … `business-theme-4.html` – the eight theme pages
- `activities/` – the activity files, one folder per subject
- `assets/catalogue.js` – **the list of activities, the only file you edit**
- `assets/site.css`, `assets/site.js` – the look and the page logic (no need to touch)

## Adding a new activity

1. Upload the activity's `.html` file into `activities/economics/` or `activities/business/`.
   Use a short name with hyphens, e.g. `price-elasticity.html`.
2. Open `assets/catalogue.js`, copy an existing line in the `activities` list, paste it
   underneath and change the subject, theme, section, title, type, description and file path.
3. Commit the change. The site updates within a minute or two.

## Putting it online with GitHub Pages

1. Create a new **public** repository on GitHub, e.g. `rgsg-exchange`.
2. Click **Add file → Upload files** and drag in everything in this folder
   (keep the `activities` and `assets` folders as they are). Commit.
3. Go to **Settings → Pages**. Under *Build and deployment*, choose
   **Deploy from a branch**, branch **main**, folder **/ (root)**. Save.
4. After a minute the site is live at `https://<your-username>.github.io/rgsg-exchange/`.

## About us, feedback form and visitor stats

- `about.html` is the About us page. Its text lives in `assets/site.js` (search for "about").
- **Feedback form:** paste your Microsoft Form link into `feedback: ""` at the top of
  `assets/catalogue.js`. The "Suggest an activity" links then appear at the top of every page,
  in the footer and on the About page.
- **Visitor stats (GoatCounter):** every page ends with a GoatCounter line using the code
  `rgsg-exchange`. Sign up at goatcounter.com with that code and see the stats at
  https://rgsg-exchange.goatcounter.com. When you add a new activity, paste the same line
  just before `</body>`:
  `<script data-goatcounter="https://rgsg-exchange.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>`

## Getting found on Google

`sitemap.xml` lists every page and `robots.txt` points to it. In Google Search Console, add
`https://jamesstratfordrgs.github.io/rgsg-exchange/`, verify it, then submit `sitemap.xml`.
Add new activity pages to `sitemap.xml` when you add them.
