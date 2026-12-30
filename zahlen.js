// Alle Zahlen der App an einem Ort, jede mit Quelle und Stand. Freigegeben mit STOPP-1-Geld-verstehen.md.
const VPI='https://www.statistik.at/fileadmin/pages/214/2_Verbraucherpreisindizes_ab_1990.ods',AK='https://www.arbeiterkammer.at/beratung/steuerundeinkommen/arbeitnehmerInnenveranlagung/',BMF='https://www.bmf.gv.at/themen/steuern/',EZB=r=>`https://data-api.ecb.europa.eu/service/data/MIR/M.AT.B.${r}.A.2250.EUR.N?lastNObservations=2&format=csvdata`,NAVI='https://finanznavi.gv.at/',GELESEN='29.12.2026';
const ZAHLEN={
  ausgaben:{kap:1,was:'Was Haushalte in Österreich 2024/25 im Schnitt ausgegeben haben',wert:4170,anteile:[['Wohnen und Energie',26.4],['Verkehr',13.6],['Essen',11.6],['Freizeit',11.4]],
    quelle:'STATISTIK AUSTRIA, eigene Bearbeitung',link:'https://www.statistik.at/fileadmin/announcement/2026/03/20260304Konsumerhebung202425.pdf',stand:'4.3.2026'},
  wohnen:{kap:1,was:'Anteil für Wohnen und Energie',wert:26.4,quelle:'STATISTIK AUSTRIA, Präsentation',link:'https://www.statistik.at/fileadmin/pages/339/2026-03-04_Praesentation-Konsumerhebung_2024_25.pdf',stand:'4.3.2026'},
  haushaltsbuch:{kap:1,was:'Wobei ein Haushaltsbuch hilft',quelle:'Finanznavi, Finanzportal des Bundes',link:NAVI+'themen/umgang-mit-geld/deine-finanzen-im-blick',stand:GELESEN},

  frist:{kap:2,was:'Fünf Jahre rückwirkend, FinanzOnline oder Formular L 1',jahre:5,quelle:'Finanzministerium',link:BMF+'arbeitnehmerveranlagung/verfahren-arbeitnehmerinnenveranlagung/arbeitnehmerinnenveranlagung.html',stand:GELESEN},
  automatisch:{kap:2,was:'Wann der Ausgleich automatisch kommt',quelle:'Finanzministerium',link:BMF+'arbeitnehmerveranlagung/verfahren-arbeitnehmerinnenveranlagung/antragslose-arbeitnehmerinnenveranlagung.html',stand:GELESEN},
  kleinesEinkommen:{kap:2,was:'Geld zurück ohne Lohnsteuer, Höchstbetrag für 2025',wert:487,quelle:'Finanzministerium',link:BMF+'arbeitnehmerveranlagung/steuertarif-steuerabsetzbetraege/absetzbetraege-niedrige-einkommen-negativsteuer.html',stand:GELESEN},
  pflicht:{kap:2,was:'Wer einreichen muss, Grenzen für 2025 und 2026',2025:14517,2026:14769,quelle:'Arbeiterkammer',link:AK+'Pflichtveranlagung.html',stand:GELESEN},
  zurueckziehen:{kap:2,was:'Antrag zurückziehen, Anmeldung bei FinanzOnline',quelle:'Arbeiterkammer',link:AK+'Antraege_an_das_Finanzamt.html',stand:GELESEN},
  ausgleiche:{kap:2,was:'Ergebnis der Steuerausgleiche für 2023',zurueck:92.8,nachzahlung:5.3,nichts:2,automatisch:32.1,euroZurueck:861,euroNach:1639,quelle:'STATISTIK AUSTRIA, eigene Bearbeitung',link:'https://www.statistik.at/fileadmin/publications/Bericht_ANV_2023.pdf',stand:GELESEN},

  preise:{kap:3,was:'Verbraucherpreise 2005 bis 2025, auf 2005 = 100 umgerechnet',ab:2005,
    werte:[100,101.5,103.7,107,107.5,109.5,113.1,115.9,118.2,120.1,121.2,122.3,124.8,127.3,129.3,131.2,134.8,146.4,157.8,162.4,168.2],
    quelle:'STATISTIK AUSTRIA, eigene Bearbeitung',link:VPI,stand:'17.12.2026'},
  schnitt:{kap:3,was:'Teuerung im Schnitt von 2005 bis 2025, in Prozent im Jahr',wert:2.6,quelle:'STATISTIK AUSTRIA, eigene Berechnung',link:VPI,stand:'17.12.2026'},
  niedrigste:{kap:3,was:'Niedrigste Teuerung in dieser Zeit, in Prozent',jahr:2009,wert:0.5,quelle:'STATISTIK AUSTRIA',link:VPI,stand:'17.12.2026'},
  hoechste:{kap:3,was:'Höchste Teuerung in dieser Zeit, in Prozent',jahr:2022,wert:8.6,quelle:'STATISTIK AUSTRIA',link:VPI,stand:'17.12.2026'},
  zuletzt:{kap:3,was:'Teuerung im November 2026, in Prozent',monat:'November 2026',wert:3.1,quelle:'STATISTIK AUSTRIA',link:'https://www.statistik.at/fileadmin/announcement/2026/12/20261217VPINovember2026.pdf',stand:'17.12.2026'},

  bank:{kap:4,was:'Was Banken mit Erspartem machen',quelle:'Finanznavi, Finanzportal des Bundes',link:NAVI+'themen/geld-und-zahlungen/geld-und-sein-preis',stand:GELESEN},
  sparzins:{kap:4,was:'Zinsen für Geld, das man jederzeit abheben kann, im Oktober 2026',wert:0.5,quelle:'Europäische Zentralbank',link:EZB('L21.A.R'),stand:GELESEN},
  gebunden:{kap:4,was:'Zinsen für Geld, das bis zu ein Jahr gebunden ist, im Oktober 2026',wert:2.52,quelle:'Europäische Zentralbank',link:EZB('L22.F.R'),stand:GELESEN},
  zinssteuer:{kap:4,was:'Steuer auf Zinsen am Sparbuch und Girokonto, in Prozent',wert:25,quelle:'Finanzministerium',link:BMF+'sparen-veranlagen/besteuerung-kapitalertraege-inland.html',stand:GELESEN},
  sicherung:{kap:4,was:'Was bei einer Bankpleite gesichert ist',wert:100000,sonderfall:500000,tage:7,quelle:'Einlagensicherung Austria',link:'https://www.einlagensicherung.at/de/prot-deposits.php',stand:GELESEN},

  ueberziehen:{kap:5,was:'Zinsen fürs Überziehen und ähnliche Kredite im Oktober 2026',wert:5.91,quelle:'Europäische Zentralbank',link:EZB('A2Z1.A.R'),stand:GELESEN},
  konsum:{kap:5,was:'Zinsen für neue Konsumkredite im Oktober 2026',wert:9.06,quelle:'Europäische Zentralbank',link:EZB('A2B.A.R'),stand:GELESEN},
  erspartes:{kap:5,was:'Lieber Erspartes verwenden als überziehen',quelle:'Finanznavi, Finanzportal des Bundes',link:NAVI+'themen/schulden-und-kredite/kreditarten-und-leasing',stand:GELESEN},
  notgroschen:{kap:5,was:'Wie groß ein Notgroschen sein soll, in Netto-Monatsgehältern',von:3,bis:6,quelle:'Finanznavi, Finanzportal des Bundes',link:NAVI+'jetzt-loslegen/tipps-fuer-deine-finanzentscheidungen',stand:GELESEN},
  beratung:{kap:5,was:'Kostenlose, staatlich anerkannte Schuldenberatung',quelle:'Finanznavi, Finanzportal des Bundes',link:NAVI+'themen/schulden-und-kredite/folgen-von-schulden-und-wege-heraus',stand:GELESEN}
};
