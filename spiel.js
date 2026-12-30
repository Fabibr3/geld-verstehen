// Spiel „30 Jahre“. Gespeichert werden nur der erfundene Verlauf und die Entscheidungen, der Rest wird jedes Mal daraus gerechnet.
const SPIEL={monat:300,anfang:[100,100],mehr:80,nachkauf:1200,tipp:1000,geschenk:3000,rechnungen:{waschmaschine:600,auto:2500,job:3000}};

// Jahre: zufällig wie in STOPP-1-Etappe-3.md, dazu ein Absturz. Zwischen zwei Halten liegen ein bis fünf Jahre.
function neuerVerlauf(z=Math.random){
  const normal=()=>Math.sqrt(-2*Math.log(1-z()))*Math.cos(2*Math.PI*z()),mische=a=>a.map(x=>[z(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
  const jahre=Array.from({length:30},()=>+(Math.exp(.066+.14*normal())-1).toFixed(4));
  let absturz,halte;do absturz=7+Math.floor(z()*19);while(absturz===14||absturz===15); // Halbzeit bleibt frei
  jahre[absturz-1]=-+(.32+.16*z()).toFixed(4);
  do{
    const wann=mische(Array.from({length:28},(_,i)=>i+2).filter(j=>![15,absturz,absturz+1].includes(j))).slice(0,6).sort((a,b)=>a-b),was=['waschmaschine',...mische(['gehalt','tipp','auto','job','geschenk'])];
    halte=[[0,'start'],[absturz,'absturz'],[absturz+1,'danach'],[15,'halbzeit'],[30,'ziel'],...wann.map((j,i)=>[j,was[i]])].sort((a,b)=>a[0]-b[0]);
  }while(halte.some(([j],i)=>i&&j-halte[i-1][0]>5));
  return {jahre,halte};
}

// Was bleibt, wenn man alles verkauft: 27,5 % vom Gewinn gehen weg
const nachSteuer=s=>s.etf-Math.max(0,s.etf-s.basis)*ZAHLEN.kest.wert/100;
const vermoegen=s=>s.not+nachSteuer(s)-s.schuld;
function verkaufe(s,netto){const teil=Math.min(1,netto/nachSteuer(s));s.etf*=1-teil;s.basis*=1-teil;}

function optionen(s){
  const kosten=SPIEL.rechnungen[s.art];
  if(kosten){
    const reicht=s.not>=kosten,fehlt=reicht?kosten:kosten-s.not,dazu=!reicht&&s.not>=1;
    return [reicht&&['not','Vom Notgroschen zahlen'],nachSteuer(s)>=fehlt&&['etf',dazu?`Notgroschen nehmen und ${euro(fehlt)} aus dem ETF`:'Anteile vom ETF verkaufen'],['kredit',(dazu?`Notgroschen nehmen und ${euro(fehlt)} in Raten`:'In Raten zahlen')+`, ${prozent(ZAHLEN.konsum.wert,2)} Zinsen`]].filter(Boolean);
  }
  return ({
    start:()=>[['weiter','Los geht’s']],halbzeit:()=>[['weiter','Weiter']],ziel:()=>[],
    gehalt:()=>[['not','Auf den Notgroschen'],['etf','In den ETF'],['aus','Schön ausgeben']],
    absturz:()=>s.etf<1?[['weiter','Weiter']]:[['halten','Nichts tun und halten'],['verkaufen','Alles verkaufen'],...(s.not>=SPIEL.nachkauf?[['mehr',`${euro(SPIEL.nachkauf)} vom Notgroschen anlegen`]]:[])],
    danach:()=>s.verkauft&&s.not>=1?[['wieder',`${euro(Math.min(s.verkauft,s.not))} wieder anlegen`],['lassen','Am Sparkonto lassen']]:[['weiter','Weiter']],
    tipp:()=>[...(s.not>=1?[['mit','Mitmachen']]:[]),['nach','Zuerst nachschauen']],
    geschenk:()=>[['not','Auf den Notgroschen'],['etf','In den ETF'],['aus','Schön ausgeben'],...(s.schuld>=1?[['schuld','Raten zurückzahlen']]:[])]
  })[s.art]();
}

// Eine Entscheidung anwenden. Beim Vergleich am Ende gibt es eine Wahl manchmal nicht mehr, dann gilt die vorsichtige.
function entscheide(s,{w,a}){
  const alle=optionen(s),[k]=alle.find(o=>o[0]===w)||alle.find(o=>['kredit','halten','lassen','weiter','nach'].includes(o[0]))||alle[0],kosten=SPIEL.rechnungen[s.art];
  if(a){const n=Math.min(a[0],s.monat);s.auf=[n,Math.min(a[1],s.monat-n)];}
  const lege=(wohin,x)=>{if(wohin==='aus'){s.aus+=x;return;}s.ein+=x;s.konto+=x;if(wohin==='not')s.not+=x;else{s.etf+=x;s.basis+=x;}};
  s.meldung='';
  if(kosten){
    const fehlt=s.not>=kosten?kosten:kosten-s.not;s.rechnung+=kosten;s.konto-=kosten;
    if(k==='not')s.not-=kosten;else{if(fehlt<kosten)s.not=0;if(k==='etf')verkaufe(s,fehlt);else s.schuld+=fehlt;}
    s.meldung=k==='not'?'Dafür war der Notgroschen da. Keine Zinsen, kein Verkauf.':k==='etf'?'Bezahlt. Was du verkauft hast, wächst aber nicht mehr mit.':'Bezahlt, aber mit Zinsen. Dein übriges Geld geht jetzt zuerst in die Raten.';
  }else if(s.art==='gehalt'){
    s.monat+=SPIEL.mehr;s.auf=[s.auf[0]+(k==='not'?SPIEL.mehr:0),s.auf[1]+(k==='etf'?SPIEL.mehr:0)];
    s.meldung=`Ab jetzt sind es ${euro(s.monat)} im Monat. ${{not:'Dein Notgroschen wächst schneller.',etf:'In den ETF geht jeden Monat mehr.',aus:'Das ist auch erlaubt.'}[k]}`;
  }else if(s.art==='geschenk'){
    if(k==='schuld'){const x=Math.min(SPIEL.geschenk,s.schuld);s.schuld-=x;s.raten+=x;s.konto+=x;lege('not',SPIEL.geschenk-x);}else lege(k,SPIEL.geschenk);
    s.meldung={not:'Die Oma nickt zufrieden.',etf:'Jetzt arbeitet das Geschenk für dich. Oder auch nicht, das weiß man nie.',aus:'Das war ein schöner Urlaub.',schuld:'Weniger Raten, weniger Zinsen.'}[k];
  }else if(k==='verkaufen'){
    const netto=nachSteuer(s),steuer=s.etf-netto;s.verkauft=netto;s.not+=netto;s.etf=s.basis=0;
    s.meldung=`Verkauft. ${euro(netto)} liegen jetzt beim Notgroschen am Sparkonto.${steuer>=1?` ${euro(steuer)} Steuer sind weg.`:''} Was du monatlich in den ETF gibst, läuft weiter.`;
  }else if(k==='mehr'){s.not-=SPIEL.nachkauf;s.etf+=SPIEL.nachkauf;s.basis+=SPIEL.nachkauf;s.meldung='Mutig. Jetzt ist aber auch der Notgroschen kleiner.';}
  else if(k==='halten')s.meldung='Du hast nichts getan. Das ist oft schwerer, als es klingt.';
  else if(k==='wieder'){const x=Math.min(s.verkauft,s.not);s.not-=x;s.etf+=x;s.basis+=x;s.verkauft=0;s.meldung='Du bist wieder dabei. Ob der Zeitpunkt gut war, zeigt sich erst später.';}
  else if(k==='lassen')s.meldung='Das Geld bleibt am Sparkonto. Dort schwankt es nicht, wächst aber kaum.';
  else if(k==='mit'){const x=Math.min(SPIEL.tipp,s.not);s.not-=x;s.tipp+=x;s.meldung=`${euro(x)} sind weg, und der Bekannte hebt nicht mehr ab. Die Warnzeichen waren: hoher Gewinn in kurzer Zeit, angeblich ohne Risiko, und Zeitdruck.`;}
  else if(k==='nach')s.meldung='Gut gemacht. Die Finanzmarktaufsicht warnt vor genau so einem Angebot. Die Warnzeichen waren: hoher Gewinn in kurzer Zeit, angeblich ohne Risiko, und Zeitdruck.';
}

function einJahr(s,ertrag){
  const k=1+ZAHLEN.sparzins.wert/100*(1-ZAHLEN.zinssteuer.wert/100);let weg=0;
  for(let m=0;m<12&&s.schuld>0;m++){s.schuld*=1+ZAHLEN.konsum.wert/1200;const t=Math.min(s.monat,s.schuld);s.schuld-=t;weg+=t;}
  const f=1-weg/(12*s.monat),[n,e]=s.auf.map(x=>12*x*f);
  s.not=(s.not+n)*k;s.basis+=e;s.etf=(s.etf+e)*(1+ertrag-ZAHLEN.fondskosten.etf/100);s.konto=(s.konto+n+e+weg)*k;
  s.ein+=n+e;s.raten+=weg;s.aus+=12*s.monat*f-n-e;s.jahr++;
}

// Spielt bis zum ersten Halt ohne Entscheidung. film sind die Jahre seit der letzten Entscheidung.
function spielen({jahre,halte},wahlen){
  const s={jahr:0,monat:SPIEL.monat,auf:SPIEL.anfang,not:0,etf:0,basis:0,schuld:0,verkauft:0,konto:0,ein:0,aus:0,rechnung:0,raten:0,tipp:0,meldung:'',film:[]};
  for(let i=0;;i++){
    while(s.jahr<halte[i][0]){einJahr(s,jahre[s.jahr]);s.film.push({jahr:s.jahr,not:s.not,etf:s.etf,schuld:s.schuld});}
    s.art=halte[i][1];s.nr=i;s.kurse=s.jahr?jahre[s.jahr-1]:0;
    if(s.art==='ziel'||!wahlen[i])return s;
    s.film=[];entscheide(s,wahlen[i]);
  }
}

// Welche Entscheidungen haben am meisten ausgemacht? Dafür läuft derselbe Verlauf noch einmal mit der anderen Wahl.
function wirkung(verlauf,wahlen){
  const ende=vermoegen(spielen(verlauf,wahlen));
  return wahlen.map((w,i)=>{
    const s=spielen(verlauf,wahlen.slice(0,i)),alle=optionen(s),[n,e]=w.a||s.auf,andere=alle.filter(o=>o[0]!==w.w).map(o=>[{...w,w:o[0]},o[0]==='verkaufen'?'Alles verkaufen und das Geld am Sparkonto lassen':o[1]]);
    let wahl=alle.find(o=>o[0]===w.w)[1];
    if(s.art==='start'||s.art==='halbzeit'){
      wahl=`${euro(n)} Notgroschen, ${euro(e)} ETF`;
      if(n)andere.push([{...w,a:[0,n+e]},`${euro(n+e)} nur in den ETF`]);if(e)andere.push([{...w,a:[n+e,0]},`${euro(n+e)} nur auf den Notgroschen`]);if(!n&&!e)andere.push([{...w,a:[0,100]},`${euro(100)} in den ETF`]);
    }else if(w.a){const [x,y]=s.auf;if(x!==n||y!==e)andere.push([{w:w.w},'Aufteilung gleich lassen']);}
    const best=andere.map(([neu,text])=>({text,mehr:vermoegen(spielen(verlauf,wahlen.map((x,j)=>j===i?neu:x)))-ende})).sort((a,b)=>Math.abs(b.mehr)-Math.abs(a.mehr))[0];
    return {jahr:s.jahr,art:s.art,wahl:best?.text==='Aufteilung gleich lassen'?`${euro(n)} Notgroschen, ${euro(e)} ETF`:wahl,...best};
  }).filter(x=>Math.abs(x.mehr)>=50).sort((a,b)=>Math.abs(b.mehr)-Math.abs(a.mehr)).slice(0,3);
}

const HALTE={ // Überschrift, Text, Laune und Satz vom Groschen
  start:['300 € im Monat. Wohin damit?',()=>'Das ist Lena aus Kapitel 1. Jetzt ist sie 25, und im Monat bleiben ihr 300 € übrig. Du entscheidest 30 Jahre lang für sie: Wie viel kommt auf den '+wort('notgroschen','Notgroschen')+', wie viel in einen '+wort('etf','ETF')+'?','froh','Du kannst die Aufteilung bei jedem Halt ändern. Falsch gibt es hier nicht.'],
  waschmaschine:['Die Waschmaschine ist kaputt',()=>'Eine neue kostet 600 €. Womit zahlst du?','staunt','So etwas kommt immer dann, wenn man es nicht braucht.'],
  gehalt:['Lena bekommt mehr Gehalt',()=>'Im Monat bleiben 80 € mehr übrig. Wohin damit?','froh','Mehr Geld! Was machst du daraus?'],
  absturz:['Die Kurse stürzen ab',s=>`In diesem Jahr sind die ${wort('kurs','Kurse')} um ${prozent(-s.kurse*100,0)} gefallen. `+(s.etf<1?'Du hast nichts im ETF, also trifft es dich nicht.':`Dein ETF ist noch ${euro(s.etf)} wert. Eingezahlt hast du dafür ${euro(s.basis)}. Was machst du?`),'staunt','Wie es weitergeht, weiß jetzt niemand. Ich auch nicht.'],
  danach:['Ein Jahr nach dem Absturz',s=>`Die Kurse sind heuer um ${prozent(Math.abs(s.kurse)*100,0)} ${s.kurse<0?'weiter gefallen':'gestiegen'}. `+(s.verkauft&&s.not>=1?'Dein Geld vom Verkauf liegt am '+wort('sparkonto','Sparkonto')+'. Legst du es wieder an?':s.etf<1?'Du hast nichts im ETF.':`Dein ETF ist jetzt ${euro(s.etf)} wert.`),'denkt','Es kann nach einem Absturz hinauf gehen oder noch weiter hinunter.'],
  tipp:['Ein Tipp vom Bekannten',s=>'„Verdopple dein Geld in einem Monat! Ohne Risiko, aber nur noch heute.“ '+(s.not>=1?`Er will ${euro(Math.min(SPIEL.tipp,s.not))} aus deinem Notgroschen.`:'Zum Glück hast du gerade nichts am Sparkonto.'),'denkt','Hm. Irgendetwas kommt mir da bekannt vor.'],
  auto:['Das Auto ist kaputt',()=>'Die Reparatur kostet 2.500 €. Ohne Auto kommt Lena nicht in die Arbeit.','staunt','Autsch. Schauen wir, was da ist.'],
  job:['Der Job ist weg',()=>'Drei Monate kommt weniger Geld herein. Zusammen fehlen 3.000 €.','staunt','Durchatmen. Nach drei Monaten hat Lena wieder Arbeit.'],
  geschenk:['Die Oma schenkt dir 3.000 €',()=>'„Mach was Gscheites draus“, sagt sie. Wohin damit?','froh','Danke, Oma!'],
  halbzeit:['Halbzeit',s=>`15 Jahre sind um. ${euro(s.ein)} hast du bisher auf die Seite gelegt. Willst du die Aufteilung ändern?`,'froh','Die Hälfte ist geschafft. Passt es so für dich?'],
  ziel:['30 Jahre sind um',()=>'','froh','Geschafft! Bewertet wirst du nicht, denn Glück hat auch mitgespielt.']
};

const rechenweg=`<details><summary>So wird gerechnet</summary><p>Der ETF steigt oder fällt jedes Jahr zufällig. Dazu kommt ein großer Absturz. ${prozent(ZAHLEN.fondskosten.etf)} Kosten im Jahr gehen weg und beim Verkaufen ${prozent(ZAHLEN.kest.wert)} Steuer vom Gewinn.</p><p>Notgroschen und Sparkonto bringen ${prozent(ZAHLEN.sparzins.wert)} Zinsen im Jahr, davon gehen ${prozent(ZAHLEN.zinssteuer.wert)} Steuer weg. Raten kosten ${prozent(ZAHLEN.konsum.wert,2)} Zinsen, das ist der Schnitt für neue Konsumkredite im Oktober 2026. Die Kaufkraft ist mit ${prozent(ZAHLEN.schnitt.wert)} Teuerung im Jahr gerechnet.</p><p>Wie teuer Waschmaschine, Auto und der Rest sind, ist erfunden.</p><p class="klein">Kosten: ${quelle(ZAHLEN.fondskosten).slice(8)}. Steuer: ${quelle(ZAHLEN.kest).slice(8)}. Zinsen: ${quelle(ZAHLEN.konsum).slice(8)}. Teuerung: ${quelle(ZAHLEN.schnitt).slice(8)}.</p></details>`;

function spiel(){
  const neu=()=>{stand.spiel={verlauf:neuerVerlauf(),wahlen:[]};merke();};
  let s;try{const {verlauf:v,wahlen:w}=stand.spiel;s=spielen(v,w);if(!Number.isFinite(vermoegen(s))||w.length!==s.nr||w.some((x,i)=>!optionen(spielen(v,w.slice(0,i))).some(o=>o[0]===x.w)))throw 0;}catch{neu();s=spielen(stand.spiel.verlauf,[]);}
  buehne.innerHTML=`<div class="kapitel spiel"><div class="punkte" aria-hidden="true">${'<i></i>'.repeat(30)}</div><div class="mitte"><div class="schritt"></div></div><div class="unten"><div class="reden"><div class="fig"></div><p class="blase"></p></div></div></div>`;
  const rahmen=$('.spiel'),feld=$('.schritt',rahmen),groesse=filme=>{const max=Math.max(...filme.flatMap(x=>[x.not,x.etf]));return [50,100,250,500,1000,2500,5000,10000,25000,50000,1e5,1e6,1e7].find(e=>max/e<=14);};
  const tafel=x=>`<p class="jahr">${x.jahr?`Jahr ${x.jahr} von 30. `:''}Lena ist ${25+x.jahr}.</p>`,muenzen=(x,eins,art='')=>`<div class="stapel zwei ${art}">${stapel(Math.round(x.not/eins),euro(x.not),'Notgroschen')}${stapel(Math.round(x.etf/eins),euro(x.etf),'im ETF')}</div><p class="klein">Eine Münze ist ${euro(eins)}.${x.schuld>=1?` <strong>Offene Raten: ${euro(x.schuld)}</strong>`:''}</p>`;
  const kopf=(jahr,laune,satz)=>{$$('.punkte i',rahmen).forEach((p,i)=>p.className=i<jahr?'da':'');$('.fig',rahmen).innerHTML=groschen(laune);$('.blase',rahmen).textContent=satz;};

  function halt(eins){
    const [titel,text,laune,satz]=HALTE[s.art],offen=s.art==='start'||s.art==='halbzeit',ziel=s.art==='ziel',wahl=optionen(s);kopf(s.jahr,laune,satz);
    const regeln=`<p>Dein Geld im Monat: ${euro(s.monat)}</p>${regler('n','auf den Notgroschen',0,s.monat,10,s.auf[0])}${regler('e','in den ETF',0,s.monat,10,s.auf[1])}<p class="regler"><span>schön ausgeben</span><output data-w="a"></output></p>`;
    feld.innerHTML=tafel(s)+(s.meldung&&!ziel?`<p class="hinweis">${s.meldung}</p>`:'')+`<h2 tabindex="-1">${titel}</h2>`+(ziel?ergebnis():`<p>${text(s)}</p>${s.jahr?muenzen(s,eins||groesse([s])):''}${offen?regeln:''}${wahl.length>1?`<div class="antworten">${wahl.map(([k,t])=>`<button data-k="${k}">${t}</button>`).join('')}</div>`:wahl.map(([k,t])=>`<button class="knopf" data-k="${k}">${t}</button>`).join('')}${offen?'':`<details><summary>Aufteilung ändern</summary>${regeln}</details>`}`)
      +`${rechenweg}<p class="klein">Alle Verläufe sind erfunden. Sie orientieren sich an echten Krisen. Dein Spiel bleibt am Gerät, du kannst jederzeit aufhören und später weiterspielen.</p>${s.jahr&&!ziel?'<button class="leise" data-neu>Neu anfangen</button>':''}`;
    const n=$('[name=n]',feld),e=$('[name=e]',feld);
    if(n){
      const male=()=>{[n,e].forEach(r=>{r.style.setProperty('--p',r.value/r.max*100+'%');$(`[data-w=${r.name}]`,feld).textContent=euro(+r.value);r.setAttribute('aria-valuetext',euro(+r.value));});$('[data-w=a]',feld).textContent=euro(s.monat-n.value-e.value);};
      n.oninput=()=>{e.value=Math.min(e.value,s.monat-n.value);male();};e.oninput=()=>{n.value=Math.min(n.value,s.monat-e.value);male();};male();
    }
    $$('[data-k]',feld).forEach(b=>b.onclick=()=>{
      const a=[+n.value,+e.value],w={w:b.dataset.k};if(a[0]!==s.auf[0]||a[1]!==s.auf[1])w.a=a;
      stand.spiel.wahlen[s.nr]=w;merke();s=spielen(stand.spiel.verlauf,stand.spiel.wahlen);laufen();});
    let sicher=false;$$('[data-neu]',feld).forEach(b=>b.onclick=()=>{if(!ziel&&!sicher){sicher=true;b.textContent='Wirklich neu anfangen?';return;}neu();s=spielen(stand.spiel.verlauf,[]);halt();hinauf();});
  }
  const hinauf=()=>{scrollTo(0,0);$('h2',feld).focus({preventScroll:true});};

  // Die Jahre laufen sichtbar durch, die Münzen wachsen oder schrumpfen
  function laufen(){
    const eins=groesse(s.film),film=[...s.film],fertig=()=>{halt(eins);hinauf();};
    if(matchMedia('(prefers-reduced-motion:reduce)').matches)return fertig();
    const meldung=s.meldung;let i=0;
    (function weiter(){
      if(!rahmen.isConnected)return;
      if(i===film.length)return fertig();
      const x=film[i++];kopf(x.jahr,'froh','Die Jahre laufen …');
      feld.innerHTML=`${tafel(x)}${meldung?`<p class="hinweis">${meldung}</p>`:''}<h2 tabindex="-1">Jahr ${x.jahr}</h2>${muenzen(x,eins,'laeuft')}`;if(i===1)hinauf();
      setTimeout(weiter,i===1?1100:650);
    })();
  }

  function ergebnis(){
    const da=vermoegen(s),zeile=(t,w,mehr='')=>`<div><dt>${t}</dt><dd><strong>${euro(w)}</strong>${mehr}</dd></div>`,top=wirkung(stand.spiel.verlauf,stand.spiel.wahlen);
    return `<dl class="fragen">${zeile('Das ist da, nach Steuer',da,da>0?` Kaufen kannst du damit so viel wie heute mit ${euro(kaufkraft(da,30,ZAHLEN.schnitt.wert))}, das ist die ${wort('kaufkraft','Kaufkraft')}.`:'')}${zeile('Auf die Seite gelegt',s.ein)}${zeile('Rechnungen zwischendurch',s.rechnung,s.raten>=1?` In Raten bezahlt hast du ${euro(s.raten)} samt Zinsen.`:'')}${s.tipp?zeile('Beim Tipp vom Bekannten verloren',s.tipp):''}${zeile('Zum Vergleich: alles sparen, nichts anlegen',Math.max(0,s.konto),` Am ${wort('sparkonto','Sparkonto')}, mit denselben Rechnungen.`)}${zeile('Schön ausgegeben',s.aus)}</dl>
      ${top.length?`<h3>Das hat am meisten ausgemacht</h3><ol class="zeit">${top.map(x=>`<li><strong>${x.jahr?`Jahr ${x.jahr}: `:''}${HALTE[x.art][0]}</strong><br>Du: „${x.wahl}“. Mit „${x.text}“ wären es am Ende rund ${euro(Math.round(Math.abs(x.mehr)/100)*100)} ${x.mehr<0?'weniger':'mehr'}.</li>`).join('')}</ol><p>Das gilt nur für diesen Verlauf. <strong>Mit denselben Entscheidungen kann es beim nächsten Mal anders ausgehen.</strong></p>`:''}
      <button class="knopf" data-neu>Noch einmal spielen</button><p class="klein">In den echten Daten seit 1975 gab es beim monatlichen Sparen über 30 Jahre kein Minus, die Teuerung nicht eingerechnet. Das Spiel ist absichtlich strenger. ${quelle(ZAHLEN.sparzeiten)}</p>`;
  }
  halt();
}
