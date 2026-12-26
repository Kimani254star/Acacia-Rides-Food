// Network first, so updates show at once; the saved copy is used when offline.
const CACHE = 'acacia-rider-v15';
const FILES = ['./', 'index.html', 'styles.css', 'script.js', 'acacia-sync.js', 'acacia-auth.js', 'acacia-market.js', 
    'manifest.webmanifest', 'favicon-32.png', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
    e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
    // only this app's own files: Supabase data is never cached
    if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
    e.respondWith(
        fetch(e.request).then(res => {
            if (res.ok) {
                const copy = res.clone();
                caches.open(CACHE).then(c => c.put(e.request, copy));
            }
            return res;
        }).catch(() => caches.match(e.request, { ignoreSearch: true }))
    );
});
