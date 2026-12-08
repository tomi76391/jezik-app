/**
 * KORAK // Produkcijski Offline Service Worker (autoUpdate):
 * - Precachea samo jezgru aplikacije (HTML, CSS, JS, JSON, ikone) — BEZ .mp3 datoteka
 *   kako se ne bi zagušila memorija pri prvom učitavanju.
 * - Sve lokalne .mp3 datoteke (/public/audio/**) kešira u runtimeu strategijom CacheFirst:
 *   - cacheName: 'audio-cache'
 *   - rangeRequests: true (podrška za HTTP 206 Partial Content za Chrome/iOS Safari)
 *   - maxEntries: 2000
 *   - maxAgeSeconds: 60 * 60 * 24 * 90 (90 dana)
 * - Auto-update: skipWaiting() + clients.claim() + automatsko čišćenje starih shell cacheova.
 */

const SHELL_CACHE = 'korak-shell-v20261208e';
const AUDIO_CACHE = 'audio-cache';
const AUDIO_META_CACHE = 'audio-cache-meta';
const AUDIO_MAX_ENTRIES = 2000;
const AUDIO_MAX_AGE_MS = 60 * 60 * 24 * 90 * 1000; // 90 dana

const SHELL_PRECACHE_URLS = [
  '/',
  '/index.html',
  '/public/manifest.webmanifest',
  '/public/icon-192.png',
  '/public/icon-512.png',
  '/src/styles/tokens.css',
  '/src/styles/layout.css',
  '/src/styles/components.css',
  '/src/data/languages.js',
  '/src/data/korean/a1/part1_m01_m04.js',
  '/src/data/korean/a1/part2_m05_m08.js',
  '/src/data/korean/a1/index.js',
  '/src/data/korean/a2.js',
  '/src/data/korean/b1.js',
  '/src/data/korean/dialogues.js',
  '/src/data/korean/syllableBuilder.js',
  '/src/data/korean/vocab-packs.js',
  '/src/data/korean/reading.js',
  '/src/data/german/a1.js',
  '/src/data/german/a2.js',
  '/src/data/german/b1.js',
  '/src/data/german/dialogues.js',
  '/src/data/german/vocab-packs.js',
  '/src/data/german/reading.js',
  '/src/services/storage.js',
  '/src/services/speech.js',
  '/src/services/dataLoader.js',
  '/src/components/utils.js',
  '/src/components/Header.js',
  '/src/components/CourseOverview.js',
  '/src/components/HangulSyllableGuide.js',
  '/src/components/Flashcards.js',
  '/src/components/FlashcardsDeckView.js',
  '/src/components/Quiz.js',
  '/src/components/DailyMix.js',
  '/src/components/InputLabView.js',
  '/src/components/AudioDeckView.js',
  '/src/components/LevelExamView.js',
  '/src/components/ErrorVaultView.js',
  '/src/components/ReadingLabView.js',
  '/src/components/LexiconView.js',
  '/src/components/DialoguesView.js',
  '/src/components/LessonView.js',
  '/src/components/SettingsModal.js',
  '/src/components/CheatSheetDrawer.js',
  '/src/app.js'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) =>
      Promise.allSettled(
        SHELL_PRECACHE_URLS.map((url) =>
          cache.add(new Request(url, { cache: 'reload' })).catch(() => null)
        )
      )
    )
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== SHELL_CACHE && k !== AUDIO_CACHE && k !== AUDIO_META_CACHE)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

/**
 * Stvara HTTP 206 Partial Content odgovor iz punog keširanog odgovora kada preglednik
 * (npr. iOS Safari ili Chrome <audio>) pošalje Range zaglavlje.
 */
async function buildRangeResponse(request, fullResponse) {
  const rangeHeader = request.headers.get('range');
  if (!rangeHeader) return fullResponse;

  const buf = await fullResponse.arrayBuffer();
  const total = buf.byteLength;
  const match = /bytes=(\d+)-(\d*)/.exec(rangeHeader);
  if (!match) return fullResponse;

  const start = Number(match[1]);
  const end = match[2] ? Math.min(Number(match[2]), total - 1) : total - 1;
  if (Number.isNaN(start) || Number.isNaN(end) || start > end || start >= total) {
    return new Response(null, {
      status: 416,
      headers: { 'Content-Range': `bytes */${total}` }
    });
  }

  const sliced = buf.slice(start, end + 1);
  const headers = new Headers(fullResponse.headers);
  headers.set('Content-Range', `bytes ${start}-${end}/${total}`);
  headers.set('Content-Length', String(sliced.byteLength));
  headers.set('Accept-Ranges', 'bytes');

  return new Response(sliced, {
    status: 206,
    statusText: 'Partial Content',
    headers
  });
}

async function pruneAudioCacheIfNeeded(cache) {
  try {
    const keys = await cache.keys();
    if (keys.length <= AUDIO_MAX_ENTRIES) return;
    const excess = keys.length - AUDIO_MAX_ENTRIES;
    for (let i = 0; i < excess; i += 1) {
      await cache.delete(keys[i]);
    }
  } catch (_) {}
}

/**
 * CacheFirst za lokalne .mp3 zapise s Range Request podrškom, TTL-om od 90 dana i limitom od 2000 unosa.
 */
async function handleAudioCacheFirst(request) {
  const cache = await caches.open(AUDIO_CACHE);
  const cacheKeyUrl = new URL(request.url);
  cacheKeyUrl.search = '';
  const cleanKey = new Request(cacheKeyUrl.toString(), { method: 'GET' });

  const cached = await cache.match(cleanKey);
  if (cached) {
    const cachedAt = Number(cached.headers.get('X-Korak-Cached-At') || 0);
    const isExpired = cachedAt > 0 && (Date.now() - cachedAt) > AUDIO_MAX_AGE_MS;
    if (!isExpired) {
      return buildRangeResponse(request, cached);
    }
    await cache.delete(cleanKey);
  }

  // Dohvati puni MP3 (bez Range zaglavlja) kako bismo ga sigurno spremili u audio-cache
  const networkResp = await fetch(cleanKey);
  if (networkResp && networkResp.ok && networkResp.status === 200) {
    const clonedBuf = await networkResp.clone().arrayBuffer();
    const stampedHeaders = new Headers(networkResp.headers);
    stampedHeaders.set('X-Korak-Cached-At', String(Date.now()));
    stampedHeaders.set('Accept-Ranges', 'bytes');
    const stampedResp = new Response(clonedBuf, {
      status: 200,
      statusText: 'OK',
      headers: stampedHeaders
    });
    await cache.put(cleanKey, stampedResp.clone());
    pruneAudioCacheIfNeeded(cache);
    return buildRangeResponse(request, stampedResp);
  }

  return networkResp;
}

/**
 * Stale-While-Revalidate / NetworkFirst za HTML, JS, CSS i JSON aplikacije.
 */
async function handleAppAsset(request) {
  const cache = await caches.open(SHELL_CACHE);

  // Navigacijski zahtjevi (SPA rute): NetworkFirst uz fallback na /index.html
  if (request.mode === 'navigate') {
    try {
      const net = await fetch(request);
      if (net && net.ok) {
        cache.put('/index.html', net.clone());
        return net;
      }
    } catch (_) {}
    return (await cache.match('/index.html')) || (await cache.match('/'));
  }

  // Ostali isti-origin resursi (JS, CSS, JSON, PNG): NetworkFirst s offline fallbackom
  try {
    const net = await fetch(request);
    if (net && net.ok) {
      cache.put(request, net.clone());
      return net;
    }
  } catch (_) {}

  const cachedExact = await cache.match(request);
  if (cachedExact) return cachedExact;

  // Fallback bez query parametra (?v=...)
  const noQueryUrl = new URL(request.url);
  noQueryUrl.search = '';
  const cachedClean = await cache.match(noQueryUrl.toString());
  if (cachedClean) return cachedClean;

  return new Response('Offline', { status: 503, statusText: 'Offline' });
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // 1. Audio (.mp3): Runtime CacheFirst ('audio-cache', Range Requests, max 2000, 90 dana)
  if (url.pathname.endsWith('.mp3')) {
    event.respondWith(handleAudioCacheFirst(req));
    return;
  }

  // 2. Aplikacijski resursi i SPA navigacija
  event.respondWith(handleAppAsset(req));
});
