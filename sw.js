// Network only: never cache private workplace data or authentication responses.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  if (event.request.mode !== 'navigate' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(fetch(event.request, {cache: 'no-store'}).catch(() => new Response('<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>연결 필요</title><body style="font-family:sans-serif;padding:24px"><h2>인터넷 연결이 필요합니다.</h2><p>연결 후 앱을 다시 실행해 주세요.</p><button onclick="location.reload()">다시 시도</button></body></html>', {headers:{'Content-Type':'text/html; charset=utf-8'},status:503})));
});
