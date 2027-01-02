// Keeps the whole app on the phone, so it opens without the internet. FILES is filled in by offline.mjs.
// Only the app's own files are kept here; videos and records are in IndexedDB and are not touched.
const FILES = {"/favicon.ico":"2adb33b48dab","/":"cbcccac3d8be","/manifest.webmanifest":"4d5a2ef43ae5","/icons/icon-180.png":"18ff8b95f988","/icons/icon-192.png":"74ed43db50d3","/icons/icon-512.png":"5381da71502c","/icons/maskable-512.png":"2c771c1a67fa","/pose/full.task":"4eaa5eb7a983","/pose/vision_bundle.mjs":"841243fae6e8","/pose/vision_wasm_internal.js":"67b4ad679449","/pose/vision_wasm_internal.wasm":"19a52123f130","/assets/packages/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png":"6deca32b56b9","/assets/packages/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png":"c15ec72a74d1","/assets/packages/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png":"a69a2edb5b6c","/assets/packages/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png":"708a79cf561b","/assets/packages/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png":"27f4d229d440","/assets/packages/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png":"acf691957a3b","/assets/packages/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png":"efc79da3c4c9","/_expo/static/js/web/analyze-9b82bcf505365ecfe79c099e024b2794.js":"cc293342cc24","/_expo/static/js/web/compare-2cad5f43ad0ca8ced01c84b7c89cc54a.js":"860086a70cdf","/_expo/static/js/web/dev-c85f18ff8e6bbf15d94b793fb902cca6.js":"1ca3cd354a41","/_expo/static/js/web/entry-229910c3d62515cc224e9429450924d0.js":"92b73d146e0b","/_expo/static/js/web/history-34dd7dd913bcd2849c7d462eb9326cc8.js":"338d697396b0","/_expo/static/js/web/index-8e634141c5ba505e2310d3ef1717a33b.js":"c427640c8077","/_expo/static/js/web/like-237d1404b48957475a90e48e749be906.js":"0653e99f0c3f","/_expo/static/js/web/mark-1ea23535715bdfd2b353fe20e2cba7f4.js":"e00fa1d659be","/_expo/static/js/web/record-eb19b764c7924b89e9c316342b91f16b.js":"d4ce23b2d28b","/_expo/static/js/web/settings-aaeb0ec258cf50bf6e9a336c0bd7ba44.js":"8d2731ddba23","/_expo/static/js/web/[id]-7b66f30303dc99c2811ea2777ffcd0d2.js":"57a12fc1e27f","/_expo/static/js/web/_layout-7777ae7d67eefec455d814a46909726c.js":"5dcb7fd1b34f","/_expo/static/js/web/__common-ac38ab56e4ba0dd9753f3319501e4c81.js":"a8f975292fcb","/_expo/static/js/web/__expo-metro-runtime-a75cbb0a3bb0b930e7b6db73a09a7b53.js":"538d0cf6059e","/assets/packages/@expo-google-fonts/barlow-condensed/700Bold_Italic/BarlowCondensed_700Bold_Italic.c22305d117f3bc8b841e226437350554.ttf":"3219b6922fc6","/assets/packages/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png":"9adb8c5efca9","/assets/packages/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png":"84cf5eb3b202","/assets/packages/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png":"d03a5cd7a66e","/assets/packages/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png":"ab5613d2ce70","/assets/packages/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png":"c4e54e6a0a7d","/assets/packages/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png":"c86bb485eee6","/assets/packages/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png":"b1bc1810ca23","/assets/packages/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png":"cbdf9213e55f","/assets/packages/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png":"d05c9d30d79f","/assets/packages/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png":"2325c53a73e5","/assets/packages/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png":"5d075e0c287c"}; // address -> fingerprint of the content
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

// ... or until the user taps "new version" on the home screen
self.addEventListener('message', (e) => { if (e.data === 'apply') self.skipWaiting(); });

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
