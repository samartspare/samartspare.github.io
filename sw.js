// เก็บไฟล์หน้าแอปไว้ในเครื่อง เปิดครั้งต่อไปได้ทันที ข้อมูลอุปกรณ์ไม่ผ่านไฟล์นี้ (ไปที่ Apps Script ตรง)
const V = 'spare-v1';
const SHELL = ['./', 'index.html', 'config.js', 'zxing.min.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;                      // API calls (POST) go straight to the network
  if (u.origin === location.origin) {
    // own files: show the stored copy at once, fetch a fresh copy for next time
    e.respondWith(caches.open(V).then(c => c.match(r).then(hit => {
      const net = fetch(r).then(res => { if (res.ok) c.put(r, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    })));
  } else if (/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) {
    e.respondWith(caches.open(V).then(c => c.match(r).then(hit => hit || fetch(r).then(res => { c.put(r, res.clone()); return res; }))));
  }
});
