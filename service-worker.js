
const CACHE_NAME = "gramroute-v1";

const APP_FILES = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./manifest.webmanifest",
  "./icon.svg"
];

// Install: save the app files.
self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(APP_FILES);
    })
  );

  self.skipWaiting();
});

// Activate: remove old GramRoute caches.
self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (cacheNames) {
      return Promise.all(
        cacheNames.map(function (cacheName) {
          if (
            cacheName.startsWith("gramroute-") &&
            cacheName !== CACHE_NAME
          ) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );

  self.clients.claim();
});

// Fetch: load saved files when possible.
self.addEventListener("fetch", function (event) {
  const request = event.request;

  // Only handle normal page and file requests.
  if (request.method !== "GET") {
    return;
  }

  const requestURL = new URL(request.url);

  // Leave external services to the browser.
  if (requestURL.origin !== self.location.origin) {
    return;
  }

  // For page navigation, try the internet first.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then(function (response) {
          if (response.ok) {
            const copy = response.clone();

            caches.open(CACHE_NAME).then(function (cache) {
              cache.put("./index.html", copy);
            });
          }

          return response;
        })
        .catch(function () {
          return caches.match(request).then(function (cachedPage) {
            return cachedPage || caches.match("./index.html");
          });
        })
    );

    return;
  }

  // For CSS, JavaScript, icons and other saved files:
  // use the cache first.
  event.respondWith(
    caches.match(request).then(function (cachedFile) {
      if (cachedFile) {
        return cachedFile;
      }

      return fetch(request);
    })
  );
});
