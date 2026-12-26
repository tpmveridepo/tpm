self.addEventListener('install', e=>e.waitUntil(self.skipWaiting()))
self.addEventListener('activate', e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch', e=>{
 if(e.request.mode!=='navigate'||!e.request.url.startsWith(self.registration.scope))return
 e.respondWith(fetch(e.request,{cache:'no-store'}).catch(()=>new Response('<html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><h2>Boyut Plastik</h2><p>İnternet bağlantınızı kontrol edin.</p><button onclick="location.reload()">Tekrar dene</button></html>',{headers:{'Content-Type':'text/html;charset=utf-8','Cache-Control':'no-store'}})))
})
