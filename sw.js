const CACHE_NAME = 'kahf-player-shell-v1';
const SHELL_ASSETS = [
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png'
];

self.addEventListener('install', function(event){
  event.waitUntil(
    caches.open(CACHE_NAME).then(function(cache){ return cache.addAll(SHELL_ASSETS); })
  );
  self.skipWaiting();
});

self.addEventListener('activate', function(event){
  event.waitUntil(
    caches.keys().then(function(names){
      return Promise.all(names.filter(function(n){ return n !== CACHE_NAME; }).map(function(n){ return caches.delete(n); }));
    })
  );
  self.clients.claim();
});

// Cache-first for the app shell itself; everything else (audio CDN, Quran text
// APIs, Google Fonts) goes straight to the network since that content is either
// large/streamed or already handled by the app's own offline-download feature.
self.addEventListener('fetch', function(event){
  if(event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  const isShellRequest = url.origin === self.location.origin;
  if(!isShellRequest) return; // let the browser handle cross-origin requests normally

  event.respondWith(
    caches.match(event.request).then(function(cached){
      if(cached) return cached;
      return fetch(event.request).then(function(res){
        const copy = res.clone();
        caches.open(CACHE_NAME).then(function(cache){ cache.put(event.request, copy); });
        return res;
      }).catch(function(){ return cached; });
    })
  );
});
