/* sw.js — 앱 틀만 보관해요(범위: /lab-hub/). 허브 화면과 자료는 /meal-tray/hub/ 의 자기 서비스 워커가 맡아요. */
'use strict';
var VER = '20261209-1', CACHE = 'lab-hub-shell-' + VER;
var SHELL = ['./', 'index.html', 'shell.js?v=' + VER, 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/favicon-32.png', 'icons/apple-touch-icon.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return Promise.all(SHELL.map(function (u) { return c.add(new Request(u, { cache: 'reload' })).catch(function () {}); })); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return /^lab-hub-shell-/.test(k) && k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin || url.pathname.indexOf(new URL(self.registration.scope).pathname) !== 0) return;
  e.respondWith(fetch(req, { cache: 'no-cache' }).then(function (res) {
    if (res && res.ok && res.type === 'basic') { var c = res.clone(); caches.open(CACHE).then(function (k) { k.put(req, c); }); }
    return res;
  }).catch(function () { return caches.match(req, { ignoreSearch: req.mode === 'navigate' }).then(function (h) { return h || (req.mode === 'navigate' ? caches.match('index.html') : new Response('', { status: 504 })); }); }));
});
