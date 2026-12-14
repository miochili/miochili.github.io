const C='nota-v4';const F=['./','index.html','manifest.webmanifest','icon-192.png','apple-touch-icon.png','fav.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('nota-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Always ask the server for the newest version (cheap check), fall back to the saved copy when offline.
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const same=new URL(r.url).origin===location.origin;
e.respondWith(fetch(same?new Request(r,{cache:'no-cache'}):r).then(res=>{if(same&&res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp)).catch(()=>{})}return res}).catch(()=>caches.match(r)))});
