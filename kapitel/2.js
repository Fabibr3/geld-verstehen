// Kapitel 2: Geld vom Finanzamt zurück
{
const S=ZAHLEN.ausgleiche,P=ZAHLEN.pflicht,rund=[S.zurueck,S.nachzahlung,S.nichts].map(Math.round),art=['','zweite','leer'];
const punkte=`<div class="hundert" aria-hidden="true">${Array.from({length:100},(_,i)=>{const g=i<rund[0]?0:i<rund[0]+rund[1]?1:2;return `<i data-i="${g}" class="${art[g]}"></i>`;}).join('')}</div>`;
// Wird beim Öffnen mit dem heutigen Datum gerechnet
function jahre(el){
  const h=new Date(),J=steuerjahre(h),bald=J[0].tage<=92;
  $('[data-w=heute]',el).textContent=h.toLocaleDateString('de-AT',{day:'numeric',month:'long',year:'numeric'});
  $('.jahre',el).innerHTML=J.map((j,i)=>`<button data-i="${i}" aria-pressed="false">${j.jahr}</button>`).join('');
  $('[data-w=naechstes]',el).textContent=`Das Jahr ${h.getFullYear()} kommt am 1. Jänner ${h.getFullYear()+1} dazu.`;
  waehlbar(J.map((j,i)=>`${j.jahr} geht noch bis 31. Dezember ${j.bis}. ${i||!bald?'':j.tage===1?'Das ist heute!':`Das sind nur noch ${zahl(j.tage)} Tage, heute mitgezählt.`}`))(el);
}

INHALT[2]={
  foto:{datei:'kap2-papiere',lage:'50% 60%',alt:'Hände mit Bleistift, Taschenrechner und Papieren am Schreibtisch',von:'kaboompics',link:'https://www.pexels.com/de-de/foto/bleistift-festhalten-halten-taschenrechner-7680742/'},
  einstieg:{text:'Von deinem Gehalt geht jeden Monat Steuer weg. Manchmal war das zu viel.',sagt:'Oft muss man selbst danach fragen. Ich zeig dir, wie das geht.'},
  schritte:[
    {laune:'denkt',sagt:'Du brauchst dafür keine Vorkenntnisse. Das Finanzamt rechnet.',
     html:`<h2>Was der Steuerausgleich ist</h2><p>Jeden Monat zieht deine Firma ${wort('lohnsteuer','Lohnsteuer')} vom Gehalt ab. Beim ${wort('ausgleich','Steuerausgleich')} rechnet das Finanzamt für das ganze Jahr nach. Hast du zu viel gezahlt, bekommst du etwas zurück.</p>${reihe(12,'zwölf Monate','Steuer gezahlt','zweite')}<div class="paar">${muenze('zu viel?',120,'Das kommt zurück.')}</div>`},
    {laune:'froh',sagt:'Auch Lehrlinge und Leute mit Ferienjob können ihn machen.',
     html:`<h2>Wer ihn machen kann</h2><p>Alle, die angestellt sind oder waren. Auch wer so wenig verdient, dass gar keine Lohnsteuer anfällt, kann Geld bekommen: für 2025 bis zu ${euro(ZAHLEN.kleinesEinkommen.wert)}, in manchen Fällen mehr.</p>
     <ol class="zeit"><li><b>bis 30. Juni</b> selbst einreichen, zum Beispiel für das Jahr davor</li><li><b>ab Juli</b> kommt der Ausgleich bei manchen automatisch, wenn sie nichts eingereicht haben</li><li><b>fünf Jahre lang</b> kannst du trotzdem noch selbst einreichen, zum Beispiel mit ${wort('werbungskosten','Werbungskosten')}</li></ol>`},
    {laune:'denkt',sagt:'Kommt ein Brief vom Finanzamt, schau gleich auf das Datum.',
     html:`<h2>Wie es geht und wann man nachzahlt</h2><div class="paar wege"><div><svg viewBox="0 0 60 70" aria-hidden="true"><rect x="13" y="3" width="34" height="64" rx="7" fill="var(--akzent)"/><rect x="17" y="10" width="26" height="45" rx="2" fill="var(--hell)"/><path d="M23 32l6 6 10-13" stroke="var(--rand)" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><b>am Handy oder PC</b>über ${wort('finanzonline','FinanzOnline')}</div><div><svg viewBox="0 0 60 70" aria-hidden="true"><path d="M8 4h32l12 12v50H8Z" fill="#fff" stroke="var(--rand)" stroke-width="2"/><path d="M16 26h28M16 36h28M16 46h18" stroke="var(--rand)" stroke-width="3" stroke-linecap="round"/></svg><b>auf Papier</b>mit dem Formular L\u00a01</div></div>
     <p>Manchmal kommt heraus, dass du nachzahlen sollst. War dein Antrag freiwillig, kannst du ihn zurückziehen: mit einer Beschwerde, innerhalb eines Monats, nachdem der ${wort('bescheid','Bescheid')} da ist.</p>
     <details><summary>Genauer: Anmeldung, Pflicht und Fristen</summary><p>Für FinanzOnline brauchst du die ${wort('idaustria','ID Austria')} oder eine Anmeldung in zwei Schritten.</p><p>Manche müssen einreichen, zum Beispiel wer zwei Jobs gleichzeitig hatte. Das gilt ab einem ${wort('einkommen','steuerpflichtigen Einkommen')} von mehr als ${euro(P[2025])} im Jahr 2025 oder ${euro(P[2026])} im Jahr 2026. Darunter nur, wenn das Finanzamt dich auffordert. Einen Pflicht-Antrag kann man nicht zurückziehen.</p><p>Die Beschwerde stoppt die Zahlungsfrist nicht. Willst du mit dem Zahlen warten, bis entschieden ist, brauchst du zusätzlich einen ${wort('aussetzung','Aussetzungsantrag')}. Auskunft geben das Finanzamt und die Arbeiterkammer.</p></details>`}
  ],
  statistik:{laune:'staunt',sagt:'Das gilt für alle, die einen Ausgleich hatten. Bei dir kann es anders sein.',
    start:waehlbar([`${prozent(S.zurueck)} bekamen Geld zurück, im Schnitt ${euro(S.euroZurueck)}.`,`${prozent(S.nachzahlung)} mussten nachzahlen, im Schnitt ${euro(S.euroNach)}.`,`Bei ${prozent(S.nichts,1)} kam weder das eine noch das andere heraus.`]),
    html:`<h2>Von 100 Ausgleichen brachten ${rund[0]} Geld zurück.</h2><p class="stand" aria-live="polite"></p>${punkte}<div class="legende">${['Geld zurück','Nachzahlung','weder noch'].map((t,i)=>`<button data-i="${i}" aria-pressed="false"><i class="${art[i]}"></i>${rund[i]} ${t}</button>`).join('')}</div>
    <p class="klein">Für das Jahr 2023, rund 5 Millionen Ausgleiche, noch nicht ganz vollständig. ${prozent(S.automatisch)} davon liefen automatisch. ${quelle(S)}</p>${tabelle(['Ergebnis','Anteil','im Schnitt'],[['Geld zurück',prozent(S.zurueck),euro(S.euroZurueck)],['Nachzahlung',prozent(S.nachzahlung),euro(S.euroNach)],['weder noch',prozent(S.nichts,1),euro(0)]])}`},
  ausprobieren:{name:'Welche Jahre gehen noch?',kurz:'Für diese Jahre kannst du noch einreichen.',laune:'froh',sagt:'Tipp auf ein Jahr. Ich sag dir, wie lange du noch Zeit hast.',start:jahre,
    html:`<h2>Diese Jahre gehen noch</h2><p>Heute ist der <span data-w="heute"></span>.</p><div class="jahre"></div><p class="stand" aria-live="polite"></p><p data-w="naechstes"></p><p class="klein">Gerechnet mit dem Datum auf deinem Gerät. ${quelle(ZAHLEN.frist)}</p>`},
  quiz:[
    {f:'Was macht das Finanzamt beim Steuerausgleich?',sagt:'Drei kurze Fragen, ganz ohne Formular.',a:[
      ['Es rechnet das ganze Jahr nach.',1,'Stimmt. Hast du zu viel gezahlt, bekommst du etwas zurück.'],
      ['Es schenkt allen gleich viel Geld.',0,'Nicht ganz. Es rechnet bei jedem einzeln nach.'],
      ['Es kürzt dein Gehalt.',0,'Nein. Dein Gehalt bleibt gleich. Es geht nur um Steuer, die du schon gezahlt hast.']]},
    {f:'Wie lange kannst du ihn nachholen?',sagt:'Denk an die Jahre zum Antippen.',a:[
      ['Nur im selben Jahr.',0,'Nicht ganz. Du hast viel länger Zeit, nämlich fünf Jahre.'],
      ['Fünf Jahre lang.',1,'Stimmt. Deshalb zahlt sich ein Blick auf alte Jahre aus.'],
      ['Ohne Ende.',0,'Leider nicht. Nach fünf Jahren ist es vorbei.']]},
    {f:'Dein freiwilliger Antrag bringt eine Nachzahlung. Was kannst du tun?',sagt:'Noch eine, dann falle ich.',a:[
      ['Den Brief weglegen und warten.',0,'Lieber nicht. Du hast nur einen Monat Zeit.'],
      ['Gar nichts, ich muss zahlen.',0,'Doch. War der Antrag freiwillig, kannst du ihn innerhalb eines Monats zurückziehen.'],
      ['Ihn innerhalb eines Monats zurückziehen.',1,'Stimmt. Das geht mit einer Beschwerde, aber nur bei einem freiwilligen Antrag.']]}
  ],
  merke:['Fünf Jahre rückwirkend geht es. Nachschauen kostet nichts.','Ob etwas herauskommt, ist bei jedem anders.']
};
}
