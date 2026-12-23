// Service worker minimal : rend la page installable. La Baravane elle-même vient toujours d'Apps Script (rien n'est gardé hors ligne).
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* réseau normal */ });
