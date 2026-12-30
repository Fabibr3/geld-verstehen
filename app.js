// Gerüst: Seiten, Kapitel Schritt für Schritt, Wörter, Lernstand. Der Inhalt eines Kapitels steht in kapitel/<nr>.js.
const KAPITEL=[
  [1,'Wohin geht dein Geld?','Am 20. ist das Konto leer. Wo ist das Geld hin?'],
  [2,'Geld vom Finanzamt zurück','Hast du zu viel Steuer gezahlt?'],
  [3,'Warum Geld weniger wert wird','Warum ist der Einkauf so teuer geworden?'],
  [4,'Dein Geld bei der Bank','Was macht die Bank mit deinem Geld?'],
  [5,'Schulden weg und Notgroschen aufbauen','Das Auto ist kaputt. Und jetzt?'],
  [6,'Zinseszins','Wie wird aus kleinen Beträgen mehr?'],
  [7,'Risiko und Zeit','Warum legen Leute Geld an, wenn es auch weniger werden kann?'],
  [8,'Was ein ETF ist','Alles auf eine Firma setzen oder auf viele?'],
  [9,'Andere Anlagen im Vergleich','Sparbuch, Gold oder Wohnung?'],
  [10,'Kosten und Steuer','Wer verdient an deinem Geld mit?'],
  [11,'Erste Schritte','Karl bekommt eine Nachricht: 20\u00a0% Gewinn im Monat, garantiert.'],
  [12,'Haus kaufen und trotzdem anlegen?','Jana und Tobias kaufen ein Haus, und im Monat bleiben noch 200\u00a0€ übrig. Wohin damit?']];
const TEILE=[['Grundlagen',1,6],['Anlegen verstehen',7,11],['Haus und Spiel',12,12]];
const WOERTER={
  aktie:['Aktie','Ein kleiner Anteil an einer Firma, dessen Preis hinauf und hinunter geht.'],
  anleihe:['Anleihe','Du borgst einem Staat oder einer Firma Geld und bekommst dafür Zinsen.'],
  ausschuettend:['Ausschüttend','Der Fonds zahlt dir Erträge auf dein Konto aus.'],
  boerse:['Börse','Der Marktplatz, an dem Aktien und andere Wertpapiere gekauft und verkauft werden.'],
  gestreut:['Breit gestreut','Das Geld ist auf viele Firmen, Branchen und Länder verteilt, damit nicht alles an einer hängt.'],
  depot:['Depot','Ein Konto für Wertpapiere, zum Beispiel für Aktien oder ETFs.'],
  fonds:['Fonds','Ein Topf, in den viele Leute einzahlen und aus dem gemeinsam Wertpapiere gekauft werden.'],
  index:['Index','Eine Liste von Wertpapieren, die nach festen Regeln einen Markt abbildet.'],
  kest:['Kapitalertragsteuer','Die Steuer auf Zinsen, Auszahlungen und Gewinne aus Geldanlagen, kurz KESt.'],
  kurs:['Kurs','Der aktuelle Preis einer Aktie oder eines ETFs.'],
  thesaurierend:['Thesaurierend','Der Fonds zahlt Erträge nicht aus, sondern legt sie gleich wieder an.'],
  aussetzung:['Aussetzungsantrag','Damit bittest du das Finanzamt, mit dem Zahlen warten zu dürfen, bis über deine Beschwerde entschieden ist.'],
  bescheid:['Bescheid','Der Brief vom Finanzamt, in dem das Ergebnis steht.'],
  dauerauftrag:['Dauerauftrag','Die Bank überweist für dich jeden Monat automatisch denselben Betrag.'],
  eigenmittel:['Eigenmittel','Das Geld, das du beim Kauf selbst mitbringst und nicht ausborgst.'],
  einlagensicherung:['Einlagensicherung','Sie ersetzt dir bis zu 100.000\u00a0€ pro Person und Bank, wenn eine Bank pleitegeht.'],
  etf:['ETF','Viele Firmen in einem Korb, von dem du einen Anteil kaufst und dessen Wert stark schwankt.'],
  finanzonline:['FinanzOnline','Die Internetseite vom Finanzamt, auf der du deinen Steuerausgleich machen kannst.'],
  fix:['Fixe Kosten','Das zahlst du regelmäßig, zum Beispiel Miete, Versicherung und Handy.'],
  fixzins:['Fixer Zins','Der Zins vom Kredit bleibt für eine vereinbarte Zeit gleich, und damit auch die Rate.'],
  girokonto:['Girokonto','Das Konto für den Alltag, auf dem dein Gehalt landet und von dem du zahlst.'],
  grundbuch:['Grundbuch','Ein öffentliches Verzeichnis, in dem steht, wem ein Haus oder Grundstück gehört.'],
  grunderwerbsteuer:['Grunderwerbsteuer','Eine Steuer, die beim Kauf von Haus, Wohnung oder Grundstück einmal anfällt.'],
  haushaltsbuch:['Haushaltsbuch','Eine Liste, in der du aufschreibst, was hereinkommt und was hinausgeht.'],
  idaustria:['ID Austria','Damit weist du dich bei Ämtern im Internet aus.'],
  kaufkraft:['Kaufkraft','So viel bekommst du für dein Geld wirklich zu kaufen.'],
  konsumkredit:['Konsumkredit','Ein Kredit für Dinge wie Möbel, Handy oder Urlaub.'],
  kredit:['Kredit','Geld, das du dir ausborgst und mit Zinsen zurückzahlst.'],
  rate:['Kreditrate','Der Betrag, den du jeden Monat an die Bank zahlst, er besteht aus Zinsen und Rückzahlung.'],
  lohnsteuer:['Lohnsteuer','Die Steuer, die jeden Monat gleich von deinem Gehalt abgezogen wird.'],
  nebenkosten:['Nebenkosten','Beim Hauskauf alles, was zum Kaufpreis dazukommt, zum Beispiel Steuer, Grundbuch und Makler.'],
  netto:['Netto','Das Geld, das nach allen Abzügen wirklich auf deinem Konto landet.'],
  notgroschen:['Notgroschen','Erspartes, das du nur anrührst, wenn etwas Unerwartetes passiert.'],
  pfandrecht:['Pfandrecht','Zahlst du den Kredit nicht zurück, darf die Bank das Haus verkaufen lassen.'],
  sparkonto:['Sparkonto','Ein Konto zum Zurücklegen, getrennt vom Geld für den Alltag.'],
  ausgleich:['Steuerausgleich','Das Finanzamt rechnet nach, ob du in einem Jahr zu viel Lohnsteuer gezahlt hast, im Amtsdeutsch heißt das Arbeitnehmerveranlagung.'],
  einkommen:['Steuerpflichtiges Einkommen','Der Teil von deinem Einkommen, von dem die Steuer berechnet wird.'],
  teuerung:['Teuerung','Die Preise steigen im Schnitt, dafür sagt man auch Inflation.'],
  tilgung:['Tilgung','Der Teil der Rate, mit dem dein Kredit wirklich kleiner wird.'],
  ueberziehen:['Überziehen','Du gibst mehr aus, als am Konto ist, und borgst dir den Rest von der Bank.'],
  variabel:['Variabler Zins','Der Zins vom Kredit ändert sich mit der Zeit, und damit auch die Rate.'],
  werbungskosten:['Werbungskosten','Ausgaben, die du für deine Arbeit hast, zum Beispiel für Werkzeug oder Kurse.'],
  zinsen:['Zinsen','Der Preis fürs Ausborgen: Die Bank zahlt ihn dir für Erspartes, du zahlst ihn der Bank für einen Kredit.'],
  zinseszins:['Zinseszins','Zinsen, die du auf deine früheren Zinsen bekommst.']};
const STARTFOTO={datei:'start-familie',alt:'Eine Familie sitzt am Küchentisch und schaut auf einen Laptop',von:'Tiger Lily',link:'https://www.pexels.com/de-de/foto/paar-liebe-love-laptop-8260209/'};

const $=(s,w=document)=>w.querySelector(s),$$=(s,w=document)=>[...w.querySelectorAll(s)],buehne=$('#seite');
const fotoAdresse=d=>(window.FOTOS||{})[d]||`fotos/${d}.jpg`;
const foto=f=>`<img src="${fotoAdresse(f.datei)}" alt="${f.alt}"${f.lage?` style="object-position:${f.lage}"`:''}>`,fotozeile=f=>`<p class="klein">Foto: ${f.von}, Pexels-Lizenz</p>`;

// Lernstand: je Kapitel wo man ist, wie weit man war und ob es fertig ist. Bleibt am Gerät.
const ORT='geld-verstehen';let stand={};
try{const s=JSON.parse(localStorage.getItem(ORT));if(s&&typeof s==='object'&&!Array.isArray(s))stand=s;}catch{}
const merke=()=>{try{localStorage.setItem(ORT,JSON.stringify(stand));}catch{}}; // ohne Speicher (privates Fenster) läuft die App trotzdem
function standVon(nr){const s=stand[nr]||{},n=x=>Number.isInteger(x)&&x>=0?x:0;return {hier:n(s.hier),weit:n(s.weit),fertig:s.fertig===true};}

function groschen(laune){
  const mund={froh:'<path d="M82 116q28 30 56 0" fill="#5a2a08"/>',denkt:'<path d="M92 124h30" stroke="#5a2a08" stroke-width="7" stroke-linecap="round"/>',staunt:'<ellipse cx="110" cy="124" rx="12" ry="15" fill="#5a2a08"/>'}[laune];
  const arme={froh:'M30 104Q8 92 10 62M190 104q22-12 20-42',staunt:'M30 110Q10 96 20 74M190 110q20-14 10-36',denkt:'M30 112Q8 130 22 150M186 128q16 18-28 18'}[laune],y=laune==='denkt'?82:88;
  return `<svg viewBox="0 0 220 236" aria-hidden="true"><path d="M84 178v40h-14M136 178v40h14${arme}" stroke="var(--rand)" stroke-width="11" stroke-linecap="round" fill="none"/><circle cx="110" cy="102" r="88" fill="var(--rand)"/><circle cx="110" cy="102" r="84" fill="none" stroke="var(--kupfer)" stroke-width="7" stroke-dasharray="5 6"/><circle cx="110" cy="102" r="78" fill="var(--kupfer)"/><circle cx="110" cy="102" r="67" fill="none" stroke="var(--hell)" stroke-width="4"/><g class="auge" fill="#3a1c04"><ellipse cx="86" cy="${y}" rx="8" ry="12"/><ellipse cx="134" cy="${y}" rx="8" ry="12"/></g><circle cx="89" cy="${y-5}" r="3" fill="#fff"/><circle cx="137" cy="${y-5}" r="3" fill="#fff"/>${mund}</svg>`;
}

function start(){
  const da=KAPITEL.filter(k=>INHALT[k[0]]),offen=da.find(k=>!standVon(k[0]).fertig&&standVon(k[0]).hier)||da.find(k=>!standVon(k[0]).fertig),dran=offen||da[0],s=standVon(dran[0]),neu=!KAPITEL.some(k=>stand[k[0]]);
  const spielt=stand.spiel?.wahlen?.length,knopf=!offen?'Zum Spiel':s.hier?'Weiter, wo du aufgehört hast':`Kapitel ${dran[0]} anfangen`;
  const gruss=neu?'Hallo! Ich bin der Groschen. Wenn ich falle, hast du es verstanden.':!offen?'Alles geschafft, gut gemacht! Lust auf das Spiel?':'Schön, dass du wieder da bist!';
  const alleinstehend=matchMedia('(display-mode:standalone)').matches||navigator.standalone;
  buehne.innerHTML=`<div class="kopf"><div><h1 tabindex="-1">Geld verstehen</h1><p>Zwölf kurze Kapitel und ein Spiel, ganz einfach erklärt. Jedes Kapitel dauert 3 bis 5 Minuten.</p></div>
    <div class="reden"><div class="fig">${groschen('froh')}</div><p class="blase">${gruss}</p></div><a class="knopf" href="#${offen?`${dran[0]}/${s.hier+1}`:'spiel'}">${knopf}</a></div>
    ${TEILE.map(([teil,von,bis])=>`<h2 class="teil">${teil}</h2>${von===7?'<p class="vorher">Teure Schulden und Notgroschen kommen zuerst. <a href="#5/1">Zu Kapitel 5</a></p>':''}<ol class="weg">${KAPITEL.filter(([nr])=>nr>=von&&nr<=bis).map(([nr,titel,frage])=>{const f=standVon(nr).fertig,an=offen&&nr===offen[0],innen=`<span class="muenze">${f?'✓':nr}</span><span><strong>${titel}</strong><small>${!INHALT[nr]?'Kommt noch':f?'Groschen gefallen':an?'Hier geht es weiter':frage}</small></span>`;
      return `<li class="${f?'fertig':an?'dran':''}">${INHALT[nr]?`<a href="#${nr}/${f?1:standVon(nr).hier+1}">${innen}</a>`:`<div>${innen}</div>`}</li>`;}).join('')}${von===12?`<li class="${offen?'':'dran'}"><a href="#spiel"><span class="muenze">30</span><span><strong>Das Spiel „30 Jahre“</strong><small>${spielt>9?'Fertig gespielt. Schau dir dein Ergebnis an.':spielt?'Hier geht dein Spiel weiter':'Triff Entscheidungen und schau, was daraus wird.'}</small></span></a></li>`:''}</ol>`).join('')}
    <div class="schluss"><div>${foto(STARTFOTO)}${fotozeile(STARTFOTO)}</div>
    ${alleinstehend?'':`<div><details><summary>Wie eine App am Handy ablegen</summary><p>Dann bleibt dein Lernstand sicher gespeichert, und es geht auch ohne Internet.</p><p><strong>iPhone:</strong> in Safari auf „Teilen“ tippen, dann auf „Zum Home-Bildschirm“.</p><p><strong>Android:</strong> in Chrome auf die drei Punkte tippen, dann auf „Zum Startbildschirm hinzufügen“.</p></details></div>`}</div>`;
}

const laeuft=k=>[ // aus dem Inhalt werden die Bildschirme eines Kapitels
  {laune:'froh',sagt:k.einstieg.sagt,html:`${foto(k.foto)}<h2>${k.frage}</h2><p>${k.einstieg.text}</p>${fotozeile(k.foto)}`},...k.schritte,k.statistik,k.ausprobieren,
  ...k.quiz.map(q=>({laune:'denkt',sagt:q.sagt,quiz:q,html:`<h2>${q.f}</h2><div class="antworten">${q.a.map(a=>`<button>${a[0]}</button>`).join('')}</div><p class="erklaerung" aria-live="polite"></p>`})),
  {laune:'froh',ende:true,sagt:'Pling! Der Groschen ist gefallen.',html:`<div class="ende"><div class="boerse"><div class="fig">${groschen('froh')}</div></div><p>Das merkst du dir:</p><h2>${k.merke[0]}</h2><p>${k.merke[1]}</p></div>`}];

function kapitel(nr,n){
  const [,titel,frage]=KAPITEL.find(k=>k[0]===nr),alle=laeuft({...INHALT[nr],frage}),s=standVon(nr);
  n=Math.max(0,Math.min(alle.length-1,n));const b=alle[n],naechstes=KAPITEL.find(k=>k[0]>nr&&INHALT[k[0]]);
  stand[nr]={hier:b.ende?0:n,weit:Math.max(s.weit,n),fertig:s.fertig||!!b.ende};merke();
  buehne.innerHTML=`<div class="kapitel"><div class="punkte" role="img" aria-label="${titel}, Schritt ${n+1} von ${alle.length}">${alle.map((_,i)=>`<i class="${i<=n?'da':''}"></i>`).join('')}</div>
    <div class="mitte"><div class="schritt">${b.html}</div></div><div class="unten${b.ende?' fertigda':''}"><div class="reden"><div class="fig">${groschen(b.laune)}</div><p class="blase" aria-live="polite">${b.sagt}</p></div>
    <div class="tasten">${n?`<a class="zurueck" href="#${nr}/${n}">Zurück</a>`:''}<button class="knopf">${b.ende?(naechstes?'Nächstes Kapitel':'Zum Spiel'):'Weiter'}</button></div></div></div>`;
  const weiter=$('.tasten .knopf');
  weiter.onclick=()=>location.hash=b.ende?(naechstes?`${naechstes[0]}/1`:'spiel'):`${nr}/${n+2}`;
  if(b.start)b.start($('.schritt'));
  if(b.quiz){
    const sperre=t=>{weiter.disabled=!!t;weiter.textContent=t||'Weiter';};
    if(s.weit<=n)sperre('Tipp auf eine Antwort');
    $$('.antworten button').forEach((k,i)=>k.onclick=()=>{
      const [,ok,warum]=b.quiz.a[i];$$('.antworten button').forEach(x=>x.className='');k.className=ok?'richtig':'daneben';
      $('.erklaerung').textContent=warum;$('.unten .fig').innerHTML=groschen(ok?'froh':'denkt');$('.unten .blase').textContent=ok?'Genau. Weiter geht’s!':'Kein Problem, probier noch eine.';
      if(ok)sperre();$('.erklaerung').scrollIntoView({block:'nearest'});});
  }
}

// Alle Rechner gesammelt. Es sind dieselben wie im Schritt „Ausprobieren“ der Kapitel.
function rechnerSeite(nr){
  const r=INHALT[nr]?.ausprobieren;
  buehne.innerHTML=r?`<div class="text schritt"><h1 class="rechnername" tabindex="-1">${r.name}</h1>${r.html}<p><a class="zurliste" href="#rechner">Alle Rechner</a></p></div>`
    :`<div class="text"><h1 tabindex="-1">Rechner</h1><p>Alles zum Ausprobieren an einem Ort. Deine Eingaben bleiben am Gerät.</p><ul class="liste">${KAPITEL.filter(k=>INHALT[k[0]]).map(([n])=>`<li><a href="#rechner/${n}"><span class="muenze">${n}</span><span><strong>${INHALT[n].ausprobieren.name}</strong><small>${INHALT[n].ausprobieren.kurz}</small></span></a></li>`).join('')}</ul></div>`;
  if(r)r.start($('.schritt'));
}

function woerter(){buehne.innerHTML=`<div class="text"><h1 tabindex="-1">Wörter</h1><p>Alle Fachwörter, jedes in einem Satz erklärt.</p><dl>${Object.values(WOERTER).sort((a,b)=>a[0].localeCompare(b[0],'de')).map(([w,x])=>`<div><dt>${w}</dt><dd>${x}</dd></div>`).join('')}</dl></div>`;}

function ueber(){
  const link=(a,t)=>`<a href="${a}" target="_blank" rel="noopener noreferrer">${t}</a>`,fotos=[STARTFOTO,...Object.values(INHALT).map(k=>k.foto)];
  buehne.innerHTML=`<div class="text"><h1 tabindex="-1">Über diese Seite</h1>
    <h2>Wer steckt dahinter?</h2><p>Fabian Hajzl, Angern an der March. Privates, kostenloses Lernprojekt ohne Werbung und ohne Einnahmen. Ich habe keine Finanzausbildung.</p>
    <h2>Worum geht es?</h2><p>Diese Seite erklärt Grundbegriffe rund ums Geld für Menschen ohne Vorwissen. Sie ist unabhängig und empfiehlt keine Produkte.</p>
    <h2>Was wird gespeichert?</h2><p>Diese Seite zählt niemanden und schickt deinen Lernstand nirgends hin. Am Gerät liegt nur, wie weit du bist, was du in die Rechner eingestellt hast, dein Spiel und eine Kopie der Seite, damit sie ohne Internet geht.</p>
    <p>Die Seite liegt bei GitHub. GitHub speichert aus Sicherheitsgründen die Internet-Adresse (IP) der Besucher. ${link('https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages','Mehr dazu bei GitHub (Englisch)')}</p>
    <button class="knopf" id="loeschen">Alles auf diesem Gerät löschen</button><p id="geloescht" aria-live="polite"></p>
    <h2>Woher sind die Zahlen?</h2><p>Zinsen, Steuern und Preise ändern sich. Bei jeder Zahl steht, von wann sie ist. Kapitel 6 besteht nur aus Rechnungen.</p>${KAPITEL.filter(k=>Object.values(ZAHLEN).some(z=>z.kap===k[0])).map(([nr,titel])=>`<h3>${nr}. ${titel}</h3><ul>${Object.values(ZAHLEN).filter(z=>z.kap===nr).map(z=>`<li>${z.was}. Quelle: ${link(z.link,z.quelle)}, Stand ${z.stand}</li>`).join('')}</ul>`).join('')}
    <h2>Von wem sind Fotos und Schrift?</h2><ul>${fotos.map(f=>`<li>${f.alt}: ${link(f.link,f.von)}, Pexels-Lizenz</li>`).join('')}<li>Schrift: Nunito, ${link('schrift/OFL.txt','SIL Open Font License')}</li></ul></div>`;
  let sicher=false;
  $('#loeschen').onclick=async e=>{
    if(!sicher){sicher=true;e.target.textContent='Wirklich alles löschen?';return;}
    stand={};try{localStorage.removeItem(ORT);}catch{}
    try{for(const c of await caches.keys())if(c.startsWith(ORT))await caches.delete(c);for(const r of await navigator.serviceWorker.getRegistrations())if(r.scope===new URL('./',location.href).href)await r.unregister();}catch{}
    e.target.remove();$('#geloescht').textContent='Erledigt. Dein Lernstand, deine Eingaben und die Kopie der Seite sind gelöscht. Machst du weiter, wird wieder neu gespeichert.';};
}

// Adressen: #start, #woerter, #ueber, #rechner, #rechner/4, #spiel und #3/4 für Kapitel 3, Schritt 4. So geht auch die Zurück-Taste am Handy.
let erstesMal=true;
function zeige(){
  const h=location.hash.slice(1),[nr,n]=h.split('/').map(Number),seite=INHALT[nr]?'kapitel':/^rechner(\/|$)/.test(h)?'rechner':h==='woerter'||h==='ueber'||h==='spiel'?h:'start';
  document.body.dataset.seite=seite;({start,woerter,ueber,spiel,rechner:()=>rechnerSeite(n),kapitel:()=>kapitel(nr,(Math.trunc(n)||1)-1)})[seite]();
  $$('nav a').forEach(a=>a.hash==='#'+seite?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  scrollTo(0,0);const kopf=$('h1,h2',buehne);kopf.tabIndex=-1;if(!erstesMal)kopf.focus({preventScroll:true});erstesMal=false;
}
addEventListener('hashchange',zeige);

const blatt=$('#wortblatt');
document.addEventListener('click',e=>{const w=e.target.closest('[data-wort]');if(!w)return;const [t,x]=WOERTER[w.dataset.wort];$('strong',blatt).textContent=t;$('span',blatt).textContent=x;blatt.showModal();});
blatt.addEventListener('click',e=>{if(e.target===blatt||e.target.closest('button'))blatt.close();});

zeige();
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
