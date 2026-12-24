// عامل خدمة لا يحفظ شيئًا: كل طلب يذهب إلى الشبكة كما هو، فلا يرى أحد نسخة قديمة ولا يعمل الموقع دون اتصال
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  var r = e.request;
  // المقاطع والصوت وطلبات الأجزاء تُترك للمتصفح مباشرة
  if (r.method !== 'GET' || r.headers.has('range') || r.destination === 'video' || r.destination === 'audio') return;
  e.respondWith(fetch(r));
});
