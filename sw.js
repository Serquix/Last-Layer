// Network first, so new uploads show up; the saved copy is used offline.
const CACHE='last-layer-v29';
const FILES=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys()
 .then(keys=>Promise.all(keys.filter(k=>k.startsWith('last-layer-')&&k!=CACHE).map(k=>caches.delete(k))))
 .then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,copy)))}return r})
  .catch(()=>caches.match(e.request,{cacheName:CACHE,ignoreSearch:true})));
});
