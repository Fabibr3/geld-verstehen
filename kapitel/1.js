// Kapitel 1: Wohin geht dein Geld?
{
const L={ein:1100,fix:350,leben:550},rest=L.ein-L.fix-L.leben,A=ZAHLEN.ausgaben,andere=100-A.anteile.reduce((s,a)=>s+a[1],0),teile=[...A.anteile,['Alles andere',andere]];
const plan=rechner(1,({ein,fix,leben},setze,el)=>{
  const uebrig=ein-fix-leben,max=Math.max(ein,fix,leben,1);
  setze('satz',!ein?'Trag ein, was im Monat hereinkommt.':uebrig>0?`${euro(uebrig)} bleiben übrig.`:uebrig<0?`${euro(-uebrig)} fehlen.`:'Es geht sich genau aus.');
  setze('rat',!ein?'Nimm den Betrag, der wirklich am Konto ankommt.':uebrig>0?`Das sind ${euro(uebrig*12)} im Jahr.`:'Schau zuerst, ob es bei den fixen Kosten etwas gibt, das du nicht mehr brauchst.');
  el.querySelector('.anteile').innerHTML=[['fixe Kosten',fix,'zweite'],['zum Leben',leben,''],['bleibt übrig',Math.max(0,uebrig),'gut']].map(([t,w,k])=>`<div><span><span>${t}</span><b>${euro(w)}</b></span><i class="${k}" style="width:${w/max*100}%"></i></div>`).join('');
});
const feld=(name,text,wert)=>`<label class="feld"><span>${text}</span><span><input name="${name}" inputmode="decimal" autocomplete="off" maxlength="12" value="${zahl(wert)}"> €</span></label>`;

INHALT[1]={
  foto:{datei:'kap1-rechnungen',lage:'60% 30%',alt:'Eine Frau sitzt mit einer Rechnung am Schreibtisch vor dem Laptop',von:'kaboompics',link:'https://www.pexels.com/de-de/foto/frau-computer-zuhause-finanzen-5900076/'},
  einstieg:{text:'Der Monat hat noch zehn Tage, und am Konto ist fast nichts mehr.',sagt:'Keine Sorge, wir schauen gemeinsam nach.'},
  schritte:[
    {laune:'froh',sagt:'Am Kontoauszug siehst du, was bei dir wirklich ankommt.',
     html:`<h2>Was hereinkommt</h2><p>Lena ist 19 und Lehrling. Jeden Monat kommen ${euro(L.ein)} auf ihr Konto. Das sind ihre Einnahmen. Gemeint ist der Betrag, der wirklich ankommt, also ${wort('netto','netto')}.</p><div class="paar">${muenze(euro(L.ein),160,'im Monat')}</div><p class="klein">Lena und ihre Zahlen sind erfunden.</p>`},
    {laune:'denkt',sagt:'Fixe Kosten vergisst man leicht, weil sie von selbst abgebucht werden.',
     html:`<h2>Was jeden Monat fix weggeht</h2><p>Wohnen, Handy, Öffis, Versicherung: Das kommt jeden Monat wieder. Man nennt es ${wort('fix','fixe Kosten')}. Bei Lena sind es ${euro(L.fix)}.</p>${reihe(L.fix/50,'fixe Kosten',euro(L.fix),'zweite')}${reihe((L.ein-L.fix)/50,'bleibt noch',euro(L.ein-L.fix))}<p class="klein">Eine Münze sind ${euro(50)}.</p>`},
    {laune:'froh',sagt:'Mit diesem Rest kannst du etwas anfangen. Dazu kommen wir noch.',
     html:`<h2>Was zum Leben da ist und was übrig bleibt</h2><p>Vom Rest zahlt Lena Essen, Gewand und Fortgehen. Das sind ${euro(L.leben)}. Am Ende vom Monat bleiben ihr ${euro(rest)}.</p>${reihe(L.fix/50,'fixe Kosten',euro(L.fix),'zweite')}${reihe(L.leben/50,'zum Leben',euro(L.leben))}${reihe(rest/50,'bleibt übrig',euro(rest),'gut')}<p class="klein">Eine Münze sind ${euro(50)}.</p>`}
  ],
  statistik:{laune:'staunt',sagt:'Das ist ein Durchschnitt über alle Haushalte. Bei dir kann es ganz anders sein.',start:waehlbar(teile.map(([t,w])=>`${t}: genau ${euro(w,2)} von ${euro(100)}`)),
    html:`<h2>Von ${euro(100)} gehen rund ${euro(A.anteile[0][1])} für Wohnen und Energie weg.</h2><p class="stand" aria-live="polite"></p>${balken(teile.map(([t,w])=>['',[[t,w,euro(w)]]]),40)}
    <p class="klein">Haushalte in Österreich 2024/25, im Schnitt rund ${euro(A.wert)} im Monat. Mitgezählt sind auch große Anschaffungen wie ein Auto und bei Eigentum eine gedachte Miete. Getränke ohne Alkohol zählen zum Essen, Sport und Kultur zur Freizeit. ${quelle(A)}</p>${tabelle(['Wofür','von '+euro(100)],teile.map(([t,w])=>[t,euro(w,2)]))}`},
  ausprobieren:{name:'Haushaltsplan',kurz:'Was bleibt im Monat übrig?',laune:'froh',sagt:'Ändere ruhig etwas. Kaputt machen kannst du nichts.',start:plan,
    html:`<h2 data-w="satz" aria-live="polite"></h2><p data-w="rat"></p><div class="felder">${feld('ein','kommt herein',L.ein)}${feld('fix','fixe Kosten',L.fix)}${feld('leben','zum Leben',L.leben)}</div><div class="anteile"></div>
    <p class="klein">Vorausgefüllt mit Lena (erfunden). Eigene Zahlen sind freiwillig und bleiben am Gerät.</p><button class="leise" type="button" data-zurueck>Wieder Lenas Zahlen</button>`},
  quiz:[
    {f:'Was sind fixe Kosten?',sagt:'Drei kurze Fragen. Falsch macht nichts, wir schauen es uns einfach an.',a:[
      ['Was ich mir spontan kaufe.',0,'Nicht ganz. Spontane Einkäufe gehören zum Leben. Fix ist, was jeden Monat wiederkommt.'],
      ['Was am Monatsende übrig bleibt.',0,'Nicht ganz. Das ist dein Rest. Fix ist, was jeden Monat wiederkommt.'],
      ['Was jeden Monat wiederkommt, zum Beispiel die Miete.',1,'Stimmt. Damit kannst du jeden Monat rechnen.']]},
    {f:`${euro(L.ein)} kommen herein, ${euro(L.fix)} sind fix, ${euro(L.leben)} gehen fürs Leben drauf. Was bleibt?`,sagt:'Zieh eines nach dem anderen ab.',a:[
      [euro(L.ein-L.fix),0,'Fast. Da fehlt noch, was Lena zum Leben braucht.'],
      [euro(rest),1,`Stimmt. ${zahl(L.ein)} weniger ${zahl(L.fix)} weniger ${zahl(L.leben)} sind ${zahl(rest)}.`],
      [euro(L.leben),0,'Nicht ganz. Das ist der Betrag fürs Leben. Gefragt ist, was danach noch da ist.']]},
    {f:'Was hilft, wenn das Konto am 20. leer ist?',sagt:'Noch eine, dann falle ich.',a:[
      ['Aufschreiben, wohin das Geld geht.',1,'Stimmt. Dann siehst du, wo du etwas ändern kannst.'],
      ['Das Konto überziehen.',0,'Das kostet Zinsen, und im nächsten Monat fehlt das Geld wieder. Mehr dazu in Kapitel 5.'],
      ['Nicht mehr hinschauen.',0,'Das ist verständlich, hilft aber nicht. Einmal hinschauen macht es leichter.']]}
  ],
  merke:['Wer weiß, wohin sein Geld geht, kann etwas ändern.',`Schreib zum Anfang einen Monat lang mit. Das nennt man ${wort('haushaltsbuch','Haushaltsbuch')}.`]
};
}
