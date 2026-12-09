# TaskPay

Static website: plain HTML, CSS and JavaScript. No build step, no dependencies.
Sign up and sign in happen on LipaHub. The "powered by LipaHub" disclaimer lives in the footer only (`js/components/site-shell.js`).

## Run it

Serve the folder (needed for the service worker):

    python3 -m http.server 8000

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Home: hero, featured hotels and apps, how it works, latest reviews |
| `hotels.html` | All 76 hotels with search, country filter and "show more" |
| `apps.html` | App catalogue with search, sort and category chips |

## LipaHub sign up / sign in

- Sign up: https://lipahub.com/register.php  ·  Sign in: https://lipahub.com/login.php
- Change them in `js/config.js` (`lipahub`). Any link with `data-lipahub="register"` or
  `data-lipahub="login"` is pointed at those URLs when the page loads.
- TaskPay can't see whether someone is signed in, so the review dialogs show a
  "Sign up" prompt. Set `allowGuestReviews: true` in `js/config.js` to show the
  review form to everyone instead (reviews are then stored only in the visitor's browser).

## Structure

    css/        base (tokens, buttons, inputs), header, hero, cards (grids, cards, sections),
                modal, footer
    js/
      config.js              LipaHub links, contact links, video guide URL, page sizes
      data/                  hotels.js, apps.js, reviews.js
      services/storage.js    Reviews saved in this browser (only when guest reviews are on)
      components/            site-shell (header/footer), auth-gate (LipaHub prompt), grids, dialogs
      pages/                 One small entry file per page
    assets/
      images/brand/          hero-home/apps/hotels-{640,960,1280}.webp are the hero banners
      images/hotels/         Hotel photos
      images/flags/          Country flags
      icons/                 Favicon and app icons, apps/ = app logos
    manifest.webmanifest, sw.js, robots.txt, sitemap.xml

## Things to know

- **Hero banners:** the originals (`taskpay-hero-image.webp`, `taskpay-apps-hero.webp`,
  `taskpay-hotels-hero.webp`) are kept but not used directly. To change a banner, resize it to
  640 / 960 / 1280 px wide and save it as `hero-<home|apps|hotels>-<width>.webp`.
- **Font:** Plus Jakarta Sans is loaded from Google Fonts, with a system-font fallback.
- **Offline cache:** `sw.js` caches pages, CSS, JS and small icons. If you add or remove a file
  in those folders, update the `SHELL` list and bump `CACHE`.
- **Reviews** shown on the site are hard-coded in `js/data/reviews.js`.
- `showSeedRatings` in `js/config.js` is `false`, so only reviews written on TaskPay are counted.
- Set `videoGuideUrl` in `js/config.js` to show a "Watch a quick guide" section on the home page.
- Only 3 app logos exist (`assets/icons/apps/`); other apps show a coloured letter tile. Add
  `<app-id>.svg|jpg` there and list the id in `appLogos` (`js/config.js`) to replace a tile.
- Domain `taskpay.co.ke` (canonical links, sitemap) and the WhatsApp links come from your earlier
  TaskPay page; change them in the page `<head>`s and `js/config.js` if needed.
