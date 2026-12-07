# The RGSG Exchange

Interactive revision tools for A Level Economics and Business (Edexcel 9EC0 and 9BS0).

## What's in this folder

- `index.html` – the home page
- `economics.html`, `business.html` – the two subject pages
- `economics-theme-1.html` … `business-theme-4.html` – the eight theme pages
- `economics-revision.html`, `business-revision.html` – whole-course revision resources (listed in the `revision` part of `catalogue.js`)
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
