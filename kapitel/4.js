// Kapitel 4: Dein Geld bei der Bank
{
const T=ZAHLEN.schnitt.wert,Z=ZAHLEN.sparzins,G=ZAHLEN.sicherung,B=10000,nach=[10,20,30].map(j=>({j,konto:amKonto(B,j),wert:kaufkraft(amKonto(B,j),j,T)}));
const konto=rechner(4,({betrag:b,jahre:j,teuerung:t},setze,el)=>{
  const k=amKonto(b,j),w=kaufkraft(k,j,t),wann=einzahl(j,'Jahr','Jahren');
  setze('betrag',euro(b));setze('jahre',einzahl(j,'Jahr','Jahre'));
  setze('satz',`Nach ${wann}: ${euro(k)} am Konto`);setze('wert',`Kaufen kannst du damit so viel wie heute mit ${euro(w)}.`);
  setze('unterschied',`Am Konto sind es um ${euro(Math.round(k)-b)} mehr. Trotzdem bekommst du weniger dafür.`);
  el.querySelector('.stapel').innerHTML=stapel(12,euro(b),'heute')+stapel(Math.round(k/b*12),euro(k),'am Konto')+stapel(Math.round(w/b*12),euro(w),'so viel wert');
});

INHALT[4]={
  foto:{datei:'kap4-euromuenzen',lage:'70% 50%',alt:'Gestapelte Euromünzen in Nahaufnahme',von:'Carlos Pernalete Tua',link:'https://www.pexels.com/de-de/foto/1-euro-cent-730647/'},
  einstieg:{text:'Es liegt nicht in einem Fach, auf dem dein Name steht.',sagt:'Wo ist es dann? Komm mit, ich kenn mich dort aus.'},
  schritte:[
    {laune:'froh',sagt:`${euro(100)} am Konto bringen in einem Jahr rund 50 Cent, vor der Steuer.`,
     html:`<h2>Die Bank nimmt Geld an und borgt Geld her</h2><p>Sie nimmt Geld von Leuten an, die sparen. Und sie vergibt ${wort('kredit','Kredite')} an Leute, die Geld brauchen. Dafür verlangt sie ${wort('zinsen','Zinsen')}. Dir zahlt sie auch welche, aber wenig: zuletzt im Schnitt ${prozent(Z.wert)} im Jahr.</p>
     <svg class="bild" viewBox="0 0 330 138" role="img" aria-label="Links sparst du, in der Mitte ist die Bank, rechts bekommt jemand einen Kredit"><g fill="var(--akzent)"><path d="M165 8l46 26h-92Z"/><path d="M125 38h12v44h-12zM159 38h12v44h-12zM193 38h12v44h-12zM119 86h92v10h-92z"/></g><g stroke="var(--rand)" stroke-width="3" fill="var(--kupfer)"><circle cx="38" cy="52" r="26"/><circle cx="292" cy="52" r="26"/></g><g stroke="var(--linie)" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M72 52h36M99 43l9 9-9 9M220 52h36M247 43l9 9-9 9"/></g><g class="bildtext" text-anchor="middle"><text x="38" y="122">du sparst</text><text x="165" y="122">Bank</text><text x="288" y="122">Kredit</text></g></svg>
     <p class="klein">Zinsen für Geld, das man jederzeit abheben kann, im Oktober 2026. ${quelle(Z)}</p>`},
    {laune:'froh',sagt:'Getrennt ist besser. So gibst du die Reserve nicht aus Versehen aus.',
     html:`<h2>Zwei Konten, zwei Aufgaben</h2><p>Am ${wort('girokonto','Girokonto')} landet dein Gehalt, davon zahlst du Miete und Einkauf. Am ${wort('sparkonto','Sparkonto')} liegt deine Reserve.</p><div class="paar">${muenze('Alltag',125,'Girokonto')}${muenze('Reserve',125,'Sparkonto')}</div>
     <p>Lässt du Geld für eine bestimmte Zeit fix liegen, gibt es meist mehr Zinsen: bei bis zu einem Jahr zuletzt im Schnitt ${prozent(ZAHLEN.gebunden.wert,2)}. Dafür kommst du in dieser Zeit nicht so leicht dran.</p><p class="klein">Neue Verträge im Oktober 2026. ${quelle(ZAHLEN.gebunden)}</p>`},
    {laune:'staunt',sagt:'Das gilt pro Person und pro Bank. Bei zwei Banken also zweimal.',
     html:`<h2>Und wenn eine Bank pleitegeht?</h2><p>Dann sind bis zu ${euro(G.wert)} pro Person und Bank gesichert. Das nennt man ${wort('einlagensicherung','Einlagensicherung')}. Du bekommst das Geld grundsätzlich innerhalb von ${G.tage} Arbeitstagen, einen Antrag brauchst du dafür nicht.</p>
     <svg class="bild schirm" viewBox="0 0 220 176" role="img" aria-label="Ein Schirm schützt eine Münze mit ${euro(G.wert)}"><path d="M10 84a100 76 0 0 1 200 0q-20-16-40 0-20-16-40 0-20-16-40 0-20-16-40 0-20-16-40 0Z" fill="var(--akzent)"/><path d="M110 4v12" stroke="var(--akzent)" stroke-width="6" stroke-linecap="round"/><circle cx="110" cy="126" r="46" fill="var(--rand)"/><circle cx="110" cy="126" r="41" fill="var(--kupfer)"/><text x="110" y="132" text-anchor="middle" fill="#3a1c04" font-size="16" font-weight="800">${euro(G.wert)}</text></svg>
     <p class="klein">In Sonderfällen, etwa nach einem Wohnungsverkauf, sind auf Antrag bis zu ${euro(G.sonderfall)} gesichert. ${quelle(G)}</p>`}
  ],
  statistik:{laune:'denkt',sagt:'Die Zinsen sind kleiner als die Teuerung. Deshalb wird es weniger wert.',start:waehlbar(nach.map(n=>`Nach ${n.j} Jahren stehen ${euro(n.konto)} am Konto. Sie kaufen so viel wie heute ${euro(n.wert)}.`),2),
    html:`<h2>${euro(B)} am Konto werden mehr, kaufen aber weniger.</h2><p class="stand" aria-live="polite"></p>${balken(nach.map(n=>[`nach ${n.j} Jahren`,[['am Konto',n.konto,euro(n.konto),'zweite'],['so viel wert',n.wert,euro(n.wert)]]]),nach[2].konto)}
    <p class="klein">Rechnung: ${prozent(Z.wert)} Zinsen, ${prozent(ZAHLEN.zinssteuer.wert)} Steuer darauf und ${prozent(T)} Teuerung, für alle Jahre gleich angenommen. Zinssatz vom Oktober 2026. Quellen: Europäische Zentralbank und STATISTIK AUSTRIA, eigene Berechnung, Stand ${Z.stand}</p>${tabelle(['Jahre','am Konto','so viel wert'],nach.map(n=>[n.j,euro(n.konto),euro(n.wert)]))}`},
  ausprobieren:{name:'Geld am Konto',kurz:'Was ist es nach vielen Jahren noch wert?',laune:'froh',sagt:'Schieb die Jahre nach rechts und schau auf den dritten Stapel.',start:konto,
    html:`<h2 data-w="satz"></h2><p><strong data-w="wert"></strong> <span data-w="unterschied"></span></p><div class="stapel"></div>${regler('jahre','Jahre am Konto',1,40,1,20)}${regler('betrag','Betrag',1000,50000,1000,B)}${teuerungswahl}
    <p class="klein">Gerechnet mit ${prozent(Z.wert)} Zinsen (Oktober 2026), davon gehen ${prozent(ZAHLEN.zinssteuer.wert)} Steuer weg. ${teuerungstext} Wie es weitergeht, weiß niemand.</p>`},
  quiz:[
    {f:'Was macht die Bank mit Erspartem?',sagt:'Drei kurze Fragen. Lass dir Zeit.',a:[
      ['Sie legt es in ein Fach mit meinem Namen.',0,'Nicht ganz. Sie nimmt Geld an und vergibt Kredite.'],
      ['Sie nimmt es an und vergibt Kredite.',1,'Stimmt. Für Kredite verlangt sie Zinsen, und dir zahlt sie auch ein wenig.'],
      ['Sie gibt es für sich selbst aus.',0,'Nein. Es bleibt dein Geld, und bis zu '+euro(G.wert)+' sind gesichert.']]},
    {f:'Wofür ist das Sparkonto gut?',sagt:'Zwei Konten, zwei Aufgaben.',a:[
      ['Für meine Reserve.',1,'Stimmt. Dort ist sie getrennt vom Geld für den Alltag.'],
      ['Für den täglichen Einkauf.',0,'Nicht ganz. Dafür ist das Girokonto da.'],
      ['Um reich zu werden.',0,'Eher nicht. Die Zinsen waren zuletzt kleiner als die Teuerung.']]},
    {f:`${euro(B)} liegen 30 Jahre am Konto. Was passiert?`,sagt:'Noch eine, dann falle ich.',a:[
      ['Am Konto steht danach weniger.',0,'Nicht ganz. Am Konto steht sogar etwas mehr, aber du bekommst weniger dafür.'],
      ['Alles bleibt, wie es ist.',0,'Nicht ganz. Die Preise steigen in der Zeit weiter.'],
      ['Es wird ein bisschen mehr, kauft aber weniger.',1,`Stimmt. Bei ${prozent(T)} Teuerung im Jahr kauft es nur so viel wie heute ${euro(nach[2].wert)}.`]]}
  ],
  merke:['Das Konto ist gut für Alltag und Reserve.','Aber langfristig verliert Geld dort an Wert.']
};
}
