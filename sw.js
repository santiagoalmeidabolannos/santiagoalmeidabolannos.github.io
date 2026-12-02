// Retired service worker: clears the old offline cache and unregisters itself,
// so returning visitors always get the latest version of the site.
self.addEventListener('install', function () {
    self.skipWaiting();
});

self.addEventListener('activate', function (e) {
    e.waitUntil(
        caches.keys()
            .then(function (keys) {
                return Promise.all(keys.map(function (k) { return caches.delete(k); }));
            })
            .then(function () { return self.registration.unregister(); })
            .then(function () { return self.clients.matchAll(); })
            .then(function (clients) {
                clients.forEach(function (client) { client.navigate(client.url); });
            })
    );
});
