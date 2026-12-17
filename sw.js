// Christmas Hub — service worker.
// Menyimpan tampilan aplikasi supaya cepat dibuka, dan menampilkan notifikasi dari server walau aplikasi ditutup.
const CACHE = 'christmas-hub-v23';
const API = 'https://script.google.com/macros/s/AKfycbx7XjsnAoHGpr87SuHOXMGUOoDe2EcE4IA0BptZpcfnRSLaU0ZN2f7PwC9--NDce0L_/exec';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'favicon-32.png', 'icon-maskable-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== 'ch-meta').map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;   // Apps Script & font: langsung ke internet
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});

// Ada push dari server: ambil isi pesannya, lalu tampilkan
self.addEventListener('push', e => {
  e.waitUntil((async () => {
    let list = [];
    try {
      const sub = await self.registration.pushManager.getSubscription();
      if (sub) { const r = await fetch(API + '?action=notif&ep=' + encodeURIComponent(sub.endpoint) + '&t=' + Date.now()); const j = await r.json(); list = j.pesan || []; }
    } catch (x) {}
    const meta = await caches.open('ch-meta'), lr = await meta.match('/last');
    const last = lr ? Number(await lr.text()) || 0 : 0;
    let baru = list.filter(m => m.t > last);
    if (!baru.length) baru = list.length ? [list[list.length - 1]] : [{ title: 'Christmas Hub', body: 'Ada kabar baru. Ketuk untuk membuka.', go: '', tag: 'ch' }];
    for (const m of baru.slice(-4)) {
      await self.registration.showNotification(m.title, { body: m.body, icon: 'icon-192.png', badge: 'icon-192.png', tag: m.tag || ('ch-' + m.t), renotify: true, data: { go: m.go || '' } });
    }
    if (list.length) await meta.put('/last', new Response(String(Math.max(last, ...list.map(m => m.t)))));
    const cs = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    cs.forEach(c => c.postMessage({ refresh: true }));
  })());
});

// Notifikasi diketuk: buka aplikasi di halaman yang sesuai
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const go = (e.notification.data && e.notification.data.go) || '';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    const c = cs.find(x => 'focus' in x);
    if (c) { c.postMessage({ go }); return c.focus(); }
    return self.clients.openWindow('./' + (go && go !== 'bell' ? '#' + go : ''));
  }));
});
