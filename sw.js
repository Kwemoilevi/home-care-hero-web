self.addEventListener('install', function(e){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('notificationclick', function(e){
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(list){
    if(list.length) return list[0].focus();
    return self.clients.openWindow('./index.html');
  }));
});
self.addEventListener('push', function(e){
  var data = {};
  try{ data = e.data ? e.data.json() : {}; }catch(err){}
  var title = data.title || 'Home Care Hero - New Order';
  var body = data.body || 'New booking / payment received. Open app to see it.';
  e.waitUntil(self.registration.showNotification(title, {body: body, icon: 'https://cdn-icons-png.flaticon.com/512/2966/2966482.png', vibrate: [500,200,500,200], requireInteraction: true, tag: 'hero-order'}));
});
setInterval(function(){
  self.registration.showNotification('Home Care Hero is watching', {body: 'You will get new order alerts even on other apps.', silent: true, tag: 'hero-alive'});
}, 3600000);
