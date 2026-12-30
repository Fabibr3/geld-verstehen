// Rechnungen und Zahlenformat. Kontrollwerte stehen in test.js.
const zahl=(n,k=0)=>n.toLocaleString('de-DE',{minimumFractionDigits:k,maximumFractionDigits:k}).replace('-','−');
const euro=(n,k=0)=>zahl(n,k)+'\u00a0€';
const prozent=(n,k=n%1?1:0)=>zahl(n,k)+'\u00a0%';
const kaufkraft=(betrag,jahre,teuerung)=>betrag/Math.pow(1+teuerung/100,jahre);
// 50 € für zehn gleich teure Dinge zu 5 €. Gezählt werden nur ganze Dinge.
function korb(jahre,teuerung){
  const preis=Math.round(500*Math.pow(1+teuerung/100,jahre))/100;
  return {preis,dinge:Math.min(10,Math.floor(50/preis+1e-9)),wert:kaufkraft(50,jahre,teuerung)};
}
// Eingetippter Betrag: 1.100 oder 1100,50 oder 1100.50. Unsinn wird 0.
function betrag(text){
  let t=String(text).replace(/[^\d.,]/g,'');
  t=t.includes(',')?t.replace(/\./g,'').replace(',','.'):/^\d+\.\d{1,2}$/.test(t)?t:t.replace(/\./g,'');
  const n=parseFloat(t);return Number.isFinite(n)?Math.min(n,1e7):0;
}
// Geld am Konto: Zinsen abzüglich Steuer
const amKonto=(betrag,jahre)=>betrag*Math.pow(1+ZAHLEN.sparzins.wert/100*(1-ZAHLEN.zinssteuer.wert/100),jahre);
const notgroschenMonate=(ziel,monat)=>Math.ceil(ziel/monat-1e-9);
// Monatlich einzahlen, immer am Monatsanfang. „ohne“ heißt: Zinsen kommen jedes Jahr zur Seite und werden nicht mehr verzinst.
function sparen(monat,jahre,satz){
  const z=satz/100,m=Math.pow(1+z,1/12);let erstesJahr=0;for(let i=1;i<=12;i++)erstesJahr+=monat*Math.pow(m,i);
  let mit=0,zinsen=0;for(let j=0;j<jahre;j++){mit=mit*(1+z)+erstesJahr;zinsen+=j*12*monat*z+erstesJahr-12*monat;}
  const eingezahlt=12*monat*jahre;return {eingezahlt,mit,ohne:eingezahlt+zinsen};
}
// Ein Jahr geht bis 31. Dezember des fünften Jahres danach
const steuerjahre=heute=>Array.from({length:ZAHLEN.frist.jahre},(_,i)=>{const jahr=heute.getFullYear()-ZAHLEN.frist.jahre+i,bis=jahr+ZAHLEN.frist.jahre;
  return {jahr,bis,tage:Math.round((Date.UTC(bis,11,31)-Date.UTC(heute.getFullYear(),heute.getMonth(),heute.getDate()))/864e5)+1};});
const einzahl=(n,eins,viele)=>`${zahl(n)}\u00a0${n===1?eins:viele}`;
const dauer=m=>[Math.floor(m/12)&&einzahl(Math.floor(m/12),'Jahr','Jahre'),m%12&&einzahl(m%12,'Monat','Monate')].filter(Boolean).join(' und ');

// Wie weit ein schlechter oder guter Verlauf vom Schnitt weg war. Zwischen den Jahren wird gleichmäßig gerechnet.
function spanne(jahre,art){
  const {jahre:J,[art]:W}=ZAHLEN.spannen,i=J.findIndex(j=>j>=jahre);
  return i<0?W[W.length-1]:i===0?W[0]:W[i-1]+(W[i]-W[i-1])*(jahre-J[i-1])/(J[i]-J[i-1]);
}
// Zuerst monatlich einzahlen, dann liegen lassen. Kosten gehen vom Ertrag weg, die Steuer am Schluss vom Gewinn.
function etf({start,monat,jahre,liegen,ertrag,kosten=ZAHLEN.fondskosten.etf}){
  const eingezahlt=start+12*monat*jahre,dauer=jahre+liegen;
  const brutto=z=>start*Math.pow(1+z/100,dauer)+sparen(monat,jahre,z).mit*Math.pow(1+z/100,liegen);
  const netto=plus=>{const w=brutto(ertrag+plus-kosten);return w-Math.max(0,w-eingezahlt)*ZAHLEN.kest.wert/100;};
  return {eingezahlt,dauer,schlecht:netto(spanne(dauer,'schlecht')),mittel:netto(0),gut:netto(spanne(dauer,'gut')),konto:brutto(ZAHLEN.sparzins.wert*(1-ZAHLEN.zinssteuer.wert/100))};
}

// Gleich hohe Monatsrate, bezahlt am Monatsende
const kreditrate=(kredit,zins,jahre)=>{const i=zins/1200,n=jahre*12;return i?kredit*i/(1-Math.pow(1+i,-n)):kredit/n;};
// Ein Weg im Haus-Rechner: Jeden Monat geht dasselbe Geld weg, nämlich Rate plus extra. „anteil“ vom Extra zahlt den Kredit schneller zurück, der Rest geht in den ETF.
// Ist der Kredit weg, wird alles angelegt oder kommt mit konto=true aufs Sparkonto.
function hausweg({kredit,zins,jahre,extra,anteil,ertrag,konto=false,entgelt=0}){
  const n=jahre*12,rate=kreditrate(kredit,zins,jahre),rein=[];let rest=kredit,frei=n,spar=0;
  const k=Math.pow(1+ZAHLEN.sparzins.wert/100*(1-ZAHLEN.zinssteuer.wert/100),1/12);
  for(let m=1;m<=n;m++){
    let neu=rate+extra;
    if(rest>0){const z=rest*zins/1200,weg=rate-z+extra*anteil*(1-entgelt/100);if(weg>=rest-1e-6){neu-=rest+z;rest=0;frei=m;}else{rest-=weg;neu=extra*(1-anteil);}}
    spar*=k;if(konto&&!rest){spar+=neu;neu=0;}rein.push(neu);
  }
  const summe=rein.reduce((a,b)=>a+b,0),erster=rein.findIndex(x=>x>.01),dauer=erster<0?0:(n-erster)/12;
  const ende=plus=>{const q=Math.pow(1+(ertrag+plus-ZAHLEN.fondskosten.etf)/100,1/12),w=rein.reduce((a,x)=>a*q+x,0);return spar+w-Math.max(0,w-summe)*ZAHLEN.kest.wert/100;};
  return {rate,frei,schlecht:ende(spanne(dauer,'schlecht')),mittel:ende(0),gut:ende(spanne(dauer,'gut'))};
}
// Ab diesem Ertrag (vor Kosten) bringt der ETF im Schnitt mehr als das schnellere Zurückzahlen
function kipppunkt(e){
  let a=-5,b=20;for(let i=0;i<50;i++){const c=(a+b)/2,w=anteil=>hausweg({...e,ertrag:c,anteil}).mittel;w(0)>w(1)?b=c:a=c;}
  return a;
}
