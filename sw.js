var C='hisab-v7',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','fonts/poppins-400.woff2','fonts/poppins-600.woff2','fonts/poppins-700.woff2','fonts/poppins-800.woff2'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}));self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==C}).map(function(k){return caches.delete(k)}))}).then(function(){return clients.claim()}))});
self.addEventListener('fetch',function(e){
 if(e.request.method!=='GET')return;
 if(new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(function(r){
  if(r&&r.ok){var cp=r.clone();caches.open(C).then(function(c){c.put(e.request,cp)})}
  return r;
 }).catch(function(){return caches.match(e.request).then(function(r){return r||(e.request.mode==='navigate'?caches.match('index.html'):new Response('',{status:503}))})}));
});
