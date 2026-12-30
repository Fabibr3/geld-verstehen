// Bilder, Statistiken und Rechner, die mehrere Kapitel verwenden
const wort=(schluessel,text)=>`<button class="wort" data-wort="${schluessel}">${text}</button>`;
const quelle=(...z)=>`Quelle: ${[...new Set(z.map(x=>x.quelle))].join(' und ')}, Stand ${z[0].stand}`;
const muenze=(text,groesse,unten='')=>`<div><i class="taler" style="width:${groesse}px;height:${groesse}px;font-size:${Math.round(groesse/(text.length>8?6.4:text.length>6?5.6:4))}px">${text}</i>${unten}</div>`;
const stapel=(anzahl,wert,unten)=>`<div><svg width="86" height="${anzahl*8+4}" viewBox="0 0 86 ${anzahl*8+4}" aria-hidden="true">${Array.from({length:anzahl},(_,i)=>`<rect x="${3+i*7%5}" y="${(anzahl-1-i)*8+2}" width="78" height="6.5" rx="3.2" fill="var(--kupfer)" stroke="var(--rand)"/>`).join('')}</svg><b>${wert}</b><span>${unten}</span></div>`;
const reihe=(anzahl,text,wert,art='')=>`<div class="reihe ${art}"><p><span>${text}</span><b>${wert}</b></p><div aria-hidden="true">${'<i></i>'.repeat(anzahl)}</div></div>`;
const tabelle=(kopf,zeilen)=>`<details><summary>Alle Zahlen</summary><table><thead><tr>${kopf.map(k=>`<th scope="col">${k}</th>`).join('')}</tr></thead><tbody>${zeilen.map(z=>`<tr>${z.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></details>`;
// Waagrechte Balken. Eine Gruppe ist [Name, [[Text, Wert, Anzeige, Art], …]] und lässt sich antippen.
const balken=(gruppen,max)=>`<div class="balken">${gruppen.map(([name,teile],i)=>`<button data-i="${i}" aria-pressed="false">${name?`<strong>${name}</strong>`:''}${teile.map(([t,w,a,art])=>`<span><span>${t}</span><b>${a}</b></span><i class="${art||''}" style="width:${w/max*100}%"></i>`).join('')}</button>`).join('')}</div>`;
// Antippen zeigt den passenden Satz
const waehlbar=(texte,wahl=0)=>el=>{
  const alle=[...el.querySelectorAll('[data-i]')],zeig=i=>{alle.forEach(x=>x.matches('button')?x.setAttribute('aria-pressed',+x.dataset.i===i):x.classList.toggle('an',+x.dataset.i===i));el.querySelector('.stand').textContent=texte[i];};
  el.addEventListener('click',e=>{const x=e.target.closest('[data-i]');if(x)zeig(+x.dataset.i);});zeig(wahl);
};
// Linien über die Jahre: antippen, ziehen oder Pfeiltasten
const linie=({reihen,ab,max,teilung,marken,links,satz})=>el=>{
  const letzter=reihen[0].length-1,svg=el.querySelector('svg'),stand=el.querySelector('.stand');let wahl=letzter,X;
  function male(){
    const B=Math.max(260,el.clientWidth),H=B>560?320:236,r=16,o=30,u=30,h=H-o-u;X=i=>links+i*(B-links-r)/letzter;const Y=v=>o+h-v/max*h,pfad=w=>w.map((v,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(v).toFixed(1)).join('');
    const x=X(wahl),y=Y(reihen[0][wahl]),halb=euro(reihen[0][wahl]).length*5.6;
    svg.setAttribute('viewBox',`0 0 ${B} ${H}`);svg.style.height=H+'px';
    svg.innerHTML=Array.from({length:max/teilung+1},(_,i)=>i*teilung).map(v=>`<path class="gitter" d="M${links} ${Y(v)}H${B-r}"/><text class="achse" x="${links-8}" y="${Y(v)+5}" text-anchor="end">${v===max?euro(v):zahl(v)}</text>`).join('')
      +marken.map(i=>`<text class="achse" x="${X(i)}" y="${H-7}" text-anchor="${i===letzter?'end':'middle'}">${ab+i}</text>`).join('')
      +`<path class="flaeche" d="${pfad(reihen[0])}V${Y(0)}H${links}Z"/>`+reihen.map((w,i)=>`<path class="linie ${i?'zweite':''}" d="${pfad(w)}"/>`).reverse().join('')
      +`<path class="faden" d="M${x} ${y}V${Y(0)}"/>`+reihen.map((w,i)=>`<circle class="punkt ${i?'zweite':''}" cx="${x}" cy="${Y(w[wahl])}" r="${i?6:8}"/>`).reverse().join('')
      +`<text class="wert" x="${Math.min(B-r+10-halb,Math.max(links+halb,x))}" y="${y-15}" text-anchor="middle">${euro(reihen[0][wahl])}</text>`;
    const t=satz(wahl);stand.textContent=t;svg.setAttribute('aria-valuenow',ab+wahl);svg.setAttribute('aria-valuetext',t);
  }
  const nimm=w=>{w=Math.max(0,Math.min(letzter,w));if(w!==wahl){wahl=w;male();}},zeig=e=>nimm(Math.round((e.clientX-svg.getBoundingClientRect().left-X(0))/(X(1)-X(0))));
  svg.addEventListener('pointerdown',zeig);svg.addEventListener('pointermove',zeig);
  svg.addEventListener('keydown',e=>{const z={ArrowLeft:wahl-1,ArrowDown:wahl-1,ArrowRight:wahl+1,ArrowUp:wahl+1,Home:0,End:letzter}[e.key];if(z!==undefined){e.preventDefault();nimm(z);}});
  new ResizeObserver(()=>el.clientWidth&&male()).observe(el);
};
const linienbild=(ab,bis)=>`<div class="statistik"><p class="stand" aria-live="polite"></p><svg tabindex="0" role="slider" aria-label="Jahr" aria-valuemin="${ab}" aria-valuemax="${bis}"></svg></div>`;

// Eingaben der Rechner. Was man einstellt, merkt sich das Gerät (stand und merke stehen in app.js).
const regler=(name,text,min,max,schritt,wert)=>`<label class="regler"><span>${text}</span><output data-w="${name}"></output><input type="range" name="${name}" min="${min}" max="${max}" step="${schritt}" value="${wert}"></label>`;
const feld=(name,text,wert)=>`<label class="feld"><span>${text}</span><span><input name="${name}" inputmode="decimal" autocomplete="off" maxlength="12" value="${zahl(wert)}"> €</span></label>`;
const schalter=(name,text,wahl)=>`<fieldset class="umschalt"><legend class="klein">${text}</legend>${wahl.map(([w,t],i)=>`<label><input type="radio" name="${name}" value="${w}"${i?'':' checked'}><span>${t}</span></label>`).join('')}</fieldset>`;
const teuerungswahl=schalter('teuerung','Wie schnell die Preise steigen:',[ZAHLEN.schnitt.wert,2].map(t=>[t,`${prozent(t)} im Jahr`]));
const teuerungstext=`${prozent(ZAHLEN.schnitt.wert)} ist der Schnitt in Österreich seit ${ZAHLEN.preise.ab}, ${prozent(2)} sind zum Vergleich.`;
const rechner=(nr,neu)=>el=>{
  const felder=[...el.querySelectorAll('input[name]')],alt=(stand.eingaben||{})[nr]||{},setze=(n,t)=>el.querySelector(`[data-w=${n}]`).textContent=t;
  felder.forEach(f=>{const w=alt[f.name];if(typeof w!=='string')return;if(f.type!=='radio')f.value=w;else if(f.value===w)f.checked=true;});
  function male(){
    const w={};felder.forEach(f=>{if(f.type!=='radio')w[f.name]=f.type==='range'?+f.value:betrag(f.value);else if(f.checked)w[f.name]=+f.value;});
    neu(w,setze,el);
    felder.forEach(f=>{if(f.type!=='range')return;f.style.setProperty('--p',(f.value-f.min)/(f.max-f.min)*100+'%');const o=f.closest('label')?.querySelector('output');if(o)f.setAttribute('aria-valuetext',o.textContent);});
  }
  el.addEventListener('input',()=>{
    const w={};felder.forEach(f=>{if(f.type!=='radio'||f.checked)w[f.name]=f.value;});
    if(!stand.eingaben||typeof stand.eingaben!=='object')stand.eingaben={};stand.eingaben[nr]=w;merke();male();});
  const zurueck=el.querySelector('[data-zurueck]');if(zurueck)zurueck.onclick=()=>{felder.forEach(f=>{f.value=f.defaultValue;f.checked=f.defaultChecked;});if(stand.eingaben)delete stand.eingaben[nr];merke();male();};
  male();
};
