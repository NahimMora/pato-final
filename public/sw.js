// Service worker de Pato Final: permite instalar la app y usarla sin internet.
// - Páginas: red primero (para tener siempre la última versión), caché si no hay conexión.
// - JS, CSS, fuentes, imágenes y PDF: caché primero, se guardan a medida que se abren.
const VERSION = 'pato-v3';
const BASE = new URL('./', self.location).href;
const NUCLEO = ['./', 'index.html', 'manifest.webmanifest', 'favicon.svg', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(NUCLEO.map((p) => new URL(p, BASE).href))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(BASE)) return;

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((r) => {
          const copia = r.clone();
          caches.open(VERSION).then((c) => c.put(new URL('index.html', BASE).href, copia));
          return r;
        })
        .catch(() => caches.match(new URL('index.html', BASE).href)),
    );
    return;
  }

  // PDF: red primero (siempre la última versión), caché si no hay conexión.
  if (/\/pdf\//.test(req.url)) {
    e.respondWith(
      caches.open(VERSION).then((c) =>
        fetch(req)
          .then((r) => {
            if (r.ok && r.type === 'basic') c.put(req, r.clone());
            return r;
          })
          .catch(() => c.match(req, { ignoreSearch: true })),
      ),
    );
    return;
  }

  // Imágenes: se sirven desde la caché y se actualizan en segundo plano (por si se corrige una lámina).
  // JS/CSS con hash: caché primero.
  const actualizable = /\/img\//.test(req.url);
  e.respondWith(
    caches.open(VERSION).then((c) =>
      c.match(req).then((enCache) => {
        if (enCache && !actualizable) return enCache;
        const red = fetch(req)
          .then((r) => {
            if (r.ok && r.type === 'basic') c.put(req, r.clone());
            return r;
          })
          .catch(() => enCache);
        if (enCache && actualizable) e.waitUntil(red);
        return enCache || red;
      }),
    ),
  );
});
