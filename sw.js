/* Koinonia · Aniversariantes — PWA */
const VERSION = 'koinonia-anv-1.5.2';
const CORE = ['./','index.html','manifest.json','favicon.svg','icons/koinonia.svg','version.json'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(VERSION).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== VERSION).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('/version.json')) {
    event.respondWith(fetch(event.request, {cache:'no-store'}).catch(() => caches.match(event.request)));
    return;
  }
  if (event.request.mode === 'navigate' || (event.request.headers.get('accept') || '').includes('text/html')) {
    event.respondWith((async () => {
      const cache = await caches.open(VERSION);
      try { const response = await fetch(event.request, {cache:'no-store'}); if (response.ok) cache.put(event.request, response.clone()); return response; }
      catch { return (await cache.match(event.request, {ignoreSearch:true})) || (await cache.match('index.html')) || (await cache.match('./')) || new Response('Offline e sem cache.', {status:503}); }
    })());
    return;
  }
  event.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const cached = await cache.match(event.request, {ignoreSearch:true});
    if (cached) return cached;
    try { const response = await fetch(event.request); if (response.ok) cache.put(event.request, response.clone()); return response; }
    catch { return new Response('', {status:504}); }
  })());
});
