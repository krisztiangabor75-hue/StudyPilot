const CACHE='studypilot-v2.0-landing1';
const ROOT=new URL('./',self.location.href).href;
const ASSETS=['./','./index.html','./welcome.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('studypilot-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(ROOT))return;const u=new URL(e.request.url);if(e.request.mode==='navigate'&&(u.pathname===new URL('./',ROOT).pathname||u.pathname===new URL('index.html',ROOT).pathname||u.pathname===new URL('welcome.html',ROOT).pathname)){const file=u.pathname.endsWith('/welcome.html')?'./welcome.html':'./index.html';e.respondWith(caches.open(CACHE).then(c=>c.match(file)).then(r=>r||fetch(e.request)));return;}e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));});
