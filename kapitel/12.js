// Kapitel 12: Haus kaufen und trotzdem anlegen?
{
const Z=ZAHLEN,N=Z.nebenkosten,R=Z.zurueckzahlen,F=Z.leistbar,PREIS=340000,NK=11,EIGEN=77400,KREDIT=300000,ZINS=Z.wohnkredit.wert,JAHRE=30,EXTRA=200,VERTRAG=2;
const rate=kreditrate(KREDIT,ZINS,JAHRE),zinsen=rate*12*JAHRE-KREDIT,posten=[N.steuer,N.grundbuch,N.makler,VERTRAG].map(p=>PREIS*p/100),pfand=KREDIT*N.pfand/100;
// Wie viel von der Rate Zinsen sind, wenn schon so viele Raten bezahlt sind
const RATEN=[['erste Rate',0],['nach 10 Jahren',120],['nach 15 Jahren',180],['nach 20 Jahren',240],['letzte Rate',359]].map(([name,m])=>{const q=1+ZINS/1200,rest=KREDIT*Math.pow(q,m)-rate*(Math.pow(q,m)-1)/(q-1),z=rest*ZINS/1200;return {name,z,t:rate-z};});
const wann=(frei,alter)=>`${zahl(frei/12,frei%12?1:0)} Jahren (mit ${Math.floor(alter+frei/12)})`;
const WEGE=[['alles in den Kredit',1],['halb und halb',.5],['alles in den ETF',0]];

const hausrechner=rechner(12,({preis,eigen,extra,alter,neben,zins,jahre,ertrag,teuerung:t,notgroschen,danach,entgelt},setze,el)=>{
  const kosten=preis*neben/100,kredit=Math.max(0,preis+kosten-eigen),zeig=(n,an)=>{el.querySelector(`[data-t=${n}]`).hidden=!an;};
  setze('extra',euro(extra));setze('alter',einzahl(alter,'Jahr','Jahre'));setze('neben',`${prozent(neben)}, das sind ${euro(kosten)}`);setze('zins',prozent(zins,1));setze('jahre',einzahl(jahre,'Jahr','Jahre'));setze('ertrag',prozent(ertrag));
  zeig('ohne',!kredit);zeig('mit',kredit);zeig('wege',kredit&&extra);zeig('nichts',kredit&&!extra);zeig('notgroschen',!notgroschen);
  setze('titel',kredit?`Kredit: ${euro(kredit)}`:preis?'Kein Kredit nötig':'Was kostet das Haus?');setze('ohne',preis?'Dein eigenes Geld reicht für Kaufpreis und Nebenkosten.':'Trag oben einen Kaufpreis ein.');if(!kredit)return;
  const r=kreditrate(kredit,zins,jahre),e={kredit,zins,jahre,extra,ertrag,konto:!!danach},pflicht=anteil=>12*extra*anteil>R.frei?R.wert:entgelt;
  setze('rate',euro(r));setze('einkommen',euro(Math.round(r/F.rate*2)*50));
  zeig('viel',kredit>preis*F.kredit/100);
  const w=WEGE.map(([name,anteil])=>({name,anteil,...hausweg({...e,anteil,entgelt:pflicht(anteil)})})),max=Math.max(...w.map(x=>x.gut),1);
  zeig('pension',w.some(x=>alter+x.frei/12>65));
  setze('nach',`Nach ${einzahl(jahre,'Jahr','Jahren')} ist das Haus bei allen drei Wegen abbezahlt. So viel ist dann zusätzlich da:`);
  el.querySelector('.wegliste').innerHTML=w.map(x=>`<li><p><strong>${x.name}</strong><span>schuldenfrei nach ${wann(x.frei,alter)}</span></p><div class="strecke" aria-hidden="true"><i style="left:${x.schlecht/max*100}%;right:${100-x.gut/max*100}%"></i><b style="left:${x.mittel/max*100}%"></b></div><dl>${['schlecht','mittel','gut'].map((a,i)=>`<div><dt>${a}</dt><dd><b>${euro(x[a])}</b><small>Kaufkraft ${euro(kaufkraft(x[a],jahre,t))}</small></dd></div>`).join('')}</dl></li>`).join('');
  const kipp=extra?kipppunkt({...e,entgelt:pflicht(1)}):0;
  setze('kipp',`Ab ungefähr ${prozent(kipp,1)} Ertrag im Jahr (vor Kosten) wäre der ETF im Schnitt vorne, darunter der Kredit.`);
  const rest=jahre-w[0].frei/12;
  setze('warum',w[0].frei===jahre*12?'':danach?`Beim Weg „alles in den Kredit“ kommt die frei gewordene Rate aufs Sparkonto. Deshalb gibt es dort kein Kursrisiko.`:`Auch „alles in den Kredit“ schwankt: Ist der Kredit weg, geht die ganze Rate in den ETF, und das ${rest<10?'nur ':''}${zahl(rest,1)} Jahre lang. ${rest<10?'In kurzer Zeit kann viel danebengehen':'Auch da kann es schlecht laufen'}. Aufs Sparkonto gelegt wären es rund ${euro(Math.round(hausweg({...e,anteil:1,konto:true,entgelt:pflicht(1)}).mittel/100)*100)} ohne Kursrisiko.`);
  const viel=w.filter(x=>12*extra*x.anteil>R.frei).map(x=>`„${x.name}“`);zeig('ueber',viel.length);
  setze('ueber',`Bei ${viel.join(' und ')} zahlst du mehr als ${euro(R.frei)} im Jahr extra zurück. Deshalb sind dort ${prozent(R.wert)} für die Bank eingerechnet.`);
  el.querySelector('.zinsen').innerHTML=[0,1,2].map(p=>{const n=kreditrate(kredit,zins+p,jahre),b=Math.round(extra-(n-r));return `<tr><td>${prozent(zins+p,1)}</td><td>${euro(n)}</td><td>${b<0?`es fehlen ${euro(-b)}`:euro(b)}</td></tr>`;}).join('');
});

INHALT[12]={
  foto:{datei:'kap12-umzug',lage:'50% 42%',alt:'Ein junges Paar sitzt am Boden vor einem Stapel Umzugskartons',von:'SHVETS production',link:'https://www.pexels.com/de-de/foto/paar-beziehung-haus-stapel-7203719/'},
  einstieg:{text:`Schneller den Kredit zurückzahlen oder in einen ${wort('etf','ETF')} anlegen? Beides geht. Schauen wir uns den Unterschied an.</p><p>Du willst nichts kaufen? Dann überspring dieses Kapitel.</p><p><a class="neben" href="#spiel">Gleich zum Spiel</a>`,sagt:'Jana und Tobias sind beide 25. Die zwei sind erfunden.'},
  schritte:[
    {laune:'staunt',sagt:'Die Nebenkosten vergessen viele. Die Bank zahlt sie meistens nicht mit.',
     html:`<h2>Ein Haus kostet mehr als den Kaufpreis</h2><p>Steuer, ${wort('grundbuch','Grundbuch')}, Makler und Vertrag kommen dazu. Das sind die ${wort('nebenkosten','Nebenkosten')}, hier rund ${prozent(NK)}.</p><div class="stapel zwei">${stapel(PREIS/20000,euro(PREIS),'Kaufpreis')}${stapel(Math.round(PREIS*NK/100/20000),euro(PREIS*NK/100),'Nebenkosten')}</div>
     <p>Jana und Tobias zahlen ${euro(EIGEN)} selbst, das sind ihre ${wort('eigenmittel','Eigenmittel')}. Den Rest, ${euro(KREDIT)}, borgt die Bank. Ihre ${wort('rate','Kreditrate')}: ${euro(rate)} im Monat, ${JAHRE} Jahre lang.</p>
     <p class="klein">Eine Münze ist ${euro(20000)}. So viel eigenes Geld mit 25 ist viel. Die meisten brauchen dafür länger oder bekommen Hilfe.</p>
     <details><summary>Nebenkosten im Einzelnen</summary><table><tbody>${[[wort('grunderwerbsteuer','Grunderwerbsteuer')+' '+prozent(N.steuer),posten[0]],['Grundbuch '+prozent(N.grundbuch),posten[1]],['Makler höchstens '+prozent(N.makler),posten[2]],['Vertrag, angenommen '+prozent(VERTRAG),posten[3]],[`${wort('pfandrecht','Pfandrecht')} ${prozent(N.pfand)} vom Kredit`,pfand],['zusammen',posten.reduce((a,b)=>a+b,pfand)]].map(([n,w])=>`<tr><td>${n}</td><td>${euro(w)}</td></tr>`).join('')}</tbody></table><p class="klein">Das sind ${prozent((posten.reduce((a,b)=>a+b,pfand))/PREIS*100,1)}, wir rechnen mit runden ${prozent(NK)}. Ohne Makler ist es deutlich weniger. ${quelle(N)}. Die Befreiung von den Grundbuchgebühren fürs eigene Zuhause ist am 30.6.2026 ausgelaufen. ${quelle(Z.befreiung)}</p></details>`},
    {laune:'denkt',sagt:'Beim Hauskauf weißt du, wann du das Geld brauchst. Die Börse weiß das nicht.',
     html:`<h2>Geld für einen baldigen Kauf gehört nicht in einen ETF</h2><p>Die Kurse können genau dann unten sein, wenn du zahlen musst. So war es im schlechtesten Zeitraum von 5 Jahren mit ${euro(200)} im Monat:</p><div class="paar">${muenze(euro(12000),140,'eingezahlt')}${muenze(euro(Math.round(sparen(200,5,Z.sparzeiten.schlecht[1]).mit/100)*100),112,'herausgekommen')}</div><p>Wer in ein paar Jahren kaufen will, ist mit einem Sparkonto auf der sicheren Seite.</p><p class="klein">Aktien weltweit, vor Kosten. Beträge gerundet und selbst gerechnet. ${quelle(Z.sparzeiten)}</p>`},
    {laune:'froh',sagt:'Zinsen, die du nicht zahlst, gehören dir. Ganz ohne Börse.',
     html:`<h2>Schneller zurückzahlen ist auch eine Art Geldanlage</h2><p>Wer mehr zurückzahlt, als er muss, spart Zinsen. Das weißt du vorher sicher. Zuerst kommt aber der ${wort('notgroschen','Notgroschen')}.</p><div class="paar wege">${muenze('sicher',118,`<b>${euro(100)} in den Kredit</b>${euro(ZINS,2)} weniger Zinsen im Jahr`)}${muenze('vielleicht',118,`<b>${euro(100)} in den ETF</b>vielleicht mehr, vielleicht weniger`)}</div><p class="klein">Bei ${prozent(ZINS)} Kreditzinsen. Das ist rund der Schnitt für neue Wohnkredite im Oktober 2026. ${quelle(Z.wohnkredit)}</p>
     <details><summary>Darf ich früher zurückzahlen?</summary><p>Ja, ganz oder teilweise. Bei einem ${wort('variabel','variablen Zins')} darf die Bank dafür grundsätzlich nichts verlangen, und auch sonst nichts, wenn es in zwölf Monaten höchstens ${euro(R.frei)} sind.</p><p>Bei einem ${wort('fixzins','fixen Zins')} dürfen es bei größeren Beträgen höchstens ${prozent(R.wert)} sein. Das gilt für Verträge ab 1.1.2027, bei älteren sind es höchstens ${prozent(R.bisher)}. Im letzten Jahr des Kredits sind es höchstens ${prozent(R.ende)}.</p><p><strong>Achtung:</strong> Die Bank kann eine Kündigungsfrist vereinbaren, bei fixem Zins sogar bis zum Ende der Fixzeit. Hältst du sie nicht ein, kann auch ein kleiner Betrag etwas kosten. Frag vorher nach.</p><p class="klein">${quelle(R)}</p></details>`}
  ],
  statistik:{laune:'staunt',sagt:'Am Anfang zahlst du vor allem fürs Ausborgen. Das dreht sich mit der Zeit.',start:waehlbar(RATEN.map(x=>`${x.name[0].toUpperCase()+x.name.slice(1)}: ${euro(x.z)} Zinsen und ${euro(x.t)} Rückzahlung.`)),
    html:`<h2>Von der ersten Rate sind zwei Drittel Zinsen.</h2><p class="stand" aria-live="polite"></p><p class="linien"><span><i class="ein"></i>Zinsen</span><span><i class="dazu"></i>Rückzahlung, auch ${wort('tilgung','Tilgung')}</span></p><div class="balken geteilt">${RATEN.map((x,i)=>`<button data-i="${i}" aria-pressed="false">${x.name}<span aria-hidden="true"><i class="zweite" style="width:${x.z/rate*100}%"></i><i style="width:${x.t/rate*100}%"></i></span></button>`).join('')}</div>
    <p>Jeder Balken ist eine Monatsrate von ${euro(rate)}. Zusammen sind das in ${JAHRE} Jahren rund ${euro(Math.round(zinsen/100)*100)} Zinsen.</p><p class="klein">Eigene Rechnung: ${euro(KREDIT)} Kredit, ${prozent(ZINS)} Zinsen (Schnitt im Oktober 2026), der Zins bleibt gleich. ${quelle(Z.wohnkredit)}. Weil gerundet wird, fehlt manchmal ${euro(1)}.</p>${tabelle(['Rate','Zinsen','Rückzahlung'],RATEN.map(x=>[x.name,euro(x.z),euro(x.t)]))}`},
  ausprobieren:{name:'Haus-Rechner',kurz:'Kredit schneller zurückzahlen oder in den ETF?',laune:'denkt',sagt:'Ich sage dir nicht, was richtig ist. Ich zeige dir nur, was herauskommen kann.',start:hausrechner,
    html:`<h2 data-w="titel"></h2><div class="felder">${feld('preis','Kaufpreis',PREIS)}${feld('eigen','eigenes Geld',EIGEN)}</div>${regler('extra','im Monat zusätzlich übrig',0,2000,50,EXTRA)}<p class="klein">Deine Eingaben bleiben am Gerät.</p>
    <details class="mehr"><summary>Mehr einstellen</summary>${regler('alter','Alter',18,70,1,25)}${regler('neben','Nebenkosten',0,15,.5,NK)}${regler('zins','Kreditzins, für die ganze Zeit',.5,8,.1,ZINS)}${regler('jahre','Laufzeit',5,F.jahre,1,JAHRE)}${regler('ertrag','Ertrag vom ETF im Jahr (angenommen)',0,8,.5,5)}
    ${schalter('notgroschen','Notgroschen vorhanden?',[[1,'ja'],[0,'nein']])}${schalter('danach','Wohin mit der Rate, wenn der Kredit weg ist?',[[0,'in den ETF'],[1,'aufs Sparkonto']])}${schalter('entgelt','Verlangt die Bank etwas fürs frühere Zurückzahlen?',[[0,'nein'],[R.wert,prozent(R.wert)]])}
    <p class="klein">Frag vorher deine Bank. Manchmal ist eine Kündigungsfrist vereinbart, dann kann auch bei kleinen Beträgen etwas anfallen.</p>${teuerungswahl}</details>
    <p class="hinweis" data-t="ohne"><span data-w="ohne"></span></p>
    <div data-t="mit"><p>Die Rate macht <strong data-w="rate"></strong> im Monat aus. Dafür sollten im Haushalt mindestens <strong data-w="einkommen"></strong> netto im Monat hereinkommen.</p><p class="klein">Das ist ein Richtwert der Bankenaufsicht und keine Empfehlung: Die Rate soll höchstens ${prozent(F.rate)} vom Einkommen sein. ${quelle(F)}</p>
    <p class="hinweis warnung" data-t="notgroschen">Zuerst der Notgroschen. <a href="#5/1">Zu Kapitel 5</a></p>
    <p class="hinweis" data-t="viel">Banken wollen meist mindestens ${prozent(100-F.kredit)} vom Kaufpreis als eigenes Geld, dazu die Nebenkosten. <span class="klein">${quelle(F)}</span></p>
    <p class="hinweis" data-t="nichts">Wenn im Monat nichts übrig bleibt, gibt es auch nichts zu vergleichen. Schieb den Regler nach rechts.</p>
    <div data-t="wege"><h3>Drei Wege mit demselben Geld</h3><p data-w="nach"></p><ol class="wegliste"></ol><p class="hinweis" data-t="ueber"><span data-w="ueber"></span></p><p class="klein">Der Balken geht vom schlechten bis zum guten Verlauf, der Strich ist der mittlere. Es kann auch schlechter kommen. Nach Kosten und Steuer. ${wort('kaufkraft','Kaufkraft')} heißt: so viel wert wie heute.</p>
    <p class="hinweis"><strong data-w="kipp"></strong> Bis der Kredit weg ist, sparst du sicher Zinsen. Was der ETF bringt, weißt du vorher nie.</p><p data-w="warum"></p></div>
    <p class="hinweis" data-t="pension">Bei mindestens einem Weg bist du erst nach 65 schuldenfrei. Dann zahlst du in der Pension noch zurück.</p>
    <h3>Wenn der Zins steigt</h3><table><thead><tr><th scope="col">Zins</th><th scope="col">Rate</th><th scope="col">bleibt übrig</th></tr></thead><tbody class="zinsen"></tbody></table><p class="klein">Das gilt für ${wort('variabel','variable Zinsen')} und ist gerechnet, als würde der Zins gleich am Anfang steigen. Später ist der Sprung kleiner. Seit 2005 lagen neue Wohnkredite im Schnitt zwischen ${prozent(Z.wohnspanne.tief,2)} und ${prozent(Z.wohnspanne.hoch,2)}. ${quelle(Z.wohnspanne)}</p></div>
    <button class="leise" type="button" data-zurueck>Wieder das Beispiel von Jana und Tobias</button>
    <p><strong>Der Rechner ist zum Verstehen da und keine Beratung.</strong> Wer wirklich kaufen will, braucht ein Gespräch mit der Bank.</p>
    <details><summary>So wird gerechnet</summary><p>Jeder Weg verwendet jeden Monat dasselbe Geld: die Rate und das, was zusätzlich übrig ist. Ist der Kredit früher weg, wird die ganze frei gewordene Rate angelegt. Was bei „halb und halb“ schon im ETF ist, bleibt dort.</p><p>Beim ETF gehen ${prozent(Z.fondskosten.etf)} Kosten im Jahr weg und am Schluss ${prozent(Z.kest.wert)} Steuer vom Gewinn. „Schlecht“ und „gut“ sind gleich gerechnet wie im ETF-Rechner. Je kürzer Geld angelegt ist, desto größer ist der Abstand. Das Sparkonto bringt ${prozent(Z.sparzins.wert)} im Jahr vor Steuer.</p><p><b>Nicht eingerechnet:</b> Reparaturen, Betriebskosten, Versicherungen, Förderungen, Spesen für den Kredit und ob das Haus mehr oder weniger wert wird.</p><p>${teuerungstext}</p></details>`},
  quiz:[
    {f:'Das Haus kostet '+euro(PREIS)+'. Reicht dieser Betrag?',sagt:'Denk an die zwei Münzstapel.',a:[
      ['Ja, der Kaufpreis ist alles.',0,'Leider nicht. Steuer, Grundbuch, Vertrag und oft ein Makler kommen dazu.'],
      ['Nein, es kommen Nebenkosten dazu.',1,`Stimmt. In unserem Beispiel sind es rund ${euro(PREIS*NK/100)}.`],
      ['Ja, die Nebenkosten zahlt der Verkäufer.',0,'Nein, die meisten davon zahlt, wer kauft.']]},
    {f:'Du willst in drei Jahren kaufen. Was spricht gegen einen ETF für dieses Geld?',sagt:'Es geht um den Zeitpunkt.',a:[
      ['Er kann genau dann im Minus sein.',1,'Stimmt. In so kurzer Zeit fehlt die Zeit zum Warten.'],
      ['Gar nichts.',0,'Doch. In drei Jahren kann es deutlich weniger sein, und dann fehlt es beim Kauf.'],
      ['Man darf ihn erst nach zehn Jahren verkaufen.',0,'Nein, verkaufen geht meist jederzeit. Aber vielleicht mit Verlust.']]},
    {f:'Was bringt es, den Kredit schneller zurückzuzahlen?',sagt:'Noch eine, dann falle ich.',a:[
      ['Immer mehr als ein ETF.',0,'Nicht immer. Läuft es an der Börse gut, bringt der ETF mehr. Das weiß vorher aber niemand.'],
      ['Nichts, die Zinsen bleiben gleich.',0,'Doch. Wer früher zurückzahlt, zahlt weniger Zinsen.'],
      ['Ich spare sicher Zinsen.',1,'Stimmt. Das ist der Unterschied zum ETF, der bringt nur vielleicht etwas.']]}
  ],
  merke:['Zuerst der Notgroschen.','Danach gilt: Zurückzahlen bringt sicher etwas, der ETF nur vielleicht.']
};
}
