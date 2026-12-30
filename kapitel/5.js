// Kapitel 5: Schulden weg und Notgroschen aufbauen
{
const U=ZAHLEN.ueberziehen,K=ZAHLEN.konsum,N=ZAHLEN.notgroschen,netto=1100,kostet=1000*U.wert/100,bringt=1000*(amKonto(1,1)-1);
const ziel=rechner(5,({ziel:z,monat:m},setze,el)=>{
  const n=notgroschenMonate(z,m),h=new Date(),fertig=new Date(h.getFullYear(),h.getMonth()+n-1,1);
  setze('ziel',euro(z));setze('monat',euro(m));setze('satz',n<12?`In ${einzahl(n,'Monat','Monaten')} hast du ihn`:`${einzahl(n,'Monat','Monate')} bis zum Ziel`);
  setze('dauer',`${n<12?'':`Das ${n===12?'ist':'sind'} ${dauer(n)}. `}Fängst du jetzt an, ist er im ${fertig.toLocaleDateString('de-AT',{month:'long',year:'numeric'})} beisammen.`);
  el.querySelector('.monate').innerHTML=reihe(Math.min(n,60),'Eine Münze ist ein Monat',n>60?`und noch ${zahl(n-60)} dazu`:'');
});

INHALT[5]={
  foto:{datei:'kap5-autopanne',lage:'50% 62%',alt:'Eine Hand stellt ein Warndreieck vor ein Auto mit Panne',von:'ElJundi',link:'https://www.pexels.com/de-de/foto/strasse-mann-hand-auto-5403208/'},
  einstieg:{text:`Familie Berger braucht das Auto für die Arbeit. Die Reparatur kostet ${euro(900)}, und zwar gleich. (Das Beispiel ist erfunden.)`,sagt:'So etwas kommt nie gelegen. Man kann sich aber darauf vorbereiten.'},
  schritte:[
    {laune:'denkt',sagt:'Dein eigener Zinssatz kann höher sein. Er steht im Kontovertrag.',
     html:`<h2>Zuerst teure Schulden weg</h2><p>Wer sein Konto ${wort('ueberziehen','überzieht')}, borgt sich Geld von der Bank, und das ist teuer. Hast du etwas Erspartes, nimm lieber das. So viel kosten ${euro(100)} in einem Jahr, beim Überziehen und bei einem neuen ${wort('konsumkredit','Konsumkredit')}:</p>
     <div class="stapel zwei">${stapel(Math.round(U.wert*2),euro(U.wert,2),'Konto überziehen')}${stapel(Math.round(K.wert*2),euro(K.wert,2),'neuer Konsumkredit')}</div>
     <p class="hinweis"><strong>Wird es zu viel?</strong> Die Schuldenberatung ist kostenlos und staatlich anerkannt: <a href="https://schuldenberatung.at" target="_blank" rel="noopener noreferrer">schuldenberatung.at</a></p><p class="klein">Durchschnitt im Oktober 2026: ${prozent(U.wert,2)} und ${prozent(K.wert,2)} im Jahr. Eine Münze sind rund 50 Cent. ${quelle(U)}</p>`},
    {laune:'staunt',sagt:'Klingt viel? Schon ein kleiner Polster hilft bei der nächsten Reparatur.',
     html:`<h2>Wie viel Notgroschen?</h2><p>Ein ${wort('notgroschen','Notgroschen')} ist Geld für Unerwartetes. Im besten Fall sind es rund drei bis sechs Monatsgehälter, ${wort('netto','netto')} gerechnet. Bei Lena mit ${euro(netto)} im Monat wären das ${euro(netto*N.von)} bis ${euro(netto*N.bis)}.</p>
     ${reihe(N.von,'drei Monatsgehälter',euro(netto*N.von),'gross')}${reihe(N.bis,'sechs Monatsgehälter',euro(netto*N.bis),'gross')}<p class="klein">Eine Münze ist ein Monatsgehalt von Lena. Lena ist erfunden. ${quelle(N)}</p>`},
    {laune:'froh',sagt:'Am leichtesten geht es gleich nach dem Gehalt, nicht erst am Monatsende.',
     html:`<h2>Wo er liegt und wie du anfängst</h2><p>Du sollst jederzeit drankommen, zum Beispiel auf einem eigenen Sparkonto. Fang klein an: ${euro(50)} im Monat sind nach einem Jahr ${euro(600)}. Mit einem ${wort('dauerauftrag','Dauerauftrag')} geht das von selbst.</p>${reihe(12,'zwölfmal '+euro(50),euro(600))}`}
  ],
  statistik:{laune:'staunt',sagt:'Deshalb kommen teure Schulden vor dem Sparen.',start:waehlbar([`Überziehen kostet bei ${prozent(U.wert,2)} genau ${euro(kostet,2)}.`,`Sparen bringt bei ${prozent(ZAHLEN.sparzins.wert)} nach der Steuer genau ${euro(bringt,2)}.`]),
    html:`<h2>${euro(1000)} ein Jahr lang überziehen kostet rund ${euro(kostet)}, sparen bringt rund ${euro(bringt)}.</h2><p class="stand" aria-live="polite"></p>${balken([['',[['überziehen kostet',kostet,euro(kostet,2),'zweite']]],['',[['sparen bringt',bringt,euro(bringt,2)]]]],kostet)}
    <p class="klein">Dein eigener Zinssatz kann viel höher sein. Er steht im Kontovertrag. Rechnung mit Durchschnittszinsen vom Oktober 2026. Quelle: Europäische Zentralbank, eigene Berechnung, Stand ${U.stand}</p>${tabelle(['1.000\u00a0€ für ein Jahr','Betrag'],[['überziehen kostet',euro(kostet,2)],['sparen bringt',euro(bringt,2)]])}`},
  ausprobieren:{name:'Notgroschen',kurz:'Wie viele Monate bis zum Ziel?',laune:'froh',sagt:'Stell dein Ziel ein und wie viel du im Monat schaffst.',start:ziel,
    html:`<h2 data-w="satz"></h2><p data-w="dauer"></p><div class="monate"></div>${regler('ziel','Mein Ziel',500,15000,100,6000)}${regler('monat','im Monat zur Seite',10,1000,10,200)}<p class="klein">Ohne Zinsen gerechnet. Deine Eingaben bleiben am Gerät.</p>`},
  quiz:[
    {f:'Dein Konto ist überzogen, und du hast etwas Erspartes. Was ist meist günstiger?',sagt:'Denk an die zwei Balken von vorhin.',a:[
      ['Das Konto überzogen lassen.',0,'Nicht ganz. Überziehen kostet meist viel mehr, als das Ersparte an Zinsen bringt.'],
      ['Mit dem Ersparten ausgleichen.',1,'Stimmt. So sparst du dir die Zinsen fürs Überziehen.'],
      ['Noch einen Kredit nehmen.',0,'Eher nicht. Auch der kostet Zinsen.']]},
    {f:'Wie groß soll ein Notgroschen im besten Fall sein?',sagt:'Es darf auch dauern, bis er so groß ist.',a:[
      ['Drei bis sechs Monatsgehälter.',1,'Stimmt. Und jeder kleinere Betrag ist schon ein guter Anfang.'],
      ['Ein Wocheneinkauf.',0,'Das ist ein Anfang. Für eine Autoreparatur reicht es aber meist nicht.'],
      ['So viel wie ein Haus.',0,'So viel braucht es nicht. Drei bis sechs Monatsgehälter sind im besten Fall genug.']]},
    {f:'Wo liegt der Notgroschen gut?',sagt:'Noch eine, dann falle ich.',a:[
      ['Für viele Jahre fix gebunden.',0,'Nicht ganz. Wenn das Auto steht, brauchst du das Geld gleich.'],
      ['Beim Geld für den Einkauf.',0,'Besser nicht. Dort gibst du ihn leicht aus Versehen aus.'],
      ['Getrennt vom Alltag, aber jederzeit da.',1,'Stimmt. Zum Beispiel auf einem eigenen Sparkonto.']]}
  ],
  merke:['Erst teure Schulden weg, dann Reserve aufbauen.','Klein anfangen reicht.']
};
}
