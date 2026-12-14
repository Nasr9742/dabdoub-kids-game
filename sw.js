// Service Worker لـ دبدوب: يعمل بدون إنترنت بعد أول فتح
// عند تحديث اللعبة غيّر رقم النسخة v1 إلى v2 ثم v3 وهكذا
const V = 'dabdoub-v1';
const CDN = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
const FILES = ['./', 'index.html', 'style.css', 'game.js', 'manifest.json',
  'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png',
  'favicon.png', 'three.min.js', CDN];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(V);
    // كل ملف على حدة: غياب ملف (مثل three.min.js المحلي) لا يفشل التثبيت
    await Promise.all(FILES.map(f => c.add(f).catch(() => {})));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== V) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith('http')) return;
  const sameOrigin = new URL(r.url).origin === self.location.origin;
  if (!sameOrigin && r.url !== CDN) return;
  e.respondWith((async () => {
    const c = await caches.open(V);
    const hit = await c.match(r, { ignoreSearch: true });
    // ملفات اللعبة: اعرض النسخة المحفوظة فوراً وحدّثها في الخلفية
    const net = fetch(r).then(res => {
      if (res && (res.ok || res.type === 'opaque')) c.put(r, res.clone());
      return res;
    }).catch(() => null);
    if (hit) { if (sameOrigin) e.waitUntil(net); return hit; }
    const res = await net;
    if (res) return res;
    if (r.mode === 'navigate') return (await c.match('index.html')) || (await c.match('./'));
    return new Response('', { status: 504 });
  })());
});
