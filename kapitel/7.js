// Kapitel 7: Risiko und Zeit
{
const A=ZAHLEN.absturz,C=ZAHLEN.corona,L=ZAHLEN.lang,S=ZAHLEN.sparzeiten,J=S.jahre,plus=n=>(n>0?'+':'')+prozent(n,1);
const ende=(art,i)=>sparen(100,J[i],S[art][i]).mit;
// Von −50 bis +60 Prozent, je Zeile der schlechteste und der beste Zeitraum
const X=v=>12+(v+50)*2.8,zeile=(i,y)=>{const u=S.schlecht[i],o=S.gut[i];return `<text x="12" y="${y}">${einzahl(J[i],'Jahr','Jahre')}</text><rect x="${X(u)}" y="${y+10}" width="${X(o)-X(u)}" height="16" rx="8" fill="var(--kupfer)"/><text x="318" y="${y}" text-anchor="end">${plus(u)} bis ${plus(o)}</text>`;};
const wielange=rechner(7,({zeit:i,teuerung:t},setze,el)=>{
  const j=J[i],ein=1200*j,w=['schlecht','mittel','gut'].map(a=>ende(a,i)),k=kaufkraft(w[0],j,t),wann=einzahl(j,'Jahr','Jahren');
  setze('zeit',einzahl(j,'Jahr','Jahre'));setze('wann',`Nach ${wann}`);setze('ein',euro(ein));
  setze('schlecht',`Im schlechtesten Zeitraum waren es ${euro(w[0])}, also ${w[0]<ein?'weniger':'mehr'} als eingezahlt.`);
  setze('kauf',`${w[0]<ein?'Und kaufen':'Kaufen'} kannst du damit nur so viel wie heute mit ${euro(k)}.`);
  el.querySelector('.stapel').innerHTML=w.map((x,n)=>stapel(Math.max(1,Math.round(x/w[2]*18)),euro(x),['schlechtester','Durchschnitt','bester'][n]+`<br>${plus(S[['schlecht','mittel','gut'][n]][i])}`)).join('');
});

INHALT[7]={
  foto:{datei:'kap7-bergweg',lage:'50% 52%',alt:'Ein Bergweg, der hinauf und hinunter führt, mit einem kleinen Menschen in der Ferne',von:'Victor de Dompablo',link:'https://www.pexels.com/de-de/foto/malerischer-bergweg-in-innsbruck-osterreich-29721900/'},
  einstieg:{text:'<strong>Teure Schulden und Notgroschen kommen zuerst.</strong> <a href="#5/1">Zu Kapitel 5</a></p><p>Weil es früher über lange Zeit im Schnitt mehr geworden ist als am Konto. Versprochen ist das nicht.',sagt:'Wie am Berg: Es geht hinauf, aber auch hinunter.'},
  schritte:[
    {laune:'froh',sagt:'Ein Stück von einer Firma. Klein, aber deins.',
     html:`<h2>Eine Aktie ist ein kleiner Teil einer Firma</h2><p>Wer eine ${wort('aktie','Aktie')} kauft, dem gehört ein winziges Stück davon. Läuft es für die Firma gut, wird das Stück oft mehr wert. Läuft es schlecht, wird es weniger wert, im schlimmsten Fall gar nichts mehr.</p>
     <svg class="bild" viewBox="0 0 330 140" role="img" aria-label="Links eine Firma als Kreis, aus dem ein kleines Stück herausgezogen ist. Rechts ein Preis, der hinauf und hinunter geht."><path d="M70 58V8a50 50 0 1 0 47 33Z" fill="var(--akzent)"/><path d="M78 50V2a49 49 0 0 1 45 32Z" fill="var(--kupfer)" stroke="var(--rand)" stroke-width="2.5" stroke-linejoin="round"/><path d="M186 82l24-30 20 18 24-44 22 52 20-22 22-28" stroke="var(--linie)" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><g class="bildtext" text-anchor="middle"><text x="76" y="133">dein Stück</text><text x="252" y="133">der Preis</text></g></svg>
     <p>Der Preis heißt ${wort('kurs','Kurs')}. Er ändert sich ständig, weil an der ${wort('boerse','Börse')} laufend gekauft und verkauft wird.</p>`},
    {laune:'staunt',sagt:'Das ist wirklich passiert. Wer da verkaufen musste, hat viel verloren.',
     html:`<h2>Ein echter Absturz</h2><p>Ab September 2000 kamen zwei Krisen hintereinander. Aktien aus vielen Ländern verloren zusammen knapp ${prozent(A.verlust)}. Aus ${euro(100)} wurden zwischendurch gut ${euro(100-A.verlust)}.</p>
     <div class="paar eng">${muenze(euro(100),104,'September 2000')}${muenze(euro(100-A.verlust),66,'am Tiefpunkt')}${muenze(euro(100),104,'November 2013')}</div>
     <p>Erst nach 13 Jahren war der alte Stand wieder da.</p><p class="klein">Teuerung nicht eingerechnet. ${quelle(A)}</p>`},
    {laune:'denkt',sagt:'Über lange Zeit lagen die Ergebnisse früher näher beisammen. Eine Garantie ist das nicht.',
     html:`<h2>Zeit hilft, verspricht aber nichts</h2><p>So viel brachte monatliches Sparen in Aktien weltweit früher pro Jahr, vom schlechtesten bis zum besten Zeitraum:</p>
     <svg class="bild" viewBox="0 0 330 156" role="img" aria-label="${[0,2,6].map(i=>`${einzahl(J[i],'Jahr','Jahre')}: ${plus(S.schlecht[i])} bis ${plus(S.gut[i])}`).join('. ')}"><g class="bildtext">${zeile(0,16)}${zeile(2,70)}${zeile(6,124)}</g>${[22,76,130].map(y=>`<path d="M${X(0)} ${y}v24" stroke="var(--tinte)" stroke-width="3" stroke-linecap="round"/>`).join('')}</svg>
     <p class="klein">Der senkrechte Strich ist null. Vor Kosten und Steuer, 1975 bis 2025. Für 30 Jahre gibt es nur 21 Zeiträume, und sie überschneiden sich. Quelle: Deutsches Aktieninstitut, Stand ${S.stand}</p>
     <details><summary>Und über noch längere Zeit?</summary><p>Seit 1900 brachten Aktien weltweit im Schnitt ${prozent(L.seit1900)} im Jahr mehr als die Teuerung, seit 2000 waren es ${prozent(L.seit2000)}. ${quelle(L)}</p></details>`}
  ],
  statistik:{laune:'staunt',sagt:'Vorher weiß niemand, welcher Fall kommt.',start:waehlbar([`Ab September 2000 dauerte es ${zahl(A.jahre,1)} Jahre. Dazwischen lag der Verlust bei knapp ${prozent(A.verlust)}.`,'Nach dem Corona-Absturz 2020 dauerte es rund ein Dreivierteljahr.']),
    html:`<h2>Einmal hat die Erholung über 13 Jahre gedauert, ein anderes Mal nicht einmal ein Jahr.</h2><p class="stand" aria-live="polite"></p>${balken([['',[['ab September 2000',A.jahre,`${zahl(A.jahre,1)} Jahre`,'zweite']]],['',[['ab 2020 (Corona)',C.jahre,'rund ein ¾ Jahr']]]],A.jahre)}
    <p>Früher ging es wieder hinauf. Es kann auch anders kommen.</p><p class="klein">Aktien aus vielen Ländern. Teuerung nicht eingerechnet. ${quelle(A)}</p>${tabelle(['Absturz','bis zum alten Stand'],[['ab September 2000',`${zahl(A.jahre,1)} Jahre`],['ab 2020 (Corona)','rund ein ¾ Jahr']])}`},
  ausprobieren:{name:'Wie lange?',kurz:`Was wurde früher aus ${euro(100)} im Monat?`,laune:'froh',sagt:'Schieb von 1 bis 30 Jahre. Schau dabei auf den linken Stapel.',start:wielange,
    html:`<h2 data-w="wann"></h2><p>Eingezahlt: <strong data-w="ein"></strong>, das sind ${euro(100)} im Monat. <strong data-w="schlecht"></strong> <span data-w="kauf"></span></p><div class="stapel"></div>${regler('zeit','Wie lange?',0,J.length-1,1,2)}${teuerungswahl}
    <p><strong>So war es früher, vor Kosten und Steuer. Das ist keine Vorhersage.</strong></p><p class="klein">Deine Eingaben bleiben am Gerät. Aktien weltweit, 1975 bis 2025. Prozent im Jahr, die Euro-Beträge sind selbst gerechnet. ${teuerungstext} Quelle: Deutsches Aktieninstitut, Stand ${S.stand}</p>
    ${tabelle(['Jahre','schlecht','Schnitt','gut'],J.map((j,i)=>[j,...['schlecht','mittel','gut'].map(a=>euro(ende(a,i)))]))}`},
  quiz:[
    {f:'Was ist eine Aktie?',sagt:'Drei kurze Fragen, wie immer ohne Noten.',a:[
      ['Ein Sparbuch mit mehr Zinsen.',0,'Nein. Beim Sparbuch schwankt der Betrag nicht, bei einer Aktie schon.'],
      ['Ein kleiner Anteil an einer Firma.',1,'Stimmt. Sein Preis geht mit der Zeit hinauf und hinunter.'],
      ['Ein Kredit für mich.',0,'Nein. Mit einer Aktie gehört dir ein kleines Stück einer Firma.']]},
    {f:'Du brauchst das Geld in einem Jahr. Was ist bei Aktien das Problem?',sagt:'Denk an den Regler bei 1 Jahr.',a:[
      ['Es kann gerade dann viel weniger wert sein.',1,`Stimmt. Im schlechtesten Jahr lag das Ergebnis bei ${prozent(S.schlecht[0],1)}.`],
      ['Es gibt keines.',0,'Doch. In einem Jahr kann es stark hinuntergehen, und dann fehlt die Zeit zum Warten.'],
      ['Man darf nicht verkaufen.',0,'Verkaufen geht meist schon, aber vielleicht mit Verlust.']]},
    {f:'Was macht mehr Zeit mit dem Risiko?',sagt:'Noch eine, dann falle ich.',a:[
      ['Es verschwindet ganz.',0,'Leider nicht. Früher wurde es kleiner, versprechen kann das aber niemand.'],
      ['Gar nichts.',0,'Nicht ganz. Früher lagen die Ergebnisse über lange Zeit viel näher beisammen.'],
      ['Früher wurde es kleiner, weg war es nie.',1,'Stimmt. Und wie es weitergeht, weiß niemand.']]}
  ],
  merke:['Mehr Zeit hat das Risiko früher kleiner gemacht.','Verschwunden ist es nie.']
};
}
