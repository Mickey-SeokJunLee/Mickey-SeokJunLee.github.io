// Keeps the whole app on the phone, so it opens without the internet. FILES is filled in by offline.mjs.
// Only the app's own files are kept here; videos and records are in IndexedDB and are not touched.
const FILES = {"/favicon.ico":"2adb33b48dab","/":"4a155c138f80","/manifest.webmanifest":"ae254a3d32cc","/icons/icon-180.png":"18ff8b95f988","/icons/icon-192.png":"74ed43db50d3","/icons/icon-512.png":"5381da71502c","/icons/maskable-512.png":"2c771c1a67fa","/pose/full.task":"4eaa5eb7a983","/pose/vision_bundle.mjs":"841243fae6e8","/pose/vision_wasm_internal.js":"67b4ad679449","/pose/vision_wasm_internal.wasm":"19a52123f130","/assets/packages/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png":"6deca32b56b9","/assets/packages/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png":"c15ec72a74d1","/assets/packages/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png":"a69a2edb5b6c","/assets/packages/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png":"708a79cf561b","/assets/packages/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png":"27f4d229d440","/assets/packages/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png":"acf691957a3b","/assets/packages/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png":"efc79da3c4c9","/_expo/static/js/web/analyze-4fb280f602f138cbf4e212f6491e1d15.js":"ce9d34fa4dfa","/_expo/static/js/web/compare-93c65567e78c0ffa29b63b0747aa49f7.js":"4125a78256db","/_expo/static/js/web/dev-e86d3c3999d8318c3793c76c04094bf8.js":"0f973950c85a","/_expo/static/js/web/entry-d484d876e96fe36326c4d2f5cf889efe.js":"80a57d9f1133","/_expo/static/js/web/guide-e3b2e33dda8d56ae5f9a6c138f3f2172.js":"1cb84bcea1f1","/_expo/static/js/web/history-e8f9d2fa9ad5981d363e6477a89e9d04.js":"3ae7e3195170","/_expo/static/js/web/index-98aa4dc05ac9ad35854ff3fbcf518ee0.js":"ee19df1072d4","/_expo/static/js/web/like-f4c6f2bee0ee0677beaafe546b6120fc.js":"591188946496","/_expo/static/js/web/mark-45cb0f8566812a043cd348ac681a91bc.js":"9b400fbf7aa1","/_expo/static/js/web/record-635f84bb982f995b9268973e343d5c7c.js":"22aeddfb8887","/_expo/static/js/web/settings-6e28489a045b35628c4207fad3796d1a.js":"df4dc2cf3b25","/_expo/static/js/web/[id]-21d8fea5c1884a8587b3a63392ad6c94.js":"7c8253601eb2","/_expo/static/js/web/_layout-2bf62ad1bf898f8cf0b412f204101277.js":"67418ed70746","/_expo/static/js/web/__common-b8f79315600d3679ef4fdd055bc37c43.js":"01907e20e7f8","/_expo/static/js/web/__expo-metro-runtime-a75cbb0a3bb0b930e7b6db73a09a7b53.js":"538d0cf6059e","/assets/packages/@expo-google-fonts/barlow-condensed/700Bold_Italic/BarlowCondensed_700Bold_Italic.c22305d117f3bc8b841e226437350554.ttf":"3219b6922fc6","/assets/packages/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png":"9adb8c5efca9","/assets/packages/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png":"84cf5eb3b202","/assets/packages/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png":"d03a5cd7a66e","/assets/packages/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png":"ab5613d2ce70","/assets/packages/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png":"c4e54e6a0a7d","/assets/packages/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png":"c86bb485eee6","/assets/packages/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png":"b1bc1810ca23","/assets/packages/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png":"cbdf9213e55f","/assets/packages/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png":"d05c9d30d79f","/assets/packages/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png":"2325c53a73e5","/assets/packages/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png":"5d075e0c287c"}; // address -> fingerprint of the content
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
