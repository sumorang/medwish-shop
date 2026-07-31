const CACHE_NAME = 'medwish-pwa-cache-v260731';

// 需要预缓存的关键资源（安装时即缓存）
const urlsToCache = [
  '/',
  '/index.html'
];

// 需要缓存的静态资源匹配规则（同源）
const STATIC_ASSET_PATTERNS = [
  /\.(?:js|css|png|jpg|jpeg|gif|svg|webp|ico|woff|woff2|ttf|otf|eot|json|mp3|mp4|webm|ogg)(\?.*)?$/i
];

// 判断请求是否为需要缓存的静态资源
function isStaticAsset(request) {
  const { pathname } = new URL(request.url);
  return request.method === 'GET' && STATIC_ASSET_PATTERNS.some(pattern => pattern.test(pathname));
}

// 安装：预缓存关键资源，并立即激活
self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

// 激活：接管所有客户端，清理旧版本缓存
self.addEventListener('activate', event => {
  event.waitUntil(
    Promise.all([
      self.clients.claim(),
      caches.keys().then(cacheNames => {
        return Promise.all(
          cacheNames
            .filter(name => name !== CACHE_NAME)
            .map(name => caches.delete(name))
        );
      })
    ])
  );
});

// 拦截请求：Network-First 优先网络，静态资源可回退缓存
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  // 跳过 chrome-extension 和跨域请求
  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) return;

  // 1. 页面导航请求：优先网络，失败回退缓存的 index.html
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => caches.match('/index.html'))
    );
    return;
  }

  // 2. 静态资源：Stale-While-Revalidate，优先返回缓存同时后台更新
  if (isStaticAsset(event.request)) {
    event.respondWith(
      caches.match(event.request).then(cachedResponse => {
        const fetchPromise = fetch(event.request).then(networkResponse => {
          if (networkResponse && networkResponse.status === 200) {
            const clone = networkResponse.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
          }
          return networkResponse;
        }).catch(() => cachedResponse);

        return cachedResponse || fetchPromise;
      })
    );
    return;
  }

  // 3. 其他请求（包括 API）：Network-First，完全不缓存，只失败回退缓存
  event.respondWith(
    fetch(event.request)
      .then(response => response)
      .catch(() => caches.match(event.request))
  );
});
