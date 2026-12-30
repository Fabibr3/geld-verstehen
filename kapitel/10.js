// Kapitel 10: Kosten und Steuer
{
const K=ZAHLEN.fondskosten,T=ZAHLEN.kest,S=ZAHLEN.schnitt.wert,ERTRAG=5,fall=k=>etf({start:0,monat:100,jahre:30,liegen:0,ertrag:ERTRAG,kosten:k}),W=[K.etf,K.andere].map(k=>{const e=fall(k);return {k,ein:e.eingezahlt,ende:e.mittel,wert:kaufkraft(e.mittel,30,S)};}),weg=Math.round((W[0].ende-W[1].ende)/100)*100;
const etfrechner=rechner(10,({start,monat,jahre,liegen,ertrag,teuerung:t},setze,el)=>{
  const e=etf({start,monat,jahre,liegen,ertrag}),kurz=e.dauer<20,unter=Math.round(e.schlecht)<e.eingezahlt,max=Math.max(e.gut,e.eingezahlt,e.konto,1);
  setze('start',euro(start));setze('monat',euro(monat));setze('jahre',einzahl(jahre,'Jahr','Jahre'));setze('liegen',einzahl(liegen,'Jahr','Jahre'));setze('ertrag',prozent(ertrag));
  const w=el.querySelector('.warnung');w.classList.toggle('klar',!kurz&&!unter);
  setze('warnung',kurz?'In so kurzer Zeit kannst du auch weniger herausbekommen, als du eingezahlt hast.':unter?'Bei schlechtem Verlauf bekommst du weniger heraus, als du eingezahlt hast.':e.dauer>50?'So lange Zeiträume kommen in den echten Daten nicht vor, sie reichen nur 50 Jahre zurück. Es kann auch ganz anders kommen.':'Früher gab es über so lange Zeit kein Minus, die Teuerung nicht eingerechnet. Es kann auch anders kommen.');
  setze('titel',`Nach ${einzahl(e.dauer,'Jahr','Jahren')}`);setze('ein',euro(e.eingezahlt));
  const zeile=(name,x)=>{const d=Math.round(x)-e.eingezahlt,b=v=>`style="width:${v/max*100}%"`;
    return `<li><p><b>${name}</b><strong>${euro(x)}</strong></p><div aria-hidden="true"><i ${b(Math.min(x,e.eingezahlt))}></i><i class="${d<0?'fehlt':'dazu'}" ${b(Math.abs(d))}></i></div><p class="klein"><span>${d<0?`verloren ${euro(-d)}`:`dazugekommen ${euro(d)}`}</span><span>Kaufkraft ${euro(kaufkraft(x,e.dauer,t))}</span></p></li>`;};
  el.querySelector('.verlauf').innerHTML=zeile('schlechter Verlauf',e.schlecht)+zeile('mittlerer Verlauf',e.mittel)+zeile('guter Verlauf',e.gut)+zeile('zum Vergleich: Sparkonto',e.konto);
  setze('beispiel',e.dauer===5&&!liegen?`Echtes Beispiel: Im schlechtesten Zeitraum von 5 Jahren wären aus ${euro(12000)} nur rund ${euro(Math.round(sparen(200,5,ZAHLEN.sparzeiten.schlecht[1]).mit/100)*100)} geworden, noch vor Kosten.`:'');
});

INHALT[10]={
  foto:{datei:'kap10-wasserhahn',lage:'50% 50%',alt:'Ein alter Wasserhahn, von dem ein Tropfen fällt',von:'Sudarson Alwin',link:'https://www.pexels.com/de-de/foto/nahaufnahme-eines-undichten-aussenwasserhahns-36787115/'},
  einstieg:{text:'Banken, Fonds und der Staat. Jeder nimmt nur ein bisschen, aber über Jahre läppert es sich.',sagt:'Tropf, tropf, tropf. Schauen wir, wohin es rinnt.'},
  schritte:[
    {laune:'denkt',sagt:'Bei kleinen Beträgen fällt eine fixe Gebühr besonders auf.',
     html:`<h2>Kosten beim Kaufen und fürs Depot</h2><p>Für einen Kauf oder Verkauf verlangen viele Banken eine Gebühr. Manche verlangen auch jedes Jahr etwas fürs ${wort('depot','Depot')}, also für das Konto, auf dem die Anteile liegen.</p><div class="paar">${muenze(euro(100),130,'zahlst du ein')}${muenze(euro(98),122,'werden angelegt')}</div><p class="klein">Erfundenes Beispiel mit ${euro(2)} Gebühr. Die echten Preise stehen im Preisblatt der Bank.</p>`},
    {laune:'staunt',sagt:'Dafür kommt keine Rechnung. Das Geld fehlt einfach im Ergebnis.',
     html:`<h2>Kosten, die man nicht sieht</h2><p>Auch der ${wort('fonds','Fonds')} selbst kostet jedes Jahr etwas. So viel waren es im Schnitt in der EU bei ${euro(1000)} in einem Jahr:</p><div class="stapel zwei">${stapel(K.etf*10,euro(K.etf*10),'Aktien-ETFs')}${stapel(K.andere*10,euro(K.andere*10),'andere Aktienfonds')}</div><p>Das sind ${prozent(K.etf)} und ${prozent(K.andere)}. Bei jedem einzelnen Fonds kann es anders sein.</p><p class="klein">Eine Münze ist ${euro(1)}. Privatanleger, 2020 bis 2024. ${quelle(K)}</p>`},
    {laune:'denkt',sagt:'Steuer zahlst du nur auf den Gewinn, nicht auf das, was du eingezahlt hast.',
     html:`<h2>Die Steuer in Österreich</h2><p>Von Gewinnen beim Verkauf und von Auszahlungen gehen ${prozent(T.wert)} ${wort('kest','Kapitalertragsteuer')} weg. Bei ${euro(100)} Gewinn sieht das so aus:</p><div class="paar">${muenze(euro(T.wert,2),94,'Steuer')}${muenze(euro(100-T.wert,2),130,'bleiben dir')}</div><p>Bei einem Depot in Österreich zieht die Bank die Steuer ab. Bei einem Depot im Ausland musst du dich selbst darum kümmern.</p>
     <details><summary>Genauer: jedes Jahr ein Teil</summary><p>Auch wenn ein Fonds nichts auszahlt, ist ein Teil der Erträge jedes Jahr steuerpflichtig. ${quelle(ZAHLEN.jaehrlich)}</p><p>Beim Sparbuch sind es ${prozent(ZAHLEN.zinssteuer.wert)} auf die Zinsen.</p></details><p class="klein">${quelle(T)}</p>`}
  ],
  statistik:{laune:'staunt',sagt:'Gleich viel eingezahlt, gleicher Ertrag. Nur die Kosten sind anders.',start:waehlbar(W.map(w=>`Mit ${prozent(w.k)} Kosten im Jahr: ${euro(w.ende)}. Das kauft so viel wie heute ${euro(w.wert)}.`),1),
    html:`<h2>Hohe Kosten nehmen dir in 30 Jahren rund ${euro(weg)} weg.</h2><p class="stand" aria-live="polite"></p>${balken(W.map((w,i)=>['',[[`${prozent(w.k)} Kosten im Jahr`,w.ende,euro(w.ende),i?'zweite':'']]]),W[0].ende)}
    <p class="klein">${euro(100)} im Monat, ${euro(W[0].ein)} eingezahlt. Rechnung mit angenommenen ${prozent(ERTRAG)} im Jahr vor Kosten, für alle Jahre gleich, nach Steuer. Es kann auch schlechter laufen, dann kann weniger bleiben als eingezahlt. Kosten im EU-Schnitt 2020 bis 2024. Quelle: ESMA, eigene Berechnung, Stand ${K.stand}</p>${tabelle(['Kosten','am Ende','so viel wert'],W.map(w=>[prozent(w.k),euro(w.ende),euro(w.wert)]))}`},
  ausprobieren:{name:'ETF-Rechner',kurz:`Zum Beispiel ${euro(200)} im Monat, 5 Jahre lang.`,laune:'denkt',sagt:'Schau immer zuerst auf den schlechten Verlauf.',start:etfrechner,
    html:`<h2 data-w="titel"></h2><p>Eingezahlt: <strong data-w="ein"></strong></p>${regler('monat','im Monat',0,1000,10,200)}${regler('jahre','Jahre einzahlen',1,40,1,5)}<p class="klein">Deine Eingaben bleiben am Gerät.</p>
    <p class="hinweis warnung" data-w="warnung" aria-live="polite"></p><ul class="verlauf"></ul>
    <p class="linien"><span><i class="ein"></i>eingezahlt</span><span><i class="dazu"></i>dazugekommen</span><span><i class="fehlt"></i>verloren</span></p><p class="klein">${wort('kaufkraft','Kaufkraft')} heißt hier: So viel ist es wert, wenn du es mit heutigen Preisen vergleichst.</p>
    <p><strong>Es kann auch schlechter kommen als der schlechte Verlauf.</strong> <span data-w="beispiel"></span></p>
    <h3>Mehr einstellen</h3>${regler('liegen','danach liegen lassen',0,40,1,0)}${regler('start','Startbetrag',0,50000,500,0)}${regler('ertrag','Ertrag im Jahr (angenommen)',0,8,0.5,ERTRAG)}${teuerungswahl}
    <p class="klein">${prozent(K.etf)} Kosten im Jahr sind abgezogen, das ist der EU-Schnitt für Aktien-ETFs. Gebühren für Depot und Käufe können dazukommen.</p>
    <details><summary>So wird gerechnet</summary><p>${prozent(ERTRAG)} sind eine Annahme und kein Versprechen. Beim monatlichen Sparen über 30 Jahre waren es früher im Schnitt ${prozent(ZAHLEN.sparzeiten.mittel[6])} und im schlechtesten Fall ${prozent(ZAHLEN.sparzeiten.schlecht[6])} im Jahr, vor Kosten und Steuer.</p>
    <p><b>Schlecht</b> heißt: Ungefähr einer von zehn echten Zeiträumen war noch schlechter. <b>Gut</b> heißt: Ungefähr einer von zehn war noch besser. Dieser Abstand zum Schnitt wird zu deinem Ertrag dazugerechnet.</p>
    <p>Vom Gewinn gehen am Schluss ${prozent(T.wert)} Steuer weg, bei Verlust keine. Das ist vereinfacht, weil in Österreich ein Teil jedes Jahr anfällt.</p><p>Das Sparkonto ist mit ${prozent(ZAHLEN.sparzins.wert)} Zinsen (Oktober 2026) und ${prozent(ZAHLEN.zinssteuer.wert)} Steuer darauf gerechnet. ${teuerungstext}</p><p>Quellen: Deutsches Aktieninstitut (1975 bis 2025, eigene Auswertung), ESMA, Europäische Zentralbank, STATISTIK AUSTRIA, Stand ${ZAHLEN.spannen.stand}</p></details>`},
  quiz:[
    {f:'Warum machen kleine Kosten so viel aus?',sagt:'Denk an den Wasserhahn.',a:[
      ['Weil sie jedes Jahr wieder weggehen.',1,'Stimmt. Und was weg ist, kann auch nicht mehr wachsen.'],
      ['Weil sie verboten sind.',0,'Nein, Kosten sind normal. Wichtig ist, wie hoch sie sind.'],
      ['Machen sie gar nicht.',0,`Doch. In unserem Beispiel waren es nach 30 Jahren rund ${euro(weg)}.`]]},
    {f:'Wovon werden beim Verkauf die '+prozent(T.wert)+' Steuer berechnet?',sagt:'Es ist nur ein Teil vom Ganzen.',a:[
      ['Vom ganzen Betrag.',0,'Nein. Was du eingezahlt hast, wird nicht noch einmal besteuert.'],
      ['Vom Gehalt.',0,'Nein, das ist die Lohnsteuer. Hier geht es um den Gewinn.'],
      ['Vom Gewinn.',1,'Stimmt. Ohne Gewinn beim Verkauf fällt darauf auch keine Steuer an.']]},
    {f:`${euro(200)} im Monat, 5 Jahre lang. Was kann herauskommen?`,sagt:'Noch eine, dann falle ich.',a:[
      ['Sicher mehr, als ich eingezahlt habe.',0,'Leider nicht. In so kurzer Zeit kann es auch deutlich weniger sein.'],
      ['Mehr oder auch weniger als eingezahlt.',1,'Stimmt. Vorher weiß das niemand.'],
      ['Genau das, was der Rechner in der Mitte zeigt.',0,'Nicht ganz. Das ist nur eine Annahme. Es kann besser oder schlechter kommen.']]}
  ],
  merke:['Kleine Prozente machen über viele Jahre viel aus.','Frag deshalb immer: Was kostet das im Jahr?']
};
}
