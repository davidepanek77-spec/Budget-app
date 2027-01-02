const CACHE='budget-v2',FILES=['./','index.html','manifest.json','icon.png','icon192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(FILES.map(f=>c.add(new Request(f,{cache:'reload'})))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('budget')&&n!=CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(CACHE).then(x=>x.put(e.request,c)))}return r})
  .catch(async()=>await caches.match(e.request,{ignoreSearch:true})||(e.request.mode=='navigate'?await caches.match('./'):undefined)||Response.error()));
});
