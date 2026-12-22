// Offline support for My Money.
// Raise CACHE with every app version (it matches APP_VERSION in index.html), so phones drop the old copy.
const CACHE = "my-money-1.20.0";
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png", "./nunito.woff2"];
const WAIT = 4000; // on a very slow connection, open the saved copy after this long
const HOME = new URL("./", self.location).pathname;

self.addEventListener("install", (e) => {
  // "reload" skips the browser's own cache, which may still hold the previous version
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("my-money-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request, url = new URL(req.url);
  // Only this app's own files. Price lookups to Finnhub always go straight to the network.
  if (req.method !== "GET" || url.origin !== self.location.origin) return;

  if (req.mode === "navigate") {
    // Only the app's own page is saved. Other files opened by address, such as the font licence, are left alone.
    if (url.pathname !== HOME && url.pathname !== HOME + "index.html") return;
    // Network first so updates arrive. The saved copy opens if that fails, errors or takes too long.
    const saved = () => caches.match("./index.html");
    const online = fetch(req).then(async (res) => {
      if (!res.ok) return (await saved()) || res;
      const copy = res.clone();
      await caches.open(CACHE).then((c) => c.put("./index.html", copy)).catch(() => {});
      return res;
    });
    const late = new Promise((done) => setTimeout(done, WAIT)).then(saved);
    e.waitUntil(online.catch(() => {}));
    e.respondWith(Promise.race([online.catch(saved), late.then((hit) => hit || online)]).then((res) => res || Response.error()));
    return;
  }
  // Icons, the font and the manifest: saved copy first
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req)));
});
