'use strict';

const scope = new URL(self.registration.scope);
const cachePrefix = 'ymhs-campus:' + scope.href + ':';
const cacheName = cachePrefix + 'v2';
const precache = [
  './index.html',
  './manifest.webmanifest',
  './assets/i18n.js',
  './assets/responsive.css',
  './assets/pwa.js',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/maskable-512.png',
  './assets/icons/apple-touch-180.png'
].map(path => new URL(path, scope).href);
const assets = new Set(precache);
const home = new URL('./index.html', scope).href;

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache =>
    cache.addAll(precache.map(url => new Request(url, { cache: 'reload' })))
  ));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const old = (await caches.keys()).filter(key => key.startsWith(cachePrefix) && key !== cacheName);
    await Promise.all(old.map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (event.data?.type === 'ACTIVATE_CAMPUS_UPDATE') event.waitUntil(self.skipWaiting());
});

self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== scope.origin) return;
  url.search = '';
  const openingHome = request.mode === 'navigate' && (url.href === scope.href || url.href === home);
  const key = openingHome ? home : url.href;
  if (!assets.has(key)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    const stored = await cache.match(key);
    return stored || fetch(request);
  })());
});
