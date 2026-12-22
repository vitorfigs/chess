const V='capi-07431a8abd',A=['./','manifest.webmanifest','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('capi-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 // Com internet pega a versão nova; sem internet (ou lenta) usa a guardada.
 if(e.request.mode==='navigate')return e.respondWith(Promise.race([fetch(e.request).then(r=>{if(!r.ok)throw 0;const c=r.clone();e.waitUntil(caches.open(V).then(k=>k.put('./',c)));return r}),new Promise((_,n)=>setTimeout(n,4000))]).catch(()=>caches.match('./').then(r=>r||fetch(e.request))));
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
