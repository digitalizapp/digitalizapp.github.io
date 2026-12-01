// Digitaliza — guarda o site no aparelho para abrir rápido e funcionar sem internet.
// Ao publicar uma versão nova, mude o número abaixo para os celulares baixarem a atualização.
const VERSAO = 'digitaliza-v1';
const ARQUIVOS = [
  './', './index.html', './manifest.webmanifest',
  './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png', './favicon.png',
  './vendor/scanic.js', './vendor/scanic-mlDetector.js', './vendor/scanic-ort.wasm.min.js',
  './vendor/ml/model.json', './vendor/ml/ort-wasm-simd-threaded.wasm', './vendor/ml/ort-wasm-simd-threaded.mjs'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const guardar = (req, res) => {
  if (res && res.ok) { const copia = res.clone(); caches.open(VERSAO).then(c => c.put(req, copia)); }
  return res;
};

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Página: tenta a internet primeiro (pega atualizações), cai para a cópia guardada se estiver offline
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => guardar(req, r))
      .catch(() => caches.match(req).then(m => m || caches.match('./index.html'))));
    return;
  }
  // Arquivos do site e fontes: usa a cópia guardada, baixa se ainda não tiver
  if (url.origin === location.origin || /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.match(req).then(m => m || fetch(req).then(r => guardar(req, r))));
  }
});
