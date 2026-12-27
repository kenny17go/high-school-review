const CACHE='high-school-review-v6-preview-4';
const paths=['./','./index.html','./style.css','./app.mjs','./engine.mjs','./data/reviewed.mjs','./data/approved-content.json','./manifest.webmanifest','./icon.svg','../data/v6/official-sources.json','../data/v6/phase008-candidate-tags.json'];
const urls=new Set(paths.map(p=>new URL(p,self.location).href));
const assetRoot=new URL('./assets/',self.location).href;
const safeAsset=src=>typeof src==='string'&&/^\.\/assets\/[a-zA-Z0-9_-]+\.(png|jpg|jpeg|webp|svg)$/.test(src);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE);await c.addAll(paths);
 const approved=await (await c.match(new URL('./data/approved-content.json',self.location))).json();
 const assets=[...new Set(approved.flatMap(q=>[...(q.assets||[]),...(q.group?.assets||[])].map(a=>a.src)).filter(safeAsset))];
 if(assets.length)await c.addAll(assets);
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('high-school-review-v6-preview-')&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||(!urls.has(e.request.url)&&!(e.request.url.startsWith(assetRoot)&&safeAsset('./assets/'+e.request.url.slice(assetRoot.length)))))return;
 e.respondWith((async()=>{const c=await caches.open(CACHE);try{const r=await fetch(e.request);if(r.ok)await c.put(e.request,r.clone());return r}catch{const cached=await c.match(e.request);return cached||new Response('Offline',{status:503})}})());
});
