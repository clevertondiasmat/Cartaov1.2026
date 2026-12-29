/* abre pelo que está guardado no aparelho; busca a versão nova em segundo plano */
const C='cartao-v4';
const F=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cartao-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const rede=caches.open(C).then(c=>fetch(r.url,{cache:'no-cache'}).then(async res=>{if(res.ok)await c.put(r.url,res.clone());return res;}));
  e.waitUntil(rede.catch(()=>{}));
  e.respondWith(caches.open(C).then(c=>c.match(r.url,{ignoreSearch:true})).then(m=>m||rede.catch(()=>caches.match('./index.html'))));});
