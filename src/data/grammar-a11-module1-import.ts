// Automatski pripremljeno iz Book 10.xlsx, kolone A-E.
// D određuje broj stranice, prazna D nastavlja prethodnu stranicu.
// Uključuje samo osam lekcija koje postoje u Excelu (pozicije 2-9).
export type GrammarExcelPage = {number:number;lines:string[]};
export type GrammarExcelLesson = {id:string;title:string;description:string;pages:GrammarExcelPage[]};
export const grammarA11Module1Imported: GrammarExcelLesson[] = [
  {
    "id": "grammar-A1.1-m01-l02",
    "title": "Formalno i neformalno obraćanje – du i Sie",
    "description": "Razumevanje razlike između neformalnog i formalnog obraćanja u nemačkom jeziku.",
    "pages": [
      {
        "number": 1,
        "lines": [
          "OBJAŠNJENJE",
          "U nemačkom jeziku postoje dva osnovna načina obraćanja: neformalni i formalni. Izbor zavisi od odnosa između sagovornika, situacije i stepena učtivosti."
        ]
      },
      {
        "number": 2,
        "lines": [
          "DU koristi se kada se obraćamo jednoj osobi neformalno. Najčešće se upotrebljava među prijateljima, članovima porodice, decom i osobama koje se dobro poznaju.",
          "SIE koristi se za formalno obraćanje jednoj ili više osoba. Često se koristi u poslovnom okruženju, u razgovoru sa nepoznatim osobama i u zvaničnim situacijama.",
          "Kod formalnog obraćanja SIE glagol se menja isto kao kod trećeg lica množine, odnosno koristi se oblik koji se završava na -en."
        ]
      },
      {
        "number": 3,
        "lines": [
          "PRIMERI",
          "• Wie heißt du? — Kako se zoveš?",
          "• Wie heißen Sie? — Kako se zovete?",
          "• Wo wohnst du? — Gde živiš?",
          "• Wo wohnen Sie? — Gde živite?",
          "• Kommst du aus Serbien? — Da li dolaziš iz Srbije?",
          "• Kommen Sie aus Serbien? — Da li dolazite iz Srbije?",
          "• Bist du müde? — Da li si umoran/umorna?",
          "• Sind Sie Herr Schmidt? — Da li ste Vi gospodin Šmit?"
        ]
      },
      {
        "number": 4,
        "lines": [
          "ZAPAMTI",
          "• DU je neformalno obraćanje jednoj osobi.",
          "• SIE je formalno obraćanje jednoj ili više osoba.",
          "• Formalno SIE uvek se piše velikim slovom.",
          "• Uz DU glagol najčešće dobija nastavak -st.",
          "• Uz formalno SIE koristi se glagolski oblik na -en."
        ]
      }
    ]
  },
  {
    "id": "grammar-A1.1-m01-l03",
    "title": "Glagolska lica i gramatička lica",
    "description": "Objašnjenje odnosa između ličnih zamenica, gramatičkih lica i promena glagola.",
    "pages": [
      {
        "number": 1,
        "lines": [
          "OBJAŠNJENJE",
          "U nemačkom jeziku postoje tri gramatička lica u jednini i tri gramatička lica u množini. Glagol menja svoj oblik u zavisnosti od lica uz koje se koristi. Ta promena naziva se konjugacija."
        ]
      },
      {
        "number": 2,
        "lines": [
          "Jednina:",
          "• Prvo lice – ICH (ja).",
          "• Drugo lice – DU (ti).",
          "• Treće lice – ER, SIE, ES (on, ona, ono).",
          "Množina:",
          "• Prvo lice – WIR (mi).",
          "• Drugo lice – IHR (vi).",
          "• Treće lice – SIE (oni/one)."
        ]
      },
      {
        "number": 3,
        "lines": [
          "Formalno SIE (Vi) koristi isti glagolski oblik kao treće lice množine.",
          "Kod pravilnih glagola u prezentu svaki gramatički oblik ima odgovarajući nastavak. Na primer, kod glagola LERNEN osnova je LERN-, a nastavci se dodaju prema licu."
        ]
      },
      {
        "number": 4,
        "lines": [
          "PRIMERI",
          "• Ich lerne Deutsch. — Ja učim nemački.",
          "• Du lernst Deutsch. — Ti učiš nemački.",
          "• Er lernt Deutsch. — On uči nemački.",
          "• Wir lernen Deutsch. — Mi učimo nemački.",
          "• Ihr lernt Deutsch. — Vi učite nemački.",
          "• Sie lernen Deutsch. — Oni uče nemački.",
          "• Sie lernen Deutsch. — Vi učite nemački. (formalno)"
        ]
      },
      {
        "number": 5,
        "lines": [
          "ZAPAMTI",
          "• Nemački ima tri gramatička lica u jednini i tri u množini.",
          "• Glagol menja oblik prema gramatičkom licu.",
          "• ER, SIE i ES koriste isti nastavak kod pravilnih glagola.",
          "• WIR, SIE i formalno SIE koriste oblik infinitiva."
        ]
      }
    ]
  },
  {
    "id": "grammar-A1.1-m01-l04",
    "title": "Osnova glagola i infinitiv",
    "description": "Upoznavanje sa infinitivom, glagolskom osnovom i njihovom ulogom u građenju prezenta.",
    "pages": [
      {
        "number": 1,
        "lines": [
          "OBJAŠNJENJE",
          "Infinitiv je osnovni oblik glagola, odnosno oblik koji pronalazimo u rečniku. U nemačkom jeziku veliki broj glagola u infinitivu završava se na -en, dok se manji broj završava na -n."
        ]
      },
      {
        "number": 2,
        "lines": [
          "Primeri infinitiva:",
          "• LERNEN – učiti.",
          "• MACHEN – raditi, praviti.",
          "• SPIELEN – igrati.",
          "• KAUFEN – kupovati.",
          "• SAMMELN – sakupljati."
        ]
      },
      {
        "number": 3,
        "lines": [
          "Da bismo kod pravilnih glagola napravili prezent, najčešće uklanjamo nastavak -en ili -n iz infinitiva. Tako dobijamo glagolsku osnovu.",
          "Primer:",
          "LERNEN → LERN",
          "MACHEN → MACH",
          "SPIELEN → SPIEL",
          "Na glagolsku osnovu dodaju se nastavci koji zavise od gramatičkog lica. Na taj način nastaju različiti oblici istog glagola."
        ]
      },
      {
        "number": 4,
        "lines": [
          "PRIMERI",
          "• lernen → lern- — učiti → osnova lern-.",
          "• machen → mach- — raditi → osnova mach-.",
          "• spielen → spiel- — igrati → osnova spiel-.",
          "• Ich lerne Deutsch. — Ja učim nemački.",
          "• Du machst Sport. — Ti se baviš sportom.",
          "• Wir spielen Fußball. — Mi igramo fudbal."
        ]
      },
      {
        "number": 5,
        "lines": [
          "ZAPAMTI",
          "• Infinitiv je osnovni oblik glagola.",
          "• Većina nemačkih glagola završava se na -en.",
          "• Kod pravilnih glagola nastavak -en se uklanja kako bi se dobila osnova.",
          "• Na osnovu se dodaju nastavci za odgovarajuće gramatičko lice."
        ]
      }
    ]
  },
  {
    "id": "grammar-A1.1-m01-l05",
    "title": "Nastavci pravilnih glagola u prezentu",
    "description": "Objašnjenje nastavaka pravilnih glagola u prezentu i pravila njihovog dodavanja na glagolsku osnovu.",
    "pages": [
      {
        "number": 1,
        "lines": [
          "OBJAŠNJENJE",
          "Pravilni glagoli u prezentu grade se tako što se na glagolsku osnovu dodaje odgovarajući nastavak. Nastavak zavisi od lične zamenice, odnosno gramatičkog lica."
        ]
      },
      {
        "number": 2,
        "lines": [
          "Osnovni nastavci su:",
          "• ICH – -e",
          "• DU – -st",
          "• ER/SIE/ES – -t",
          "• WIR – -en",
          "• IHR – -t",
          "• SIE – -en",
          "• SIE (formalno) – -en"
        ]
      },
      {
        "number": 3,
        "lines": [
          "PRIMERI",
          "• Ich lerne Deutsch. — Ja učim nemački.",
          "• Du lernst Deutsch. — Ti učiš nemački.",
          "• Er lernt Deutsch. — On uči nemački.",
          "• Sie lernt Deutsch. — Ona uči nemački.",
          "• Es lernt schnell. — Ono brzo uči.",
          "• Wir lernen Deutsch. — Mi učimo nemački.",
          "• Ihr lernt Deutsch. — Vi učite nemački.",
          "• Sie lernen Deutsch. — Oni uče nemački.",
          "• Lernen Sie Deutsch? — Da li učite nemački? (formalno)"
        ]
      },
      {
        "number": 4,
        "lines": [
          "ZAPAMTI",
          "• Osnovni nastavci su -e, -st, -t, -en, -t i -en.",
          "• ER, SIE i ES imaju isti nastavak kod pravilnih glagola.",
          "• WIR, SIE i formalno SIE koriste oblik koji je jednak infinitivu.",
          "• Nastavak se dodaje na glagolsku osnovu, a ne na ceo infinitiv."
        ]
      }
    ]
  },
  {
    "id": "grammar-A1.1-m01-l06",
    "title": "Konjugacija pravilnih glagola u jednini",
    "description": "Prikaz promene pravilnih glagola u prvom, drugom i trećem licu jednine.",
    "pages": [
      {
        "number": 1,
        "lines": [
          "OBJAŠNJENJE",
          "U nemačkom jeziku pravilni glagoli menjaju svoj oblik prema licu. U jednini postoje tri oblika: prvo lice ICH, drugo lice DU i treće lice ER/SIE/ES."
        ]
      },
      {
        "number": 2,
        "lines": [
          "Kod pravilnih glagola na osnovu se dodaju sledeći nastavci:",
          "• ICH – -e",
          "• DU – -st",
          "• ER/SIE/ES – -t",
          "Primer je glagol MACHEN (raditi, praviti). Njegova osnova je MACH-.",
          "• ICH MACHE",
          "• DU MACHST",
          "• ER/SIE/ES MACHT",
          "Ovaj obrazac važi za veliki broj pravilnih glagola u nemačkom jeziku."
        ]
      },
      {
        "number": 3,
        "lines": [
          "PRIMERI",
          "• Ich mache meine Hausaufgaben. — Radim domaći zadatak.",
          "• Du machst deine Hausaufgaben. — Radiš domaći zadatak.",
          "• Er macht seine Hausaufgaben. — On radi domaći zadatak.",
          "• Ich spiele Fußball. — Igram fudbal.",
          "• Du spielst Fußball. — Igraš fudbal.",
          "• Sie spielt Fußball. — Ona igra fudbal.",
          "• Es regnet heute. — Danas pada kiša."
        ]
      },
      {
        "number": 4,
        "lines": [
          "ZAPAMTI",
          "• U prvom licu jednine dodaje se -e.",
          "• U drugom licu jednine dodaje se -st.",
          "• U trećem licu jednine dodaje se -t.",
          "• ER, SIE i ES koriste isti oblik pravilnog glagola."
        ]
      }
    ]
  },
  {
    "id": "grammar-A1.1-m01-l07",
    "title": "Konjugacija pravilnih glagola u množini",
    "description": "Prikaz promene pravilnih glagola u prvom, drugom i trećem licu množine i formalnom obraćanju.",
    "pages": [
      {
        "number": 1,
        "lines": [
          "OBJAŠNJENJE",
          "U nemačkom jeziku pravilni glagoli u množini imaju tri osnovna oblika, u zavisnosti od lične zamenice.",
          "• WIR – nastavak -en.",
          "• IHR – nastavak -t.",
          "• SIE – nastavak -en.",
          "• SIE (formalno) – nastavak -en."
        ]
      },
      {
        "number": 2,
        "lines": [
          "Kod WIR, SIE i formalnog SIE glagolski oblik jednak je infinitivu. Kod IHR koristi se isti nastavak kao kod trećeg lica jednine.",
          "Primer glagola SPIELEN:",
          "• WIR SPIELEN",
          "• IHR SPIELT",
          "• SIE SPIELEN"
        ]
      },
      {
        "number": 3,
        "lines": [
          "PRIMERI",
          "• Wir spielen Tennis. — Mi igramo tenis.",
          "• Ihr spielt Tennis. — Vi igrate tenis.",
          "• Sie spielen Tennis. — Oni igraju tenis.",
          "• Sie spielen Tennis. — Vi igrate tenis. (formalno)",
          "• Wir wohnen in München. — Mi živimo u Minhenu.",
          "• Ihr wohnt in Berlin. — Vi živite u Berlinu.",
          "• Sie wohnen in Deutschland. — Oni žive u Nemačkoj."
        ]
      },
      {
        "number": 4,
        "lines": [
          "ZAPAMTI",
          "• WIR koristi nastavak -en.",
          "• IHR koristi nastavak -t.",
          "• SIE koristi nastavak -en.",
          "• Formalno SIE takođe koristi nastavak -en.",
          "• Oblik glagola kod WIR i SIE jednak je infinitivu."
        ]
      }
    ]
  },
  {
    "id": "grammar-A1.1-m01-l08",
    "title": "Promene kod glagola koji se završavaju na -t i -d",
    "description": "Objašnjenje dodatnog slova E kod pojedinih pravilnih glagola radi lakšeg izgovora.",
    "pages": [
      {
        "number": 1,
        "lines": [
          "OBJAŠNJENJE",
          "Neki pravilni nemački glagoli imaju osnovu koja se završava na -t ili -d. Kada se na takvu osnovu dodaju određeni nastavci, ubacuje se dodatno slovo -e- radi lakšeg izgovora.",
          "Ova promena najčešće se javlja u drugom licu jednine (DU), trećem licu jednine (ER/SIE/ES) i drugom licu množine (IHR)."
        ]
      },
      {
        "number": 2,
        "lines": [
          "Primer glagola ARBEITEN:",
          "• Osnova: ARBEIT-",
          "• DU ARBEITEST",
          "• ER ARBEITET",
          "• IHR ARBEITET"
        ]
      },
      {
        "number": 3,
        "lines": [
          "Primer glagola REDEN:",
          "• Osnova: RED-",
          "• DU REDEST",
          "• ER REDET",
          "• IHR REDET",
          "Dodatno -e- pojavljuje se između osnove i nastavka kako bi se izbegao težak spoj suglasnika."
        ]
      },
      {
        "number": 4,
        "lines": [
          "PRIMERI",
          "• Ich arbeite heute. — Danas radim.",
          "• Du arbeitest heute. — Danas radiš.",
          "• Er arbeitet heute. — On danas radi.",
          "• Ihr arbeitet zusammen. — Vi radite zajedno.",
          "• Ich rede mit Anna. — Razgovaram sa Anom.",
          "• Du redest sehr schnell. — Govoriš veoma brzo.",
          "• Er redet viel. — On mnogo priča."
        ]
      },
      {
        "number": 5,
        "lines": [
          "ZAPAMTI",
          "• Kod osnova koje se završavaju na -t ili -d često se dodaje dodatno -e-.",
          "• Tipični oblici su DU -est, ER/SIE/ES -et i IHR -et.",
          "• Dodatno -e- olakšava izgovor.",
          "• Ne primenjuje se na sve glagole, već na određene glagolske osnove."
        ]
      }
    ]
  },
  {
    "id": "grammar-A1.1-m01-l09",
    "title": "Sistematizacija ličnih zamenica i konjugacije",
    "description": "Povezivanje ličnih zamenica sa pravilnim glagolskim nastavcima u prezentu.",
    "pages": [
      {
        "number": 1,
        "lines": [
          "OBJAŠNJENJE",
          "U nemačkom jeziku lična zamenica određuje oblik glagola koji koristimo u rečenici. Da bismo pravilno konjugovali glagol, prvo prepoznajemo ličnu zamenicu, zatim određujemo glagolsku osnovu i na kraju dodajemo odgovarajući nastavak."
        ]
      },
      {
        "number": 2,
        "lines": [
          "Kod pravilnih glagola osnovni sistem izgleda ovako:",
          "• ICH – osnova + -e",
          "• DU – osnova + -st",
          "• ER/SIE/ES – osnova + -t",
          "• WIR – osnova + -en",
          "• IHR – osnova + -t",
          "• SIE – osnova + -en",
          "• SIE (formalno) – osnova + -en"
        ]
      },
      {
        "number": 3,
        "lines": [
          "Na primer, glagol LERNEN ima osnovu LERN-. Kada dodamo nastavke, dobijamo sve oblike prezenta.",
          "Važno je razumeti da se isti princip primenjuje na veliki broj pravilnih glagola, kao što su MACHEN, SPIELEN, WOHNEN i KAUFEN. Ipak, postoje i nepravilni glagoli koji menjaju osnovu i ne prate u potpunosti ovaj obrazac."
        ]
      },
      {
        "number": 4,
        "lines": [
          "PRIMERI",
          "• Ich lerne Deutsch. — Ja učim nemački.",
          "• Du lernst Deutsch. — Ti učiš nemački.",
          "• Sie lernt Deutsch. — Ona uči nemački.",
          "• Wir lernen Deutsch. — Mi učimo nemački.",
          "• Ihr lernt Deutsch. — Vi učite nemački.",
          "• Sie lernen Deutsch. — Oni uče nemački.",
          "• Ich wohne in München. — Živim u Minhenu.",
          "• Du machst Sport. — Baviš se sportom.",
          "• Wir spielen zusammen. — Igramo se zajedno."
        ]
      },
      {
        "number": 5,
        "lines": [
          "ZAPAMTI",
          "• Lična zamenica i glagolski oblik moraju se slagati.",
          "• Prvo prepoznaj ličnu zamenicu.",
          "• Zatim pronađi osnovu glagola.",
          "• Na kraju dodaj odgovarajući nastavak.",
          "• Pravilni glagoli prate osnovni sistem nastavaka, dok nepravilni mogu menjati osnovu."
        ]
      }
    ]
  }
] as GrammarExcelLesson[];
