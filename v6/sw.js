const CACHE='high-school-review-v6-preview-2';
const paths=['./','./index.html','./style.css','./app.mjs','./engine.mjs','./data/reviewed.mjs','./data/approved-content.json','./manifest.webmanifest','./icon.svg','../data/v6/official-sources.json','../data/v6/phase008-candidate-tags.json'];
const urls=new Set(paths.map(p=>new URL(p,self.location).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(paths)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('high-school-review-v6-preview-')&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!urls.has(e.request.url))return;
 e.respondWith((async()=>{const c=await caches.open(CACHE);try{const r=await fetch(e.request);if(r.ok)await c.put(e.request,r.clone());return r}catch{const cached=await c.match(e.request);return cached||new Response('Offline',{status:503})}})());
});
