const CACHE_NAME = "villain-wins-pwa-v1";
const URLS_TO_CACHE = [
  "/",
  "/index.html",
  "/landing/",
  "/landing/index.html",
  "/book/",
  "/book/index.html",
  "/english/",
  "/english/index.html",
  "/kratko-o-knige/",
  "/kratko-o-knige/index.html",
  "/landing.css",
  "/styles.css",
  "/shortly.css",
  "/script.js",
  "/home.js",
  "/assets/favicon.svg",
  "/assets/077a1dbf-3dd2-4583-a02a-7960a24d958e.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(URLS_TO_CACHE))
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) {
        return cached;
      }

      return fetch(event.request).then((response) => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return response;
      }).catch(() => caches.match("/landing/index.html"));
    })
  );
});
