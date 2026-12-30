// node test.js: Kontrollwerte aus STOPP-1-Geld-verstehen.md, STOPP-1-Etappe-2.md und STOPP-1-Etappe-3.md, Inhalt aller Kapitel und Vollständigkeit für offline
const a=require('assert'),fs=require('fs'),vm=require('vm'),path=require('path'),lies=f=>fs.readFileSync(path.join(__dirname,f),'utf8'),N='\u00a0';
const kapitel=[1,2,3,4,5,6,7,8,9,10,11,12],c=vm.createContext({});
vm.runInContext([lies('zahlen.js'),lies('rechnen.js'),'const INHALT={};',lies('bausteine.js'),...kapitel.map(k=>lies(`kapitel/${k}.js`)),lies('spiel.js')].join('\n')+'\nglobalThis.x={ZAHLEN,INHALT,korb,kaufkraft,euro,prozent,betrag,amKonto,notgroschenMonate,sparen,steuerjahre,dauer,etf,spanne,kreditrate,hausweg,kipppunkt,SPIEL,HALTE,neuerVerlauf,spielen,optionen,vermoegen,wirkung}',c);
const {ZAHLEN:Z,INHALT,korb,kaufkraft,euro,prozent,betrag,amKonto,notgroschenMonate,sparen,steuerjahre,dauer,etf,spanne,kreditrate,hausweg,kipppunkt,SPIEL,HALTE,neuerVerlauf,spielen,optionen,vermoegen,wirkung}=c.x,p=Z.preise.werte,r=Math.round;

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

// ETF-Rechner
const E=(monat,jahre,liegen=0,ertrag=5,mehr={})=>etf({start:0,monat,jahre,liegen,ertrag,...mehr}),vier=e=>[e.eingezahlt,r(e.schlecht),r(e.mittel),r(e.gut),r(e.konto)],kk=e=>[e.schlecht,e.mittel,e.gut,e.konto].map(w=>r(kaufkraft(w,e.dauer,2.6)));
[[E(200,5),[12000,9654,13050,15779,12115],[8491,11478,13878,10656]],[E(200,5,10),[12000,10186,18441,27671,12577],[6931,12548,18828,8558]],[E(200,30),[72000,101161,128522,161792,76210],[46837,59506,74909,35285]]]
  .forEach(([e,w,k])=>{a.deepEqual(vier(e),w);a.deepEqual(kk(e),k);});
a.equal(r(E(100,20,0,4).schlecht),23059);a.equal(r(E(200,25).schlecht),70640);
a.deepEqual([.5,1.9].map(kosten=>r(E(100,30,0,5,{kosten}).mittel)),[64261,52671]);
a.deepEqual([0,1,3,5,30,80].map(j=>+spanne(j,'schlecht').toFixed(2)),[-22.1,-22.1,-17.55,-13,-1.7,-1.7]);
a.deepEqual(vier(E(0,5)),[0,0,0,0,0]);a.equal(r(etf({start:1000,monat:0,jahre:1,liegen:0,ertrag:.5}).mittel),1000);
for(const start of [0,50000])for(const monat of [0,1000])for(const jahre of [1,40])for(const liegen of [0,40])for(const ertrag of [0,8]){const e=etf({start,monat,jahre,liegen,ertrag});a(Object.values(e).every(x=>Number.isFinite(x)&&x>=0)&&e.schlecht<=e.mittel&&e.mittel<=e.gut);}

// Regler „Wie lange?“
const W=Z.sparzeiten;a.deepEqual(['schlecht','mittel','gut'].map(k=>W.jahre.map((j,i)=>r(sparen(100,j,W[k][i]).mit))),[[903,4297,8839,17079,30098,49646,101547],[1263,7814,19828,36621,61404,91484,139116],[1515,12515,34994,64375,139428,227025,212012]]);
a.equal(r(kaufkraft(sparen(100,10,-6.2).mit,10,2.6)),6838);a.equal(prozent(-6.2),`−6,2${N}%`);

// Haus-Rechner
const H={kredit:300000,zins:3.7,jahre:30,extra:200,ertrag:5},drei=(anteil,mehr={})=>{const w=hausweg({...H,anteil,...mehr});return [w.frei,r(w.schlecht),r(w.mittel),r(w.gut)];};
a.deepEqual([3.7,4.7,5.7].map(z=>r(kreditrate(300000,z,30))),[1381,1556,1741]);a.equal(kreditrate(36000,0,10),300);
a.deepEqual([1,.5,0].map(x=>drei(x)),[[286,95111,129865,161564],[319,114424,129352,147061],[360,100974,128124,161104]]);
a.deepEqual([4,6,7].map(ertrag=>[1,.5,0].map(x=>drei(x,{ertrag})[2])),[[126929,120018,111055],[132891,140592,148984],[136011,154179,174519]]);
a.deepEqual([1,.5].map(x=>drei(x,{entgelt:3})[2]),[126488,127536]);
const spar=hausweg({...H,anteil:1,konto:true});a.equal(r(spar.mittel),118687);a.equal(spar.schlecht,spar.gut);
a.deepEqual([kipppunkt(H),kipppunkt({...H,entgelt:3}),kipppunkt({...H,konto:true})].map(x=>x.toFixed(1)),['5.1','4.9','4.5']);
for(const kredit of [1,50000,2e6])for(const zins of [.5,8])for(const jahre of [5,35])for(const extra of [0,50,2000])for(const anteil of [0,.5,1])for(const konto of [false,true])for(const entgelt of [0,3])for(const ertrag of [0,8]){const w=hausweg({kredit,zins,jahre,extra,anteil,konto,entgelt,ertrag});a([w.schlecht,w.mittel,w.gut].every(x=>Number.isFinite(x)&&x>-.01)&&w.schlecht<=w.mittel+.01&&w.mittel<=w.gut+.01&&w.frei>0&&w.frei<=12*jahre,JSON.stringify({kredit,zins,jahre,extra,anteil,konto,w}));}

// Spiel: Verteilung wie im Plan (alles in den ETF, ohne andere Ereignisse, einmal am Jahresanfang)
let saat=7;const zufall=()=>{saat=(saat+0x6D2B79F5)|0;let t=Math.imul(saat^saat>>>15,1|saat);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};
const enden=Array.from({length:20000},()=>{let w=0;neuerVerlauf(zufall).jahre.forEach(x=>w=(w+3600)*(1+x-.005));return w-Math.max(0,w-108000)*.275;}).sort((x,y)=>x-y);
[[.1,115900],[.5,191100],[.9,352200]].forEach(([q,soll])=>a(Math.abs(enden[20000*q]/soll-1)<.04,`Spiel ${q}: ${enden[20000*q]}`));
const minus=enden.filter(x=>x<108000).length/200;a(minus>5.5&&minus<8.5,`Minus ${minus}`);
// Spiel: 3000 Mal mit zufälligen Entscheidungen
for(let lauf=0;lauf<3000;lauf++){
  const v=neuerVerlauf(zufall),w=[];let s,geld=0;
  a.equal(v.halte.length,11);a.deepEqual([...v.halte.map(h=>h[1])].sort(),Object.keys(HALTE).sort());
  v.halte.forEach(([j],i)=>{if(i)a(j-v.halte[i-1][0]>=1&&j-v.halte[i-1][0]<=5);});
  while((s=spielen(v,w)).art!=='ziel'){
    const o=optionen(s);a(o.length&&o.every(x=>x[1])&&!/undefined|NaN/.test(o.join()+HALTE[s.art][1](s)+s.meldung),s.art);
    const x={w:o[Math.floor(zufall()*o.length)][0]};if(zufall()<.4){const n=10*Math.floor(zufall()*31);x.a=[n,10*Math.floor(zufall()*((300-n)/10+1))];}
    w.push(x);}
  a([s.not,s.etf,s.basis,s.schuld,s.aus,s.raten].every(x=>Number.isFinite(x)&&x>=-1e-6)&&s.auf[0]+s.auf[1]<=s.monat,JSON.stringify(s));
  const gehalt=v.halte.find(h=>h[1]==='gehalt')[0];a(Math.abs(s.ein+s.aus+s.raten-(108000+960*(30-gehalt)+3000))<.01,'Geld verschwunden');
  if(lauf<300)wirkung(v,w).forEach(x=>a(Number.isFinite(x.mehr)&&x.text&&x.wahl&&x.text!==x.wahl));
}
{const v={jahre:Array(30).fill(.005),halte:[[0,'start'],[2,'waschmaschine'],[30,'ziel']]},s=spielen(v,[{w:'weiter',a:[0,300]},{w:'etf'}]);a.equal(r(s.etf),108000-600);a.equal(r(vermoegen(s)),107400);
 const k=spielen(v,[{w:'weiter',a:[0,0]},{w:'kredit'}]);a(k.schuld===0&&k.raten>600&&k.raten<620&&k.ein===0);}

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
const app=lies('app.js'),woerter=[...app.match(/const WOERTER=\{[\s\S]*?\};/)[0].matchAll(/^\s+(\w+):\[/gm)].map(m=>m[1]),benutzt=new Set();
kapitel.forEach(n=>{const k=INHALT[n],alles=JSON.stringify(k);
  a(k.schritte.length===3&&k.quiz.length===3&&k.merke.length===2&&k.statistik.start&&k.ausprobieren.start&&k.ausprobieren.name&&k.ausprobieren.kurz,`Kapitel ${n}`);
  k.quiz.forEach(q=>{a.equal(q.a.length,3);a.equal(q.a.filter(x=>x[1]).length,1,q.f);q.a.forEach(x=>a(x[2]));});
  k.schritte.forEach(x=>a(/<svg|class="(paar|reihe|stapel|zeit)/.test(x.html),`Kapitel ${n}: Schritt ohne Bild`));
  a(!/undefined|NaN|\[object| – |Bitcoin/.test(alles),`Kapitel ${n}: ${alles.match(/.{30}(undefined|NaN|\[object| – |Bitcoin).{10}/)}`);
  a(!/\d (€|%)/.test(alles),`Kapitel ${n}: normales Leerzeichen vor € oder %: ${alles.match(/.{20}\d (€|%)/)}`);
  [...alles.matchAll(/data-wort=\\?"(\w+)/g)].forEach(m=>{a(woerter.includes(m[1]),`Wort ${m[1]} fehlt`);benutzt.add(m[1]);});
  a(fs.existsSync(path.join(__dirname,'fotos',k.foto.datei+'.jpg')));});
Object.values(HALTE).forEach(h=>a(!/ – |Bitcoin|\d (€|%)/.test(h[0]+h[1]({kurse:-.4,etf:9,basis:9,not:9,ein:9})+h[3]),h[0]));
a(!/ – /.test(lies('spiel.js')));
a.deepEqual([...benutzt].sort(),[...woerter].sort());
const text=n=>JSON.stringify(INHALT[n]);
[[1,'26€','4.170€','200€'],[2,'487€','14.517€','14.769€','861€','1.639€','92,8%','5,3%','2,0%','32,1%'],[3,'5.945€','168€','39€'],[4,'0,5%','2,52%','100.000€','500.000€','10.381€','8.031€','10.777€','6.450€','11.188€','5.180€'],[5,'5,91%','5,91€','9,06€','59,10€','3,75€','59€','4€','3.300€','6.600€'],[6,'106,09€','109,27€','243€','190€','5.800€','36.000€','52.242€','58.014€'],[7,'100€','40€','−42,2%','51,7%','−6,2%','20,3%','6,2%','10,1%','5,2%','3,5%'],[8,'108€','−60%','−40%'],[9,'0,5%','18€','25%','27,5%','−10,3%','−62%','−3,3%','−60%','keine Rangliste'],[10,'0,5%','1,9%','5€','19€','27,5%','25%','64.261€','52.671€','29.753€','24.386€','11.600€'],[11,'20.000€','100.000€','15,5','19,6'],[12,'340.000€','37.400€','77.400€','300.000€','1.381€','12.000€','8.600€','925€','456€','721€','660€','587€','793€','427€','954€','1.377€','197.100€','38.280€','11,3%','10.000€','1,18%','5,62%']]
  .forEach(([n,...w])=>w.forEach(x=>a(text(n).includes(x.replace(/([€%])/,N+'$1')),`Kapitel ${n}: ${x} fehlt`)));

// Jede Datei der App muss im Speicher für offline und jedes Skript in index.html stehen
const alle=[];(function geh(d){fs.readdirSync(path.join(__dirname,d),{withFileTypes:true}).forEach(e=>{const f=d?d+'/'+e.name:e.name;if(e.name.startsWith('.'))return;e.isDirectory()?geh(f):alle.push(f);});})('');
const offline=vm.runInNewContext(lies('sw.js').match(/const DATEIEN=(\[[^\]]*\])/)[1]);
a.deepEqual([...offline].sort(),['./',...alle.filter(f=>!['index.html','sw.js','test.js'].includes(f))].sort());
a.deepEqual([...lies('index.html').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]).sort(),alle.filter(f=>f.endsWith('.js')&&!['sw.js','test.js'].includes(f)).sort());
console.log('Alles stimmt.');
