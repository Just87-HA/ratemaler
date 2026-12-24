// Bei jeder Änderung an Dateien die Versionsnummer erhöhen.
const CACHE="ratemaler-v1";
const FILES=["./", "index.html", "peerjs.min.js", "qrcode.js", "pics/17265.png", "pics/20389.png", "pics/2239.png", "pics/2251.png", "pics/2264.png", "pics/2268.png", "pics/2277.png", "pics/2285.png", "pics/2290.png", "pics/2294.png", "pics/2304.png", "pics/2306.png", "pics/2309.png", "pics/2317.png", "pics/2329.png", "pics/2339.png", "pics/2343.png", "pics/2344.png", "pics/2362.png", "pics/2372.png", "pics/2400.png", "pics/2403.png", "pics/2406.png", "pics/2408.png", "pics/2417.png", "pics/2421.png", "pics/2427.png", "pics/2437.png", "pics/2451.png", "pics/2462.png", "pics/2465.png", "pics/2477.png", "pics/2488.png", "pics/2489.png", "pics/2494.png", "pics/24972.png", "pics/2500.png", "pics/25016.png", "pics/2508.png", "pics/25187.png", "pics/25191.png", "pics/2520.png", "pics/2527.png", "pics/2530.png", "pics/2533.png", "pics/2541.png", "pics/2546.png", "pics/2557.png", "pics/2561.png", "pics/2565.png", "pics/2568.png", "pics/2572.png", "pics/2578.png", "pics/2585.png", "pics/2589.png", "pics/2590.png", "pics/2591.png", "pics/2594.png", "pics/2596.png", "pics/2600.png", "pics/2603.png", "pics/2609.png", "pics/2613.png", "pics/2619.png", "pics/2623.png", "pics/26304.png", "pics/26350.png", "pics/2671.png", "pics/26829.png", "pics/2685.png", "pics/2701.png", "pics/2731.png", "pics/2738.png", "pics/2752.png", "pics/2798.png", "pics/2819.png", "pics/2847.png", "pics/28473.png", "pics/28479.png", "pics/2883.png", "pics/2909.png", "pics/2924.png", "pics/2927.png", "pics/2933.png", "pics/29468.png", "pics/2986.png", "pics/3022.png", "pics/3051.png", "pics/3057.png", "pics/3070.png", "pics/3102.png", "pics/3123.png", "pics/3131.png", "pics/3149.png", "pics/3241.png", "pics/3243.png", "pics/3247.png", "pics/32923.png", "pics/3329.png", "pics/3331.png", "pics/3348.png", "pics/3426.png", "pics/34461.png", "pics/36287.png", "pics/38090.png", "pics/38275.png", "pics/39058.png", "pics/39395.png", "pics/4610.png", "pics/4613.png", "pics/4654.png", "pics/4925.png", "pics/4945.png", "pics/5070.png", "pics/5077.png", "pics/6237.png", "pics/6242.png", "pics/6647.png", "pics/6901.png", "pics/6932.png", "pics/7202.png", "pics/7233.png", "pics/8328.png", "pics/8339.png", "pics/8653.png", "pics/8714.png", "pics/9091.png", "pics/9813.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("ratemaler-")&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=="GET"||u.origin!==location.origin)return;
  const hit=()=>caches.match(r,{ignoreSearch:true,cacheName:CACHE});
  if(r.mode==="navigate"){
    // Seite: erst Netz (damit Updates ankommen), nach 3 s oder offline aus dem Speicher
    const net=fetch(r).then(res=>{if(!res.ok)throw 0;const copy=res.clone();caches.open(CACHE).then(c=>c.put("index.html",copy));return res});
    const stored=()=>caches.match("index.html",{cacheName:CACHE});
    e.respondWith(Promise.race([net,new Promise((_,no)=>setTimeout(no,3000))]).catch(()=>stored().then(s=>s||net)));
    return;
  }
  e.respondWith(hit().then(s=>s||fetch(r)));
});
