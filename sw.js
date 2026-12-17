const cacheName = "insani-app-2.1";
const files = [
  "./",
  "index.html",
  "app.js",
  "phase2.js",
  "cloud.js",
  "supabase.js",
  "style.css",
  "icons.js",
  "library.js",
  "display.ttf",
  "athlete.jpg",
  "manifest.webmanifest",
  "mark.svg",
];
self.addEventListener("install", (event) =>
  event.waitUntil(
    caches
      .open(cacheName)
      .then((c) => c.addAll(files))
      .then(() => self.skipWaiting()),
  ),
);
self.addEventListener("activate", (event) =>
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys())
        if (key.startsWith("insani-app-") && key !== cacheName)
          await caches.delete(key);
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (
    event.request.method !== "GET" ||
    !files.some(
      (f) =>
        new URL(f, self.registration.scope).href === url.origin + url.pathname,
    )
  )
    return;
  event.respondWith(
    caches
      .open(cacheName)
      .then(
        async (c) =>
          (await c.match(url.origin + url.pathname)) || fetch(event.request),
      ),
  );
});
