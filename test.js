// node test.js: Kontrollwerte aus STOPP-1-Geld-verstehen.md, Inhalt aller Kapitel und Vollständigkeit für offline
const a=require('assert'),fs=require('fs'),vm=require('vm'),path=require('path'),lies=f=>fs.readFileSync(path.join(__dirname,f),'utf8'),N='\u00a0';
const kapitel=[1,2,3,4,5,6],c=vm.createContext({});
vm.runInContext([lies('zahlen.js'),lies('rechnen.js'),'const INHALT={};',lies('bausteine.js'),...kapitel.map(k=>lies(`kapitel/${k}.js`))].join('\n')+'\nglobalThis.x={ZAHLEN,INHALT,korb,kaufkraft,euro,prozent,betrag,amKonto,notgroschenMonate,sparen,steuerjahre,dauer}',c);
const {ZAHLEN:Z,INHALT,korb,kaufkraft,euro,prozent,betrag,amKonto,notgroschenMonate,sparen,steuerjahre,dauer}=c.x,p=Z.preise.werte,r=Math.round;

// Einkaufskorb und Teuerung
[[0,50,10],[10,38.68,7],[20,29.92,5],[30,23.15,4]].forEach(([j,w,d])=>{const k=korb(j,2.6);a.equal(k.wert.toFixed(2),w.toFixed(2));a.equal(k.dinge,d);});
for(const t of [2,2.6])for(let j=1;j<=30;j++){const k=korb(j,t);a(k.dinge<=korb(j-1,t).dinge&&k.dinge*k.preis<=50,`Korb ${j}/${t}`);}
a.equal(p.length,21);a.equal(r(p[20]),168);a.equal(r(10000/p[20]*100),5945);
a.equal((((p[20]/100)**(1/20)-1)*100).toFixed(1),String(Z.schnitt.wert));
const teuerung=p.slice(1).map((v,i)=>+((v/p[i]-1)*100).toFixed(1));
a.equal(Math.min(...teuerung),Z.niedrigste.wert);a.equal(2006+teuerung.indexOf(Z.niedrigste.wert),Z.niedrigste.jahr);a.equal(Math.max(...teuerung),Z.hoechste.wert);a.equal(2006+teuerung.indexOf(Z.hoechste.wert),Z.hoechste.jahr);

// Geld am Konto
[[10,10381,8031],[20,10777,6450],[30,11188,5180]].forEach(([j,k,w])=>{a.equal(r(amKonto(10000,j)),k);a.equal(r(kaufkraft(amKonto(10000,j),j,2.6)),w);});
a.equal((1000*(amKonto(1,1)-1)).toFixed(2),'3.75');

// Notgroschen
a.equal(notgroschenMonate(6000,200),30);a.equal(notgroschenMonate(6001,200),31);a.equal(notgroschenMonate(500,1000),1);
a.equal(dauer(30),`2${N}Jahre und 6${N}Monate`);a.equal(dauer(12),`1${N}Jahr`);a.equal(dauer(1),`1${N}Monat`);

// Zinseszins
a.deepEqual([1,2,3,30].map(j=>(100*1.03**j).toFixed(2)),['103.00','106.09','109.27','242.73']);
const s=sparen(100,30,3);a.deepEqual([s.eingezahlt,r(s.ohne),r(s.mit),r(s.mit-s.ohne)],[36000,52242,58014,5772]);
a.equal(r(sparen(100,30,2.25).mit),51249);a.equal(r(kaufkraft(s.mit,30,2.6)),26860);a.equal(r(kaufkraft(36000,30,2.6)),16668);
a.deepEqual(Object.values(sparen(100,0,3)),[0,0,0]);a.equal(r(sparen(100,10,0).mit),12000);

// Steuerausgleich: Jahreswechsel, letzter Tag, Schaltjahr
const jahre=(...d)=>Array.from(steuerjahre(new Date(...d)),x=>x.jahr);
a.deepEqual(jahre(2026,11,29),[2021,2022,2023,2024,2025]);a.deepEqual(jahre(2026,11,31,23,59),[2021,2022,2023,2024,2025]);a.deepEqual(jahre(2027,0,1),[2022,2023,2024,2025,2026]);
a.equal(steuerjahre(new Date(2026,11,29))[0].tage,3);a.equal(steuerjahre(new Date(2026,11,31,23,59))[0].tage,1);a.equal(steuerjahre(new Date(2028,0,1))[0].tage,366);a.equal(steuerjahre(new Date(2026,11,29))[4].bis,2030);

// Eingetippte Beträge, auch leer und unsinnig
Object.entries({'1.100':1100,'1100':1100,'1100,50':1100.5,'1.100,50':1100.5,'1100.50':1100.5,' 350 € ':350,'':0,'abc':0,'-50':50,',':0,'.':0,'1,2,3':1.2,'999999999999':1e7}).forEach(([t,w])=>a.equal(betrag(t),w,`Betrag „${t}“`));

// Jede Zahl hat Quelle und Stand
Object.values(Z).forEach(z=>a(kapitel.includes(z.kap)&&z.was&&z.quelle&&z.link.startsWith('https://')&&/^\d+\.\d+\.\d{4}$/.test(z.stand),z.was));

// Aufbau und Texte jedes Kapitels
a.equal(euro(1234.5,2),`1.234,50${N}€`);
const app=lies('app.js'),woerter=[...app.match(/const WOERTER=\{[\s\S]*?\};/)[0].matchAll(/^\s+(\w+):\[/gm)].map(m=>m[1]),benutzt=new Set(['etf']);
kapitel.forEach(n=>{const k=INHALT[n],alles=JSON.stringify(k);
  a(k.schritte.length===3&&k.quiz.length===3&&k.merke.length===2&&k.statistik.start&&k.ausprobieren.start&&k.ausprobieren.name&&k.ausprobieren.kurz,`Kapitel ${n}`);
  k.quiz.forEach(q=>{a.equal(q.a.length,3);a.equal(q.a.filter(x=>x[1]).length,1,q.f);q.a.forEach(x=>a(x[2]));});
  k.schritte.forEach(x=>a(/<svg|class="(paar|reihe|stapel|zeit)/.test(x.html),`Kapitel ${n}: Schritt ohne Bild`));
  a(!/undefined|NaN|\[object| – |Bitcoin/.test(alles),`Kapitel ${n}: ${alles.match(/.{30}(undefined|NaN|\[object| – |Bitcoin).{10}/)}`);
  a(!/\d (€|%)/.test(alles),`Kapitel ${n}: normales Leerzeichen vor € oder %: ${alles.match(/.{20}\d (€|%)/)}`);
  [...alles.matchAll(/data-wort=\\?"(\w+)/g)].forEach(m=>{a(woerter.includes(m[1]),`Wort ${m[1]} fehlt`);benutzt.add(m[1]);});
  a(fs.existsSync(path.join(__dirname,'fotos',k.foto.datei+'.jpg')));});
a.deepEqual([...benutzt].sort(),[...woerter].sort());
const text=n=>JSON.stringify(INHALT[n]);
[[1,'26€','4.170€','200€'],[2,'487€','14.517€','14.769€','861€','1.639€','92,8%','5,3%','2,0%','32,1%'],[3,'5.945€','168€','39€'],[4,'0,5%','2,52%','100.000€','500.000€','10.381€','8.031€','10.777€','6.450€','11.188€','5.180€'],[5,'5,91%','5,91€','9,06€','59,10€','3,75€','59€','4€','3.300€','6.600€'],[6,'106,09€','109,27€','243€','190€','5.800€','36.000€','52.242€','58.014€']]
  .forEach(([n,...w])=>w.forEach(x=>a(text(n).includes(x.replace(/([€%])/,N+'$1')),`Kapitel ${n}: ${x} fehlt`)));

// Jede Datei der App muss im Speicher für offline und jedes Skript in index.html stehen
const alle=[];(function geh(d){fs.readdirSync(path.join(__dirname,d),{withFileTypes:true}).forEach(e=>{const f=d?d+'/'+e.name:e.name;if(e.name.startsWith('.'))return;e.isDirectory()?geh(f):alle.push(f);});})('');
const offline=vm.runInNewContext(lies('sw.js').match(/const DATEIEN=(\[[^\]]*\])/)[1]);
a.deepEqual([...offline].sort(),['./',...alle.filter(f=>!['index.html','sw.js','test.js'].includes(f))].sort());
a.deepEqual([...lies('index.html').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]).sort(),alle.filter(f=>f.endsWith('.js')&&!['sw.js','test.js'].includes(f)).sort());
console.log('Alles stimmt.');
