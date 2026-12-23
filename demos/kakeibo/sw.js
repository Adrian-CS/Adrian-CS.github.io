// Demo del portfolio: service worker vacío (sin caché), para que las actualizaciones lleguen siempre.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
