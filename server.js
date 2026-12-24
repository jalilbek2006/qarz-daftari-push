self.addEventListener("push", (event) => {
  const data = event.data ? event.data.json() : { title: "Qarz Daftari", body: "Qarz muddati keldi!" };
  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      tag: "qarz-alert",
      renotify: true
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(clients.openWindow("/"));
});