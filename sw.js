const C='rincon-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon.png'])))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||e.request.url.includes('.supabase.co'))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type=='opaque'){const copia=r.clone();caches.open(C).then(c=>c.put(e.request,copia))}return r}).catch(()=>caches.match(e.request)))});
