// 定义需要缓存的资源列表
const CACHE_NAME = 'my-pwa-cache-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/index', 
  '/icon.png',
  // '/assets'
  // '/assets/.store-c22a62cb-1782958684328.css',
  // '/assets/index-5550bb77-1782958684328.css',
  // '/assets/js/.store-b525ca0c-1782958684328.js',
  // '/assets/js/index-c1543cee-1782958684328.js',
];

// 安装事件：预缓存关键资源
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

// 激活事件：清理旧缓存
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.filter(name => name !== CACHE_NAME)
          .map(name => caches.delete(name))
      );
    })
  );
});

// 拦截请求：优先从缓存读取，提升加载速度
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});

// 跳出自定义按钮内容
// let deferredPrompt;
// self.addEventListener('beforeinstallprompt', (e) => {
//   e.preventDefault();
//   // 保存事件以供后续使用
//   deferredPrompt = e;
//   // 显示你的自定义“安装”按钮
//   document.getElementById('installBtn').style.display = 'block';
// });

// document.getElementById('installBtn').addEventListener('click', async () => {
//   if (deferredPrompt) {
//     // 显示安装提示
//     deferredPrompt.prompt();
//     const result = await deferredPrompt.userChoice;
//     // 处理用户的选择
//     deferredPrompt = null;
//   }
// });