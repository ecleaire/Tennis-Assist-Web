const CACHE_NAME = "tennis-assist-web-d1f0886b09e7";
const CORE = [
  "./",
  "./index.html",
  "./assets/DSEG7Modern-Bold-B_JOyP8w.woff2",
  "./assets/index-Cswsqb3A.js",
  "./assets/index-ouIr3okB.css",
  "./assets/playfield-BvIRyTeo.jpg",
  "./favicon.svg",
  "./manifest.webmanifest"
];
const OPTIONAL = [
  "./assets/jsQR-DDgRDtAc.js",
  "./assets/qr-general.png",
  "./assets/qr-history.png",
  "./assets/qr-judge.png",
  "./assets/robosports-finals-notice.pdf",
  "./assist_icon_512.png",
  "./data/news.json",
  "./data/rules_sections.json",
  "./data/team_list_example.csv",
  "./history/index.html",
  "./history/viewer-v2.css",
  "./history/viewer-v2.js",
  "./result-demo/app.js",
  "./result-demo/index.html",
  "./result-demo/style.css"
];

async function fetchNavigationWithTimeout(request, timeoutMs = 5000) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(request, { signal: controller.signal });
  } finally {
    clearTimeout(timeout);
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE)));
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key.startsWith("tennis-assist-web-") && key !== CACHE_NAME).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("message", (event) => {
  if (event.data?.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== self.location.origin) return;
  if (event.request.mode === "navigate") {
    event.respondWith(
      fetchNavigationWithTimeout(event.request).then(async (response) => {
        if (response.ok) {
          const copy = response.clone();
          await caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {});
        }
        return response;
      }).catch(async () => (await caches.match(event.request, { ignoreSearch: true })) ||
        (await caches.match(new URL("index.html", url))) || Response.error()),
    );
    return;
  }
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => cached || fetch(event.request).then((response) => {
      const path = url.pathname.split("/").pop() ?? "";
      const shouldRuntimeCache = response.ok && (
        url.pathname.includes("/assets/") ||
        url.pathname.includes("/data/") ||
        OPTIONAL.some((asset) => url.pathname.endsWith(asset.slice(1))) ||
        CORE.some((asset) => url.pathname.endsWith(asset.slice(1))) ||
        path === "manifest.webmanifest" ||
        path.endsWith(".png") ||
        path.endsWith(".svg")
      );
      if (shouldRuntimeCache) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
      }
      return response;
    }).catch(() => cached)),
  );
});
