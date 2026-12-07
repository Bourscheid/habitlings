/* Habitlings offline support.
   The first visit keeps a copy of the game, its icons, three.js and the font. After that the game opens with no connection.
   The page itself is fetched fresh whenever you're online, so updates arrive on their own; the saved copy is the fallback. */
const CACHE='habitlings-v2';
const THREE_URL='https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';
const FONT_CSS='https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap';
const LOCAL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png'];

self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(CACHE);
  await c.addAll(LOCAL);
  /* the CDN files are best effort: if one fails now, it is saved the next time the game loads it */
  await Promise.all([c.add(new Request(THREE_URL,{mode:'cors'})),c.add(new Request(FONT_CSS,{mode:'no-cors'}))].map(p=>p.catch(()=>{})));
  await self.skipWaiting()})())});

self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==CACHE)await caches.delete(k);await self.clients.claim()})())});

/* online: use the network and refresh the saved copy; offline or too slow: use the saved copy */
async function networkFirst(req,fallback){const c=await caches.open(CACHE);
  try{const res=await Promise.race([fetch(req),new Promise((_,no)=>setTimeout(()=>no(new Error('slow')),4000))]);if(res&&res.ok)c.put(fallback||req,res.clone());return res}
  catch(e){const hit=await c.match(fallback||req,{ignoreSearch:true})||await c.match('./index.html');if(hit)return hit;throw e}}
/* versioned files never change: use the saved copy, fetch and save it if missing */
async function cacheFirst(req){const c=await caches.open(CACHE),hit=await c.match(req);if(hit)return hit;const res=await fetch(req);if(res&&(res.ok||res.type==='opaque'))c.put(req,res.clone());return res}
/* use the saved copy right away and refresh it in the background */
async function staleWhileRevalidate(req){const c=await caches.open(CACHE),hit=await c.match(req);
  const net=fetch(req).then(res=>{if(res&&(res.ok||res.type==='opaque'))c.put(req,res.clone());return res}).catch(()=>null);
  return hit||await net||Response.error()}

self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;const url=new URL(req.url);
  if(req.mode==='navigate'){e.respondWith(networkFirst(req,'./index.html'));return}
  if(url.href.startsWith('https://cdn.jsdelivr.net/npm/three@'))e.respondWith(cacheFirst(req));
  else if(url.hostname==='fonts.googleapis.com'||url.hostname==='fonts.gstatic.com')e.respondWith(staleWhileRevalidate(req));
  else if(url.origin===location.origin)e.respondWith(staleWhileRevalidate(req))});
