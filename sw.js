// shows phone notifications; does not cache the site
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function (e) {
  var d = e.data ? e.data.json() : {};
  e.waitUntil(self.registration.showNotification(d.title || 'Nexoryn Tech', { body: d.body || '', data: d.url || '' }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.openWindow(self.registration.scope + (e.notification.data || '')));
});