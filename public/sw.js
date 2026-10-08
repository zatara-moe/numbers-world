/*
 * Numbers World service worker: lets the site install as an app and work
 * offline. Nothing personal is stored here; the birth date and notes live in
 * the browser's own storage on the device, never in this cache.
 *
 *  - Pages: network first, so readers always get the newest version online;
 *    the saved copy when offline; the offline page if a page was never opened.
 *  - Built files (/_astro/, fonts, icons): cache first. Their names change
 *    with every build, so a cached copy is never stale.
 *  - Bump VERSION to clear old caches after a large change.
 */
const VERSION = 'nw-v4';
const PAGES = `${VERSION}-pages`;
const ASSETS = `${VERSION}-assets`;
const CORE = ['/', '/offline/', '/story/', '/learn/', '/calculator/', '/pinnacles/', '/today/', '/me/', '/angel-numbers/', '/numbers/', '/life-path/'];

// Cache a page and every built file it needs (including the shared code its
// scripts import), so it also works offline.
async function cacheAssets(start) {
  const cache = await caches.open(ASSETS);
  const seen = new Set();
  const queue = [...start];
  while (queue.length) {
    const a = queue.shift();
    if (seen.has(a)) continue;
    seen.add(a);
    let res = await cache.match(a, { ignoreVary: true });
    if (!res) {
      try {
        res = await fetch(a);
        if (!res.ok) continue;
        await cache.put(a, res.clone());
      } catch { continue; }
    }
    if (a.endsWith('.js')) {
      const code = await res.clone().text();
      for (const m of code.matchAll(/["'](\.\/[^"']+\.js|\/_astro\/[^"']+\.js)["']/g)) {
        queue.push(m[1].startsWith('./') ? '/_astro/' + m[1].slice(2) : m[1]);
      }
    }
  }
}

async function cachePage(url) {
  const res = await fetch(url, { credentials: 'same-origin' });
  if (!res.ok) return;
  const html = await res.clone().text();
  await (await caches.open(PAGES)).put(url, res);
  await cacheAssets([...new Set(html.match(/\/_astro\/[^"'()\s>]+/g) || [])]);
}

self.addEventListener('install', (event) => {
  event.waitUntil(Promise.all(CORE.map((u) => cachePage(u).catch(() => {}))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    // Pages: network first, then the saved copy, then the offline page.
    const key = url.pathname;
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            const scan = res.clone();
            caches.open(PAGES).then((c) => c.put(key, copy));
            event.waitUntil(scan.text().then((html) => cacheAssets([...new Set(html.match(/\/_astro\/[^"'()\s>]+/g) || [])])).catch(() => {}));
          }
          return res;
        })
        .catch(async () => (await caches.match(key, { ignoreSearch: true, ignoreVary: true })) || (await caches.match('/offline/')) || Response.error()),
    );
    return;
  }

  if (url.pathname.startsWith('/_astro/') || url.pathname.startsWith('/icons/') || /\.(woff2?|png|svg|ico|webmanifest)$/.test(url.pathname)) {
    // Built files: cache first.
    event.respondWith(
      caches.match(req, { ignoreVary: true, ignoreSearch: true }).then(
        (hit) =>
          hit ||
          fetch(req).then((res) => {
            if (res.ok) {
              const copy = res.clone();
              caches.open(ASSETS).then((c) => c.put(req, copy));
            }
            return res;
          }),
      ),
    );
  }
});
