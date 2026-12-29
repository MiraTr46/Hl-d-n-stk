// Aktualizace: vypnutí staré cache a odhlášení service workeru.
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())await caches.delete(k);await self.registration.unregister();for(const c of await self.clients.matchAll({type:'window',includeUncontrolled:true}))c.navigate(c.url+'?v=20261229-3');})()));
