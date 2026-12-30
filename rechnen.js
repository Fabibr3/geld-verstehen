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
