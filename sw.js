/* IGMR Música — funciona offline. Mude a VERSAO a cada atualização. */
const VERSAO = 'igmr-2026-12-01b';
const ARQUIVOS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png', './favicon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const pagina = req.mode === 'navigate';
  e.respondWith(caches.open(VERSAO).then(async c => {
    const salvo = await c.match(pagina ? './index.html' : req, {ignoreSearch: true});
    const rede = fetch(req).then(r => { if (r && r.ok) c.put(pagina ? './index.html' : req, r.clone()); return r; }).catch(() => null);
    return salvo || (await rede) || new Response('Sem conexão', {status: 503});
  }));
});
