// Imported by the generated service worker (vite.config.ts → workbox.importScripts).
// Serves media the user explicitly downloaded for offline use (PRODUCT.md D7);
// everything else under /media/ goes to the network and is NOT cached.
// Keep in sync with MEDIA_CACHE in src/lib/offline.ts.
const MEDIA_CACHE = 'media-offline-v1'

async function sceneResponse(request) {
  try {
    const cache = await caches.open(MEDIA_CACHE)
    const saved = await cache.match(request)
    if (saved) return saved
  } catch {
    // Storage may be blocked even when the service worker and network are available.
  }
  return fetch(request)
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return
  if (!new URL(request.url).pathname.includes('/media/')) return
  event.respondWith(sceneResponse(request))
})
