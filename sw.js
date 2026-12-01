const CACHE = "watan-chat-v1";
const FILES = ["/Watan-Chat-/", "/Watan-Chat-/index.html", "/Watan-Chat-/manifest.json", "/Watan-Chat-/icon-192.png", "/Watan-Chat-/icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.map(k => k !== CACHE ? caches.delete(k) : null))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
