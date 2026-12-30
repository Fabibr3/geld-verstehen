// Offline: zuerst aus dem Netz (immer die neueste Fassung), ohne Netz oder nach 4 Sekunden aus dem Speicher.
const SPEICHER='geld-verstehen-4';
const DATEIEN=['./','stil.css','zahlen.js','rechnen.js','bausteine.js','kapitel/1.js','kapitel/2.js','kapitel/3.js','kapitel/4.js','kapitel/5.js','kapitel/6.js','kapitel/7.js','kapitel/8.js','kapitel/9.js','kapitel/10.js','kapitel/11.js','kapitel/12.js','spiel.js','app.js','manifest.webmanifest','fotos/start-familie.jpg','fotos/kap1-rechnungen.jpg','fotos/kap2-papiere.jpg','fotos/kap3-einkaufskorb.jpg','fotos/kap4-euromuenzen.jpg','fotos/kap5-autopanne.jpg','fotos/kap6-schneemann.jpg','fotos/kap7-bergweg.jpg','fotos/kap8-obstkoerbe.jpg','fotos/kap9-wegweiser.jpg','fotos/kap10-wasserhahn.jpg','fotos/kap11-handy.jpg','fotos/kap12-umzug.jpg','schrift/Nunito.ttf','schrift/OFL.txt','bilder/icon-180.png','bilder/icon-192.png','bilder/icon-512.png','bilder/icon-maske.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(SPEICHER).then(c=>c.addAll(DATEIEN.map(d=>new Request(d,{cache:'reload'})))));});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(n=>Promise.all(n.filter(x=>x.startsWith('geld-verstehen-')&&x!==SPEICHER).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(registration.scope))return;
  const netz=fetch(e.request,{cache:'no-cache'}).then(a=>{if(a.ok){const k=a.clone();e.waitUntil(caches.open(SPEICHER).then(c=>c.put(e.request,k)));}return a;});
  const spaeter=new Promise(r=>setTimeout(r,4000)).then(()=>caches.match(e.request,{ignoreSearch:true})).then(a=>a||netz);
  e.respondWith(Promise.race([netz,spaeter]).catch(()=>caches.match(e.request,{ignoreSearch:true})).then(a=>a||(e.request.mode==='navigate'&&caches.match('./'))||Response.error()));
});
