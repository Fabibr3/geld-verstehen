// Kapitel 3: Warum Geld weniger wert wird
{
const P=ZAHLEN.preise,letzter=P.werte.length-1,bis=P.ab+letzter,heute=P.werte[letzter],rest=kaufkraft(10000,1,heute-100);
const DINGE=[
 ['Brot','<path d="M6 30c-3-12 6-18 18-18s21 6 18 18c0 4-2 6-5 6H11c-3 0-5-2-5-6Z" fill="#c98544"/><path d="M15 17l3 8M24 15v9M33 17l-3 8" stroke="#f3d6ae" stroke-width="3" stroke-linecap="round"/>'],
 ['Milch','<path d="M14 18l5-9h10l5 9v23H14Z" fill="#fff"/><path d="M14 18l5-9h10l5 9Z" fill="#7fb2dc"/><path d="M14 27h20v8H14Z" fill="#2f6fb5"/>'],
 ['Eier','<ellipse cx="17" cy="28" rx="10" ry="13" fill="#e9bd8e"/><ellipse cx="32" cy="30" rx="9" ry="12" fill="#f7e3c8"/>'],
 ['Butter','<path d="M6 21l8-7h28l-8 7Z" fill="#fff0a8"/><path d="M6 21h28v15H6Z" fill="#f4d04e"/><path d="M34 21l8-7v15l-8 7Z" fill="#d9ae2b"/>'],
 ['Äpfel','<path d="M24 15c-5-4-16-2-16 11 0 10 8 17 16 13 8 4 16-3 16-13 0-13-11-15-16-11Z" fill="#58a63f"/><path d="M24 15c0-4 2-7 5-9" stroke="#6b4524" stroke-width="3" stroke-linecap="round" fill="none"/>'],
 ['Käse','<path d="M5 29L32 10c6 2 11 9 11 19Z" fill="#ffd964"/><path d="M5 29h38v10H5Z" fill="#eeb62c"/><circle cx="17" cy="34" r="2.6" fill="#c98b12"/><circle cx="31" cy="24" r="3" fill="#eeb62c"/>'],
 ['Nudeln','<path d="M12 8h24v33H12Z" fill="#2f6fb5"/><path d="M17 16h14v16H17Z" fill="#fff"/><path d="M20 19c4 2 0 4 4 5s0 4 4 5" stroke="#e0a02c" stroke-width="3" fill="none" stroke-linecap="round"/>'],
 ['Kaffee','<path d="M13 13h22l2 28H11Z" fill="#6b4028"/><path d="M13 13h22l-2-5H15Z" fill="#8a5a3c"/><ellipse cx="24" cy="27" rx="6" ry="8" fill="#d9a877"/><path d="M26 20c-4 5 0 9-4 14" stroke="#6b4028" stroke-width="2" fill="none"/>'],
 ['Paradeiser','<circle cx="24" cy="27" r="14" fill="#d8402f"/><path d="M24 15l-7 0 5 4 2 4 2-4 5-4Z" fill="#3f8a35"/>'],
 ['Schoko','<path d="M12 8h24v33H12Z" fill="#7a4327"/><path d="M12 24h24v17H12Z" fill="#c8402f"/><path d="M24 8v16M12 16h24" stroke="#5a2e18" stroke-width="2"/>']];
const bild=i=>`<svg viewBox="0 0 48 48" aria-hidden="true">${DINGE[i][1]}</svg>`;
const verlauf=linie({reihen:[P.werte],ab:P.ab,max:200,teilung:50,marken:[0,5,10,15,20],links:52,satz:i=>{
  const j=P.ab+i,extrem=[ZAHLEN.hoechste,ZAHLEN.niedrigste].find(z=>z.jahr===j);
  return i?`${j}: im Schnitt rund ${euro(P.werte[i])}${extrem?`, um ${prozent(extrem.wert)} mehr als im Jahr davor`:''}`:`${P.ab}: ${euro(100)}, damit vergleichen wir`;}});
const einkauf=rechner(3,({jahre:j,teuerung:t},setze,el)=>{
  const k=korb(j,t),wann=j===0?'heute':j===1?'in 1 Jahr':`in ${j} Jahren`;
  setze('wann',wann);setze('dinge',k.dinge);el.querySelector('input').setAttribute('aria-valuetext',`${wann}: ${k.dinge} von 10 Dingen`);
  setze('preis',j===0?`Jedes kostet ${euro(5)}. Zieh am Regler in die Zukunft.`:`Jedes kostet dann rund ${euro(k.preis,2)} statt ${euro(5)}. Deine ${euro(50)} sind so viel wert wie heute ${euro(k.wert,2)}.`);
  el.querySelectorAll('.korb li').forEach((d,i)=>d.classList.toggle('fort',i>=k.dinge));
});

INHALT[3]={
  foto:{datei:'kap3-einkaufskorb',lage:'50% 74%',alt:'Einkaufskorb mit Lebensmitteln in einem Supermarkt',von:'Tara Clark',link:'https://www.pexels.com/de-de/foto/lebensmittel-essen-hand-einkaufen-9070122/'},
  einstieg:{text:'Du legst dasselbe in den Korb wie früher und zahlst trotzdem mehr.',sagt:'Kommt dir das bekannt vor? Ich zeig dir, was dahintersteckt.'},
  schritte:[
    {laune:'staunt',sagt:'Manches wird auch billiger. Im Schnitt geht es aber hinauf.',
     html:`<h2>Preise steigen</h2><p>Nimm einen Einkauf, der ${P.ab} in Österreich genau ${euro(100)} gekostet hat. ${bis} hat derselbe Einkauf im Schnitt rund ${euro(heute)} gekostet. Das nennt man ${wort('teuerung','Teuerung')}.</p>
     <div class="paar">${muenze(euro(100),112,P.ab)}${muenze(euro(heute),145,bis)}</div>`},
    {laune:'staunt',sagt:'Die Scheine bleiben gleich. Du bekommst nur weniger dafür.',
     html:`<h2>Dasselbe Geld kauft weniger</h2><p>Karl hat ${P.ab} genau ${euro(10000)} in eine Lade gelegt. ${bis} liegt dort noch immer gleich viel. Er bekommt dafür aber nur so viel wie damals für ${euro(rest)}. Wie viel du für dein Geld bekommst, heißt ${wort('kaufkraft','Kaufkraft')}.</p>
     <div class="paar">${muenze(euro(10000),145,`${P.ab} so viel wert`)}${muenze(euro(rest),112,`${bis} nur mehr so viel wert`)}</div><p class="klein">Karl ist erfunden, die Teuerung ist echt.</p>`},
    {laune:'froh',sagt:`Zuletzt, im ${ZAHLEN.zuletzt.monat}, waren es ${prozent(ZAHLEN.zuletzt.wert)}.`,
     html:`<h2>Wie schnell das geht</h2><p>Einmal langsam, einmal schnell. So viel teurer ist ein Einkauf um ${euro(100)} in einem Jahr geworden:</p>
     <div class="stapel">${[[ZAHLEN.niedrigste,ZAHLEN.niedrigste.jahr],[ZAHLEN.schnitt,`im Schnitt seit ${P.ab}`],[ZAHLEN.hoechste,ZAHLEN.hoechste.jahr]].map(([z,t])=>stapel(Math.round(z.wert*2),euro(z.wert,2),t)).join('')}</div>
     <p>${euro(ZAHLEN.schnitt.wert,2)} mehr bei ${euro(100)}, das sind ${prozent(ZAHLEN.schnitt.wert)}.</p><p class="klein">Eine Münze im Stapel sind rund 50 Cent. Quelle: ${ZAHLEN.schnitt.quelle}, Stand ${ZAHLEN.schnitt.stand}</p>`}
  ],
  statistik:{laune:'froh',sagt:`${ZAHLEN.hoechste.jahr} ist es besonders schnell gegangen. Findest du es?`,start:verlauf,
    html:`<h2>Was ${P.ab} noch ${euro(100)} gekostet hat, kostete ${bis} rund ${euro(heute)}.</h2><p>Tipp auf die Linie, dann siehst du ein anderes Jahr.</p>${linienbild(P.ab,bis)}
    <p class="klein">${P.ab} bis ${bis}. Quelle: ${P.quelle}, Stand ${P.stand}</p>${tabelle(['Jahr','Preis'],P.werte.map((p,i)=>[P.ab+i,euro(p,2)]))}`},
  ausprobieren:{name:'Einkaufskorb',kurz:`Wie viel bekommst du später noch für ${euro(50)}?`,laune:'froh',sagt:'Jetzt du: Wie voll wird der Korb in ein paar Jahren?',start:einkauf,
    html:`<h2>${euro(50)} <span data-w="wann"></span></h2><p><strong><span data-w="dinge"></span> von 10 Dingen</strong> gehen sich aus. <span data-w="preis"></span></p>
    <ul class="korb">${DINGE.map((d,i)=>`<li><span>${bild(i)}</span>${d[0]}</li>`).join('')}</ul><div class="enden" aria-hidden="true"><span>heute</span><span>in 30 Jahren</span></div><input type="range" name="jahre" aria-label="Jahre in der Zukunft" min="0" max="30" value="0">
    ${teuerungswahl}
    <p class="klein">Erfundenes Beispiel: zehn Dinge, die heute je ${euro(5)} kosten. Gezählt werden nur ganze Dinge. ${teuerungstext} Wie es weitergeht, weiß niemand.</p>`},
  quiz:[
    {f:'Was heißt Teuerung?',sagt:'Drei kurze Fragen. Falsch macht nichts, wir schauen es uns einfach an.',a:[
      ['Die Bank nimmt dir Geld weg.',0,'Nicht ganz. Niemand nimmt dir etwas weg, du bekommst nur weniger für dein Geld.'],
      ['Die Preise steigen mit der Zeit.',1,'Stimmt. Du zahlst für dieselben Dinge mehr als früher.'],
      ['Es gibt weniger Geldscheine.',0,'Nicht ganz. Es geht um die Preise, und die steigen.']]},
    {f:`${euro(50)} liegen zehn Jahre in der Lade. Was stimmt?`,sagt:'Denk an den Korb von vorhin.',a:[
      [`Es sind nur noch ${euro(korb(10,ZAHLEN.schnitt.wert).wert)}.`,0,`Fast. Es sind weiterhin ${euro(50)}, aber du bekommst dafür nur so viel wie heute für rund ${euro(korb(10,ZAHLEN.schnitt.wert).wert)}.`],
      ['Es ändert sich nichts.',0,'Nicht ganz. Der Schein bleibt gleich, aber die Preise steigen.'],
      [`Es sind ${euro(50)}, aber du bekommst weniger dafür.`,1,`Stimmt. Bei ${prozent(ZAHLEN.schnitt.wert)} Teuerung im Jahr bekommst du so viel wie heute für rund ${euro(korb(10,ZAHLEN.schnitt.wert).wert)}.`]]},
    {f:'Was heißt das für dein Konto?',sagt:'Noch eine, dann falle ich.',a:[
      ['Für Alltag und Notfälle passt Geld dort gut.',1,'Stimmt. Nur wenn viel Geld viele Jahre dort liegt, verliert es spürbar an Wert.'],
      ['Ich hebe am besten alles ab.',0,'Das hilft nicht. Daheim verliert Geld genauso an Wert.'],
      ['Ein Konto brauche ich dann nicht.',0,'Doch, für Miete, Einkauf und Reserve ist es praktisch.']]}
  ],
  merke:['Geld verliert langsam an Wert.','Das heißt nicht, dass du alles abheben sollst.']
};
}
