// Đổi số phiên bản mỗi khi bạn cập nhật app
const V='sodiem-v2';
const SHELL=['./','index.html','manifest.webmanifest','icon-192.png'];
const CDN=[
 "https://cdn.tailwindcss.com/3.4.17",
 "https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js",
 "https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js",
 "https://cdn.jsdelivr.net/npm/prop-types@15.8.1/prop-types.min.js",
 "https://cdn.jsdelivr.net/npm/recharts@2.12.7/umd/Recharts.js",
 "https://cdn.jsdelivr.net/npm/lucide-react@0.383.0/dist/umd/lucide-react.min.js",
 "https://cdnjs.cloudflare.com/ajax/libs/babel-standalone/7.26.4/babel.min.js",
 "https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap"
];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(async c=>{
 await c.addAll(SHELL);
 await Promise.allSettled(CDN.map(u=>fetch(u,{mode:'no-cors'}).then(r=>c.put(u,r))));
 self.skipWaiting()})));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 const own=new URL(r.url).origin===location.origin;
 const net=()=>fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const copy=res.clone();caches.open(V).then(c=>c.put(r,copy))}return res});
 e.respondWith(own?net().catch(()=>caches.match(r,{ignoreSearch:true})):caches.match(r).then(hit=>hit||net()))});
