// Kapitel 8: Was ein ETF ist
{
const BRANCHEN={
 technik:['Technik','<rect x="8" y="10" width="32" height="22" rx="3" fill="#2f6fb5"/><rect x="12" y="14" width="24" height="14" fill="#cfe6f7"/><path d="M18 32h12l3 7H15Z" fill="#5b7488"/>'],
 essen:['Essen','<path d="M6 30c-3-12 6-18 18-18s21 6 18 18c0 4-2 6-5 6H11c-3 0-5-2-5-6Z" fill="#c98544"/><path d="M15 17l3 8M24 15v9M33 17l-3 8" stroke="#f3d6ae" stroke-width="3" stroke-linecap="round"/>'],
 medizin:['Medizin','<rect x="8" y="8" width="32" height="32" rx="7" fill="#fff"/><path d="M20 14h8v6h6v8h-6v6h-8v-6h-6v-8h6Z" fill="#d8402f"/>'],
 strom:['Strom','<path d="M27 4L10 27h11l-3 17 19-25H26Z" fill="#eeb62c" stroke="#a8740c" stroke-width="2" stroke-linejoin="round"/>'],
 bau:['Bau','<path d="M6 14h17v9H6ZM25 14h17v9H25ZM6 34h17v9H6ZM25 34h17v9H25ZM15 24h18v9H15Z" fill="#b5532f"/><path d="M6 24h7v9H6ZM35 24h7v9h-7Z" fill="#b5532f"/>'],
 bahn:['Verkehr','<rect x="10" y="6" width="28" height="30" rx="7" fill="#3f8a6b"/><rect x="14" y="12" width="20" height="10" rx="2" fill="#d9f0e6"/><circle cx="17" cy="29" r="2.6" fill="#fff"/><circle cx="31" cy="29" r="2.6" fill="#fff"/><path d="M15 37l-4 6M33 37l4 6" stroke="#5b7488" stroke-width="3" stroke-linecap="round"/>'],
 handel:['Handel','<path d="M9 17h30l-3 25H12Z" fill="#7d5ba6"/><path d="M17 21v-6a7 7 0 0 1 14 0v6" stroke="#4d3270" stroke-width="3" fill="none" stroke-linecap="round"/>'],
 bank:['Bank','<path d="M24 5l19 11H5Z" fill="#5b7488"/><path d="M9 19h6v17H9ZM21 19h6v17h-6ZM33 19h6v17h-6ZM6 38h36v5H6Z" fill="#5b7488"/>'],
 mode:['Kleidung','<path d="M17 7l-12 7 4 9 5-2v21h20V21l5 2 4-9-12-7a7 7 0 0 1-14 0Z" fill="#d77a9b"/>']};
const bild=b=>`<svg viewBox="0 0 48 48" aria-hidden="true">${BRANCHEN[b][1]}</svg>`,reiheVon=n=>`<ul class="korb fuenf">${n.map(b=>`<li><span>${bild(b)}</span>${BRANCHEN[b][0]}</li>`).join('')}</ul>`;
const KOERBE=[['technik','technik','essen','medizin','strom','bau','bahn','handel','bank','mode'],Array(10).fill('technik')],BLEIBT=[()=>10,b=>b==='technik'?4:9,()=>6];
const korbwahl=rechner(8,({korb:k,krise:n},setze,el)=>{
  const werte=KOERBE[k].map(BLEIBT[n]),summe=werte.reduce((a,b)=>a+b,0);
  el.querySelector('.korb').innerHTML=KOERBE[k].map((b,i)=>`<li><span class="${werte[i]<10?'kleiner':''}">${bild(b)}</span>${BRANCHEN[b][0]}<b>${euro(werte[i])}</b></li>`).join('');
  setze('summe',n?`Aus ${euro(100)} werden ${euro(summe)}`:`Im Korb sind ${euro(100)}`);
  setze('satz',[['Zehn Firmen aus neun Branchen. Jetzt lös eine Krise aus.','Zehn Firmen, alle aus der Technik. Jetzt lös eine Krise aus.'],['Nur zwei Firmen trifft es hart, die anderen fangen viel auf.','Es trifft jede Firma im Korb. Da fängt niemand etwas auf.'],['Es trifft alle. Da hilft auch der bunte Korb nicht.','Es trifft alle, hier ist kein Unterschied zum bunten Korb.']][n][k]);
});
const wahl=(name,text,werte)=>`<fieldset class="umschalt"><legend class="klein">${text}</legend>${werte.map((w,i)=>`<label><input type="radio" name="${name}" value="${i}"${i?'':' checked'}><span>${w}</span></label>`).join('')}</fieldset>`;

INHALT[8]={
  foto:{datei:'kap8-obstkoerbe',lage:'50% 48%',alt:'Viele Körbe mit verschiedenem Obst an einem Marktstand',von:'Eva Bronzini',link:'https://www.pexels.com/de-de/foto/orangenfrucht-auf-braunem-geflochtenem-korb-6148830/'},
  einstieg:{text:'Ist im Korb nur eine Sorte Obst und sie verdirbt, ist alles weg. Bei vielen Sorten bleibt etwas übrig.',sagt:'Mit Firmen ist es ganz ähnlich. Schau her!'},
  schritte:[
    {laune:'froh',sagt:'Viele Firmen auf einmal, auch mit kleinen Beträgen.',
     html:`<h2>Ein Korb mit vielen Firmen</h2><p>Ein ${wort('etf','ETF')} sammelt Geld von vielen Leuten und kauft damit ein ganzes Paket, zum Beispiel ${wort('aktie','Aktien')} von vielen Firmen. So etwas nennt man ${wort('fonds','Fonds')}. Dir gehört dann ein kleiner Teil vom ganzen Korb.</p>
     <svg class="bild" viewBox="0 0 330 140" role="img" aria-label="Viele Leute zahlen ein, der Korb kauft Anteile an vielen Firmen"><g stroke="var(--rand)" stroke-width="3" fill="var(--kupfer)"><circle cx="24" cy="26" r="15"/><circle cx="54" cy="50" r="15"/><circle cx="24" cy="76" r="15"/></g><path d="M118 44h94l-13 52h-68Z" fill="var(--akzent)"/><path d="M130 44a35 35 0 0 1 70 0" stroke="var(--akzent)" stroke-width="6" fill="none"/><text x="165" y="77" text-anchor="middle" fill="var(--auf)" font-size="20" font-weight="800">ETF</text><g fill="var(--linie)"><path d="M262 10h20v32h-20ZM290 22h20v20h-20ZM262 56h20v36h-20ZM290 68h20v24h-20Z"/></g><g stroke="var(--linie)" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M78 62h30M99 53l9 9-9 9M220 62h30M241 53l9 9-9 9"/></g><g class="bildtext" text-anchor="middle"><text x="48" y="126">viele Leute</text><text x="165" y="126">ein Korb</text><text x="274" y="126">viele Firmen</text></g></svg>
     <p class="klein">${quelle(ZAHLEN.etf)}</p>`},
    {laune:'denkt',sagt:'Einfach nachmachen, was auf der Liste steht. Mehr ist es nicht.',
     html:`<h2>Der Korb macht eine Liste nach</h2><p>Welche Firmen hineinkommen, steht auf einer fertigen Liste, dem ${wort('index','Index')}. Der ETF macht sie nach. Deshalb sind seine Kosten meistens niedrig.</p>
     <div class="paar wege">${[['Index','die Liste','var(--akzent)'],['ETF','macht sie nach','var(--linie)']].map(([n,t,f])=>`<div><svg viewBox="0 0 60 70" aria-hidden="true"><rect x="6" y="3" width="48" height="64" rx="6" fill="#fff" stroke="${f}" stroke-width="3"/><g fill="var(--kupfer)" stroke="var(--rand)"><circle cx="17" cy="19" r="5"/><circle cx="17" cy="35" r="5"/><circle cx="17" cy="51" r="5"/></g><path d="M28 19h18M28 35h18M28 51h18" stroke="${f}" stroke-width="4" stroke-linecap="round"/></svg><b>${n}</b>${t}</div>`).join('')}</div>
     <p>Manche ETFs zahlen dir Gewinne der Firmen aus, das heißt ${wort('ausschuettend','ausschüttend')}. Andere legen sie gleich wieder an, das heißt ${wort('thesaurierend','thesaurierend')}.</p><p class="klein">${quelle(ZAHLEN.etf)}</p>`},
    {laune:'staunt',sagt:'Auf dem Korb steht beide Male ETF. Schau immer, was drin ist.',
     html:`<h2>Bunter Korb oder Wette auf ein Thema?</h2><p>Manche ETFs sind ${wort('gestreut','breit gestreut')}: viele Länder, viele Branchen.</p>${reiheVon(['essen','medizin','technik','bahn','handel'])}<p>Andere setzen nur auf ein Thema. Geht es dort schlecht, geht es dem ganzen Korb schlecht.</p>${reiheVon(Array(5).fill('technik'))}`}
  ],
  statistik:{laune:'staunt',sagt:'Eine Pleite tut weh, aber sie nimmt nicht alles mit.',start:waehlbar([`Alles in dieser einen Firma: Aus ${euro(100)} werden ${euro(0)}.`,`Zehn Firmen zu je ${euro(10)}, eine geht pleite, die anderen neun steigen im Schnitt auf ${euro(12)}: Aus ${euro(100)} werden ${euro(9*12)}.`],1),
    html:`<h2>Geht eine Firma pleite, trifft es den Korb viel weniger.</h2><p class="stand" aria-live="polite"></p>${balken([['',[['nur diese Firma',0,euro(0),'zweite']]],['',[['Korb mit zehn Firmen',9*12,euro(9*12)]]]],9*12)}
    <p class="klein">Erfundenes Beispiel, gestartet mit ${euro(100)}. Der Korb kann auch weniger wert werden.</p>${tabelle([`aus ${euro(100)}`,'danach'],[['nur diese Firma',euro(0)],['Korb mit zehn Firmen',euro(9*12)]])}`},
  ausprobieren:{name:'Korb füllen',kurz:'Was passiert in einer Krise mit deinem Korb?',laune:'froh',sagt:'Füll den Korb und lös beide Krisen aus. Vergleich dann.',start:korbwahl,
    html:`<h2 data-w="summe"></h2><p data-w="satz"></p>${wahl('korb','Womit füllst du den Korb?',['bunt gemischt','nur Technik'])}${wahl('krise','Was passiert?',['noch nichts','Technik-Krise','weltweite Krise'])}<ul class="korb"></ul>
    <p class="klein">Deine Eingaben bleiben am Gerät. Erfundenes Beispiel mit zehn Firmen zu je ${euro(10)}. Technik-Krise: Technik ${prozent(-60)}, alle anderen ${prozent(-10)}. Weltweite Krise: alle ${prozent(-40)}. Echte breite ETFs enthalten viel mehr als zehn Firmen und schwanken trotzdem stark.</p>`},
  quiz:[
    {f:'Was ist ein ETF?',sagt:'Drei Fragen. Denk an den Korb.',a:[
      ['Eine einzelne Firma.',0,'Nein. In einem ETF stecken meist viele Firmen auf einmal.'],
      ['Ein sicheres Sparkonto.',0,'Nein. Ein ETF schwankt, und man kann damit Geld verlieren.'],
      ['Ein Korb, der eine Liste nachmacht.',1,'Stimmt. Die Liste heißt Index.']]},
    {f:'Wann hilft ein bunter Korb?',sagt:'Du hast beide Krisen ausprobiert.',a:[
      ['Wenn es nur eine Branche trifft.',1,'Stimmt. Dann fangen die anderen Firmen viel auf.'],
      ['Wenn alle Firmen auf einmal fallen.',0,'Leider nicht. Dann fällt auch der bunte Korb.'],
      ['Immer, er kann nie fallen.',0,'Doch, er kann. Streuen hilft nur, wenn nicht alle gleichzeitig fallen.']]},
    {f:'Auf einem Korb steht „ETF“. Ist er dann breit gestreut?',sagt:'Noch eine, dann falle ich.',a:[
      ['Ja, immer.',0,'Nicht immer. Manche setzen nur auf ein einziges Thema.'],
      ['Nicht unbedingt, ich muss hineinschauen.',1,'Stimmt. Manche ETFs setzen nur auf ein Thema oder ein Land.'],
      ['Nein, nie.',0,'Doch, viele schon. Es kommt auf den Inhalt an.']]}
  ],
  merke:['Ein breiter ETF verteilt dein Geld auf viele Firmen und schwankt trotzdem stark.','Er ist nur für Geld, das man lange nicht braucht.']
};
}
