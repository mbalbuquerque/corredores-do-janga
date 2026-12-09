const CACHE='ecj-v2.2';
const FILES=['./','index.html','css/style.css','css/kenia.css','js/data.js','js/app.js','js/kenia-data.js','js/kenia.js','assets/kenia.webp'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('ecj-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith((async()=>{const cache=await caches.open(CACHE);try{const r=await fetch(e.request);if(r.ok&&r.type==='basic')await cache.put(e.request,r.clone());return r;}catch{return await cache.match(e.request)|| (e.request.mode==='navigate'?await cache.match('index.html'):null)||Response.error();}})());});
