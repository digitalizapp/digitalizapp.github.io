// Digitaliza — guarda o site no aparelho para abrir rápido e funcionar sem internet.
// Ao publicar uma versão nova, mude o número abaixo para os celulares baixarem a atualização.
const VERSAO = 'digitaliza-v12';
const ARQUIVOS = [
  './', './index.html', './manifest.webmanifest',
  './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png', './favicon.png','./favicon.ico','./favicon-96.png', './qrcode.js', './privacidade.html'
];
// Arquivos da IA: funciona com a pasta vendor/ ou com tudo solto na raiz (guarda os que existirem)
const IA = ['scanic.js', 'scanic-mlDetector.js', 'scanic-ort.wasm.min.js', 'model.json', 'ort-wasm-simd-threaded.wasm', 'ort-wasm-simd-threaded.mjs'];
const OPCIONAIS = IA.flatMap(f => ['./' + f, (f.startsWith('scanic') ? './vendor/' : './vendor/ml/') + f]);

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSAO).then(c => Promise.all([c.addAll(ARQUIVOS), ...OPCIONAIS.map(u => c.add(u).catch(() => {}))])).then(() => self.skipWaiting()));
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
