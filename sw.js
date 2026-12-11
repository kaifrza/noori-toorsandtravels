/* Image cache for the Noori Tours site.
   Only cross-origin IMAGES are cached (hotel photos, Google Drive thumbnails, hero photo): cache-first, newest 150 kept.
   Own files (html/css/js/local images) are never cached here, so your edits show up immediately.
   To force-refresh all cached images, change CACHE to "noori-img-v2". */
const CACHE="noori-img-v25",MAX=150;
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith("noori-img-")&&k!==CACHE)await caches.delete(k);
 await self.clients.claim()})()));
self.addEventListener("fetch",e=>{
 const r=e.request;
 if(r.method!=="GET"||r.destination!=="image"||new URL(r.url).origin===location.origin)return;
 e.respondWith((async()=>{
  const c=await caches.open(CACHE),hit=await c.match(r);
  if(hit)return hit;
  try{
   const res=await fetch(r);
   if(res&&(res.ok||res.type==="opaque")){
    await c.put(r,res.clone());
    const ks=await c.keys();if(ks.length>MAX)for(const k of ks.slice(0,ks.length-MAX))await c.delete(k);
   }
   return res;
  }catch(err){return hit||Response.error()}
 })());
});
