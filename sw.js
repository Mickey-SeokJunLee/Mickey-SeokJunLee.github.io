// Keeps the whole app on the phone, so it opens without the internet. FILES is filled in by offline.mjs.
// Only the app's own files are kept here; videos and records are in IndexedDB and are not touched.
const FILES = {"/clubworker.js":"e89a2779cede","/favicon.ico":"2adb33b48dab","/":"088976265cc0","/manifest.webmanifest":"4d5a2ef43ae5","/icons/icon-180.png":"18ff8b95f988","/icons/icon-192.png":"74ed43db50d3","/icons/icon-512.png":"5381da71502c","/icons/maskable-512.png":"2c771c1a67fa","/pose/full.task":"4eaa5eb7a983","/pose/vision_bundle.mjs":"841243fae6e8","/pose/vision_wasm_internal.js":"67b4ad679449","/pose/vision_wasm_internal.wasm":"19a52123f130","/assets/packages/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png":"6deca32b56b9","/assets/packages/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png":"c15ec72a74d1","/assets/packages/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png":"a69a2edb5b6c","/assets/packages/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png":"708a79cf561b","/assets/packages/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png":"27f4d229d440","/assets/packages/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png":"acf691957a3b","/assets/packages/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png":"efc79da3c4c9","/_expo/static/js/web/analyze-6e37bf4b4ec4b68feae95298f39de048.js":"0cee1fdc9abd","/_expo/static/js/web/compare-f7ebfc882184d18fed0045d587963503.js":"9dd3e926369b","/_expo/static/js/web/dev-47800e040ce0040f90429b598c9c9a56.js":"41f3750e3039","/_expo/static/js/web/entry-d3880c3e6661c7a0cb04ec16b16947ef.js":"58babe35b53c","/_expo/static/js/web/history-ab30a6aa57cb84f971a70375078adbe8.js":"996bf290aaf2","/_expo/static/js/web/index-42c972365cdf47dd9f0c2db26a71c653.js":"ed36e6f451ed","/_expo/static/js/web/like-5d3bf9d5515a764ca93802c7dbd0f391.js":"7044b10dd566","/_expo/static/js/web/mark-1e561af4f8857f53341e2a53b3b64029.js":"b8b6cb6da6c2","/_expo/static/js/web/record-bfae13656f3ad0947489f0a599dcf7e7.js":"b7ec3623397b","/_expo/static/js/web/settings-24f5b3f1424344195d32d588b8606a99.js":"6edf81e76809","/_expo/static/js/web/[id]-c775c520652bc629b48233baafcafe04.js":"66605e9cd17e","/_expo/static/js/web/_layout-956645ab77b966e98412eee960a9c398.js":"e2fa877e282e","/_expo/static/js/web/__common-f282273f77c535e933bd816a9cedb31c.js":"d02680c6b60d","/_expo/static/js/web/__expo-metro-runtime-a75cbb0a3bb0b930e7b6db73a09a7b53.js":"538d0cf6059e","/assets/packages/@expo-google-fonts/barlow-condensed/700Bold_Italic/BarlowCondensed_700Bold_Italic.c22305d117f3bc8b841e226437350554.ttf":"3219b6922fc6","/assets/packages/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png":"9adb8c5efca9","/assets/packages/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png":"84cf5eb3b202","/assets/packages/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png":"d03a5cd7a66e","/assets/packages/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png":"ab5613d2ce70","/assets/packages/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png":"c4e54e6a0a7d","/assets/packages/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png":"c86bb485eee6","/assets/packages/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png":"b1bc1810ca23","/assets/packages/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png":"cbdf9213e55f","/assets/packages/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png":"d05c9d30d79f","/assets/packages/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png":"2325c53a73e5","/assets/packages/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png":"5d075e0c287c"}; // address -> fingerprint of the content
// Large files only some swings need: kept from their first use on, so installing the app stays quick.
const LATER = {"/club/head.onnx":"777feeece3fd","/club/LICENSES.txt":"32c48a5cdadf","/club/ort-wasm-simd-threaded.asyncify.mjs":"59cf781530e1","/club/ort-wasm-simd-threaded.asyncify.wasm":"ca319e9539cd","/club/ort.webgpu.min.mjs":"329cd9567723"};
const CACHE = 'app';
const key = (path) => `${path}?v=${FILES[path] ?? LATER[path]}`;

// a new version waits until the app is closed, so an open app never loses files it still needs
self.addEventListener('install', (e) => e.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  for (const path of Object.keys(FILES)) {
    if (await cache.match(key(path))) continue; // unchanged since the last version
    const r = await fetch(path, { cache: 'no-cache' });
    if (!r.ok || r.redirected) throw new Error(`${path}: ${r.status}`);
    await cache.put(key(path), r);
  }
})()));

// ... or until the user taps "new version" on the home screen
self.addEventListener('message', (e) => { if (e.data === 'apply') self.skipWaiting(); });

self.addEventListener('activate', (e) => e.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  const wanted = new Set([...Object.keys(FILES), ...Object.keys(LATER)].map((p) => new URL(key(p), location.origin).href));
  for (const r of await cache.keys()) if (!wanted.has(r.url)) await cache.delete(r);
  await self.clients.claim();
})()));

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const path = e.request.mode === 'navigate' ? '/' : url.pathname; // every screen is the same page
  if (path in LATER) {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const kept = await cache.match(key(path));
      if (kept) return kept;
      const r = await fetch(path, { cache: 'no-cache' });
      if (r.ok && !r.redirected) await cache.put(key(path), r.clone()).catch(() => {}); // a full phone still gets its answer
      return r;
    })());
    return;
  }
  if (!(path in FILES)) return;
  e.respondWith(caches.open(CACHE).then((c) => c.match(key(path))).then((r) => r ?? fetch(e.request)));
});
