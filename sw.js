self.addEventListener("install", event => self.skipWaiting());
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));

// Web Push handler: once a VAPID-enabled push server is connected, this displays
// its payload even when the Home Screen web app is not currently open.
self.addEventListener("push", event => {
  let payload = { title: "Daily Discipline", body: "Time for your daily check-in." };
  if (event.data) {
    try { payload = { ...payload, ...event.data.json() }; }
    catch (_) { payload.body = event.data.text(); }
  }
  event.waitUntil(self.registration.showNotification(payload.title, {
    body: payload.body,
    icon: "./icon-192.png",
    badge: "./icon-192.png",
    tag: payload.tag || "daily-discipline-push",
    data: { url: payload.url || "./" }
  }));
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  const target = event.notification.data && event.notification.data.url || "./";
  event.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => {
    for (const client of list) if ("focus" in client) { client.navigate(target); return client.focus(); }
    return clients.openWindow(target);
  }));
});
