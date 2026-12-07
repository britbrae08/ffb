// Online-first FFB app: do not cache authenticated pages, answers, API responses or tokens.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.mode!=='navigate'||url.origin!==self.location.origin||!['/welcome/','/welcome'].includes(url.pathname))return;
 event.respondWith(fetch(event.request).catch(()=>new Response('<!doctype html><html lang="en"><meta name="viewport" content="width=device-width,initial-scale=1"><title>The FFB | Offline</title><body style="font:16px Arial,sans-serif;color:#003a5b;padding:32px"><h1>Reconnect to continue</h1><p>The Financial Freedom Blueprint requires an internet connection to securely load your account and saved workbook answers.</p><p><a href="/welcome/">Try again</a></p></body></html>',{status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})));
});