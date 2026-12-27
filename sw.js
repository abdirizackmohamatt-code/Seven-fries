const V="mq-v1",CORE=["./","index.html","manifest.json","icon-192.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
 if(/googleapis\.com$|cloudfunctions\.net$|firebaseapp\.com$|firebaseio\.com$/.test(u.hostname))return;
 const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==="opaque")){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res});
 if(r.mode==="navigate"||u.origin===location.origin){e.respondWith(net.catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match("index.html"))));return}
 e.respondWith(caches.match(r).then(m=>{if(m){net.catch(()=>{});return m}return net}))});
