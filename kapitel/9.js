// Kapitel 9: Andere Anlagen im Vergleich
{
const Z=ZAHLEN,FRAGEN=['Was bringt sie?','Wie stark schwankt sie?','Wie schnell komme ich ans Geld?','Was kostet sie?'];
const haus='<path d="M24 6L4 23h6v19h28V23h6Z" fill="#b5532f"/><path d="M20 28h8v14h-8Z" fill="#f3d6ae"/>';
// Name, Bild, ein Satz, die vier Antworten, Rückgang in Prozent, wann, Quellen
const KARTEN=[
 ['Sparbuch','<rect x="9" y="6" width="30" height="36" rx="4" fill="#2f6fb5"/><path d="M15 15h18M15 22h12" stroke="#fff" stroke-width="3" stroke-linecap="round"/>','Du legst Geld auf ein Sparbuch oder Sparkonto, die Bank zahlt dir Zinsen.',
  [`Wenig, zuletzt im Schnitt ${prozent(Z.sparzins.wert)} im Jahr.`,'Der Betrag schwankt nicht, er verliert aber Kaufkraft.','Bei täglich fälligem Geld jederzeit, bei gebundenem erst am Ende.',`Meist wenig. Auf die Zinsen gehen ${prozent(Z.zinssteuer.wert)} Steuer weg.`],0,'',[Z.sparzins,Z.zinssteuer]],
 ['Bausparer','<path d="M22 10L6 23h5v17h22V23h5Z" fill="#3f8a6b"/><circle cx="35" cy="34" r="10" fill="#e08f45" stroke="#8d4a16" stroke-width="2.5"/>','Du sparst mehrere Jahre lang, und der Staat gibt eine kleine Prämie dazu.',
  [`Zinsen laut Vertrag und die Prämie vom Staat, 2027 höchstens ${euro(Z.bausparen.wert)} im Jahr.`,'Der Betrag schwankt nicht, er verliert aber oft Kaufkraft.','Gedacht ist er für 6 Jahre. Wer früher aussteigt, verliert meist die Prämie.',`Gebühren laut Vertrag und ${prozent(Z.zinssteuer.wert)} Steuer auf die Zinsen, nicht auf die Prämie. Vorzeitig aussteigen kann teuer sein.`],0,'',[Z.bausparen,Z.bausparende,Z.bausparsteuer]],
 ['Anleihen','<path d="M9 5h22l8 8v30H9Z" fill="#fff" stroke="#5b7488" stroke-width="2.5"/><path d="M15 17h16M15 24h16" stroke="#5b7488" stroke-width="3" stroke-linecap="round"/><circle cx="30" cy="35" r="5" fill="#d8402f"/>',`Mit einer ${wort('anleihe','Anleihe')} borgst du einem Staat oder einer Firma Geld.`,
  ['Zinsen, weil du dein Geld herborgst.','Weniger als Aktien. 2022 gab es aber deutliche Verluste.','Verkaufen geht meist jederzeit, aber zum aktuellen Preis.',`Gebühren für Kauf und Depot, dazu ${prozent(Z.kest.wert)} Steuer.`],Z.anleihen.wert,'Fonds in der EU, Jahr 2022',[Z.anleihen,Z.kest]],
 ['Gold','<path d="M14 17h20l8 20H6Z" fill="#eeb62c"/><path d="M14 17h20l3 7H11Z" fill="#ffe08a"/>','Du kaufst Münzen oder Barren und hoffst, dass der Preis steigt.',
  ['Keine Zinsen. Nur der Preis kann steigen.',`Stark, einmal ${prozent(-Z.gold.wert)} über 19 Jahre, in US-Dollar gerechnet.`,'Münzen und Barren nimmt der Händler, oft mit Abschlag.','Beim Kaufen zahlst du mehr, als du beim Verkaufen bekommst. Dazu kommt die sichere Aufbewahrung. Bei echtem Gold gibt es nach mehr als einem Jahr keine Steuer auf den Gewinn.'],Z.gold.wert,'Jänner 1980 bis Juli 1999',[Z.gold,Z.goldhandel,Z.goldsteuer]],
 ['Immobilien',haus,'Du kaufst eine Wohnung oder ein Haus, zum Vermieten oder zum Selbstwohnen.',
  ['Miete, oder du wohnst selbst darin. Der Preis kann steigen oder fallen.',`Langsam, aber auch hier geht es manchmal zurück: ${prozent(-Z.immobilien.wert)} in gut drei Jahren.`,'Sehr langsam. Ein Verkauf dauert oft Monate.','Hohe Nebenkosten, Reparaturen und Steuer je nach Fall.'],Z.immobilien.wert,'Österreich, drittes Quartal 2022 bis Ende 2025',[Z.immobilien]],
 ['ETF','<path d="M7 20h34l-5 22H12Z" fill="#c98544"/><path d="M13 20a11 13 0 0 1 22 0" stroke="#8d4a16" stroke-width="3.5" fill="none"/><path d="M12 27h24M13 34h22" stroke="#8d4a16" stroke-width="2"/>',`Hier geht es um einen ${wort('etf','ETF')}, der breit auf Aktien aus vielen Ländern verteilt ist.`,
  ['Früher im Schnitt mehr als Zinsen, aber nicht versprochen.',`Stark, einmal fast ${prozent(-Z.absturz.verlust)}.`,'Verkaufen geht an Börsentagen, vielleicht mit Verlust.',`Kosten im Fonds, Gebühren für Kauf und Depot, dazu ${prozent(Z.kest.wert)} Steuer.`],Z.absturz.verlust,'Aktien weltweit, ab 2000',[Z.absturz,Z.lang,Z.fondskosten,Z.kest]]];
const ganz=['Sparbuch und Sparkonto','Bausparer','Anleihen','Gold','Immobilien','ETF, breit gestreut auf Aktien'];
const karten=`<div class="karten" role="group" aria-label="Die sechs Anlagen">${KARTEN.map((k,i)=>`<button data-i="${i}" aria-pressed="false"><svg viewBox="0 0 48 48" aria-hidden="true">${k[1]}</svg>${k[0]}</button>`).join('')}</div>`;
const auswahl=(zeig,wahl=0)=>el=>{const alle=[...el.querySelectorAll('.karten button')],an=i=>{alle.forEach((b,n)=>b.setAttribute('aria-pressed',n===i));el.querySelector('.antwort').innerHTML=zeig(i);};alle.forEach((b,i)=>b.onclick=()=>an(i));an(wahl);};
const quellen=q=>`Quellen: ${[...new Set(q.map(z=>`${z.quelle.replace(/,? \(Lizenz.*|, eigene.*/,'')} (${z.stand})`))].join(', ')}`;
const minus=k=>k[4]?(k[0]==='ETF'?'knapp ':'')+prozent(-k[4],k[4]%1?1:0):prozent(0);

INHALT[9]={
  karten:KARTEN, // für test.js, die Texte erscheinen erst beim Antippen
  foto:{datei:'kap9-wegweiser',lage:'50% 47%',alt:'Ein Wegweiser am Berg mit vielen Schildern in verschiedene Richtungen',von:'Renáta Ferencz',link:'https://www.pexels.com/de-de/foto/malersiches-berglandschaft-mit-wegweiser-38215289/'},
  einstieg:{text:'Jeder kennt jemanden, der auf etwas schwört. Mit vier Fragen kannst du alles selbst vergleichen.',sagt:'Einen Weg für alle gibt es nicht. Schauen wir uns um!'},
  schritte:[
    {laune:'denkt',sagt:'Die vier Fragen passen auf alles, was dir jemand zeigt.',
     html:`<h2>Vier Fragen für jede Anlage</h2><ol class="zeit"><li><b>Was bringt sie?</b><br>Zinsen, Miete oder nur ein höherer Preis?</li><li><b>Wie stark schwankt sie?</b><br>Kann es auch weniger werden?</li><li><b>Wie schnell komme ich ans Geld?</b><br>Morgen, in Monaten oder erst nach Jahren?</li><li><b>Was kostet sie?</b><br>Oft gehen Gebühren und Steuer weg.</li></ol>`},
    {laune:'froh',sagt:'Tipp dich durch. Du musst dir nicht alles merken.',start:auswahl(i=>`<strong>${ganz[i]}</strong><br>${KARTEN[i][2]}`),
     html:`<h2>Sechs Anlagen, kurz erklärt</h2><p>Tipp auf eine Karte.</p>${karten}<p class="hinweis antwort" aria-live="polite"></p><p class="klein">Das ist keine Rangliste.</p>`},
    {laune:'froh',sagt:'Deshalb hilft es wenig, einfach nachzumachen, was andere tun.',
     html:`<h2>Warum es keine beste Anlage für alle gibt</h2><p>Zwei Leute, zwei Antworten. (Beide sind erfunden.)</p><div class="paar wege">${muenze('bald',112,'<b>Lena</b>braucht ihr Geld nächstes Jahr. Für sie zählt, dass es dann da ist.')}${muenze('später',112,'<b>Karl</b>braucht seines lange nicht. Er fragt sich, wie viel Auf und Ab er aushält.')}</div><p>Dieselbe Anlage kann für einen passen und für den anderen nicht.</p>`}
  ],
  statistik:{laune:'staunt',sagt:'Null heißt nur: Der Betrag fällt nicht. Weniger kaufen kann man trotzdem.',
    start:waehlbar(KARTEN.map((k,i)=>k[4]?`${ganz[i]}: ${minus(k)} (${k[5]}).`:`${ganz[i]}: Der Betrag schwankt nicht, er verliert aber Kaufkraft.`),2),
    html:`<h2>Auch Anlagen, die als ruhig gelten, sind schon gefallen.</h2><p class="stand" aria-live="polite"></p>${balken(KARTEN.map(k=>['',[[k[0]==='ETF'?'Aktien weltweit':k[0],k[4],minus(k),k[4]?'zweite':'']]]),62)}
    <p class="klein">Je ein belegter Rückgang, nicht unbedingt der größte. Die Zeiträume sind verschieden, deshalb nur grob vergleichbar. Gold in US-Dollar. Teuerung nicht eingerechnet. Quellen: ESMA, Weltbank (eigene Berechnung), Nationalbank über ORF, Stiftung Warentest, Stand ${Z.gold.stand}</p>${tabelle(['Anlage','Rückgang'],KARTEN.map((k,i)=>[(k[0]==='ETF'?'Aktien weltweit':k[0])+(k[5]?`<br><small>${k[5].replace('Aktien weltweit, ','')}</small>`:''),minus(k)]))}`},
  ausprobieren:{name:'Anlagen vergleichen',kurz:'Sechs Anlagen, dieselben vier Fragen.',laune:'froh',sagt:'Nimm zwei Karten und vergleich die Antworten.',
    start:auswahl(i=>`<h3>${ganz[i]}</h3><dl class="fragen">${FRAGEN.map((f,n)=>`<div><dt>${f}</dt><dd>${KARTEN[i][3][n]}</dd></div>`).join('')}</dl><p class="klein">${quellen(KARTEN[i][6])}. Angaben ohne Zahl sind allgemein gehalten.</p>`),
    html:`<h2>Sechs Karten, vier Fragen</h2><p>Das ist keine Rangliste.</p>${karten}<div class="antwort" aria-live="polite"></div>`},
  quiz:[
    {f:'Welche Anlage ist die beste für alle?',sagt:'Drei Fragen zum Vergleichen.',a:[
      ['Gold.',0,'Nein. Gold bringt keine Zinsen und schwankt stark. Es kommt auf dich an.'],
      ['Keine, es kommt auf dich an.',1,'Stimmt. Jede hat Vorteile und Nachteile.'],
      ['Das Sparbuch.',0,'Nicht für alle. Der Betrag schwankt nicht, er verliert aber Kaufkraft.']]},
    {f:'Was gilt für Anleihen?',sagt:'Schau in Gedanken noch einmal auf die Balken.',a:[
      ['Sie können nie fallen.',0,`Doch. 2022 verloren manche Anleihen-Fonds im Schnitt rund ${prozent(Z.anleihen.wert,0)}.`],
      ['Dir gehört dann ein Teil der Firma.',0,'Nein, das wäre eine Aktie. Bei einer Anleihe borgst du Geld her.'],
      ['Sie schwanken meist weniger als Aktien, können aber fallen.',1,'Stimmt. Ganz ruhig sind sie nicht.']]},
    {f:'Jemand schwärmt von einer Anlage. Was hilft dir?',sagt:'Noch eine, dann falle ich.',a:[
      ['Die vier Fragen stellen.',1,'Stimmt. Bringt, schwankt, wie schnell, was kostet.'],
      ['Schnell mitmachen.',0,'Lieber nicht. Eile ist ein schlechter Ratgeber.'],
      ['Nur nach dem Gewinn fragen.',0,'Das reicht nicht. Risiko, Zeit und Kosten gehören dazu.']]}
  ],
  merke:['Jede Anlage hat Vorteile und Nachteile.','Die vier Fragen helfen beim Vergleichen.']
};
}
