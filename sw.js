// 版本号 - 每次更新代码后改成新的版本号
const CACHE_NAME = 'drum-v5.8.1';

// 需要缓存的文件列表
const FILES = [
  'index.html',
  'manifest.json',
  'icon-192.png',
  'icon-512.png'
];

// 安装时缓存文件
self.addEventListener('install', function(e) {
  e.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      console.log('缓存文件...');
      return cache.addAll(FILES);
    })
  );
});

// 激活时清理旧缓存
self.addEventListener('activate', function(e) {
  e.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(
        keys.map(function(key) {
          if (key !== CACHE_NAME) {
            console.log('删除旧缓存:', key);
            return caches.delete(key);
          }
        })
      );
    })
  );
});

// 拦截请求，优先返回缓存
self.addEventListener('fetch', function(e) {
  e.respondWith(
    caches.match(e.request).then(function(response) {
      return response || fetch(e.request);
    })
  );
});