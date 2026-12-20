const id='reverb:'+self.registration.scope+':',version=id+'03a80e033880';
const files=["0.webp","1.webp","2.webp","3.webp","4.webp","5.webp","6.webp","7.webp","8.webp","9.webp","Manrope_400Regular.ttf","Manrope_700Bold.ttf","Oswald_400Regular.ttf","Oswald_700Bold.ttf","active.webp","archive.webp","drums.webp","eve.webp","face0.webp","face1.webp","face2.webp","fans.webp","girls.webp","guitar.webp","icon192.png","icon512.png","index.html","live.webp","logo.webp","manifest.webmanifest","npcwalk.webp","poses.webp","reverb.js","run.webp","steps.webp","style.css","style0.webp","style1.webp","style2.webp","t0.mp3","t1.mp3","t2.mp3","walk.webp"];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(version);
 for(let i=0;i<files.length;i+=7)await cache.addAll(files.slice(i,i+7).map(p=>new Request('./'+p,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(k=>k.startsWith(id)&&k!==version).map(k=>caches.delete(k)));await self.clients.claim()
})()));
self.addEventListener('fetch',ev=>{
 const req=ev.request;if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
 let url=new URL(req.url);url.search='';url.hash='';
 if(url.pathname.endsWith('/'))url.pathname+='index.html';
 ev.respondWith((async()=>{
 let hit=await(await caches.open(version)).match(url.href);
 return hit||fetch(req)
 })())
});
