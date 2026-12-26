self.oninstall=()=>self.skipWaiting();self.onactivate=e=>e.waitUntil(clients.claim());
async function audio(req,u){
 const hit=await(await caches.open('offline')).match(u.pathname+'?v='+u.searchParams.get('v'));if(!hit)return fetch(req);
 const blob=await hit.blob(),m=/bytes=(\d+)-(\d*)/.exec(req.headers.get('range')||'');if(!m)return new Response(blob,{headers:hit.headers});
 const a=+m[1],b=m[2]?Math.min(+m[2],blob.size-1):blob.size-1;
 return new Response(blob.slice(a,b+1),{status:206,headers:{'Content-Type':hit.headers.get('Content-Type'),'Content-Range':`bytes ${a}-${b}/${blob.size}`,'Content-Length':b-a+1}})}
async function fresh(req){const c=await caches.open('shell');try{const r=await fetch(req);if(r.ok)c.put(req,r.clone());return r}catch(e){const h=await c.match(req);if(h)return h;throw e}}
self.onfetch=e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(u.pathname.startsWith('/api/audio/'))e.respondWith(audio(e.request,u));
 else if(u.pathname==='/'||/^\/api\/(tracks|state|cover|plcover)/.test(u.pathname))e.respondWith(fresh(e.request))};
