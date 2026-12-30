// Kapitel 11: Erste Schritte
{
const Z=ZAHLEN,B=Z.betrug,mio=n=>zahl(n,1)+'\u00a0Mio.\u00a0€',link=(a,t)=>`<a href="${a}" target="_blank" rel="noopener noreferrer">${t}</a>`;
// Text, ob es Betrug ist, warum. Alles erfunden, keine echten Firmen oder Personen.
const POST=[
  [`Hallo Karl! ${prozent(20)} Gewinn im Monat, garantiert und ohne Risiko. Nur noch heute!`,true,'Hoher Gewinn ohne Risiko, und dazu Zeitdruck. Das sind gleich zwei Warnzeichen.'],
  ['Dein neuer Kontoauszug ist da. Du findest ihn, wenn du dich wie gewohnt bei deiner Bank anmeldest.',false,'Kein Druck, kein Link und keine Frage nach Daten. Öffne die App deiner Bank trotzdem immer selbst.'],
  ['Hier ist deine Bank. Dein Depot wird gesperrt! Schick uns gleich dein Passwort und den Code vom Handy.',true,'Niemand Seriöser fragt nach deinem Passwort. Ruf im Zweifel selbst bei deiner Bank an.'],
  ['Danke für deine Anfrage. Im Anhang stehen alle Kosten. Der Wert kann fallen, du kannst Geld verlieren. Lass dir Zeit.',false,'Du hast selbst gefragt, Kosten und Risiko stehen offen da, und niemand drängt. Den Anbieter solltest du trotzdem nachschauen.']];
function nachrichten(el){
  const kasten=el.querySelector('.post');let i=0,gut=0;
  function zeig(springen){
    if(i===POST.length){kasten.innerHTML=`<h3 tabindex="-1">${gut} von ${POST.length} richtig erkannt</h3><p>${gut===POST.length?'Dir macht so schnell keiner etwas vor.':'Schau dir die Warnzeichen ruhig noch einmal an.'} Echte Nachrichten sind oft schwerer zu durchschauen. Im Zweifel nicht antworten.</p><button class="leise">Noch einmal</button>`;kasten.querySelector('button').onclick=()=>{i=gut=0;zeig(true);};}
    else{
      const [text,betrug,warum]=POST[i];
      kasten.innerHTML=`<h3 tabindex="-1">Nachricht ${i+1} von ${POST.length}</h3><p class="nachricht">${text}</p><div class="antworten zwei"><button>Betrug</button><button>In Ordnung</button></div><p class="erklaerung" aria-live="polite"></p><button class="leise" hidden>${i+1<POST.length?'Nächste Nachricht':'Ergebnis ansehen'}</button>`;
      const [b,o,w]=kasten.querySelectorAll('button');
      [b,o].forEach((k,n)=>k.onclick=()=>{const ok=betrug===!n;if(ok)gut++;k.className=ok?'richtig':'daneben';b.disabled=o.disabled=true;kasten.querySelector('.erklaerung').textContent=`${ok?'Genau.':betrug?'Vorsicht, das ist Betrug.':'Hier ist kein Warnzeichen dabei.'} ${warum}`;w.hidden=false;w.focus({preventScroll:true});w.scrollIntoView({block:'nearest'});});
      w.onclick=()=>{i++;zeig(true);};
    }
    if(springen)kasten.querySelector('h3').focus();
  }
  zeig();
}

INHALT[11]={
  foto:{datei:'kap11-handy',lage:'50% 52%',alt:'Eine Hand hält ein Handy mit leerem Bildschirm, daneben steht eine Tasse Kaffee',von:'Hanna Pad',link:'https://www.pexels.com/de-de/foto/kaffee-tasse-hand-technologie-7214476/'},
  einstieg:{text:'Klingt verlockend. Was würdest du ihm raten? (Karl und die Nachricht sind erfunden.)',sagt:'Bevor jemand Geld überweist, schauen wir uns das in Ruhe an.'},
  schritte:[
    {laune:'denkt',sagt:'Du musst kein Depot haben. Ein Nein ist auch eine gute Antwort.',
     html:`<h2>Was ein Depot ist</h2><p>Ein ${wort('depot','Depot')} ist ein Konto für Anteile, zum Beispiel für ${wort('aktie','Aktien')} oder ${wort('etf','ETFs')}. Fünf Fragen kannst du dir selbst stellen, bevor du über eines nachdenkst:</p><ol class="zeit"><li>Habe ich teure Schulden?</li><li>Habe ich einen ${wort('notgroschen','Notgroschen')}?</li><li>Wann brauche ich das Geld?</li><li>Wie ginge es mir, wenn die Hälfte weg wäre?</li><li>Verstehe ich, was ich kaufe?</li></ol>`},
    {laune:'froh',sagt:'Vor einer Bankpleite geschützt heißt nicht vor Verlusten geschützt.',
     html:`<h2>Und wenn die Bank pleitegeht?</h2><p>Anteile an einem ${wort('fonds','Fonds')} gehören dir und nicht der Bank. Geld, das am Konto zum Depot liegt, ist bei Banken in Österreich bis ${euro(Z.sicherung.wert)} gesichert.</p><div class="paar">${muenze('Anteile',125,'gehören dir')}${muenze(euro(Z.sicherung.wert),125,'am Konto gesichert')}</div>
     <p>Fällt der ${wort('kurs','Kurs')}, ersetzt dir das niemand.</p><details><summary>Genauer: wenn etwas fehlt</summary><p>Kann eine Bank die Wertpapiere trotzdem nicht herausgeben, gibt es bis zu ${euro(Z.entschaedigung.wert)} Entschädigung. ${quelle(Z.entschaedigung)}</p></details><p class="klein">${quelle(Z.miteigentum,Z.verrechnung)}</p>`},
    {laune:'staunt',sagt:'Schon eines davon reicht, um lieber die Finger davon zu lassen.',
     html:`<h2>So erkennst du Betrug</h2><ol class="zeit"><li>Hoher Gewinn bei wenig oder gar keinem Risiko</li><li>Jemand meldet sich unerwartet oder hat einen Geheimtipp</li><li>Es muss ganz schnell gehen</li><li>Jemand will dein Passwort oder einen Code</li></ol>
     <p class="hinweis"><strong>Zuerst nachschauen:</strong> Die Finanzmarktaufsicht (FMA) hat eine ${link('https://www.fma.gv.at/unternehmensdatenbank-suche/','Liste der erlaubten Anbieter')} und veröffentlicht ${link(Z.nachschauen.link,'Warnungen')}. Steht dort keine Warnung, heißt das noch nicht, dass ein Anbieter seriös ist.</p><p class="klein">${quelle(Z.warnzeichen)}</p>`}
  ],
  statistik:{laune:'staunt',sagt:'Das kann allen passieren. Schämen muss sich dafür niemand.',start:waehlbar(B.jahre.map(([j,n,s])=>`${j}: ${zahl(n)} gemeldete Fälle, zusammen ${mio(s)} Schaden.`),1),
    html:`<h2>${B.jahre[1][0]} meldeten Menschen in Österreich ${zahl(B.jahre[1][1])} Betrugsfälle.</h2><p>So viel Geld war weg:</p><p class="stand" aria-live="polite"></p>${balken(B.jahre.map(([j,n,s],i)=>['',[[`Schaden ${j}`,s,mio(s),i?'':'zweite']]]),B.jahre[1][2])}
    <p class="klein">Betrug bei Geldanlagen, nur Fälle, die der FMA gemeldet wurden. ${quelle(B)}</p>${tabelle(['Jahr','Fälle','Schaden'],B.jahre.map(([j,n,s])=>[j,zahl(n),mio(s)]))}`},
  ausprobieren:{name:'Betrug oder in Ordnung?',kurz:'Vier erfundene Nachrichten zum Üben.',laune:'denkt',sagt:'Lies genau. Achte auf Druck und auf Versprechen.',start:nachrichten,
    html:`<h2>Vier Nachrichten. Was meinst du?</h2><div class="post"></div><p class="klein">Alle Nachrichten sind erfunden.</p>`},
  quiz:[
    {f:'Was ist das deutlichste Warnzeichen?',sagt:'Die letzten drei Fragen in diesem Teil.',a:[
      ['Hoher Gewinn, garantiert ohne Risiko.',1,'Stimmt. So etwas gibt es nicht.'],
      ['Jemand erklärt die Kosten.',0,'Nein, das ist ein gutes Zeichen. Kosten sollen offen dastehen.'],
      ['Jemand sagt, dass man Geld verlieren kann.',0,'Nein, das ist ehrlich. Misstrauisch macht das Gegenteil.']]},
    {f:'Die Bank geht pleite. Was ist mit deinen Fondsanteilen?',sagt:'Wem gehören sie?',a:[
      ['Sie sind sofort weg.',0,'Nein. Sie gehören dir und nicht der Bank.'],
      ['Sie gehören weiter mir.',1,'Stimmt. Ihr Wert kann aber trotzdem fallen.'],
      ['Sie werden immer mehr wert.',0,'Nein. Der Wert hängt an den Firmen im Fonds und nicht an der Bank.']]},
    {f:'Was machst du, bevor du einem Anbieter Geld gibst?',sagt:'Noch eine, dann falle ich.',a:[
      ['Auf sein Lob im Internet vertrauen.',0,'Lieber nicht. Lob kann erfunden sein.'],
      ['Schnell überweisen, bevor es zu spät ist.',0,'Nein. Zeitdruck ist ein Warnzeichen.'],
      ['Bei der FMA nachschauen.',1,'Stimmt. Und auch ohne Warnung in Ruhe überlegen.']]}
  ],
  merke:['Hoher Gewinn ohne Risiko ist ein Warnzeichen.','Zuerst nachschauen, dann entscheiden.']
};
}
