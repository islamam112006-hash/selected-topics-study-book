/* Service worker: يحفظ الموقع كله على الجهاز عشان يفتح من غير نت.
   لو غيّرت أي ملف في الموقع، غيّر رقم BUILD تحت (v1 -> v2) عشان الأجهزة تنزّل النسخة الجديدة. */
const BUILD = 'v177';
const CORE = 'sb-core-' + BUILD;
const MEDIA = 'sb-media-' + BUILD;

const CORE_FILES = ['./',
  'index.html',
  'manifest.webmanifest',
  'icon.svg',
  'icon-192.png',
  'icon-512.png',
  'fonts.css',
  'assets/book.css',
  'assets/shell.css',
  'assets/app.js',
  'content/subjects.js',
  'content/selected-topics/data.js',
  'content/selected-topics/data-extra.js',
  'content/selected-topics/index.html',
  'content/selected-topics/ch-00.html',
  'content/selected-topics/ch-01.html',
  'content/selected-topics/ch-10.html',
  'content/selected-topics/ch-11.html',
  'content/selected-topics/ch-12.html',

  'content/os/ch-01.html',
  'content/os/ch-02.html',
  'content/os/ch-03.html',
  'content/os/ch-04.html',
  'content/os/ch-05.html',
  'content/db/data.js',
  'content/db/ch-01.html',
  'content/db/ch-02.html',
  'content/db/ch-03.html',
  'content/db/ch-04.html',
  'content/db/ch-05.html',
  'content/db/ch-06.html',
  'content/software/data.js',
  'content/software/sw-01.html',
  'content/software/sw-02.html',
  'content/software/sw-03.html',
  'content/software/sw-04.html',
  'content/software/sw-05.html',
  'content/software/sw-06.html',
  'content/software/sw-07.html',
  'content/software/sw-08.html',
  'content/software/sw-09.html',





  'content/selected-topics/ch-02.html',
  'content/selected-topics/ch-03.html',
  'content/selected-topics/ch-04.html',
  'content/selected-topics/ch-05.html',
  'content/selected-topics/ch-06.html',
  'content/selected-topics/ch-07.html',
  'content/selected-topics/ch-08.html',
  'content/selected-topics/ch-09.html',
  'fonts/3y9K6as8bTXq_nANBjzKo3IeZx8z6up5BeSl9D4dj_x9PpZBMlGGInHWVyNJtvI.woff2',
  'fonts/3y9K6as8bTXq_nANBjzKo3IeZx8z6up5BeSl9D4dj_x9PpZBMlGHInHWVyNJtvI.woff2',
  'fonts/3y9K6as8bTXq_nANBjzKo3IeZx8z6up5BeSl9D4dj_x9PpZBMlGIInHWVyNJ.woff2',
  'fonts/Qw3CZRtWPQCuHme67tEYUIx3Kh0PHR9N6Ys43PW5fslBEg0.woff2',
  'fonts/Qw3CZRtWPQCuHme67tEYUIx3Kh0PHR9N6Ys93PW5fslB.woff2',
  'fonts/Qw3CZRtWPQCuHme67tEYUIx3Kh0PHR9N6Ysw3PW5fslBEg0.woff2',
  'fonts/Qw3CZRtWPQCuHme67tEYUIx3Kh0PHR9N6Ysz3PW5fslBEg0.woff2',
  'fonts/Qw3NZRtWPQCuHme67tEYUIx3Kh0PHR9N6YPi-OCRXMRrKATtYV0.woff2',
  'fonts/Qw3NZRtWPQCuHme67tEYUIx3Kh0PHR9N6YPi-OCUXMRrKATt.woff2',
  'fonts/Qw3NZRtWPQCuHme67tEYUIx3Kh0PHR9N6YPi-OCZXMRrKATtYV0.woff2',
  'fonts/Qw3NZRtWPQCuHme67tEYUIx3Kh0PHR9N6YPi-OCaXMRrKATtYV0.woff2',
  'fonts/_Xms-HUzqDCFdgfMm4S9DaRvzig.woff2',
  'fonts/_Xms-HUzqDCFdgfMm4q9DaRvziissg.woff2',
  'fonts/jizBRFtNs2ka5fXjeivQ4LroWlx-6zUTjnTLgNs.woff2',
  'fonts/jizBRFtNs2ka5fXjeivQ4LroWlx-6zsTjnTLgNuZ5w.woff2'];

const AUDIO = ['audio/01_sheet_structure.ogg',
  'audio/02_phase0_part1.ogg',
  'audio/03_phase0_part2.ogg',
  'audio/04_phase1.ogg',
  'audio/05_phase2_part1.ogg',
  'audio/06_phase2_part2.ogg',
  'audio/07_phase3_part1.ogg',
  'audio/08_phase3_part2.ogg',
  'audio/09_phase4.ogg',
  'audio/10_phase5_part1.ogg',
  'audio/11_phase5_part2.ogg',
  'audio/12_phase5_part3.ogg',
  'audio/13_phase6_part1.ogg',
  'audio/14_phase6_part2.ogg',
 'audio/00_intro.ogg',
 'audio/os-ch-01.ogg',
 'audio/os-ch-02.ogg',
 'audio/os-ch-03.ogg',
 'audio/os-ch-04.ogg',
 'audio/os-ch-05.ogg',
 'audio/se-ch-01.ogg',
 'audio/se-ch-02.ogg',
 'audio/se-ch-03.ogg',
 'audio/se-ch-04.ogg',
 'audio/db-ch-01.ogg',
 'audio/db-ch-02.ogg',
 'audio/db-ch-03.ogg',
 'audio/db-ch-04.ogg',
 'audio/sw-01.ogg',
 'audio/sw-02.ogg',
 'audio/sw-03.ogg',
 'audio/sw-04.ogg',
 'audio/sw-05.ogg',
 'audio/sw-06.ogg',
 'audio/sw-07.ogg',
 'audio/sw-08.ogg',
 'audio/sw-09.ogg'];

self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(CORE).then(function (c) {
    return Promise.all(CORE_FILES.map(function (u) {
      return fetch(new Request(u, { cache: 'reload' }))
        .then(function (r) { if (r && r.ok) return c.put(u, r); })
        .catch(function () { /* ملف ناقص ما يوقفش الباقي */ });
    }));
  }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.map(function (k) {
      if (k !== CORE && k !== MEDIA) return caches.delete(k);
    }));
  }).then(function () { return self.clients.claim(); }));
});

function cacheFirst(req, name) {
  return caches.open(name).then(function (c) {
    return c.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (r) {
        if (r && r.ok) c.put(req, r.clone());
        return r;
      });
    });
  });
}

function netFirst(req, fallback) {
  return caches.open(CORE).then(function (c) {
    var net = fetch(req).then(function (r) {
      if (r && r.ok) c.put(req, r.clone());
      return r;
    });
    var slow = new Promise(function (_, rej) { setTimeout(rej, 3500); });
    return Promise.race([net, slow]).catch(function () {
      return c.match(req).then(function (hit) {
        if (hit) return hit;
        return c.match(fallback || 'index.html').then(function (f) {
          return f || new Response('أوفلاين', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
        });
      });
    });
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (/\.(ogg|mp3|m4a)$/.test(url.pathname)) { e.respondWith(cacheFirst(req, MEDIA)); return; }
  if (req.mode === 'navigate') { e.respondWith(netFirst(req, 'index.html')); return; }
  if (/\.(woff2?|css|png|svg|ico|webmanifest)$/.test(url.pathname)) { e.respondWith(cacheFirst(req, CORE)); return; }
  e.respondWith(netFirst(req, req.url));
});

/* الصوت: تحميل تدريجي في الخلفية لما الصفحة تطلب */
self.addEventListener('message', function (e) {
  var d = e.data || {};
  var reply = function (msg) { if (e.source) e.source.postMessage(msg); };
  if (d.type === 'audio-status') {
    caches.open(MEDIA).then(function (c) {
      return Promise.all(AUDIO.map(function (u) { return c.match(u); }));
    }).then(function (hits) {
      reply({ type: 'audio-status', cached: hits.filter(Boolean).length, total: AUDIO.length });
    });
    return;
  }
  if (d.type === 'warm-audio') {
    e.waitUntil(caches.open(MEDIA).then(function (c) {
      var done = 0, failed = 0;
      return AUDIO.reduce(function (chain, u) {
        return chain.then(function () {
          return c.match(u).then(function (hit) {
            if (hit) { done++; reply({ type: 'audio-progress', done: done, total: AUDIO.length }); return; }
            return fetch(u).then(function (r) {
              if (r && r.ok) {
                return c.put(u, r).then(function () {
                  done++;
                  reply({ type: 'audio-progress', done: done, total: AUDIO.length });
                });
              }
              failed++;
            }).catch(function () { failed++; });
          });
        });
      }, Promise.resolve()).then(function () {
        reply(failed ? { type: 'audio-fail', done: done, total: AUDIO.length }
                     : { type: 'audio-done', done: done, total: AUDIO.length });
      });
    }));
  }
});
