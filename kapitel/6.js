// Kapitel 6: Zinseszins
{
const Z=3,T=ZAHLEN.schnitt.wert,nach=j=>100*Math.pow(1+Z/100,j),R=Array.from({length:31},(_,j)=>sparen(100,j,Z)),e=R[30],plus=e.mit-e.ohne;
const steuersatz=1-ZAHLEN.zinssteuer.wert/100,amKontoZuletzt=`Am Konto waren es im Oktober 2026 im Schnitt nur ${prozent(ZAHLEN.sparzins.wert)}.`;
const zinseszins=rechner(6,({monat:m,jahre:j,satz:z,teuerung:t},setze,el)=>{
  const r=sparen(m,j,z),wert=kaufkraft(r.mit,j,t),max=Math.max(r.mit,1);
  setze('monat',euro(m));setze('jahre',einzahl(j,'Jahr','Jahre'));setze('satz',prozent(z));
  setze('ende',`Nach ${einzahl(j,'Jahr','Jahren')}: ${euro(r.mit)}`);
  setze('ein',euro(r.eingezahlt));setze('dazu',euro(r.mit-r.eingezahlt));setze('zz',euro(r.mit-r.ohne));
  setze('wert',euro(wert));setze('ohnezins',euro(kaufkraft(r.eingezahlt,j,t)));setze('steuer',euro(sparen(m,j,z*steuersatz).mit));
  el.querySelector('.stapel').innerHTML=stapel(Math.round(r.eingezahlt/max*18),euro(r.eingezahlt),'eingezahlt')+stapel(18,euro(r.mit),'mit Zinsen')+stapel(Math.round(wert/max*18),euro(wert),'so viel wert');
});

INHALT[6]={
  foto:{datei:'kap6-schneemann',lage:'50% 45%',alt:'Ein Kind steht vor einem riesigen Schneemann',von:'Francesco Sommacal',link:'https://www.pexels.com/de-de/foto/kind-baut-grossen-schneemann-in-winterlandschaft-36242337/'},
  einstieg:{text:'Ein Schneeball wird beim Rollen immer schneller größer. Mit Zinsen ist es ähnlich.',sagt:'Fang klein an und roll mit!'},
  schritte:[
    {laune:'froh',sagt:'Drei Euro, das klingt nach wenig. Wart ab.',
     html:`<h2>${euro(100)} im ersten Jahr</h2><p>Stell dir vor, du bekommst ${prozent(Z)} ${wort('zinsen','Zinsen')} im Jahr. Aus ${euro(100)} werden dann in einem Jahr ${euro(nach(1))}.</p><div class="paar">${muenze(euro(100),125,'am Anfang')}${muenze(euro(nach(1)),135,'nach 1 Jahr')}</div><p class="klein">${prozent(Z)} sind angenommen. ${amKontoZuletzt}</p>`},
    {laune:'staunt',sagt:'Neun Cent mehr als im ersten Jahr. Merkst du, was da passiert?',
     html:`<h2>Zinsen bekommen selbst Zinsen</h2><p>Im zweiten Jahr gibt es Zinsen für ${euro(nach(1))} und nicht mehr nur für ${euro(100)}. Das sind ${euro(nach(2)-nach(1),2)}. Das nennt man ${wort('zinseszins','Zinseszins')}.</p><div class="paar eng">${muenze(euro(nach(1)),92,'nach 1 Jahr')}${muenze(euro(nach(2),2),100,'nach 2 Jahren')}${muenze(euro(nach(3),2),108,'nach 3 Jahren')}</div><p class="klein">Rechnung mit angenommenen ${prozent(Z)} im Jahr, ohne Steuer.</p>`},
    {laune:'froh',sagt:'Wie beim Schneeball: Am Anfang tut sich wenig, später immer mehr.',
     html:`<h2>Warum Zeit so viel ausmacht</h2><p>Nach 30 Jahren sind aus ${euro(100)} rund ${euro(nach(30))} geworden. Hättest du die Zinsen jedes Jahr herausgenommen, wären es zusammen nur ${euro(100+30*Z)}.</p><div class="stapel">${[10,20,30].map(j=>stapel(Math.round(nach(j)/10),euro(nach(j)),`nach ${j} Jahren`)).join('')}</div><p class="klein">Eine Münze sind rund ${euro(10)}. Rechnung mit angenommenen ${prozent(Z)} im Jahr, ohne Steuer.</p>`}
  ],
  statistik:{laune:'staunt',sagt:'Am Anfang liegen beide Linien fast aufeinander.',start:linie({reihen:[R.map(r=>r.mit),R.map(r=>r.ohne)],ab:0,max:60000,teilung:20000,marken:[0,10,20,30],links:78,satz:j=>j?`Nach ${einzahl(j,'Jahr','Jahren')}: mit ${euro(R[j].mit)}, ohne ${euro(R[j].ohne)}`:'Am Anfang ist noch nichts eingezahlt.'}),
    html:`<h2>Nach 30 Jahren macht der Zinseszins rund ${euro(Math.round(plus/100)*100)} aus.</h2><p>${euro(100)} im Monat. Tipp auf die Linie, dann siehst du ein anderes Jahr.</p>${linienbild(0,30)}<p class="linien"><span><i></i>mit Zinseszins</span><span><i class="zweite"></i>ohne Zinseszins</span></p>
    <p class="klein">Unten stehen die Jahre. Eingezahlt sind nach 30 Jahren ${euro(e.eingezahlt)}. „Ohne“ heißt: Die Zinsen kommen jedes Jahr zur Seite. Rechnung mit angenommenen ${prozent(Z)} im Jahr, ohne Steuer.</p>${tabelle(['Jahre','eingezahlt','ohne','mit'],[5,10,15,20,25,30].map(j=>[j,euro(R[j].eingezahlt),euro(R[j].ohne),euro(R[j].mit)]))}`},
  ausprobieren:{name:'Zinseszins',kurz:'Was wird aus einem Betrag im Monat?',laune:'froh',sagt:'Schieb zuerst nur an den Jahren. Dann siehst du, was die Zeit macht.',start:zinseszins,
    html:`<h2 data-w="ende"></h2><p>Eingezahlt hast du <strong data-w="ein"></strong>, dazugekommen sind <strong data-w="dazu"></strong>. Davon macht der Zinseszins <strong data-w="zz"></strong> aus.</p><div class="stapel"></div>${regler('monat','im Monat',10,1000,10,100)}${regler('jahre','Jahre',1,50,1,30)}${regler('satz','Zinsen im Jahr (angenommen)',0,8,0.5,Z)}${teuerungswahl}
    <p>Kaufen kannst du damit so viel wie heute mit <strong data-w="wert"></strong>. Ganz ohne Zinsen wären es nur <strong data-w="ohnezins"></strong>.</p>
    <p class="klein">Ohne Steuer gerechnet. Mit ${prozent(ZAHLEN.zinssteuer.wert)} Steuer auf die Zinsen wären es am Ende <span data-w="steuer"></span>. Der Zinssatz ist nur angenommen. ${amKontoZuletzt} ${teuerungstext} Wie es weitergeht, weiß niemand.</p>`},
  quiz:[
    {f:'Was ist der Zinseszins?',sagt:'Die letzten drei Fragen in diesem Teil.',a:[
      ['Eine Gebühr der Bank.',0,'Nein. Es sind Zinsen, die du auf deine früheren Zinsen bekommst.'],
      ['Zinsen auf die Zinsen von früher.',1,'Stimmt. Dafür müssen die Zinsen liegen bleiben.'],
      ['Doppelt so viele Zinsen.',0,'Nicht ganz. Es sind Zinsen auf die Zinsen, die schon dazugekommen sind.']]},
    {f:`${euro(100)} mit ${prozent(Z)} Zinsen im Jahr: Wie viel ist es nach zwei Jahren?`,sagt:'Im zweiten Jahr gibt es Zinsen für mehr als 100 €.'.replace(' €','\u00a0€'),a:[
      [euro(nach(2),2),1,`Stimmt. ${euro(3)} im ersten Jahr und ${euro(nach(2)-nach(1),2)} im zweiten.`],
      [euro(106,2),0,'Fast. Es fehlen die neun Cent Zinsen auf die Zinsen vom ersten Jahr.'],
      [euro(103,2),0,'Das ist der Stand nach einem Jahr. Im zweiten Jahr kommen noch einmal Zinsen dazu.']]},
    {f:'Was braucht der Zinseszins vor allem?',sagt:'Noch eine, dann falle ich.',a:[
      ['Glück.',0,'Nein. Er ist reine Rechnung. Was er braucht, ist Zeit.'],
      ['Den richtigen Wochentag.',0,'Nein, der Tag ist egal. Was er braucht, ist Zeit.'],
      ['Zeit.',1,'Stimmt. Je länger, desto mehr macht er aus.']]}
  ],
  merke:['Je länger Geld verzinst wird, desto mehr macht der Zinseszins aus.','Bei Schulden geht das genauso, nur gegen dich.']
};
}
