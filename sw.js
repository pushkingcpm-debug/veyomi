const V='veyomi-v40',SHELL=['/','/index.html','/komik.js?v=40','/manifest.json','/logo.png','/welcome-bg.jpg','/icon-192.png','/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/api/'))return;
  if(r.mode==='navigate'){
    /* rangkaian dahulu (maks 2.5s), kalau lambat/luar talian papar salinan cache */
    e.respondWith((async()=>{
      const c=await caches.open(V),hit=await c.match('/index.html');
      const net=fetch(r).then(x=>{if(x.ok)c.put('/index.html',x.clone());return x});net.catch(()=>{});
      if(!hit)return net.catch(()=>new Response('Tiada sambungan internet',{status:503}));
      return Promise.race([net,new Promise(ok=>setTimeout(()=>ok(hit),2500))]).catch(()=>hit);
    })());return}
  e.respondWith(caches.match(r).then(h=>{
    const n=fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(V).then(k=>k.put(r,c))}return x}).catch(()=>h||new Response('',{status:504}));
    return h||n}));
});
