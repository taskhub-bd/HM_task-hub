// Task Hub service worker: পেজ সবসময় আগে নেটওয়ার্ক থেকে আনে (পুরনো ক্যাশ আটকে থাকবে না),
// নেট না থাকলে শেষ দেখা কপি দেখায়। Firebase/ডাটার রিকোয়েস্টে হাত দেয় না।
const CACHE="taskhub-shell-v39";
const SHELL=["./","./index.html","./style.css","./app.js","./extras.js","./manifest.json","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).catch(()=>{}));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=="GET"||u.origin!==location.origin)return;
 e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r).then(m=>m||(r.mode==="navigate"?caches.match("./index.html"):undefined))));
});
