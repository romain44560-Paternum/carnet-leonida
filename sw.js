/* Carnet de Leonida : la page vient d'internet quand il y en a, sinon de la copie gardée sur l'appareil */
const C='leonida-1',BASE=['./','manifest.webmanifest','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('leonida-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.pathname.endsWith('version.json'))return;
 if(r.mode==='navigate'){e.respondWith((async()=>{
  const c=await caches.open(C),net=fetch(u.href.split('#')[0],{cache:'reload'}).then(async q=>{if(q.ok)await c.put('./',q.clone());return q});net.catch(()=>{});
  const old=await c.match('./');if(!old)return net;
  try{const q=await Promise.race([net,new Promise((_,no)=>setTimeout(no,6000))]);return q.ok?q:old}catch{return old}})());return}
 if(u.origin===location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.host))e.respondWith((async()=>{
  const c=await caches.open(C),old=await c.match(r);if(old)return old;const q=await fetch(r);if(q.ok||q.type==='opaque')c.put(r,q.clone());return q})())});
