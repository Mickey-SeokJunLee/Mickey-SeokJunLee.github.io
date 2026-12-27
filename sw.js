// Keeps the whole app on the phone, so it opens without the internet. FILES is filled in by offline.mjs.
// Only the app's own files are kept here; videos and records are in IndexedDB and are not touched.
const FILES = {"/favicon.ico":"8a7d3b523ca3","/":"22772b1a3913","/manifest.webmanifest":"c9ee77eb78cb","/icons/icon-180.png":"a6831a9f4073","/icons/icon-192.png":"f87989322156","/icons/icon-512.png":"7c728829632e","/pose/full.task":"4eaa5eb7a983","/pose/vision_bundle.mjs":"841243fae6e8","/pose/vision_wasm_internal.js":"67b4ad679449","/pose/vision_wasm_internal.wasm":"19a52123f130","/assets/packages/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png":"6deca32b56b9","/assets/packages/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png":"c15ec72a74d1","/assets/packages/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png":"a69a2edb5b6c","/assets/packages/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png":"708a79cf561b","/assets/packages/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png":"27f4d229d440","/assets/packages/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png":"acf691957a3b","/assets/packages/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png":"efc79da3c4c9","/_expo/static/js/web/analyze-076ccf9127310eafeb9d2495eb83cf7b.js":"4512bb7a65c7","/_expo/static/js/web/compare-2abf7bb718d44fccc5fe32dfb740d64a.js":"1ff7d7937c20","/_expo/static/js/web/entry-59dc91316d7a6415390c6e590d26a0b5.js":"729ca07651b3","/_expo/static/js/web/guide-5ac068d9c683a46be204ad64c7e35d06.js":"259e1c8fd0f2","/_expo/static/js/web/history-91374d6b85d13619a476523ba3bea55a.js":"ef8dcc6b0f4d","/_expo/static/js/web/index-c16b6e02766d64f79bf66fa40bc26fdf.js":"279bd229fd9f","/_expo/static/js/web/mark-164f144ef78da3a8c76c5b3b329517cd.js":"7b752cc208ea","/_expo/static/js/web/record-bb35965930664dc2cb0a92b2c1f8bafd.js":"4feacc49644a","/_expo/static/js/web/[id]-99b303c7a8b953b11a04ff01d2e44721.js":"377dd565519f","/_expo/static/js/web/_layout-0fe0797362b271c9bfd6f73524448d49.js":"d0d0fd3b5ef9","/_expo/static/js/web/__common-d93ce8980ea70037c907603c30bcfbe5.js":"dfafc9ba35b1","/_expo/static/js/web/__expo-metro-runtime-a75cbb0a3bb0b930e7b6db73a09a7b53.js":"538d0cf6059e","/assets/packages/@expo-google-fonts/barlow-condensed/700Bold_Italic/BarlowCondensed_700Bold_Italic.c22305d117f3bc8b841e226437350554.ttf":"3219b6922fc6","/assets/packages/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png":"9adb8c5efca9","/assets/packages/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png":"84cf5eb3b202","/assets/packages/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png":"d03a5cd7a66e","/assets/packages/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png":"ab5613d2ce70","/assets/packages/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png":"c4e54e6a0a7d","/assets/packages/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png":"c86bb485eee6","/assets/packages/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png":"b1bc1810ca23","/assets/packages/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png":"cbdf9213e55f","/assets/packages/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png":"d05c9d30d79f","/assets/packages/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png":"2325c53a73e5","/assets/packages/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png":"5d075e0c287c"}; // address -> fingerprint of the content
const CACHE = 'app';
const key = (path) => `${path}?v=${FILES[path]}`;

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

self.addEventListener('activate', (e) => e.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  const wanted = new Set(Object.keys(FILES).map((p) => new URL(key(p), location.origin).href));
  for (const r of await cache.keys()) if (!wanted.has(r.url)) await cache.delete(r);
  await self.clients.claim();
})()));

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const path = e.request.mode === 'navigate' ? '/' : url.pathname; // every screen is the same page
  if (!(path in FILES)) return;
  e.respondWith(caches.open(CACHE).then((c) => c.match(key(path))).then((r) => r ?? fetch(e.request)));
});
