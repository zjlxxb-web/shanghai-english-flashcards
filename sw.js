// Service Worker for 沪教英语闪卡
// 策略：核心资源预缓存；图片等运行时用 stale-while-revalidate
const CACHE = "shanghai-flashcards-v52";
// U1 口语发音（小文件）首次安装即预缓存，保证首次点击秒播
const AUDIO_VER = "?v=47";
const AUDIO = ["morning","afternoon","evening","good-morning","good-afternoon","good-evening","hello","fine","goodbye","thank-you","the-first-day","how-are-you","good-evening-dad","good-afternoon-class","im-fine-thank-you"]
  .map(k => "./speaking-page/assets/u1/audio/" + k + ".mp3" + AUDIO_VER);
// 图片预缓存（U1 口语页的看图与场景图，首次访问后切换分层即可秒出）
const IMG_VER = "?v=2";
const IMG = ["look-morning","look-afternoon","look-evening","look-gm","look-ga","look-ge","talk-1","talk-2","talk-3","talk-4"]
  .map(k => "./speaking-page/assets/u1/img/" + k + ".webp" + IMG_VER);
const CORE = [
  "./",
  "./index.html",
  "./style.css?v=20",
  "./words.js?v=10",
  "./critical.js?v=5",
  "./app.js?v=48",
  "./u8-page/index.html",
  "./review-data.js",
  "./credits.html"
];

// 逐个缓存（支持失败重试），不让单个网络失败拖垮整批
function cacheOneByOne(cache, urls, concurrency) {
  const queue = urls.slice();
  const next = () => {
    if (!queue.length) return Promise.resolve();
    const u = queue.shift();
    // 已缓存的同版本资源直接跳过（版本已在 URL 中，内容变化一定换 URL）
    return cache.match(u).then(hit => {
      if (hit) return;
      return fetch(u, { cache: "reload" })
        .then(res => (res && res.ok ? cache.put(u, res) : null))
        .catch(() => null);
    }).then(next);
  };
  const lanes = [];
  for (let i = 0; i < concurrency; i++) lanes.push(next());
  return Promise.all(lanes);
}

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE).then(c =>
      c.addAll(CORE).catch(() => {})
        .then(() => cacheOneByOne(c, AUDIO, 4))
        // 音频二次补漏（首次有失败时再试一轮）
        .then(() => cacheOneByOne(c, AUDIO, 2))
        .then(() => cacheOneByOne(c, IMG, 3))
        .then(() => cacheOneByOne(c, IMG, 2))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;

  // 只缓存同源 GET 请求
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // 单元数据 JSON：网络优先；网络超过 600ms 未返回且已有缓存时先用缓存（后台仍会更新缓存）
  if (/\/assets\/u\d+\/data\.json$/.test(url.pathname)) {
    e.respondWith(
      (function () {
        const cacheP = caches.match(req);
        const netP = fetch(req).then(res => {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
          return res;
        }).catch(() => cacheP.then(r => r || Response.error()));
        const slowP = cacheP.then(r => r ? new Promise(resolve => { setTimeout(() => resolve(r), 600); }) : new Promise(() => {}));
        return Promise.race([netP, slowP]);
      })()
    );
    return;
  }

  // HTML：网络优先，失败回退缓存（保证更新及时）
  if (req.mode === "navigate" || (req.headers.get("accept") || "").includes("text/html")) {
    // 整理卷复习页：缓存优先（预缓存/上次访问/口语页预取已写入），后台静默刷新 → 口语页切过来秒开
    if (/\/u8-page\/(index\.html)?$/.test(url.pathname)) {
      const KEY = new URL("./u8-page/index.html", self.location.href).href;
      e.respondWith(
        caches.match(req, { ignoreSearch: true }).then(hit => hit || caches.match(KEY)).then(cached => {
          const net = fetch(req).then(res => {
            if (res && res.status === 200 && res.type !== "opaque") {
              const copy = res.clone();
              caches.open(CACHE).then(c => c.put(KEY, copy)).catch(() => {});
            }
            return res;
          }).catch(() => cached);
          return cached || net;
        })
      );
      return;
    }
    e.respondWith(
      fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put("./", copy)).catch(() => {});
        return res;
      }).catch(() => caches.match("./").then(r => r || caches.match(req)))
    );
    return;
  }

  // 图片/音频：缓存优先，不再每次后台重复拉取（URL 带版本号，更新时换版本即可失效）
  if (/\.(webp|png|jpe?g|gif|svg|mp3|m4a|wav|ogg)$/i.test(url.pathname)) {
    e.respondWith(
      caches.match(req).then(cached => {
        if (cached) return cached;
        return fetch(req).then(res => {
          if (res && res.status === 200 && res.type !== "opaque") {
            const copy = res.clone();
            caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
          }
          return res;
        });
      })
    );
    return;
  }

  // 其他资源（CSS/JS 等）：stale-while-revalidate（缓存优先，后台更新）
  e.respondWith(
    caches.match(req).then(cached => {
      const network = fetch(req).then(res => {
        // 只缓存成功的响应
        if (res && res.status === 200 && res.type !== "opaque") {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
