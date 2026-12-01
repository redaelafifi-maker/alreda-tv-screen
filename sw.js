/* عامل خدمة الشاشة — يخلي الشاشة تشتغل بدون نت */
const V="alreda-v45-1";
const CORE=[
  "/tv2.html","/tv.html","/tv2-classic.html","/style.css?v=20","/style.css?v=18","/firebase-config.js","/tv.js?v=40","/tv-classic.js",
  "/ads/bb/prev-phone-wallet.png","/ads/bb/prev-tower.png","/ads/bb/prev-megaphone.png","/ads/bb/prev-handshake.png",
  "/ads/ad8-audio9.m4a","/ads/ad8-sharp.mp4","/ads/ad8-bg-poster.jpg",
  "/ads/loyalty-qr.png","/ads/qr-inquiry-noqr.png","/ads/loyalty-qr-tile.png",
  "/ads/land6/s1_0.jpg","/ads/land6/s2_0.jpg","/ads/land6/s3_0.jpg",
  "/ads/land6/s4_0.jpg","/ads/land6/s5_0.jpg","/ads/land6/s6_0.jpg",
  "/ads/land6/s7_0.jpg","/ads/land6/s8_0.jpg","/ads/land6/s9_0.jpg"
];
const EXT=[
  "https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js",
  "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore-compat.js",
  "https://fonts.googleapis.com/css2?family=Rakkas&display=swap",
  "https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap"
];
self.addEventListener("install",e=>{
  e.waitUntil((async()=>{
    const c=await caches.open(V);
    await Promise.allSettled(CORE.map(u=>c.add(new Request(u,{cache:"reload"}))));
    await Promise.allSettled(EXT.map(async u=>{
      try{const r=await fetch(u,{mode:"cors"});if(r&&r.ok)await c.put(u,r)}catch(err){}
    }));
    self.skipWaiting();
  })());
});
self.addEventListener("activate",e=>{
  e.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(k=>k!==V).map(k=>caches.delete(k)));
    await self.clients.claim();
  })());
});
async function rangeReply(req,res){
  const rng=req.headers.get("range");
  if(!rng)return res;
  const buf=await res.clone().arrayBuffer();
  const m=/bytes=(\d*)-(\d*)/.exec(rng);
  let s=m&&m[1]?parseInt(m[1],10):0, e=m&&m[2]?parseInt(m[2],10):buf.byteLength-1;
  if(!isFinite(s)||s<0||s>=buf.byteLength)s=0;
  if(!isFinite(e)||e>=buf.byteLength)e=buf.byteLength-1;
  const chunk=buf.slice(s,e+1);
  const h={"Content-Type":res.headers.get("Content-Type")||"application/octet-stream",
    "Content-Range":"bytes "+s+"-"+e+"/"+buf.byteLength,
    "Content-Length":String(chunk.byteLength),"Accept-Ranges":"bytes"};
  return new Response(chunk,{status:206,statusText:"Partial Content",headers:h});
}
async function cacheFirst(req,url){
  const cache=await caches.open(V);
  const ig=/\/ads\//.test(url.pathname);
  const hit=await cache.match(req,{ignoreSearch:ig});
  if(hit){
    if(req.headers.get("range"))return rangeReply(req,hit);
    fetch(req).then(r=>{if(r&&(r.ok||r.type==="opaque"))cache.put(req,r.clone())}).catch(()=>{});
    return hit;
  }
  try{
    const net=await fetch(req);
    if(net&&(net.ok||net.type==="opaque"))cache.put(req,net.clone()).catch(()=>{});
    return net;
  }catch(err){
    return new Response("",{status:504,statusText:"offline"});
  }
}
async function navFirst(req){
  const cache=await caches.open(V);
  try{
    const net=await Promise.race([fetch(req),new Promise((_,rej)=>setTimeout(()=>rej(new Error("timeout")),4000))]);
    if(net&&net.ok){cache.put(req,net.clone()).catch(()=>{});return net}
    throw new Error("bad");
  }catch(err){
    const hit=(await cache.match(req))||(await cache.match("/tv2.html"))||(await cache.match("/tv.html"));
    if(hit)return hit;
    return new Response("offline",{status:503,headers:{"Content-Type":"text/plain;charset=utf-8"}});
  }
}
self.addEventListener("fetch",e=>{
  const req=e.request;
  if(req.method!=="GET")return;
  const url=new URL(req.url);
  if(req.mode==="navigate"){e.respondWith(navFirst(req));return}
  if(url.origin!==self.location.origin){e.respondWith(cacheFirst(req,url));return}
  e.respondWith(cacheFirst(req,url));
});
