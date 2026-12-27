const CACHE='high-school-review-v6-preview-1';
const paths=['./','./index.html','./style.css','./app.mjs','./engine.mjs','./data/reviewed.mjs','./data/approved-content.json','./manifest.webmanifest','./icon.svg','../data/v6/official-sources.json','../data/v6/phase008-candidate-tags.json'];
const urls=new Set(paths.map(p=>new URL(p,self.location).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(paths))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!urls.has(e.request.url))return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){let copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.open(CACHE).then(c=>c.match(e.request))))});
