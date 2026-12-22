const CACHE = 'zhuanshi-gujie-v1-play28'
const PRECACHE = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/favicon.svg',
  '/apple-touch-icon.png',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/art/scene_meditation.jpg',
  '/art/scene_map.jpg',
  '/art/scene_combat.jpg',
  '/art/scene_dual.jpg',
  '/art/scene_guyue_hut.jpg',
  '/art/scene_academy_yard.jpg',
  '/art/scene_qingmao_market.jpg',
  '/art/scene_rain_tavern.jpg',
  '/art/scene_beast_woods.jpg',
  '/art/scene_forbidden_cave.jpg',
  '/art/scene_caravan_camp.jpg',
  '/art/scene_nanjiang.jpg',
  '/art/scene_zhongzhou.jpg',
  '/art/scene_beiyuan.jpg',
  '/art/scene_donghai.jpg',
  '/art/scene_ximo.jpg',
  '/art/scene_baohuang.jpg',
  '/art/scene_baitian.jpg',
  '/art/scene_heitian.jpg',
  '/art/portrait_bai_ningshuang.jpg',
  '/art/portrait_shang_feiyan.jpg',
  '/art/portrait_yelu_shuang.jpg',
  '/art/portrait_shen_guyi.jpg',
  '/art/portrait_luo_qingyan.jpg',
  '/art/portrait_ye_wujiu.jpg',
  '/art/portrait_hu_meiniang.jpg',
  '/art/portrait_miao_ling.jpg',
  '/art/portrait_xue_wushuang.jpg',
  '/art/portrait_su_wanqing.jpg',
  '/art/portrait_yan_ruling.jpg',
  '/art/portrait_lin_cangyue.jpg',
  '/art/portrait_guyue_chilian.jpg',
  '/art/portrait_protagonist.jpg',
  '/art/enemy_immortal.jpg',
  '/art/enemy_beast_wolf.jpg',
  '/art/enemy_thunder_wolf.jpg',
  '/art/enemy_guyue_peer.jpg',
  '/art/enemy_demonic.jpg',
  '/art/enemy_guard.jpg',
  '/art/enemy_elder.jpg',
  '/art/enemy_beiyuan.jpg',
  '/art/enemy_ximo.jpg',
  '/art/enemy_donghai.jpg',
  '/art/enemy_zhongzhou.jpg',
  '/art/video_meditation.mp4',
  '/art/video_dual.mp4',
  '/art/video_combat.mp4',
  '/art/video_bai_ningshuang.mp4',
  '/art/video_hu_meiniang.mp4',
  '/audio/bgm_guworld.mp3',
]

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(PRECACHE)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))).then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return
  event.respondWith(
    caches.match(request).then((cached) => {
      const fetched = fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone()
            caches.open(CACHE).then((cache) => cache.put(request, copy))
          }
          return response
        })
        .catch(() => cached)
      return cached || fetched
    }),
  )
})
