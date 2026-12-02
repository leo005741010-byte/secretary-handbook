/* 離線也能開：先上網拿最新的，沒網路就用手機裡存的 */
var C = 'tcsec-v1';
var FILES = ['./', 'index.html', 'data.js', 'credits.js', 'a2hs.js', 'manifest.json', 'apple-touch-icon.png', 'icon-192.png', 'photos/p_呂玉玲.jpg', 'photos/p_周景揚.jpg', 'photos/p_張善政.jpg', 'photos/p_張育美.jpg', 'photos/p_徐欣瑩.jpg', 'photos/p_朱立倫.jpg', 'photos/p_李宗豪.jpg', 'photos/p_杜紫軍.jpg', 'photos/p_涂權吉.jpg', 'photos/p_牛煦庭.jpg', 'photos/p_石崇良.jpg', 'photos/p_萬美玲.jpg', 'photos/p_蔡玉玲.jpg', 'photos/p_蔣偉寧.jpg', 'photos/p_蔣萬安.jpg', 'photos/p_蘇俊賓.jpg', 'photos/p_賴清德.jpg', 'photos/p_邱奕勝.jpg', 'photos/p_邱若華.jpg', 'photos/p_鄭文燦.jpg', 'photos/p_鄭麗文.jpg', 'photos/p_陳時中.jpg', 'photos/p_高希均.jpg', 'photos/p_高虹安.jpg', 'photos/p_魯明哲.jpg', 'photos/pl_buckingham.jpg', 'photos/pl_ceibs.jpg', 'photos/pl_ckgsb.jpg', 'photos/pl_columbia.jpg', 'photos/pl_guanxi.jpg', 'photos/pl_hbs.jpg', 'photos/pl_iese.jpg', 'photos/pl_insead.jpg', 'photos/pl_kmu.jpg', 'photos/pl_lbs.jpg', 'photos/pl_ly.jpg', 'photos/pl_nangang.jpg', 'photos/pl_ncu.jpg', 'photos/pl_oxford.jpg', 'photos/pl_tsinghua.jpg', 'photos/pl_tyconv.jpg', 'photos/pl_yzu.jpg'];
self.addEventListener('install', function(e){ self.skipWaiting(); e.waitUntil(caches.open(C).then(function(c){ return Promise.all(FILES.map(function(f){ return c.add(f).catch(function(){}); })); })); });
self.addEventListener('activate', function(e){ e.waitUntil(caches.keys().then(function(ks){ return Promise.all(ks.filter(function(k){ return k !== C; }).map(function(k){ return caches.delete(k); })); }).then(function(){ return self.clients.claim(); })); });
self.addEventListener('fetch', function(e){
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function(r){ if (r.ok) { var cp = r.clone(); caches.open(C).then(function(c){ c.put(e.request, cp); }); } return r; })
    .catch(function(){ return caches.match(e.request, {ignoreSearch:true}).then(function(m){ return m || caches.match('index.html'); }); }));
});
