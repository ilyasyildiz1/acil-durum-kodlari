// Önce ağdan en güncelini alır; bağlantı yoksa veya 3 sn içinde yanıt gelmezse telefondaki kopyayı açar.
const AD="acil-kodlar-4",DOSYA=["./","index.html","veri.js","manifest.webmanifest","simge-180.png","simge-192.png","simge-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(AD).then(c=>c.addAll(DOSYA)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("acil-kodlar-")&&x!==AD).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
  if(e.request.url.includes("/video/"))return; // videolar telefona kaydedilmez, doğrudan internetten oynar
  const kopya=()=>caches.match(e.request,{ignoreSearch:true});
  const ag=fetch(e.request,{cache:"no-cache"}).then(async r=>{if(r.ok){const c=await caches.open(AD);await c.put(e.request.url.split(/[?#]/)[0],r.clone())}return r});
  e.waitUntil(ag.catch(()=>{}));
  e.respondWith(Promise.race([ag,new Promise((_,h)=>setTimeout(h,3000))]).catch(async()=>await kopya()||ag));
});
