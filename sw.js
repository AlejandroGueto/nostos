/* Cache only app assets. No audio, notes or external responses enter this cache. */
'use strict';
const CACHE='nostos-shell-v3.4.0-gh2';
const SHELL=[
  "./tour-content.js?v=3.4.0",
  "./lesson-social.mp4?v=3.4.0",
  "./lesson-social.vtt?v=3.4.0",
  "./",
  "./THIRD_PARTY.txt",
  "./accessibility.css?v=3.4.0",
  "./app.js?v=3.4.0",
  "./assistant-engine.js?v=3.4.0",
  "./association-logo.png",
  "./cine/canario.webp",
  "./core.js?v=3.4.0",
  "./help-content.js?v=3.4.0",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable.png",
  "./icon.svg",
  "./index.html",
  "./lesson-about.mp4?v=3.4.0",
  "./lesson-about.vtt?v=3.4.0",
  "./lesson-agenda.mp4?v=3.4.0",
  "./lesson-agenda.vtt?v=3.4.0",
  "./lesson-alarm.mp4?v=3.4.0",
  "./lesson-alarm.vtt?v=3.4.0",
  "./lesson-assistant.mp4?v=3.4.0",
  "./lesson-assistant.vtt?v=3.4.0",
  "./lesson-backup.mp4?v=3.4.0",
  "./lesson-backup.vtt?v=3.4.0",
  "./lesson-body.mp4?v=3.4.0",
  "./lesson-body.vtt?v=3.4.0",
  "./lesson-breadcrumb.mp4?v=3.4.0",
  "./lesson-breadcrumb.vtt?v=3.4.0",
  "./lesson-break.mp4?v=3.4.0",
  "./lesson-break.vtt?v=3.4.0",
  "./lesson-c1.mp4?v=3.4.0",
  "./lesson-c1.vtt?v=3.4.0",
  "./lesson-calendar.mp4?v=3.4.0",
  "./lesson-calendar.vtt?v=3.4.0",
  "./lesson-calm.mp4?v=3.4.0",
  "./lesson-calm.vtt?v=3.4.0",
  "./lesson-capture.mp4?v=3.4.0",
  "./lesson-capture.vtt?v=3.4.0",
  "./lesson-email.mp4?v=3.4.0",
  "./lesson-email.vtt?v=3.4.0",
  "./lesson-focus.mp4?v=3.4.0",
  "./lesson-focus.vtt?v=3.4.0",
  "./lesson-general.mp4?v=3.4.0",
  "./lesson-general.vtt?v=3.4.0",
  "./lesson-groq.mp4?v=3.4.0",
  "./lesson-groq.vtt?v=3.4.0",
  "./lesson-ground.mp4?v=3.4.0",
  "./lesson-ground.vtt?v=3.4.0",
  "./lesson-guide.mp4?v=3.4.0",
  "./lesson-guide.vtt?v=3.4.0",
  "./lesson-hermit.mp4?v=3.4.0",
  "./lesson-hermit.vtt?v=3.4.0",
  "./lesson-home.mp4?v=3.4.0",
  "./lesson-home.vtt?v=3.4.0",
  "./lesson-integrations.mp4?v=3.4.0",
  "./lesson-integrations.vtt?v=3.4.0",
  "./lesson-library.mp4?v=3.4.0",
  "./lesson-library.vtt?v=3.4.0",
  "./lesson-media.mp4?v=3.4.0",
  "./lesson-media.vtt?v=3.4.0",
  "./lesson-micropaso.mp4?v=3.4.0",
  "./lesson-micropaso.vtt?v=3.4.0",
  "./lesson-oracle.mp4?v=3.4.0",
  "./lesson-oracle.vtt?v=3.4.0",
  "./lesson-privacy.mp4?v=3.4.0",
  "./lesson-privacy.vtt?v=3.4.0",
  "./lesson-recordings.mp4?v=3.4.0",
  "./lesson-recordings.vtt?v=3.4.0",
  "./lesson-refuge.mp4?v=3.4.0",
  "./lesson-refuge.vtt?v=3.4.0",
  "./lesson-reward.mp4?v=3.4.0",
  "./lesson-reward.vtt?v=3.4.0",
  "./lesson-routines.mp4?v=3.4.0",
  "./lesson-routines.vtt?v=3.4.0",
  "./lesson-settings.mp4?v=3.4.0",
  "./lesson-settings.vtt?v=3.4.0",
  "./lesson-shields.mp4?v=3.4.0",
  "./lesson-shields.vtt?v=3.4.0",
  "./lesson-shred.mp4?v=3.4.0",
  "./lesson-shred.vtt?v=3.4.0",
  "./lesson-sound.mp4?v=3.4.0",
  "./lesson-sound.vtt?v=3.4.0",
  "./lesson-task.mp4?v=3.4.0",
  "./lesson-task.vtt?v=3.4.0",
  "./lesson-taskmenu.mp4?v=3.4.0",
  "./lesson-taskmenu.vtt?v=3.4.0",
  "./lesson-tools.mp4?v=3.4.0",
  "./lesson-tools.vtt?v=3.4.0",
  "./lesson-transition.mp4?v=3.4.0",
  "./lesson-transition.vtt?v=3.4.0",
  "./lesson-voice.mp4?v=3.4.0",
  "./lesson-voice.vtt?v=3.4.0",
  "./lesson-wellbeing.mp4?v=3.4.0",
  "./lesson-wellbeing.vtt?v=3.4.0",
  "./local-transcriber.js?v=3.4.0",
  "./manifest.webmanifest",
  "./odyssey-ithaca.webp",
  "./odyssey.css?v=3.4.0",
  "./odyssey.js?v=3.4.0",
  "./privacy.html",
  "./recording-core.js?v=3.4.0",
  "./recordings.js?v=3.4.0",
  "./styles.css?v=3.4.0",
  "./welcome-player.js?v=3.4.0",
  "./sitio.js?v=3.4.0-gh2",
  "./sitio.css?v=3.4.0",
  "./cine/datos.js?v=3.4.0",
  "./cine/alejandro.webp",
  "./cine/amigos.webp",
  "./cine/boli.webp",
  "./cine/cascos.webp",
  "./cine/cocina.webp",
  "./cine/mesa.webp",
  "./cine/parte-1.en.vtt",
  "./cine/parte-1.vtt",
  "./cine/parte-2.en.vtt",
  "./cine/parte-2.vtt",
  "./cine/parte-3.en.vtt",
  "./cine/parte-3.vtt",
  "./cine/parte-4.en.vtt",
  "./cine/parte-4.vtt",
  "./cine/viaje.webp"
];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('nostos-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const u=new URL(event.request.url),scope=new URL(self.registration.scope);
 if(event.request.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;
 const local=u.pathname.slice(scope.pathname.length),isModel=local.startsWith('models/')||local.startsWith('speech/');
 if(event.request.mode==='navigate'){
   event.respondWith((async()=>{
     const cache=await caches.open(CACHE);
     const page=new URL(local==='privacy.html'?'./privacy.html':'./index.html',scope).href;
     try {
       const response=await fetch(event.request);
       if(response.ok && !response.redirected && ['', 'index.html', 'privacy.html'].includes(local)) {
         try {await cache.put(page,response.clone());} catch { /* La vista en línea sigue disponible. */ }
       }
       return response;
     } catch (error) {
       const offline=await cache.match(page);
       if(offline)return offline;
       throw error;
     }
   })());return;
 }
 if(!isModel&&!SHELL.some(p=>new URL(p,scope).pathname===u.pathname))return;
 event.respondWith((async()=>{
   const cache=await caches.open(CACHE),saved=await cache.match(event.request.url);
   if(saved){
     const range=event.request.headers.get('range');
     if(range&&/\.mp4$/.test(u.pathname)){const match=range.match(/^bytes=(\d+)-(\d*)$/);if(match){const buf=await saved.arrayBuffer(),start=+match[1],end=match[2]?Math.min(+match[2],buf.byteLength-1):buf.byteLength-1;if(start> end)return new Response(null,{status:416});return new Response(buf.slice(start,end+1),{status:206,headers:{'Content-Type':'video/mp4','Content-Range':`bytes ${start}-${end}/${buf.byteLength}`,'Content-Length':String(end-start+1),'Accept-Ranges':'bytes'}});}}
     return saved;
   }
   const response=await fetch(event.request);if(response.ok&&response.status===200)await cache.put(event.request.url,response.clone());return response;
 })());
});
