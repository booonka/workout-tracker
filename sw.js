const CACHE='tracker-v46';
const IMAGES='images.1793a201.js';
const FILES=['./','./index.html','./'+IMAGES,'./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
// файл с картинками назван по содержимому: берём из кэша сразу; остальное сначала из сети (чтобы обновления доходили), без сети из кэша
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  if(/\/images\.[0-9a-f]{8}\.js$/.test(e.request.url)){
    e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return r;})));
    return;
  }
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return r;}).catch(()=>caches.match(e.request).then(m=>m||caches.match('./index.html'))));
});