/* Offline cache for the app shell (pages, CSS, JS, small icons). Photos are cached as they are viewed.
   Bump CACHE when you change the SHELL list so visitors get the new files. */
const CACHE = "taskpay-v3";
const SHELL = [
  "apps.html",
  "assets/icons/apple-touch-icon.png",
  "assets/icons/apps/google.svg",
  "assets/icons/apps/instagram.svg",
  "assets/icons/apps/whatsapp.svg",
  "assets/icons/favicon-16.png",
  "assets/icons/favicon-32.png",
  "assets/icons/favicon.ico",
  "assets/icons/icon-192.png",
  "assets/images/brand/logo-mark-96.webp",
  "css/base.css",
  "css/cards.css",
  "css/footer.css",
  "css/header.css",
  "css/hero.css",
  "css/modal.css",
  "hotels.html",
  "index.html",
  "js/components/app-catalog.js",
  "js/components/app-review-modal.js",
  "js/components/auth-gate.js",
  "js/components/brand-mark.js",
  "js/components/hotel-grid.js",
  "js/components/hotel-review-modal.js",
  "js/components/install-rail.js",
  "js/components/latest-reviews.js",
  "js/components/modal.js",
  "js/components/site-shell.js",
  "js/components/video-guide.js",
  "js/config.js",
  "js/data/apps.js",
  "js/data/hotels.js",
  "js/data/reviews.js",
  "js/pages/apps.js",
  "js/pages/home.js",
  "js/pages/hotels.js",
  "js/services/storage.js",
  "js/state.js",
  "js/utils.js",
  "manifest.webmanifest"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
