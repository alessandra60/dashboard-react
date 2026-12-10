import { createHash } from 'node:crypto';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// Gera o sw.js (service worker) com a lista dos arquivos do site
function offline(): Plugin {
  return {
    name: 'offline',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const files = ['./', ...Object.keys(bundle).map((file) => `./${file}`)];
      // os nomes dos arquivos mudam quando o código muda, então a versão também muda
      const version = createHash('sha256').update(files.join()).digest('hex').slice(0, 8);

      this.emitFile({
        type: 'asset',
        fileName: 'sw.js',
        source: `
const PREFIX = 'dashboard-react-';
const CACHE = PREFIX + '${version}';
const FILES = ${JSON.stringify(files)};

// 1. na primeira visita, guarda os arquivos
self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)));
});

// 2. apaga versões antigas
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()));
});

// 3. responde aos pedidos do site
self.addEventListener('fetch', (event) => {
  const { request } = event;
  // as imagens do mapa vêm de outro endereço e não são guardadas
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;

  if (request.mode === 'navigate') {
    // página: tenta a internet primeiro; sem internet, usa a cópia
    event.respondWith(fetch(request).catch(() => caches.match('./', { ignoreSearch: true, ignoreVary: true })));
  } else {
    // demais arquivos: usa a cópia primeiro
    event.respondWith(caches.match(request, { ignoreVary: true }).then((saved) => saved || fetch(request)));
  }
});
`,
      });
    },
  };
}

// base './' faz os caminhos funcionarem no GitHub Pages
export default defineConfig({ base: './', plugins: [react(), offline()] });
