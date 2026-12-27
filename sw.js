const key='upgrade-1798330069049'
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(["./","app.png","a.svg","app.webmanifest","art0.webp","art1.webp","art2.webp","art3.webp","assets/index-DbRVFpO1.js","assets/index-DwC8osRL.css"])))
self.onfetch=e=>e.respondWith(caches.open(key).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))