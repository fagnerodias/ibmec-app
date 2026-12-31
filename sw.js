// Service worker do app Prof. Fagner Dias: notificações e uso sem internet.
const V = 'ibmec-v7-1';
// Tudo o que a primeira tela precisa: o app abre sem internet já na segunda visita.
const BASE = ['./', 'app.js', 'styles.css', 'modelos.css', 'manifest.webmanifest', 'icone-192.png', 'fontes/intertight.woff2', 'fontes/inter.woff2', 'fontes/inter-greek.woff2', 'fontes/frankruhl.woff2', 'fontes/franklin.woff2', 'fontes/hostgrotesk.woff2', 'img/fagner-acenando.webp', 'img/fagner-apresentando.webp', 'img/fagner-comemorando.webp', 'img/fagner-joinha.webp', 'img/fagner-lupa.webp', 'img/fagner-maos.webp', 'img/fagner-rosto.webp', 'img/fagner-tablet.webp', 'img/modelo-lousa.webp', 'img/modelo-lousa-escuro.webp', 'img/modelo-caderno.webp', 'img/modelo-caderno-escuro.webp', 'img/modelo-grade.webp', 'img/modelo-grade-escuro.webp', 'pilulas/motor.js', 'pilulas/voz/tempos.js', 'pilulas/util.js', 'pilulas/dados.js', 'pilulas/dados2.js', 'pilulas/uso.js', 'pilulas/eco01.js', 'pilulas/eco02.js', 'pilulas/eco03.js', 'pilulas/eco04.js', 'pilulas/eco05.js', 'pilulas/eco06.js', 'pilulas/mu01.js', 'pilulas/mu02.js', 'pilulas/mu03.js', 'pilulas/mu04.js', 'pilulas/mu05.js', 'pilulas/mu06.js', 'pilulas/mu07.js', 'pilulas/mu08.js', 'pilulas/mp01.js', 'pilulas/mp02.js', 'pilulas/mp03.js', 'pilulas/mp04.js', 'pilulas/mp05.js', 'pilulas/mp06.js', 'pilulas/feed.js'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(V).then((c) => Promise.all(BASE.map((u) => c.add(new Request(u, { cache: 'no-cache' })).catch(() => {})))).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V && k !== 'ibmec-fontes' && k !== 'ibmec-midia').map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname) || /^www\.gstatic\.com$/.test(u.hostname) && /firebasejs/.test(u.pathname)) {
    e.respondWith(caches.open('ibmec-fontes').then((c) => c.match(e.request).then((m) => m || fetch(e.request).then((r) => { if (r.ok || r.type === 'opaque') c.put(e.request, r.clone()); return r; }))));
    return;
  }
  if (u.origin !== self.location.origin) return;
  // Áudio e vídeo guardados: tocam da cópia, em pedaços, como o iPhone exige.
  if (/\.(mp3|mp4|m4a)$/.test(u.pathname)) {
    e.respondWith(caches.open('ibmec-midia').then((c) => c.match(u.pathname.replace(/^.*?\/(pilulas\/)/, '$1')).then((m) => m || c.match(u.href))).then(async (m) => {
      if (!m) return fetch(e.request);
      const f = (e.request.headers.get('range') || '').match(/bytes=(\d+)-(\d*)/); if (!f) return m;
      const b = await m.blob(), a = Number(f[1]), z = f[2] ? Math.min(Number(f[2]), b.size - 1) : b.size - 1;
      return new Response(b.slice(a, z + 1), { status: 206, headers: { 'Content-Type': m.headers.get('Content-Type') || 'audio/mpeg', 'Content-Length': String(z - a + 1), 'Content-Range': 'bytes ' + a + '-' + z + '/' + b.size, 'Accept-Ranges': 'bytes' } });
    }));
    return;
  }
  // Rede primeiro, para a versão nova entrar na hora. Sem conexão, ou com o sinal parado há 6 segundos, entra a cópia guardada.
  const guardada = () => caches.match(e.request, { ignoreSearch: true }).then((m) => m || (e.request.mode === 'navigate' ? caches.match('./') : undefined));
  const rede = fetch(e.request, { cache: 'no-cache' }).then((r) => { if (r.ok && r.status === 200) { const k = r.clone(); e.waitUntil(caches.open(V).then((c) => c.put(e.request, k)).catch(() => {})); } return r; });
  e.respondWith(new Promise((ok) => {
    const t = setTimeout(() => guardada().then((m) => m && ok(m)), 6000);
    rede.then((r) => { clearTimeout(t); ok(r); }, () => { clearTimeout(t); guardada().then((m) => ok(m || Response.error())); });
  }));
});
self.addEventListener('push', (e) => {
  let d = {}; try { const j = e.data.json(); d = j.data || j; } catch (x) {}
  e.waitUntil(Promise.all([
    self.registration.showNotification(d.titulo || 'Prof. Fagner Dias', { body: d.corpo || '', icon: 'icone-192.png', badge: 'selo-96.png', tag: d.tag || 'ibmec', renotify: true, timestamp: Date.now(), data: { ir: d.ir || 'alertas' } }),
    self.navigator.setAppBadge ? self.navigator.setAppBadge().catch(() => {}) : null
  ]));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const ir = /^[a-z]+(-[\w-]+)?$/.test(e.notification.data.ir) ? e.notification.data.ir : 'alertas';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((ws) => {
    const w = ws.find((x) => x.url.startsWith(self.registration.scope));
    if (w) return w.focus().then((f) => (f || w).postMessage({ ir }));
    return self.clients.openWindow('./#' + ir);
  }));
});
