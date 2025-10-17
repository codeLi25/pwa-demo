self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open("pwa-demo-cache").then((cache) => {
      return cache.addAll([
        "/",
        "/index.html",
        "/css/styles.css",
        "/img/icons/icon-192x192.png",
        "/img/icons/icon-512x512.png"
      ]);
    })
  );
  console.log("✅ Service Worker instalado");
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
