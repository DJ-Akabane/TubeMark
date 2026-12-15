const CACHE = 'tubemark-v0.5-refresh';
const ASSETS = ['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('tubemark-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
 if(e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
 if(e.request.mode === 'navigate') { e.respondWith((async()=>{try{const response=await fetch(e.request,{cache:'no-store'});if(response.ok){const cache=await caches.open(CACHE);await cache.put('./index.html',response.clone());}return response;}catch{return (await caches.match('./index.html'))||Response.error();}})());return;}
 e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});