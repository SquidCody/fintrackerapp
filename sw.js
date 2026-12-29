const CACHE='fintrack-v1';
const FILES=['./finance-tracker.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
/* Network first, so updates show up; the saved copy is used when offline */
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET'||req.url.includes('api.frankfurter.dev'))return;
  e.respondWith(fetch(req).then(res=>{
    if(res.ok||res.type==='opaque'){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy))}
    return res;
  }).catch(()=>caches.match(req)));
});
