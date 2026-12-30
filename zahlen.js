// Alle Zahlen der App an einem Ort, jede mit Quelle und Stand. Freigegeben mit STOPP-1-Geld-verstehen.md, STOPP-1-Etappe-2.md und STOPP-1-Etappe-3.md.
const VPI='https://www.statistik.at/fileadmin/pages/214/2_Verbraucherpreisindizes_ab_1990.ods',AK='https://www.arbeiterkammer.at/beratung/steuerundeinkommen/arbeitnehmerInnenveranlagung/',BMF='https://www.bmf.gv.at/themen/steuern/',EZB=r=>`https://data-api.ecb.europa.eu/service/data/MIR/M.AT.B.${r}.A.2250.EUR.N?lastNObservations=2&format=csvdata`,NAVI='https://finanznavi.gv.at/',GELESEN='29.12.2026';
const HEUTE='30.12.2026',FMA='https://redenwiruebergeld.fma.gv.at/',RIS='https://www.jusline.at/gesetz/',TEST='https://www.test.de/',ESMA='https://www.dirittobancario.it/wp-content/uploads/2026/03/ESMA-Costs-and-Performance-of-EU-Retail-Investment-Products-2025.pdf',DAI='https://www.dai.de/fileadmin/user_upload/251231_MSCI_World-Rendite-Dreick_50_Jahre_Sparplan_Web.pdf';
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
  beratung:{kap:5,was:'Kostenlose, staatlich anerkannte Schuldenberatung',quelle:'Finanznavi, Finanzportal des Bundes',link:NAVI+'themen/schulden-und-kredite/folgen-von-schulden-und-wege-heraus',stand:GELESEN},

  absturz:{kap:7,was:'Aktien weltweit ab September 2000: Verlust knapp 60 %, erst am 5.11.2013 wieder am alten Stand',verlust:60,jahre:13.1,quelle:'Stiftung Warentest',link:TEST+'Investieren-in-Aktienfonds-und-ETF-Die-schlimmsten-Boersencrashs-5585045-0/',stand:HEUTE},
  corona:{kap:7,was:'Nach dem Corona-Absturz 2020 rund ein Dreivierteljahr bis zur Erholung',jahre:0.75,quelle:'Stiftung Warentest',link:TEST+'MSCI-World-Index-5886867-5886872/',stand:HEUTE},
  // Prozent im Jahr bei monatlichem Sparen, alle Zeiträume von 1975 bis 2025
  sparzeiten:{kap:7,was:'Schlechtester, durchschnittlicher und bester Zeitraum beim monatlichen Sparen in Aktien weltweit, 1975 bis 2025, vor Kosten und Steuer',jahre:[1,5,10,15,20,25,30],schlecht:[-42.2,-13,-6.2,-0.7,2.2,3.8,6.2],mittel:[9.9,10.5,9.7,8.9,8.6,8,7.9],gut:[51.7,29.9,20.3,15.5,15.4,13.8,10.1],
    quelle:'Deutsches Aktieninstitut, Euro-Beträge selbst gerechnet',link:DAI,stand:HEUTE},
  lang:{kap:7,was:'Was Aktien weltweit im Schnitt im Jahr mehr brachten als die Teuerung, seit 1900 und seit 2000',seit1900:5.2,seit2000:3.5,quelle:'Universität Cambridge',link:'https://www.jbs.cam.ac.uk/2025/report-stocks-have-far-outperformed-over-the-past-125-years/',stand:HEUTE},

  etf:{kap:8,was:'Was ein ETF und ein Index sind, ausschüttend und thesaurierend',quelle:'Finanzmarktaufsicht (FMA)',link:FMA+'was-ist-ein-etf/',stand:HEUTE},

  bausparen:{kap:9,was:'Bausparprämie 2027: 1,5 % auf höchstens 1.200 € im Jahr',wert:18,quelle:'Finanzministerium',link:'https://findok.bmf.gv.at/findok/iwg/84/84736/84736.1.pdf',stand:HEUTE},
  bausparende:{kap:9,was:'Was passiert, wenn man vorzeitig aus dem Bausparen aussteigt',quelle:'Arbeiterkammer Oberösterreich',link:'https://ooe.arbeiterkammer.at/beratung/konsumentenschutz/geld/geldanlage/Banken-kuendigen-Sparvertraege.html',stand:HEUTE},
  bausparsteuer:{kap:9,was:'25 % Steuer auf Zinsen von Geldeinlagen, 27,5 % auf Anleihen und Fonds. Dass Bausparzinsen als Geldeinlage zählen, ist eine eigene Auslegung',quelle:'§ 27a Einkommensteuergesetz',link:RIS+'estg/paragraf/27a',stand:HEUTE},
  anleihen:{kap:9,was:'Was Anleihen-Fonds in der EU 2022 im Schnitt verloren haben, je nach Art 5,3 bis 10,3 %',wert:10.3,quelle:'EU-Aufsicht ESMA',link:ESMA,stand:HEUTE},
  gold:{kap:9,was:'Gold fiel von Jänner 1980 bis Juli 1999 um 62 %, in US-Dollar',wert:62,quelle:'Weltbank (Lizenz CC BY 4.0), eigene Berechnung',link:'https://thedocs.worldbank.org/en/doc/74e8be41ceb20fa0da750cda2f6b9e4e-0050012026/related/CMO-Historical-Data-Monthly.xlsx',stand:HEUTE},
  goldhandel:{kap:9,was:'Gold schwankt stark und wird in US-Dollar gehandelt',quelle:'Finanzmarktaufsicht (FMA)',link:FMA+'gold-und-goldsparplaene/',stand:HEUTE},
  goldsteuer:{kap:9,was:'Echtes Gold: nach mehr als einem Jahr keine Steuer auf den Gewinn',quelle:'§ 31 Einkommensteuergesetz',link:RIS+'estg/paragraf/31',stand:HEUTE},
  immobilien:{kap:9,was:'Wohnungen und Häuser in Österreich, drittes Quartal 2022 bis Ende 2025: 3,3 % billiger',wert:3.3,quelle:'Nationalbank, berichtet von ORF',link:'https://orf.at/stories/3418582/',stand:'29.1.2026'},

  fondskosten:{kap:10,was:'Laufende Kosten im Jahr für Privatanleger im EU-Schnitt 2020 bis 2024: Aktien-ETFs 0,5 %, andere Aktienfonds 1,9 %',etf:0.5,andere:1.9,quelle:'EU-Aufsicht ESMA',link:ESMA,stand:'3.3.2026'},
  kest:{kap:10,was:'Steuer auf Ausschüttungen und Verkaufsgewinne, in Prozent, und wer sie abzieht',wert:27.5,quelle:'Finanzministerium',link:BMF+'sparen-veranlagen/besteuerung-kapitalertraege-inland.html',stand:HEUTE},
  jaehrlich:{kap:10,was:'Bei Fonds ist ein Teil der Erträge jedes Jahr steuerpflichtig, auch ohne Auszahlung',quelle:'§ 186 Investmentfondsgesetz',link:RIS+'invfg_2011/paragraf/186',stand:HEUTE},
  // Prozentpunkte im Jahr über oder unter dem Schnitt: Einer von zehn echten Zeiträumen war noch schlechter oder noch besser
  spannen:{kap:10,was:'Schlechter und guter Verlauf im ETF-Rechner, aus allen Sparzeiträumen von 1975 bis 2025',jahre:[1,5,10,15,20,25,30],schlecht:[-22.1,-13,-6.6,-5.8,-3.9,-2.8,-1.7],gut:[21.6,9.9,7.2,4,4.8,2.2,1.5],
    quelle:'Deutsches Aktieninstitut, eigene Auswertung',link:DAI,stand:HEUTE},

  miteigentum:{kap:11,was:'Fondsanteile gehören den Anlegern, nicht der Bank',quelle:'§ 46 Investmentfondsgesetz',link:RIS+'invfg_2011/paragraf/46',stand:HEUTE},
  entschaedigung:{kap:11,was:'Bis zu 20.000 €, wenn eine Bank Wertpapiere nicht herausgeben kann',wert:20000,quelle:'§ 46 und § 47 Einlagensicherungsgesetz',link:RIS+'esaeg/paragraf/47',stand:HEUTE},
  verrechnung:{kap:11,was:'Auch Geld am Konto zum Depot ist bis 100.000 € gesichert, bei Banken in Österreich',quelle:'Einlagensicherung Austria',link:'https://www.einlagensicherung.at/',stand:HEUTE},
  betrug:{kap:11,was:'Gemeldete Betrugsfälle und Schaden in Millionen Euro, 2024 und 2025',jahre:[[2024,853,15.5],[2025,843,19.6]],quelle:'FMA, berichtet von ORF',link:'https://orf.at/stories/3416246/',stand:HEUTE},
  warnzeichen:{kap:11,was:'Woran man Anlagebetrug erkennt',quelle:'Finanzmarktaufsicht (FMA)',link:FMA+'achtung_anlagebetrug/',stand:HEUTE},
  nachschauen:{kap:11,was:'Keine Warnung heißt nicht, dass ein Anbieter seriös ist',quelle:'oesterreich.gv.at',link:'https://www.oesterreich.gv.at/de/themen/steuern_und_finanzen/services_fuer_anleger/investorenwarnungen',stand:HEUTE},

  wohnkredit:{kap:12,was:'Zinsen für neue Wohnkredite im Oktober 2026: 3,71 %',wert:3.7,quelle:'Europäische Zentralbank',link:EZB('A2C.A.R'),stand:HEUTE},
  wohnspanne:{kap:12,was:'Niedrigster und höchster Schnitt bei Wohnkrediten seit 2005',tief:1.18,hoch:5.62,quelle:'Europäische Zentralbank, ganze Reihe',link:EZB('A2C.A.R').replace(/lastN\w+=2/,'startPeriod=2005-01'),stand:HEUTE},
  nebenkosten:{kap:12,was:'Grunderwerbsteuer, Grundbuch, Makler und Pfandrecht beim Hauskauf, in Prozent',steuer:3.5,grundbuch:1.1,makler:3.6,pfand:1.2,quelle:'Arbeiterkammer Niederösterreich',link:'https://noe.arbeiterkammer.at/beratung/konsumentenschutz/wohnen/eigentum/Nebenkosten-Wohnungskauf.html',stand:HEUTE},
  befreiung:{kap:12,was:'Die Befreiung von den Grundbuchgebühren fürs eigene Zuhause ist mit 30.6.2026 ausgelaufen',quelle:'Kanzlei Brandauer',link:'https://brandauer-rechtsanwaelte.at/2026/01/06/grundbuchgebuehrenbefreiung-2024-2026-in-oesterreich-wer-profitiert-welche-fallen-gibt-es/',stand:HEUTE},
  zurueckzahlen:{kap:12,was:'Einen Wohnkredit darf man früher zurückzahlen, und was die Bank dafür höchstens verlangen darf',wert:3,ende:.5,bisher:1,frei:10000,quelle:'§ 20 Hypothekar- und Immobilienkreditgesetz, Fassung ab 1.1.2027',link:'https://ris.bka.gv.at/Dokumente/Bundesnormen/NOR40279827/NOR40279827.pdf',stand:HEUTE},
  abwann:{kap:12,was:'Die neuen Regeln gelten nur für Kreditverträge ab 1.1.2027',quelle:'§ 31 Hypothekar- und Immobilienkreditgesetz',link:RIS+'hikrg/paragraf/31',stand:HEUTE},
  leistbar:{kap:12,was:'Richtwerte der Finanzmarktaufsicht: Kredit höchstens 90 % vom Wert, Rate höchstens 40 % vom Nettoeinkommen, höchstens 35 Jahre',kredit:90,rate:40,jahre:35,quelle:'Extrajournal',link:'https://extrajournal.net/2025/06/26/kredit-verordnung-kim-laeuft-aus-fma-fordert-per-rundschreiben-hausverstand/',stand:HEUTE}
};
