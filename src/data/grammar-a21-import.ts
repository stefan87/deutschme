// DeutschMe A2.1: all 100 lessons from A2.1 ISPRAVLJEN.csv.
// Original lesson IDs preserved.
import type { GrammarExcelLesson } from "./grammar-a11-module1-import";
export type GrammarA21Module = {id:string;title:string;lessons:GrammarExcelLesson[]};
export const grammarA21Modules: GrammarA21Module[] = [
  {
    "id": "grammar-A2.1-m01",
    "title": "Perfekt – građenje i upotreba",
    "lessons": [
      {
        "id": "grammar-A2.1-m01-l01",
        "title": "Šta je Perfekt?",
        "description": "Perfekt je prošlo vreme koje se veoma često koristi u svakodnevnom govoru. Gradi se pomoću pomoćnog glagola haben ili sein u prezentu i participa II glavnog glagola.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Perfekt je prošlo vreme koje se veoma često koristi u svakodnevnom govoru. Gradi se pomoću pomoćnog glagola haben ili sein u prezentu i participa II glavnog glagola."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich habe gestern gearbeitet. — Juče sam radio/radila.",
              "2. Wir sind nach Hause gegangen. — Otišli smo kući.",
              "3. Sie hat ein Buch gelesen. — Pročitala je knjigu."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Perfekt = haben/sein u prezentu na 2. mestu + Partizip II na kraju rečenice (Satzklammer): „Ich habe gearbeitet.“ Uvek uči glagol zajedno sa pomoćnim glagolom."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m01-l02",
        "title": "Pomoćni glagol haben",
        "description": "Većina glagola gradi Perfekt pomoću haben. Haben se menja po licima, dok particip II najčešće stoji na kraju rečenice.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Većina glagola gradi Perfekt pomoću haben. Haben se menja po licima, dok particip II najčešće stoji na kraju rečenice."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich habe einen Film gesehen. — Gledao/gledala sam film.",
              "2. Du hast lange geschlafen. — Dugo si spavao/spavala.",
              "3. Die Kinder haben Fußball gespielt. — Deca su igrala fudbal."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Većina glagola, naročito oni sa akuzativnim objektom, gradi Perfekt sa haben: „Ich habe einen Film gesehen.“ Menja se samo haben (habe, hast, hat...), particip ostaje isti."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m01-l03",
        "title": "Pomoćni glagol sein",
        "description": "Sein se koristi naročito uz glagole kretanja od jednog mesta do drugog i uz glagole promene stanja. Sein se menja po licima, a particip II stoji na kraju.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Sein se koristi naročito uz glagole kretanja od jednog mesta do drugog i uz glagole promene stanja. Sein se menja po licima, a particip II stoji na kraju."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Er ist nach Berlin gefahren. — Otputovao je u Berlin.",
              "2. Ich bin früh aufgestanden. — Ustao/ustala sam rano.",
              "3. Das Kind ist eingeschlafen. — Dete je zaspalo."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Sein koristi uz glagole kretanja sa promenom mesta (gehen, fahren, kommen) i promene stanja (einschlafen, aufstehen): uči ih kao „ist gefahren“, „ist eingeschlafen“."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m01-l04",
        "title": "Particip II pravilnih glagola",
        "description": "Kod pravilnih glagola particip II se najčešće gradi dodavanjem ge- ispred osnove i -t na kraju. Kod glagola na -ieren ne dodaje se ge-.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kod pravilnih glagola particip II se najčešće gradi dodavanjem ge- ispred osnove i -t na kraju. Kod glagola na -ieren ne dodaje se ge-."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich habe gestern gekocht. — Juče sam kuvao/kuvala.",
              "2. Sie hat viel gelernt. — Mnogo je učila.",
              "3. Wir haben die Wohnung renoviert. — Renovirali smo stan."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Pravilni glagoli: ge- + osnova + -t (machen – gemacht); osnova na -t/-d dobija -et (arbeiten – gearbeitet); glagoli na -ieren nemaju ge- (renovieren – renoviert)."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m01-l05",
        "title": "Particip II nepravilnih glagola",
        "description": "Nepravilni glagoli često menjaju osnovu u participu II i završavaju se na -en. Oblik se uči uz infinitiv i prevod.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Nepravilni glagoli često menjaju osnovu u participu II i završavaju se na -en. Oblik se uči uz infinitiv i prevod."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Er hat das Buch geschrieben. — Napisao je knjigu.",
              "2. Ich habe meine Schlüssel gefunden. — Pronašao/pronašla sam ključeve.",
              "3. Wir haben den Zug genommen. — Ušli smo u voz."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Nepravilni glagoli: ge- + osnova (često promenjena) + -en (schreiben – geschrieben, finden – gefunden). Oblik se ne može izvesti, zato ga uči iz liste nepravilnih glagola."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m01-l06",
        "title": "Particip II glagola sa razdvojivim prefiksom",
        "description": "Kod razdvojivih glagola ge- se umeće između prefiksa i osnove: aufmachen – aufgemacht. Particip stoji na kraju rečenice.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kod razdvojivih glagola ge- se umeće između prefiksa i osnove: aufmachen – aufgemacht. Particip stoji na kraju rečenice."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich habe das Fenster aufgemacht. — Otvorio/otvorila sam prozor.",
              "2. Sie hat ihre Mutter angerufen. — Pozvala je majku.",
              "3. Wir sind um sechs Uhr aufgestanden. — Ustali smo u šest sati."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Razdvojivi glagoli: ge- ide između prefiksa i osnove (aufmachen – aufgemacht, anrufen – angerufen); prefiks i ge- čine jednu reč na kraju rečenice."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m01-l07",
        "title": "Particip II glagola sa nerazdvojivim prefiksom",
        "description": "Glagoli sa prefiksima be-, ge-, er-, ver-, zer-, ent-, emp- i miss- obično ne dobijaju ge- u participu II.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Glagoli sa prefiksima be-, ge-, er-, ver-, zer-, ent-, emp- i miss- obično ne dobijaju ge- u participu II."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich habe meine Tasche vergessen. — Zaboravio/zaboravila sam torbu.",
              "2. Er hat die Aufgabe erklärt. — Objasnio je zadatak.",
              "3. Sie hat das Geschenk bekommen. — Dobila je poklon."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Nerazdvojivi prefiksi be-, emp-, ent-, er-, ge-, miss-, ver-, zer- ne dobijaju ge-: bekommen – bekommen, erklären – erklärt, vergessen – vergessen."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m01-l08",
        "title": "Red reči u Perfektu",
        "description": "U glavnoj rečenici pomoćni glagol je na drugom mestu, a particip II ide na kraj. Ostali delovi rečenice stoje između njih.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U glavnoj rečenici pomoćni glagol je na drugom mestu, a particip II ide na kraj. Ostali delovi rečenice stoje između njih."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Gestern habe ich meine Oma besucht. — Juče sam posetio/posetila baku.",
              "2. Am Wochenende sind wir nach Wien gefahren. — Za vikend smo putovali u Beč.",
              "3. Er hat am Abend lange telefoniert. — Uveče je dugo telefonirao."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Pomoćni glagol je uvek na 2. mestu, particip na poslednjem. Ako rečenica počne vremenskim izrazom, subjekat ide iza glagola: „Gestern habe ich meine Oma besucht.“"
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m01-l09",
        "title": "Pitanja i negacija u Perfektu",
        "description": "U pitanju bez upitne reči pomoćni glagol dolazi na prvo mesto. Negacija nicht obično stoji ispred dela koji negira, dok particip ostaje na kraju.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U pitanju bez upitne reči pomoćni glagol dolazi na prvo mesto. Negacija nicht obično stoji ispred dela koji negira, dok particip ostaje na kraju."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Hast du gut geschlafen? — Jesi li dobro spavao/spavala?",
              "2. Warum bist du zu spät gekommen? — Zašto si došao/došla kasno?",
              "3. Ich habe den Film nicht gesehen. — Nisam gledao/gledala film."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Pitanje bez upitne reči počinje pomoćnim glagolom („Hast du ... geschlafen?“). Kod negacije glagola nicht stoji ispred participa: „Ich habe den Film nicht gesehen.“"
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m01-l10",
        "title": "Vremenski izrazi uz Perfekt",
        "description": "Perfekt se često koristi sa izrazima kao što su gestern, letzte Woche, vor zwei Tagen, schon i noch nie. Vremenski izraz ne menja građenje vremena.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Perfekt se često koristi sa izrazima kao što su gestern, letzte Woche, vor zwei Tagen, schon i noch nie. Vremenski izraz ne menja građenje vremena."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Wir haben gestern eingekauft. — Juče smo išli u kupovinu.",
              "2. Ich bin vor zwei Tagen angekommen. — Stigao/stigla sam pre dva dana.",
              "3. Sie hat noch nie Sushi gegessen. — Ona nikada ranije nije jela suši."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Gestern, letzte Woche, vor zwei Tagen, schon, noch nie stoje na 1. mestu ili u sredini između pomoćnog glagola i participa; oblik Perfekta se zbog njih ne menja."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-A2.1-m02",
    "title": "Perfekt – izbor haben ili sein",
    "lessons": [
      {
        "id": "grammar-A2.1-m02-l01",
        "title": "Glagoli kretanja sa sein",
        "description": "Mnogi glagoli koji označavaju kretanje sa promenom mesta grade Perfekt sa sein. Važno je da se uči konkretan glagol i njegov pomoćni glagol.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Mnogi glagoli koji označavaju kretanje sa promenom mesta grade Perfekt sa sein. Važno je da se uči konkretan glagol i njegov pomoćni glagol."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich bin nach Hause gelaufen. — Otrčao/otrčala sam kući.",
              "2. Wir sind nach Deutschland geflogen. — Odleteli smo u Nemačku.",
              "3. Sie ist in den Bus eingestiegen. — Ušla je u autobus."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Pitaj se: da li se kreće sa jednog mesta na drugo (A → B)? Ako da, koristi sein: gehen, fahren, fliegen, laufen, einsteigen – „ist gelaufen“, „ist geflogen“."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m02-l02",
        "title": "Glagoli promene stanja sa sein",
        "description": "Glagoli koji označavaju prelazak iz jednog stanja u drugo često koriste sein, na primer einschlafen, aufwachen, sterben i wachsen.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Glagoli koji označavaju prelazak iz jednog stanja u drugo često koriste sein, na primer einschlafen, aufwachen, sterben i wachsen."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Das Baby ist eingeschlafen. — Beba je zaspala.",
              "2. Ich bin um sieben Uhr aufgewacht. — Probudio/probudila sam se u sedam.",
              "3. Die Kinder sind schnell gewachsen. — Deca su brzo porasla."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagoli koji opisuju prelazak iz jednog stanja u drugo grade Perfekt sa sein: einschlafen, aufwachen, wachsen, sterben – „ist eingeschlafen“, „ist aufgewacht“."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m02-l03",
        "title": "Glagoli koji koriste haben",
        "description": "Glagoli koji imaju direktni objekat, kao i mnogi glagoli aktivnosti i stanja, najčešće grade Perfekt sa haben.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Glagoli koji imaju direktni objekat, kao i mnogi glagoli aktivnosti i stanja, najčešće grade Perfekt sa haben."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Er hat einen Brief geschrieben. — Napisao je pismo.",
              "2. Wir haben Musik gehört. — Slušali smo muziku.",
              "3. Ich habe den ganzen Tag gearbeitet. — Radio/radila sam ceo dan."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol sa akuzativnim objektom (schreiben, hören, sehen) ili glagol aktivnosti bez promene mesta (arbeiten, spielen) gradi Perfekt sa haben."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m02-l04",
        "title": "Sein i haben – poređenje",
        "description": "Izbor pomoćnog glagola zavisi od vrste glagola i njegovog značenja. Ne treba birati pomoćni glagol samo prema tome da li se rečenica odnosi na prošlost.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Izbor pomoćnog glagola zavisi od vrste glagola i njegovog značenja. Ne treba birati pomoćni glagol samo prema tome da li se rečenica odnosi na prošlost."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich bin nach Hause gefahren. — Otišao/otišla sam kući.",
              "2. Ich habe das Auto gefahren. — Vozio/vozila sam automobil.",
              "3. Sie ist schnell gelaufen. — Brzo je otrčala."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Isti glagol može imati različit pomoćni glagol: fahren + kretanje = „ist gefahren“, fahren + akuzativni objekat = „hat das Auto gefahren“. Proveri: ima li akuzativ?"
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m02-l05",
        "title": "Perfekt glagola bleiben",
        "description": "Bleiben znači ostati i u Perfektu se gradi sa sein. Particip II glasi geblieben.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Bleiben znači ostati i u Perfektu se gradi sa sein. Particip II glasi geblieben."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich bin heute zu Hause geblieben. — Danas sam ostao/ostala kod kuće.",
              "2. Wir sind zwei Tage in Hamburg geblieben. — Ostali smo dva dana u Hamburgu.",
              "3. Warum bist du so lange geblieben? — Zašto si ostao/ostala tako dugo?"
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Bleiben nije glagol kretanja, ali uvek gradi Perfekt sa sein: „ist geblieben“. Zapamti kao izuzetak zajedno sa sein i werden."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m02-l06",
        "title": "Perfekt glagola werden",
        "description": "Werden u značenju postati gradi Perfekt sa sein; particip II je geworden.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Werden u značenju postati gradi Perfekt sa sein; particip II je geworden."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Er ist Arzt geworden. — Postao je lekar.",
              "2. Das Wetter ist besser geworden. — Vreme se poboljšalo.",
              "3. Meine Tochter ist sehr selbstständig geworden. — Moja ćerka je postala veoma samostalna."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Werden – ist geworden (nikada „hat geworden“). Zapamti trojku koja uvek ide sa sein: sein – ist gewesen, bleiben – ist geblieben, werden – ist geworden."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m02-l07",
        "title": "Perfekt povratnih glagola",
        "description": "Povratni glagoli u Perfektu koriste haben. Povratna zamenica ostaje u rečenici, a particip II ide na kraj.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Povratni glagoli u Perfektu koriste haben. Povratna zamenica ostaje u rečenici, a particip II ide na kraj."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich habe mich geduscht. — Istuširao/istuširala sam se.",
              "2. Sie hat sich beeilt. — Požurila je.",
              "3. Wir haben uns gut vorbereitet. — Dobro smo se pripremili."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Povratni glagoli uvek koriste haben, a povratna zamenica (mich, dich, sich, uns, euch) stoji iza pomoćnog glagola: „Ich habe mich beeilt.“"
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m02-l08",
        "title": "Perfekt modalnih glagola – uvod",
        "description": "Kada se modalni glagol koristi zajedno sa drugim glagolom u Perfektu, često se koristi zamenska infinitivna konstrukcija: haben + infinitiv glavnog glagola + modalni infinitiv.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kada se modalni glagol koristi zajedno sa drugim glagolom u Perfektu, često se koristi zamenska infinitivna konstrukcija: haben + infinitiv glavnog glagola + modalni infinitiv."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich habe lange arbeiten müssen. — Morao/morala sam dugo da radim.",
              "2. Wir haben nicht kommen können. — Nismo mogli da dođemo.",
              "3. Sie hat früh aufstehen müssen. — Morala je rano da ustane."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Modalni glagol + drugi glagol u Perfektu: haben + infinitiv + modalni infinitiv na kraju („Ich habe arbeiten müssen“). U govoru je češći Präteritum: „Ich musste arbeiten.“"
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m02-l09",
        "title": "Perfekt sa vremenskim i mestnim dodacima",
        "description": "Dodaci za vreme i mesto mogu stajati između pomoćnog glagola i participa. Pomoćni glagol ostaje na drugom mestu, particip na kraju.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Dodaci za vreme i mesto mogu stajati između pomoćnog glagola i participa. Pomoćni glagol ostaje na drugom mestu, particip na kraju."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich habe gestern im Büro gearbeitet. — Juče sam radio/radila u kancelariji.",
              "2. Wir sind am Sonntag nach München gefahren. — U nedelju smo putovali u Minhen.",
              "3. Er hat letzte Woche bei seinen Eltern gewohnt. — Prošle nedelje je živeo kod roditelja."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Redosled u srednjem polju: prvo vreme, zatim mesto (Time – Place): „Ich habe gestern im Büro gearbeitet.“ Pomoćni glagol je 2., particip poslednji."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m02-l10",
        "title": "Česte greške pri izboru pomoćnog glagola",
        "description": "Najčešća greška je korišćenje haben uz glagole koji u standardnom značenju kretanja ili promene stanja traže sein. Uči infinitiv, particip i pomoćni glagol zajedno.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Najčešća greška je korišćenje haben uz glagole koji u standardnom značenju kretanja ili promene stanja traže sein. Uči infinitiv, particip i pomoćni glagol zajedno."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich bin nach Hause gegangen. — Otišao/otišla sam kući.",
              "2. Sie ist krank geworden. — Razbolela se.",
              "3. Wir haben zu Hause gegessen. — Jeli smo kod kuće."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Pre svakog novog glagola postavi pitanje: kretanje ili promena stanja? Ako da – sein, ako ne – haben. Uči infinitiv + particip + pomoćni glagol kao jednu celinu."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-A2.1-m03",
    "title": "Particip II – pravilni i nepravilni glagoli",
    "lessons": [
      {
        "id": "grammar-A2.1-m03-l01",
        "title": "Građenje participa pravilnih glagola",
        "description": "Kod većine pravilnih glagola particip II ima oblik ge- + osnova + -t. Ako se osnova završava na -t ili -d, često se dodaje -et radi lakšeg izgovora.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kod većine pravilnih glagola particip II ima oblik ge- + osnova + -t. Ako se osnova završava na -t ili -d, često se dodaje -et radi lakšeg izgovora."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. machen – gemacht: Ich habe die Tür zugemacht. — Zatvorio/zatvorila sam vrata.",
              "2. lernen – gelernt: Er hat Deutsch gelernt. — Učio je nemački.",
              "3. arbeiten – gearbeitet: Wir haben viel gearbeitet. — Mnogo smo radili."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Pravilni particip: ge- + osnova + -t (machen – gemacht, lernen – gelernt). Ako osnova završava na -t ili -d, dodaje se -et: arbeiten – gearbeitet, warten – gewartet."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m03-l02",
        "title": "Nepravilni participi na -en",
        "description": "Mnogi nepravilni glagoli grade particip II sa ge- i završetkom -en, često uz promenu samoglasnika u osnovi.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Mnogi nepravilni glagoli grade particip II sa ge- i završetkom -en, često uz promenu samoglasnika u osnovi."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. sehen – gesehen: Ich habe den Film gesehen. — Gledao/gledala sam film.",
              "2. trinken – getrunken: Sie hat Wasser getrunken. — Pila je vodu.",
              "3. schreiben – geschrieben: Er hat eine E-Mail geschrieben. — Napisao je imejl."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Nepravilni particip: ge- + osnova + -en, uz promenu samoglasnika u osnovi (trinken – getrunken, sehen – gesehen). Uči ih napamet iz liste nepravilnih glagola."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m03-l03",
        "title": "Mešoviti glagoli",
        "description": "Mešoviti glagoli kombinuju promenu osnove sa nastavkom -t. Njihovi oblici se uče pojedinačno.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Mešoviti glagoli kombinuju promenu osnove sa nastavkom -t. Njihovi oblici se uče pojedinačno."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. bringen – gebracht: Ich habe Blumen gebracht. — Doneo/donela sam cveće.",
              "2. denken – gedacht: Wir haben an dich gedacht. — Mislili smo na tebe.",
              "3. kennen – gekannt: Ich habe ihn lange gekannt. — Dugo sam ga poznavao/poznavala."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Mešoviti glagoli menjaju osnovu i dobijaju -t: bringen – gebracht, denken – gedacht, kennen – gekannt, wissen – gewusst. Ima ih malo, zato ih nauči pojedinačno."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m03-l04",
        "title": "Glagoli na -ieren",
        "description": "Glagoli koji se završavaju na -ieren ne dobijaju ge- u participu II; najčešće se završavaju na -iert.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Glagoli koji se završavaju na -ieren ne dobijaju ge- u participu II; najčešće se završavaju na -iert."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich habe die E-Mail kopiert. — Kopirao/kopirala sam imejl.",
              "2. Sie hat in Berlin studiert. — Studirala je u Berlinu.",
              "3. Wir haben das Problem diskutiert. — Razgovarali smo o problemu."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagoli na -ieren nikada nemaju ge-: studieren – studiert, kopieren – kopiert, diskutieren – diskutiert. Particip se završava na -iert."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m03-l05",
        "title": "Nerazdvojivi prefiksi",
        "description": "Kod glagola sa nerazdvojivim prefiksima be-, emp-, ent-, er-, ge-, miss-, ver- i zer- particip se gradi bez ge-.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kod glagola sa nerazdvojivim prefiksima be-, emp-, ent-, er-, ge-, miss-, ver- i zer- particip se gradi bez ge-."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich habe den Text verstanden. — Razumeo/razumela sam tekst.",
              "2. Er hat die Rechnung bezahlt. — Platio je račun.",
              "3. Sie hat ihre Freundin besucht. — Posetila je drugaricu."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Nenaglašeni prefiksi be-, emp-, ent-, er-, ge-, miss-, ver-, zer- znače: bez ge-. Zapamti: verstehen – verstanden, bezahlen – bezahlt, besuchen – besucht."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m03-l06",
        "title": "Razdvojivi prefiksi",
        "description": "Kod razdvojivih glagola ge- se umeće između prefiksa i glagolske osnove.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kod razdvojivih glagola ge- se umeće između prefiksa i glagolske osnove."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. aufstehen – aufgestanden: Ich bin früh aufgestanden. — Rano sam ustao/ustala.",
              "2. einkaufen – eingekauft: Wir haben eingekauft. — Išli smo u kupovinu.",
              "3. anrufen – angerufen: Er hat mich angerufen. — Pozvao me je."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Razdvojivi prefiks je naglašen, a ge- se umeće iza njega: aufstehen – aufgestanden, einkaufen – eingekauft, anrufen – angerufen. Napiši particip kao jednu reč."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m03-l07",
        "title": "Participi koji se moraju naučiti",
        "description": "Neki veoma česti participi su nepravilni i ne mogu se pouzdano izvesti iz infinitiva. Potrebno ih je zapamtiti.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Neki veoma česti participi su nepravilni i ne mogu se pouzdano izvesti iz infinitiva. Potrebno ih je zapamtiti."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. gehen – gegangen: Sie ist nach Hause gegangen. — Otišla je kući.",
              "2. nehmen – genommen: Ich habe den Zug genommen. — Išao/išla sam vozom.",
              "3. finden – gefunden: Wir haben den Schlüssel gefunden. — Pronašli smo ključ."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Neke česte participe ne možeš izvesti iz infinitiva, nauči ih kao listu: gehen – ist gegangen, nehmen – hat genommen, finden – hat gefunden."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m03-l08",
        "title": "Particip II kao deo rečenice",
        "description": "U Perfektu particip II obično stoji na kraju glavne rečenice. Pomoćni glagol se menja po licu, a particip ostaje isti.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U Perfektu particip II obično stoji na kraju glavne rečenice. Pomoćni glagol se menja po licu, a particip ostaje isti."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Heute habe ich viel gelernt. — Danas sam mnogo učio/učila.",
              "2. Am Abend hat er gekocht. — Uveče je kuvao.",
              "3. Letzte Woche sind sie umgezogen. — Prošle nedelje su se preselili."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Particip se ne menja po licu: menja se samo pomoćni glagol (ich habe, er hat, wir haben ... gelernt). Particip uvek ide na kraj glavne rečenice."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m03-l09",
        "title": "Negacija i pitanja sa participom",
        "description": "U pitanjima pomoćni glagol dolazi na prvo mesto, a particip ostaje na kraju. Nicht se postavlja ispred dela koji se negira.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U pitanjima pomoćni glagol dolazi na prvo mesto, a particip ostaje na kraju. Nicht se postavlja ispred dela koji se negira."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Hast du die Nachricht gelesen? — Jesi li pročitao/pročitala poruku?",
              "2. Warum habt ihr nicht gewartet? — Zašto niste čekali?",
              "3. Sie hat den Termin nicht vergessen. — Nije zaboravila termin."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Pitanje: pomoćni glagol na 1. mestu, particip na kraju („Hast du die Nachricht gelesen?“). Negacija: nicht ispred participa („... nicht vergessen“)."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m03-l10",
        "title": "Učenje glagolskih oblika",
        "description": "Za svaki novi glagol korisno je učiti tri oblika: infinitiv, Präteritum i particip II, kao i pomoćni glagol u Perfektu.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Za svaki novi glagol korisno je učiti tri oblika: infinitiv, Präteritum i particip II, kao i pomoćni glagol u Perfektu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. gehen – ging – ist gegangen: Er ist zur Arbeit gegangen. — Otišao je na posao.",
              "2. machen – machte – hat gemacht: Ich habe Sport gemacht. — Bavio/bavila sam se sportom.",
              "3. schreiben – schrieb – hat geschrieben: Sie hat einen Brief geschrieben. — Napisala je pismo."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Za svaki novi glagol zapiši tri oblika i pomoćni glagol: gehen – ging – ist gegangen; machen – machte – hat gemacht. Tako učiš Perfekt i Präteritum odjednom."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-A2.1-m04",
    "title": "Präteritum glagola sein i haben",
    "lessons": [
      {
        "id": "grammar-A2.1-m04-l01",
        "title": "Kada se koristi Präteritum",
        "description": "Präteritum je prosto prošlo vreme. U govoru se posebno često koriste oblici sein i haben, kao i modalni glagoli.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Präteritum je prosto prošlo vreme. U govoru se posebno često koriste oblici sein i haben, kao i modalni glagoli."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich war gestern krank. — Juče sam bio/bila bolestan/bolesna.",
              "2. Wir hatten keine Zeit. — Nismo imali vremena.",
              "3. Er war zu Hause. — Bio je kod kuće."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "U govoru koristi Präteritum za sein, haben i modalne glagole (ich war, ich hatte, ich musste), a za većinu ostalih glagola Perfekt."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m04-l02",
        "title": "Präteritum glagola sein",
        "description": "Sein u Präteritumu glasi: ich war, du warst, er/sie/es war, wir waren, ihr wart, sie/Sie waren.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Sein u Präteritumu glasi: ich war, du warst, er/sie/es war, wir waren, ihr wart, sie/Sie waren."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich war müde. — Bio/bila sam umoran/umorna.",
              "2. Du warst gestern sehr nett. — Juče si bio/bila veoma ljubazan/ljubazna.",
              "3. Wir waren im Kino. — Bili smo u bioskopu."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "ich war, du warst, er/sie/es war, wir waren, ihr wart, sie/Sie waren. Oblici za ich i er/sie/es su isti (war) i nemaju nastavak."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m04-l03",
        "title": "Präteritum glagola haben",
        "description": "Haben u Präteritumu glasi: ich hatte, du hattest, er/sie/es hatte, wir hatten, ihr hattet, sie/Sie hatten.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Haben u Präteritumu glasi: ich hatte, du hattest, er/sie/es hatte, wir hatten, ihr hattet, sie/Sie hatten."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich hatte viel Arbeit. — Imao/imala sam mnogo posla.",
              "2. Sie hatte einen Termin. — Imala je zakazan termin.",
              "3. Wir hatten Glück. — Imali smo sreće."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "ich hatte, du hattest, er/sie/es hatte, wir hatten, ihr hattet, sie/Sie hatten. Oblici za ich i er/sie/es su isti (hatte)."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m04-l04",
        "title": "Pitanja sa war i hatte",
        "description": "U pitanjima bez upitne reči glagol dolazi na prvo mesto. Upitna reč stoji prva kada je pitanje otvoreno.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U pitanjima bez upitne reči glagol dolazi na prvo mesto. Upitna reč stoji prva kada je pitanje otvoreno."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Warst du gestern zu Hause? — Jesi li juče bio/bila kod kuće?",
              "2. Hattet ihr genug Zeit? — Jeste li imali dovoljno vremena?",
              "3. Warum war er traurig? — Zašto je bio tužan?"
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Pitanje bez upitne reči: glagol na 1. mestu („Warst du zu Hause?“). Pitanje sa upitnom rečju: upitna reč + glagol na 2. mestu („Warum war er traurig?“)."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m04-l05",
        "title": "Negacija u Präteritumu",
        "description": "Negacija nicht i kein funkcioniše kao u prezentu. Glagol sein ili haben ostaje u odgovarajućem obliku Präterituma.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Negacija nicht i kein funkcioniše kao u prezentu. Glagol sein ili haben ostaje u odgovarajućem obliku Präterituma."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich war nicht müde. — Nisam bio/bila umoran/umorna.",
              "2. Wir hatten kein Geld. — Nismo imali novca.",
              "3. Sie hatte keine Angst. — Nije se plašila."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Nicht negira glagol ili pridev („Ich war nicht müde“), a kein negira imenicu bez člana ili sa neodređenim članom („Wir hatten kein Geld“)."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m04-l06",
        "title": "War ili ist gewesen",
        "description": "War je Präteritum glagola sein, a ist gewesen je Perfekt. Oba oblika označavaju prošlost, ali war je veoma uobičajen u govoru.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "War je Präteritum glagola sein, a ist gewesen je Perfekt. Oba oblika označavaju prošlost, ali war je veoma uobičajen u govoru."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich war gestern beim Arzt. — Juče sam bio/bila kod lekara.",
              "2. Ich bin gestern beim Arzt gewesen. — Juče sam bio/bila kod lekara.",
              "3. Wo warst du am Wochenende? — Gde si bio/bila za vikend?"
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "U govoru reci „Ich war gestern beim Arzt“, a ne „Ich bin gewesen“. Perfekt „ist gewesen“ je ispravan, ali u svakodnevnom govoru mnogo ređi."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m04-l07",
        "title": "Hatte ili hat gehabt",
        "description": "Hatte je Präteritum glagola haben, a hat gehabt je Perfekt. U svakodnevnom govoru često se koristi hatte.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Hatte je Präteritum glagola haben, a hat gehabt je Perfekt. U svakodnevnom govoru često se koristi hatte."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich hatte früher ein Fahrrad. — Ranije sam imao/imala bicikl.",
              "2. Sie hat gestern keine Zeit gehabt. — Juče nije imala vremena.",
              "3. Hattet ihr Hunger? — Jeste li bili gladni?"
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Reci „Ich hatte früher ein Fahrrad“, a ne „Ich habe gehabt“. Za haben u prošlosti u govoru najčešće koristi hatte."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m04-l08",
        "title": "Opisivanje prošlih stanja",
        "description": "Präteritum glagola sein i haben pogodan je za opisivanje stanja, okolnosti i posedovanja u prošlosti.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Präteritum glagola sein i haben pogodan je za opisivanje stanja, okolnosti i posedovanja u prošlosti."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Das Wetter war schön. — Vreme je bilo lepo.",
              "2. Meine Eltern hatten ein großes Haus. — Moji roditelji su imali veliku kuću.",
              "3. Der Film war interessant. — Film je bio zanimljiv."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Za opis stanja, vremena i posedovanja u prošlosti koristi war i hatte: „Das Wetter war schön“, „Meine Eltern hatten ein Haus“."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m04-l09",
        "title": "Povezivanje prošlih događaja",
        "description": "Präteritum sein i haben mogu se kombinovati sa drugim rečenicama u Perfektu radi opisivanja okolnosti i događaja.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Präteritum sein i haben mogu se kombinovati sa drugim rečenicama u Perfektu radi opisivanja okolnosti i događaja."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich war müde, deshalb bin ich früh schlafen gegangen. — Bio/bila sam umoran/umorna, zato sam rano otišao/otišla na spavanje.",
              "2. Wir hatten Hunger und haben Pizza bestellt. — Bili smo gladni i naručili smo picu.",
              "3. Sie war krank und ist zu Hause geblieben. — Bila je bolesna i ostala je kod kuće."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Uobičajena kombinacija: stanje u Präteritumu (war/hatte), događaj u Perfektu. Iza deshalb glagol ostaje na 2. mestu: „..., deshalb bin ich früh schlafen gegangen.“"
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m04-l10",
        "title": "Česte greške sa Präteritumom",
        "description": "Oblici war i hatte ne dobijaju nastavak -t kao pravilni glagoli. Potrebno je razlikovati ich war od ich hatte i množinske oblike.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Oblici war i hatte ne dobijaju nastavak -t kao pravilni glagoli. Potrebno je razlikovati ich war od ich hatte i množinske oblike."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Er war gestern hier. — Juče je bio ovde.",
              "2. Wir hatten einen Hund. — Imali smo psa.",
              "3. Sie waren sehr freundlich. — Bili su veoma ljubazni."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Razlikuj ich war (bio sam) od ich warte (čekam) i ich hatte od er hatte (isti oblik). Množina je -en: wir waren, sie hatten. Nema oblika „ich bin war“."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-A2.1-m05",
    "title": "Dativ – članovi i imenice",
    "lessons": [
      {
        "id": "grammar-A2.1-m05-l01",
        "title": "Šta je dativ?",
        "description": "Dativ najčešće označava osobu kojoj je nešto namenjeno ili kojoj se nešto daje. Pitanje za dativ je wem? – kome/čemu?",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Dativ najčešće označava osobu kojoj je nešto namenjeno ili kojoj se nešto daje. Pitanje za dativ je wem? – kome/čemu?"
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich gebe dem Mann das Buch. — Dajem čoveku knjigu.",
              "2. Sie hilft ihrer Mutter. — Ona pomaže svojoj majci.",
              "3. Wir danken dem Lehrer. — Zahvaljujemo nastavniku."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Dativ odgovara na pitanje Wem? i označava primaoca ili osobu kojoj se nešto čini: „Ich gebe dem Mann das Buch.“ Primalac je uvek u dativu."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m05-l02",
        "title": "Određeni članovi u dativu",
        "description": "Određeni članovi u dativu su: dem za muški i srednji rod, der za ženski rod i den za množinu. Kod množine imenica često dobija -n ako ga već nema.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Određeni članovi u dativu su: dem za muški i srednji rod, der za ženski rod i den za množinu. Kod množine imenica često dobija -n ako ga već nema."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich helfe dem Vater. — Pomažem ocu.",
              "2. Das Geschenk gehört der Frau. — Poklon pripada ženi.",
              "3. Wir sprechen mit den Kindern. — Razgovaramo sa decom."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Određeni član u dativu: dem (m i n), der (f), den (množina) + -n na imenici: dem Vater, dem Kind, der Frau, den Kindern."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m05-l03",
        "title": "Neodređeni članovi u dativu",
        "description": "Neodređeni članovi u dativu glase einem za muški i srednji rod i einer za ženski rod. U množini nema neodređenog člana.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Neodređeni članovi u dativu glase einem za muški i srednji rod i einer za ženski rod. U množini nema neodređenog člana."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich helfe einem Freund. — Pomažem jednom prijatelju.",
              "2. Sie wohnt in einer kleinen Wohnung. — Ona živi u malom stanu.",
              "3. Er spielt mit einem Kind. — Igra se sa jednim detetom."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Neodređeni član u dativu: einem (m i n), einer (f). Množina nema neodređeni član. Isto važi za kein- i prisvojne zamenice: keinem, meiner."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m05-l04",
        "title": "Lične zamenice u dativu",
        "description": "Lične zamenice u dativu su: mir, dir, ihm, ihr, ihm, uns, euch, ihnen/Ihnen. Koriste se kada zamenjuju osobu ili stvar u dativu.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Lične zamenice u dativu su: mir, dir, ihm, ihr, ihm, uns, euch, ihnen/Ihnen. Koriste se kada zamenjuju osobu ili stvar u dativu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Kannst du mir helfen? — Možeš li da mi pomogneš?",
              "2. Ich gebe dir das Buch. — Dajem ti knjigu.",
              "3. Wir danken Ihnen. — Zahvaljujemo Vam."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Lične zamenice u dativu uči u parovima: ich – mir, du – dir, er – ihm, sie – ihr, es – ihm, wir – uns, ihr – euch, sie – ihnen, Sie – Ihnen."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m05-l05",
        "title": "Dativ množine",
        "description": "U dativu množine koristi se član den, a imenica najčešće dobija dodatno -n. Ovo pravilo ne važi ako se množina već završava na -n ili -s.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U dativu množine koristi se član den, a imenica najčešće dobija dodatno -n. Ovo pravilo ne važi ako se množina već završava na -n ili -s."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich spreche mit den Freunden. — Razgovaram sa prijateljima.",
              "2. Sie hilft den Kindern. — Ona pomaže deci.",
              "3. Wir fahren mit den Autos. — Putujemo automobilima."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Dativ množine = den + imenica + -n (den Freunden, den Kindern). Izuzetak: množina koja već ima -n ili -s ne dobija novo -n (den Frauen, den Autos)."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m05-l06",
        "title": "Glagoli koji zahtevaju dativ",
        "description": "Neki glagoli uvek ili tipično zahtevaju dativ, na primer helfen, danken, gefallen, gehören i antworten.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Neki glagoli uvek ili tipično zahtevaju dativ, na primer helfen, danken, gefallen, gehören i antworten."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich helfe meinem Bruder. — Pomažem svom bratu.",
              "2. Das Kleid gefällt meiner Schwester. — Haljina se dopada mojoj sestri.",
              "3. Der Schlüssel gehört dem Nachbarn. — Ključ pripada komšiji."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Nauči listu glagola sa dativom zajedno sa osobom: jemandem helfen, danken, antworten, gefallen, gehören, schmecken, passen. Ne koristi akuzativ za osobu."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m05-l07",
        "title": "Dativ uz gefallen",
        "description": "Glagol gefallen koristi dativ za osobu kojoj se nešto dopada. Stvar koja se dopada je gramatički subjekat.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Glagol gefallen koristi dativ za osobu kojoj se nešto dopada. Stvar koja se dopada je gramatički subjekat."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Das Buch gefällt mir. — Knjiga mi se dopada.",
              "2. Gefällt dir die Wohnung? — Da li ti se dopada stan?",
              "3. Die neuen Schuhe gefallen meiner Tochter. — Nove cipele se dopadaju mojoj ćerki."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Kod gefallen stvar koja se dopada je subjekat (nominativ), a osoba je u dativu: „Das Buch gefällt mir.“ Glagol se slaže sa stvari: „Die Schuhe gefallen mir.“"
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m05-l08",
        "title": "Dativ uz gehören i passen",
        "description": "Gehören znači pripadati, a passen može značiti odgovarati po veličini ili pristajati. Osoba kojoj nešto pripada ili odgovara stoji u dativu.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Gehören znači pripadati, a passen može značiti odgovarati po veličini ili pristajati. Osoba kojoj nešto pripada ili odgovara stoji u dativu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Das Fahrrad gehört meinem Sohn. — Bicikl pripada mom sinu.",
              "2. Die Jacke passt mir gut. — Jakna mi dobro odgovara.",
              "3. Der Termin passt uns nicht. — Termin nam ne odgovara."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Osoba kojoj nešto pripada ili odgovara je u dativu: „Das Fahrrad gehört meinem Sohn“, „Die Jacke passt mir.“ Pitanje glasi „Wem gehört ...?“."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m05-l09",
        "title": "Pitanje wem?",
        "description": "Wem? se koristi za pitanje o osobi ili stvari u dativu. Odgovor često sadrži dativski član ili zamenicu.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Wem? se koristi za pitanje o osobi ili stvari u dativu. Odgovor često sadrži dativski član ili zamenicu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Wem gibst du das Geschenk? — Kome daješ poklon?",
              "2. Wem gehört dieses Handy? — Kome pripada ovaj telefon?",
              "3. Wem hilfst du heute? — Kome danas pomažeš?"
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Wem? pita za dativ (primalac), wen? za akuzativ. Odgovor na „Wem gibst du das Geschenk?“ mora imati dativ: „dem Kind“, „meiner Mutter“."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m05-l10",
        "title": "Dativ u rečenici sa dva objekta",
        "description": "Kod glagola kao geben, schenken i zeigen često se pojavljuju dativski objekat – primalac – i akuzativni objekat – ono što se daje ili pokazuje.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kod glagola kao geben, schenken i zeigen često se pojavljuju dativski objekat – primalac – i akuzativni objekat – ono što se daje ili pokazuje."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich gebe dem Kind einen Apfel. — Dajem detetu jabuku.",
              "2. Sie schenkt ihrer Mutter Blumen. — Poklanja majci cveće.",
              "3. Der Lehrer zeigt den Schülern das Bild. — Nastavnik pokazuje učenicima sliku."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Geben, schenken, zeigen imaju dva objekta: primalac (dativ, Wem?) i stvar (akuzativ, Was?). Kada su oba imenice, dativ ide ispred akuzativa."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-A2.1-m06",
    "title": "Lične zamenice u dativu i glagoli sa dativom",
    "lessons": [
      {
        "id": "grammar-A2.1-m06-l01",
        "title": "Pregled ličnih zamenica u dativu",
        "description": "U dativu se lične zamenice menjaju: ich – mir, du – dir, er – ihm, sie – ihr, es – ihm, wir – uns, ihr – euch, sie – ihnen, Sie – Ihnen.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U dativu se lične zamenice menjaju: ich – mir, du – dir, er – ihm, sie – ihr, es – ihm, wir – uns, ihr – euch, sie – ihnen, Sie – Ihnen."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Er gibt mir den Schlüssel. — Daje mi ključ.",
              "2. Ich schreibe dir eine Nachricht. — Pišem ti poruku.",
              "3. Wir erzählen ihnen eine Geschichte. — Pričamo im priču."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Zapamti: ihm (er/es), ihr (sie, jednina), ihnen (sie, množina), Ihnen (Sie). Pazi: ihr može biti nominativ (vi) ili dativ (njoj); razlikuješ ga po rečenici."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m06-l02",
        "title": "Mir i dir u svakodnevnim izrazima",
        "description": "Mir i dir su česti oblici dativa u izrazima koji opisuju osećanja, potrebe ili reakcije.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Mir i dir su česti oblici dativa u izrazima koji opisuju osećanja, potrebe ili reakcije."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Mir ist kalt. — Hladno mi je.",
              "2. Wie geht es dir? — Kako si?",
              "3. Das tut mir leid. — Žao mi je."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Izrazi sa mir/dir uči kao gotove fraze: „Mir ist kalt“, „Wie geht es dir?“, „Das tut mir leid.“ Ne prevodi ih reč po reč."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m06-l03",
        "title": "Ihm, ihr i ihnen",
        "description": "Ihm se odnosi na muški ili srednji rod, ihr na ženski rod, a ihnen na množinu. Formalno obraćanje koristi Ihnen.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Ihm se odnosi na muški ili srednji rod, ihr na ženski rod, a ihnen na množinu. Formalno obraćanje koristi Ihnen."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich helfe ihm. — Pomažem mu.",
              "2. Wir danken ihr. — Zahvaljujemo joj.",
              "3. Der Arzt erklärt ihnen alles. — Lekar im sve objašnjava."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Ihm = muški/srednji rod, ihr = ženski rod, ihnen = množina. Formalno Ihnen piše se velikim slovom: „Wir danken Ihnen.“"
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m06-l04",
        "title": "Glagol helfen",
        "description": "Helfen zahteva dativ osobe kojoj se pomaže. Ne koristi se akuzativ za osobu posle ovog glagola.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Helfen zahteva dativ osobe kojoj se pomaže. Ne koristi se akuzativ za osobu posle ovog glagola."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich helfe meinem Vater. — Pomažem svom ocu.",
              "2. Kannst du mir helfen? — Možeš li da mi pomogneš?",
              "3. Die Lehrerin hilft den Kindern. — Nastavnica pomaže deci."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Helfen + dativ: „Ich helfe dir“, nikada „Ich helfe dich“. Pazi na nepravilan prezent: du hilfst, er/sie hilft."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m06-l05",
        "title": "Glagol danken",
        "description": "Danken znači zahvaliti se i zahteva dativ osobe kojoj se zahvaljujemo.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Danken znači zahvaliti se i zahteva dativ osobe kojoj se zahvaljujemo."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich danke dir. — Zahvaljujem ti.",
              "2. Wir danken dem Arzt. — Zahvaljujemo lekaru.",
              "3. Sie bedankt sich bei ihrer Freundin und dankt ihr. — Zahvaljuje se drugarici i zahvaljuje joj."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Danken + dativ osobe + für + akuzativ: „Ich danke dir für die Hilfe.“ Izraz „sich bedanken“ koristi bei + dativ: „Sie bedankt sich bei ihrer Freundin.“"
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m06-l06",
        "title": "Glagol antworten",
        "description": "Antworten znači odgovoriti i koristi dativ osobe kojoj se odgovara. Na pitanje se može dodati predlog auf sa akuzativom.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Antworten znači odgovoriti i koristi dativ osobe kojoj se odgovara. Na pitanje se može dodati predlog auf sa akuzativom."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich antworte dem Lehrer. — Odgovaram nastavniku.",
              "2. Warum antwortest du mir nicht? — Zašto mi ne odgovaraš?",
              "3. Er antwortet auf die Frage. — Odgovara na pitanje."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Antworten + dativ osobe („Ich antworte dem Lehrer“), a na pitanje se odgovara sa auf + akuzativ („Er antwortet auf die Frage“)."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m06-l07",
        "title": "Glagol gehören",
        "description": "Gehören zahteva dativ osobe ili stvari kojoj nešto pripada.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Gehören zahteva dativ osobe ili stvari kojoj nešto pripada."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Das Auto gehört meinem Bruder. — Automobil pripada mom bratu.",
              "2. Wem gehört die Tasche? — Kome pripada torba?",
              "3. Diese Bücher gehören uns. — Ove knjige pripadaju nama."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Gehören + dativ: „Das gehört mir“, „Wem gehört die Tasche?“ Ne koristi haben za pripadnost: umesto „Das ist mein“ reci „Das gehört mir“."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m06-l08",
        "title": "Glagol schmecken",
        "description": "Schmecken se koristi za opisivanje ukusa. Osoba kojoj se nešto sviđa po ukusu stoji u dativu.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Schmecken se koristi za opisivanje ukusa. Osoba kojoj se nešto sviđa po ukusu stoji u dativu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Die Suppe schmeckt mir. — Supa mi se dopada po ukusu.",
              "2. Schmeckt dir der Kaffee? — Da li ti se dopada kafa?",
              "3. Das Essen schmeckt den Kindern. — Hrana se dopada deci."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Schmecken: stvar je subjekat, osoba u dativu: „Die Suppe schmeckt mir.“ Glagol se menja prema stvari: „Die Äpfel schmecken mir.“"
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m06-l09",
        "title": "Red reči sa dativskom zamenicom",
        "description": "Kratke lične zamenice u dativu često stoje blizu konjugovanog glagola. Ako postoje dva objekta, redosled zavisi od toga da li su objekti imenice ili zamenice.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kratke lične zamenice u dativu često stoje blizu konjugovanog glagola. Ako postoje dva objekta, redosled zavisi od toga da li su objekti imenice ili zamenice."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich gebe dir das Buch. — Dajem ti knjigu.",
              "2. Sie zeigt mir ihre Wohnung. — Pokazuje mi svoj stan.",
              "3. Kannst du ihm bitte helfen? — Možeš li, molim te, da mu pomogneš?"
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Redosled objekata: imenica + imenica – dativ pa akuzativ („Ich gebe dem Kind das Buch“); zamenica ide ispred imenice („Ich gebe es dem Kind“); dve zamenice – akuzativ pa dativ („Ich gebe es ihm“)."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m06-l10",
        "title": "Dativ i akuzativ – kome i šta",
        "description": "Kod mnogih glagola dativ označava primaoca, a akuzativ stvar koja se daje, šalje ili pokazuje. Pitanja su wem? i was/wen?",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kod mnogih glagola dativ označava primaoca, a akuzativ stvar koja se daje, šalje ili pokazuje. Pitanja su wem? i was/wen?"
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich schicke meiner Mutter eine Nachricht. — Šaljem majci poruku.",
              "2. Er kauft seinem Sohn einen Ball. — Kupuje sinu loptu.",
              "3. Wir zeigen den Gästen die Stadt. — Pokazujemo gostima grad."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Dativ = primalac (Wem?), akuzativ = stvar (Was?). Glagoli sa oba objekta: geben, schicken, kaufen, zeigen, schenken, bringen, erklären."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-A2.1-m07",
    "title": "Predlozi sa dativom",
    "lessons": [
      {
        "id": "grammar-A2.1-m07-l01",
        "title": "Predlozi koji uvek traže dativ",
        "description": "Česti predlozi sa dativom su aus, bei, mit, nach, seit, von i zu. Padež ostaje dativ bez obzira na značenje rečenice.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Česti predlozi sa dativom su aus, bei, mit, nach, seit, von i zu. Padež ostaje dativ bez obzira na značenje rečenice."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich fahre mit dem Bus. — Idem autobusom.",
              "2. Sie kommt aus der Schule. — Dolazi iz škole.",
              "3. Wir wohnen bei unseren Eltern. — Živimo kod naših roditelja."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Napamet nauči niz: aus, bei, mit, nach, seit, von, zu. Posle ovih predloga uvek sledi dativ, bez obzira na značenje rečenice."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m07-l02",
        "title": "Predlog mit",
        "description": "Mit znači sa ili pomoću i uvek zahteva dativ.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Mit znači sa ili pomoću i uvek zahteva dativ."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich spreche mit dem Lehrer. — Razgovaram sa nastavnikom.",
              "2. Wir fahren mit dem Zug. — Putujemo vozom.",
              "3. Sie spielt mit ihrer Schwester. — Igra se sa sestrom."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Mit + dativ: mit dem Bus (m), mit der Bahn (f), mit dem Auto (n), mit den Kindern (pl). Za prevozna sredstva uvek koristi „mit dem/der“."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m07-l03",
        "title": "Predlog nach",
        "description": "Nach se koristi za pravac ka gradovima i većini država bez člana, kao i u značenju posle. U tim upotrebama ne menja se u akuzativ.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Nach se koristi za pravac ka gradovima i većini država bez člana, kao i u značenju posle. U tim upotrebama ne menja se u akuzativ."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Wir fahren nach Berlin. — Putujemo u Berlin.",
              "2. Nach dem Essen gehen wir spazieren. — Posle jela idemo u šetnju.",
              "3. Er fliegt nach Spanien. — On leti u Španiju."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Nach koristi za gradove i države bez člana (nach Berlin, nach Spanien), za nach Hause i za vreme (nach dem Essen). Za osobe i ustanove koristi zu."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m07-l04",
        "title": "Predlog zu",
        "description": "Zu označava kretanje ka osobi, ustanovi ili određenom odredištu i uvek zahteva dativ. Često se spaja sa članom: zu dem = zum, zu der = zur.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Zu označava kretanje ka osobi, ustanovi ili određenom odredištu i uvek zahteva dativ. Često se spaja sa članom: zu dem = zum, zu der = zur."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich gehe zum Arzt. — Idem kod lekara.",
              "2. Sie fährt zur Arbeit. — Ona ide na posao.",
              "3. Wir gehen zu unseren Freunden. — Idemo kod naših prijatelja."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Zu koristi za osobe i ustanove: zum Arzt, zur Schule, zu meinen Freunden. Sažimanje: zu dem = zum, zu der = zur. Pitanje glasi Wohin?"
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m07-l05",
        "title": "Predlog von",
        "description": "Von znači od/sa i koristi se za polazište, poreklo ili pripadnost. Uvek zahteva dativ.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Von znači od/sa i koristi se za polazište, poreklo ili pripadnost. Uvek zahteva dativ."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich komme vom Bahnhof. — Dolazim sa železničke stanice.",
              "2. Das Geschenk ist von meiner Tante. — Poklon je od moje tetke.",
              "3. Er erzählt von seinem Urlaub. — Priča o svom odmoru."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Von + dativ: polazište (vom Bahnhof), pripadnost ili autor (ein Geschenk von meiner Tante) i tema (erzählen von). Sažimanje: von dem = vom."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m07-l06",
        "title": "Predlog bei",
        "description": "Bei označava boravak kod osobe, u blizini ili tokom rada/aktivnosti. Uvek zahteva dativ.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Bei označava boravak kod osobe, u blizini ili tokom rada/aktivnosti. Uvek zahteva dativ."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich wohne bei meinen Eltern. — Živim kod roditelja.",
              "2. Sie arbeitet bei einer Bank. — Radi u jednoj banci.",
              "3. Wir treffen uns beim Eingang. — Nalazimo se kod ulaza."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Bei + dativ označava boravak kod osobe ili u firmi: bei meinen Eltern, bei einer Bank, beim Arzt (bei dem = beim). Pitanje glasi Wo?, a ne Wohin?."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m07-l07",
        "title": "Predlog aus",
        "description": "Aus označava poreklo, materijal ili kretanje iz unutrašnjosti. Uvek zahteva dativ.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Aus označava poreklo, materijal ili kretanje iz unutrašnjosti. Uvek zahteva dativ."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Er kommt aus der Türkei. — On dolazi iz Turske.",
              "2. Der Tisch ist aus Holz. — Sto je od drveta.",
              "3. Ich nehme das Handy aus der Tasche. — Vadim telefon iz torbe."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Aus + dativ: poreklo (aus der Türkei, pitanje Woher?), kretanje iz unutrašnjosti (aus der Tasche) i materijal (aus Holz)."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m07-l08",
        "title": "Predlog seit",
        "description": "Seit označava početak perioda koji traje do sada i u nemačkom se često kombinuje sa prezentom.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Seit označava početak perioda koji traje do sada i u nemačkom se često kombinuje sa prezentom."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich lerne seit einem Jahr Deutsch. — Učim nemački već godinu dana.",
              "2. Sie wohnt seit März hier. — Ona živi ovde od marta.",
              "3. Wir kennen uns seit der Schule. — Poznajemo se još iz škole."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Seit + dativ + prezent: „Ich lerne seit einem Jahr Deutsch“ (ne Perfekt!). Pitanje glasi „Seit wann?“. Ne mešaj sa vor + dativ (pre dva dana)."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m07-l09",
        "title": "Predlozi sa članovima – zum, zur, beim, vom",
        "description": "Neki predlozi se spajaju sa određenim članom: zu dem = zum, zu der = zur, bei dem = beim, von dem = vom, in dem = im, an dem = am.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Neki predlozi se spajaju sa određenim članom: zu dem = zum, zu der = zur, bei dem = beim, von dem = vom, in dem = im, an dem = am."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich gehe zum Supermarkt. — Idem u supermarket.",
              "2. Er ist beim Arzt. — On je kod lekara.",
              "3. Wir kommen vom Bahnhof. — Dolazimo sa železničke stanice."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Nauči sažimanja: zum, zur, beim, vom, im, am. Ona se grade samo sa određenim članom dem/der: zu dem = zum, zu der = zur, bei dem = beim."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m07-l10",
        "title": "Dativ posle predloga u rečenici",
        "description": "Predlog i imenica sa članom čine jednu celinu. Član mora biti u dativu, čak i kada se grupa nalazi na početku rečenice.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Predlog i imenica sa članom čine jednu celinu. Član mora biti u dativu, čak i kada se grupa nalazi na početku rečenice."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Mit meiner Schwester fahre ich nach Köln. — Sa sestrom putujem u Keln.",
              "2. Bei dem Wetter bleiben wir zu Hause. — Po ovakvom vremenu ostajemo kod kuće.",
              "3. Seit einem Monat arbeitet er hier. — Već mesec dana radi ovde."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Predlog + član + imenica čine celinu i član je uvek u dativu: mit meinem Bruder (m), mit meiner Schwester (f), mit meinen Eltern (pl). Isto važi na početku rečenice."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-A2.1-m08",
    "title": "Komparativ i superlativ",
    "lessons": [
      {
        "id": "grammar-A2.1-m08-l01",
        "title": "Poređenje prideva – osnove",
        "description": "Komparativ poredi dve osobe ili stvari i najčešće se gradi dodavanjem -er na pridev. U poređenju se često koristi als – nego.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Komparativ poredi dve osobe ili stvari i najčešće se gradi dodavanjem -er na pridev. U poređenju se često koristi als – nego."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Mein Bruder ist älter als ich. — Moj brat je stariji od mene.",
              "2. Dieses Auto ist schneller als das andere. — Ovaj automobil je brži od onog drugog.",
              "3. Heute ist es wärmer als gestern. — Danas je toplije nego juče."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Komparativ = pridev + -er + als: „Mein Bruder ist älter als ich.“ Poređenje nejednakih stvari uvek ide sa als, nikada sa wie."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m08-l02",
        "title": "Građenje komparativa",
        "description": "Većina kratkih prideva dobija nastavak -er. Ako se pridev završava na -e, završno e se često izostavlja pre nastavka.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Većina kratkih prideva dobija nastavak -er. Ako se pridev završava na -e, završno e se često izostavlja pre nastavka."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Der Weg ist länger. — Put je duži.",
              "2. Meine Tasche ist leichter. — Moja torba je lakša.",
              "3. Das Wasser wird wärmer. — Voda postaje toplija."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Kratki pridevi dobijaju -er (lang – länger). Pridevi na -el i -er gube e: dunkel – dunkler, teuer – teurer. Pridevi na -e dobijaju samo -r: leise – leiser."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m08-l03",
        "title": "Umlaut u komparativu",
        "description": "Neki jednosložni pridevi dobijaju umlaut u komparativu, naročito sa a, o ili u: alt – älter, groß – größer, jung – jünger.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Neki jednosložni pridevi dobijaju umlaut u komparativu, naročito sa a, o ili u: alt – älter, groß – größer, jung – jünger."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Mein Sohn ist jünger als deine Tochter. — Moj sin je mlađi od tvoje ćerke.",
              "2. Dieses Haus ist größer. — Ova kuća je veća.",
              "3. Der Opa ist älter als die Oma. — Deda je stariji od bake."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Umlaut u komparativu: alt – älter, jung – jünger, groß – größer, kalt – kälter, warm – wärmer, lang – länger. Bez umlauta: schnell – schneller, klein – kleiner."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m08-l04",
        "title": "Nepravilni komparativi",
        "description": "Neki česti pridevi imaju nepravilne oblike koje treba zapamtiti: gut – besser, viel – mehr, gern – lieber, hoch – höher.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Neki česti pridevi imaju nepravilne oblike koje treba zapamtiti: gut – besser, viel – mehr, gern – lieber, hoch – höher."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Heute geht es mir besser. — Danas se osećam bolje.",
              "2. Ich trinke lieber Tee. — Radije pijem čaj.",
              "3. Dieses Gebäude ist höher. — Ova zgrada je viša."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Nauči nepravilne oblike (pridev – komparativ – superlativ): gut – besser – am besten, viel – mehr – am meisten, gern – lieber – am liebsten, hoch – höher – am höchsten."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m08-l05",
        "title": "Poređenje sa als",
        "description": "Als se koristi kada poredimo dve različite osobine ili stepena. Iza als stoji deo rečenice ili imenica koja predstavlja drugi član poređenja.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Als se koristi kada poredimo dve različite osobine ili stepena. Iza als stoji deo rečenice ili imenica koja predstavlja drugi član poređenja."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Anna ist größer als Maria. — Ana je viša od Marije.",
              "2. Der Zug ist schneller als der Bus. — Voz je brži od autobusa.",
              "3. Deutsch ist für mich leichter als Englisch. — Nemački mi je lakši od engleskog."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Za nejednakost: komparativ + als („Anna ist größer als Maria“). Posle als sledi isti padež kao kod prvog člana poređenja."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m08-l06",
        "title": "Jednakost sa so ... wie",
        "description": "Konstrukcija so ... wie znači isto toliko ... kao i koristi se kada su dve osobine jednake.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Konstrukcija so ... wie znači isto toliko ... kao i koristi se kada su dve osobine jednake."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Mein Auto ist so alt wie dein Auto. — Moj automobil je star koliko i tvoj.",
              "2. Sie ist so groß wie ihre Schwester. — Visoka je koliko i njena sestra.",
              "3. Der Film ist so interessant wie das Buch. — Film je zanimljiv koliko i knjiga."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Za jednakost: so + osnovni oblik prideva (bez -er) + wie: „so alt wie“, „so groß wie“. Ne koristi komparativ u ovoj konstrukciji."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m08-l07",
        "title": "Superlativ sa am ... -sten",
        "description": "Superlativ u predikativnoj upotrebi najčešće se gradi sa am + pridev + -sten. Kod prideva koji se završavaju na sibilant može se koristiti -esten.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Superlativ u predikativnoj upotrebi najčešće se gradi sa am + pridev + -sten. Kod prideva koji se završavaju na sibilant može se koristiti -esten."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Dieses Hotel ist am billigsten. — Ovaj hotel je najjeftiniji.",
              "2. Im Sommer ist es am heißesten. — Leti je najtoplije.",
              "3. Von allen läuft Paul am schnellsten. — Od svih Paul trči najbrže."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Superlativ posle glagola sein: am + pridev + -sten (am schnellsten). Pridevi na -d, -t, -s, -ß, -z dobijaju -esten: am ältesten, am heißesten. Umlaut kao u komparativu."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m08-l08",
        "title": "Superlativ uz imenicu",
        "description": "Kada superlativ stoji ispred imenice, koristi se oblik prideva sa nastavkom prema članu, rodu, broju i padežu: der/die/das ... -ste.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kada superlativ stoji ispred imenice, koristi se oblik prideva sa nastavkom prema članu, rodu, broju i padežu: der/die/das ... -ste."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Das ist der höchste Berg. — To je najviša planina.",
              "2. Sie wohnt in der schönsten Straße. — Ona živi u najlepšoj ulici.",
              "3. Wir besuchen das größte Museum. — Posećujemo najveći muzej."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Superlativ ispred imenice: član + pridev + -st + nastavak prema rodu i padežu: der höchste Berg, die schönste Straße, das größte Museum; u dativu: in der schönsten Straße."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m08-l09",
        "title": "Komparativ i superlativ priloga",
        "description": "Neki prilozi se porede na isti način kao pridevi. Gern se poredi oblicima gern – lieber – am liebsten.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Neki prilozi se porede na isti način kao pridevi. Gern se poredi oblicima gern – lieber – am liebsten."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich fahre lieber mit dem Zug. — Radije putujem vozom.",
              "2. Am liebsten bleibe ich zu Hause. — Najradije ostajem kod kuće.",
              "3. Er läuft schneller als ich. — On trči brže od mene."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Nauči nepravilne oblike priloga: gern – lieber – am liebsten; gut – besser – am besten; viel – mehr – am meisten. Primer: „Ich fahre lieber mit dem Zug.“"
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m08-l10",
        "title": "Poređenje u složenim rečenicama",
        "description": "Komparativ i superlativ mogu se koristiti uz dodatne informacije, vremenske izraze i zavisne rečenice. Oblik prideva ostaje prema gramatičkoj ulozi.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Komparativ i superlativ mogu se koristiti uz dodatne informacije, vremenske izraze i zavisne rečenice. Oblik prideva ostaje prema gramatičkoj ulozi."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Heute bin ich müder als gestern, weil ich wenig geschlafen habe. — Danas sam umorniji/umornija nego juče jer sam malo spavao/spavala.",
              "2. Das ist das beste Restaurant, das ich kenne. — To je najbolji restoran koji poznajem.",
              "3. Je länger ich lerne, desto besser spreche ich Deutsch. — Što duže učim, to bolje govorim nemački."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Za paralelni rast koristi je + komparativ ..., desto + komparativ: „Je länger ich lerne, desto besser spreche ich.“ U je-rečenici glagol ide na kraj."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-A2.1-m09",
    "title": "Zavisne rečenice sa WEIL i DASS",
    "lessons": [
      {
        "id": "grammar-A2.1-m09-l01",
        "title": "Glavne i zavisne rečenice",
        "description": "Zavisna rečenica dopunjuje glavnu rečenicu i često počinje veznikom. U nemačkoj zavisnoj rečenici konjugovani glagol ide na kraj.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Zavisna rečenica dopunjuje glavnu rečenicu i često počinje veznikom. U nemačkoj zavisnoj rečenici konjugovani glagol ide na kraj."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich bleibe zu Hause, weil ich krank bin. — Ostajem kod kuće jer sam bolestan/bolesna.",
              "2. Ich weiß, dass du heute arbeitest. — Znam da danas radiš.",
              "3. Sie sagt, dass sie müde ist. — Kaže da je umorna."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "U zavisnoj rečenici konjugovani glagol je na poslednjem mestu, a ispred zavisne rečenice uvek stoji zarez: „..., weil ich krank bin.“"
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m09-l02",
        "title": "Veznik weil – značenje",
        "description": "Weil znači jer/zato što i uvodi razlog. Konjugovani glagol u weil-rečenici stoji na kraju.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Weil znači jer/zato što i uvodi razlog. Konjugovani glagol u weil-rečenici stoji na kraju."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Er lernt Deutsch, weil er in Deutschland lebt. — Uči nemački jer živi u Nemačkoj.",
              "2. Wir nehmen ein Taxi, weil es regnet. — Uzećemo taksi jer pada kiša.",
              "3. Ich bin froh, weil du hier bist. — Drago mi je jer si ovde."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Weil = jer/zato što, odgovara na pitanje Warum? Glagol ide na kraj: „weil er in Deutschland lebt“. Greška: „weil er lebt in Deutschland“."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m09-l03",
        "title": "Red reči kada weil-rečenica dolazi na kraju",
        "description": "Ako weil-rečenica dolazi posle glavne, glagol u glavnoj ostaje na drugom mestu, a glagol u weil-rečenici ide na kraj.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Ako weil-rečenica dolazi posle glavne, glagol u glavnoj ostaje na drugom mestu, a glagol u weil-rečenici ide na kraj."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich gehe früh schlafen, weil ich morgen arbeiten muss. — Idem rano na spavanje jer sutra moram da radim.",
              "2. Sie bleibt zu Hause, weil ihr Kind krank ist. — Ostaje kod kuće jer joj je dete bolesno.",
              "3. Wir fahren mit dem Zug, weil das Auto kaputt ist. — Putujemo vozom jer je automobil pokvaren."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Kada je weil-rečenica iza glavne, glavna ima običan red reči, a u weil-rečenici konjugovani glagol je poslednji: „..., weil ich morgen arbeiten muss.“"
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m09-l04",
        "title": "Red reči kada weil-rečenica dolazi na početku",
        "description": "Ako zavisna rečenica stoji prva, iza nje ide zarez, a u glavnoj rečenici konjugovani glagol dolazi odmah posle zareza.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Ako zavisna rečenica stoji prva, iza nje ide zarez, a u glavnoj rečenici konjugovani glagol dolazi odmah posle zareza."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Weil ich müde bin, gehe ich ins Bett. — Pošto sam umoran/umorna, idem u krevet.",
              "2. Weil der Bus spät kommt, nehmen wir ein Taxi. — Pošto autobus kasni, uzimamo taksi.",
              "3. Weil sie krank ist, arbeitet sie heute nicht. — Pošto je bolesna, danas ne radi."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Kada weil-rečenica stoji prva, ona zauzima 1. mesto, pa glagol glavne rečenice dolazi odmah iza zareza: „Weil ich müde bin, gehe ich ins Bett.“"
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m09-l05",
        "title": "Veznik dass – značenje",
        "description": "Dass znači da i uvodi sadržaj onoga što neko misli, zna, kaže ili oseća. Glagol u dass-rečenici ide na kraj.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Dass znači da i uvodi sadržaj onoga što neko misli, zna, kaže ili oseća. Glagol u dass-rečenici ide na kraj."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich glaube, dass er recht hat. — Mislim da je on u pravu.",
              "2. Sie weiß, dass der Zug um acht fährt. — Ona zna da voz polazi u osam.",
              "3. Wir hoffen, dass du bald kommst. — Nadamo se da ćeš uskoro doći."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Dass = da, uvodi sadržaj misli, znanja ili izjave. Piše se sa dva s (dass ≠ das), ispred njega je zarez, a glagol ide na kraj."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m09-l06",
        "title": "Glagoli koji često uvode dass",
        "description": "Dass-rečenice često dolaze posle glagola sagen, glauben, wissen, hoffen, denken i finden.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Dass-rečenice često dolaze posle glagola sagen, glauben, wissen, hoffen, denken i finden."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Er sagt, dass er keine Zeit hat. — Kaže da nema vremena.",
              "2. Ich denke, dass Deutsch interessant ist. — Mislim da je nemački zanimljiv.",
              "3. Wir wissen, dass die Prüfung morgen beginnt. — Znamo da ispit počinje sutra."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Posle glagola sagen, glauben, wissen, hoffen, denken, finden često sledi zarez + dass: „Ich denke, dass Deutsch interessant ist.“"
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m09-l07",
        "title": "Dass-rečenica kao objekat",
        "description": "Cela dass-rečenica može da dopuni glagol i odgovara na pitanje šta neko misli, zna ili kaže.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Cela dass-rečenica može da dopuni glagol i odgovara na pitanje šta neko misli, zna ili kaže."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich hoffe, dass alles gut geht. — Nadam se da će sve biti dobro.",
              "2. Sie findet, dass der Film langweilig ist. — Ona smatra da je film dosadan.",
              "3. Er erzählt, dass er eine neue Arbeit gefunden hat. — Priča da je pronašao novi posao."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Dass-rečenica je objekat glavnog glagola: proveri pitanjem „Was hoffe ich?“ – odgovor je cela dass-rečenica: „..., dass alles gut geht.“"
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m09-l08",
        "title": "Razlika između weil i dass",
        "description": "Weil uvodi razlog i odgovara na pitanje warum?; dass uvodi sadržaj izjave, mišljenja ili saznanja. U oba slučaja glagol ide na kraj zavisne rečenice.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Weil uvodi razlog i odgovara na pitanje warum?; dass uvodi sadržaj izjave, mišljenja ili saznanja. U oba slučaja glagol ide na kraj zavisne rečenice."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich bleibe hier, weil ich arbeiten muss. — Ostajem ovde jer moram da radim.",
              "2. Ich weiß, dass du arbeiten musst. — Znam da moraš da radiš.",
              "3. Sie ist glücklich, weil ihre Familie da ist. — Srećna je jer je njena porodica tu."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Test: ako odgovaraš na Warum? koristi weil (razlog), ako navodiš šta neko zna, misli ili kaže koristi dass (sadržaj). U oba slučaja glagol ide na kraj."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m09-l09",
        "title": "Zarezi u zavisnim rečenicama",
        "description": "Zavisna rečenica se u pisanju odvaja zarezom od glavne. Ako je zavisna rečenica na početku, zarez se stavlja na njenom kraju.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Zavisna rečenica se u pisanju odvaja zarezom od glavne. Ako je zavisna rečenica na početku, zarez se stavlja na njenom kraju."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich weiß, dass du müde bist. — Znam da si umoran/umorna.",
              "2. Weil es kalt ist, ziehe ich eine Jacke an. — Pošto je hladno, oblačim jaknu.",
              "3. Er bleibt zu Hause, weil er krank ist. — Ostaje kod kuće jer je bolestan."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Zarez ispred zavisne rečenice (weil, dass, wenn) je obavezan, bez obzira na pauzu u govoru. Ako zavisna rečenica stoji prva, zarez ide iza nje."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m09-l10",
        "title": "Perfekt u zavisnim rečenicama",
        "description": "U zavisnoj rečenici u Perfektu pomoćni glagol stoji na kraju, posle participa II.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U zavisnoj rečenici u Perfektu pomoćni glagol stoji na kraju, posle participa II."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich weiß, dass du gut geschlafen hast. — Znam da si dobro spavao/spavala.",
              "2. Sie sagt, dass sie den Film gesehen hat. — Kaže da je gledala film.",
              "3. Weil wir spät angekommen sind, haben wir ein Taxi genommen. — Pošto smo stigli kasno, uzeli smo taksi."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "U zavisnoj rečenici Perfekt se završava ovako: particip + pomoćni glagol („..., dass du gut geschlafen hast“). Redosled je obrnut nego u glavnoj rečenici."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-A2.1-m10",
    "title": "Zavisne rečenice sa WENN i konstrukcije sa werden/könnte",
    "lessons": [
      {
        "id": "grammar-A2.1-m10-l01",
        "title": "Veznik wenn – uslov",
        "description": "Wenn znači ako kada uvodi uslov. Konjugovani glagol u wenn-rečenici ide na kraj.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Wenn znači ako kada uvodi uslov. Konjugovani glagol u wenn-rečenici ide na kraj."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Wenn ich Zeit habe, besuche ich dich. — Ako budem imao/imala vremena, posetiću te.",
              "2. Wenn es regnet, bleiben wir zu Hause. — Ako pada kiša, ostajemo kod kuće.",
              "3. Wenn du möchtest, helfe ich dir. — Ako želiš, pomoći ću ti."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Wenn = ako (uslov). Glagol u wenn-rečenici ide na kraj, a ako je ona prva, glavna rečenica počinje glagolom: „Wenn ich Zeit habe, besuche ich dich.“"
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m10-l02",
        "title": "Wenn – ponavljajuće radnje",
        "description": "Wenn se koristi i za radnje koje se ponavljaju ili važe svaki put kada se ispuni određeni uslov.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Wenn se koristi i za radnje koje se ponavljaju ili važe svaki put kada se ispuni određeni uslov."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Wenn ich müde bin, trinke ich Kaffee. — Kada sam umoran/umorna, pijem kafu.",
              "2. Wenn die Kinder Ferien haben, fahren wir ans Meer. — Kada deca imaju raspust, idemo na more.",
              "3. Wenn er spät arbeitet, kommt er mit dem Bus. — Kada radi do kasno, dolazi autobusom."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Wenn znači i „kad god / svaki put kad“ za ponavljane radnje: „Wenn ich müde bin, trinke ich Kaffee.“ Koristi prezent za uobičajene situacije."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m10-l03",
        "title": "Red reči sa wenn",
        "description": "Ako wenn-rečenica stoji na početku, konjugovani glagol glavne rečenice dolazi odmah posle zareza. Ako stoji na kraju, glavna rečenica zadržava uobičajeni red reči.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Ako wenn-rečenica stoji na početku, konjugovani glagol glavne rečenice dolazi odmah posle zareza. Ako stoji na kraju, glavna rečenica zadržava uobičajeni red reči."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Wenn ich fertig bin, rufe ich dich an. — Kada završim, pozvaću te.",
              "2. Ich rufe dich an, wenn ich fertig bin. — Pozvaću te kada završim.",
              "3. Wenn du Hilfe brauchst, kannst du mich fragen. — Ako ti treba pomoć, možeš da me pitaš."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Wenn-rečenica na početku: iza zareza ide glagol glavne rečenice („Wenn ich fertig bin, rufe ich dich an“). Na kraju: glavna rečenica zadržava običan red reči."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m10-l04",
        "title": "Wenn u budućnosti",
        "description": "Za budući uslov često se koristi prezent u wenn-rečenici i prezent ili werden u glavnoj rečenici. Nije neophodno koristiti Futur I.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Za budući uslov često se koristi prezent u wenn-rečenici i prezent ili werden u glavnoj rečenici. Nije neophodno koristiti Futur I."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Wenn ich morgen Zeit habe, komme ich vorbei. — Ako sutra budem imao/imala vremena, svratiću.",
              "2. Wenn das Wetter gut ist, werden wir spazieren gehen. — Ako vreme bude lepo, ići ćemo u šetnju.",
              "3. Wenn du lernst, bestehst du die Prüfung. — Ako budeš učio/učila, položićeš ispit."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Za budući uslov dovoljan je prezent u obe rečenice: „Wenn ich morgen Zeit habe, komme ich vorbei.“ Vremenski izraz (morgen) pokazuje budućnost, werden nije obavezan."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m10-l05",
        "title": "Razlika između wenn i als – uvod",
        "description": "Wenn se koristi za ponavljanje, uslove i sadašnjost/budućnost. Als se koristi za jedan događaj ili period u prošlosti.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Wenn se koristi za ponavljanje, uslove i sadašnjost/budućnost. Als se koristi za jedan događaj ili period u prošlosti."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Wenn ich krank bin, bleibe ich zu Hause. — Kada sam bolestan/bolesna, ostajem kod kuće.",
              "2. Als ich ein Kind war, wohnte ich in Belgrad. — Kada sam bio/bila dete, živeo/živela sam u Beogradu.",
              "3. Wenn wir Zeit haben, besuchen wir Oma. — Kada imamo vremena, posećujemo baku."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Als = jedan događaj ili period u prošlosti („Als ich ein Kind war ...“). Wenn = ponavljanje, uslov, sadašnjost i budućnost. Pitaj se: desilo li se jednom u prošlosti?"
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m10-l06",
        "title": "Futur I sa werden",
        "description": "Futur I se gradi od werden u prezentu i infinitiva glavnog glagola na kraju. Koristi se za buduće događaje i pretpostavke.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Futur I se gradi od werden u prezentu i infinitiva glavnog glagola na kraju. Koristi se za buduće događaje i pretpostavke."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Ich werde morgen lernen. — Sutra ću učiti.",
              "2. Wir werden nächstes Jahr umziehen. — Sledeće godine ćemo se preseliti.",
              "3. Sie wird später anrufen. — Ona će kasnije pozvati."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Futur I: werden (2. mesto) + infinitiv na kraju: „Ich werde morgen lernen.“ U svakodnevnom govoru budućnost se često izražava prezentom uz vremenski izraz."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m10-l07",
        "title": "Konjugacija werden",
        "description": "Werden se menja nepravilno: ich werde, du wirst, er/sie/es wird, wir werden, ihr werdet, sie/Sie werden. Glavni glagol u Futuru I ostaje u infinitivu.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Werden se menja nepravilno: ich werde, du wirst, er/sie/es wird, wir werden, ihr werdet, sie/Sie werden. Glavni glagol u Futuru I ostaje u infinitivu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Du wirst bald Deutsch sprechen. — Uskoro ćeš govoriti nemački.",
              "2. Er wird heute spät kommen. — On će danas doći kasno.",
              "3. Wir werden die Aufgabe machen. — Uradićemo zadatak."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "ich werde, du wirst, er/sie/es wird, wir werden, ihr werdet, sie/Sie werden. Nepravilni su du wirst i er wird; glavni glagol ostaje u infinitivu na kraju."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m10-l08",
        "title": "Könnte – ljubazna mogućnost",
        "description": "Könnte je Konjunktiv II glagola können i koristi se za ljubazne molbe, predloge ili mogućnosti. Uz drugi glagol, infinitiv stoji na kraju.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Könnte je Konjunktiv II glagola können i koristi se za ljubazne molbe, predloge ili mogućnosti. Uz drugi glagol, infinitiv stoji na kraju."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Könntest du mir helfen? — Da li bi mogao/mogla da mi pomogneš?",
              "2. Wir könnten heute ins Kino gehen. — Mogli bismo danas da idemo u bioskop.",
              "3. Könnte ich bitte bezahlen? — Da li bih mogao/mogla da platim, molim?"
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Könnte (ich, er/sie/es), könntest (du), könnten (wir, sie/Sie), könntet (ihr). „Könnten Sie das bitte wiederholen?“ je ljubaznije od „Können Sie ...?“; infinitiv ide na kraj."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m10-l09",
        "title": "Könnte – predlozi i odgovori",
        "description": "Könnte može ublažiti predlog i učiniti ga manje direktnim. U odgovoru se može prihvatiti ili odbiti predlog.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Könnte može ublažiti predlog i učiniti ga manje direktnim. U odgovoru se može prihvatiti ili odbiti predlog."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Du könntest mehr Wasser trinken. — Mogao/mogla bi da piješ više vode.",
              "2. Wir könnten den Bus nehmen. — Mogli bismo da idemo autobusom.",
              "3. Könnten Sie das bitte wiederholen? — Da li biste mogli to da ponovite, molim Vas?"
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Za predlog koristi „Wir könnten + infinitiv“ (mogli bismo). Prihvatanje: „Gute Idee!“; odbijanje: „Leider geht das nicht.“ Könnte čini predlog ljubaznijim."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.1-m10-l10",
        "title": "Povezivanje wenn, werden i könnte",
        "description": "Wenn može uvesti uslov, werden izraziti budućnost, a könnte mogućnost ili predlog. U wenn-zavisnoj rečenici glagol ide na kraj.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Wenn može uvesti uslov, werden izraziti budućnost, a könnte mogućnost ili predlog. U wenn-zavisnoj rečenici glagol ide na kraj."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "1. Wenn ich Zeit habe, werde ich dich besuchen. — Ako budem imao/imala vremena, posetiću te.",
              "2. Wenn das Wetter schön ist, könnten wir grillen. — Ako vreme bude lepo, mogli bismo da roštiljamo.",
              "3. Wenn du möchtest, können wir morgen anfangen. — Ako želiš, možemo sutra da počnemo."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Kada wenn-rečenica stoji prva, glavna počinje glagolom (werden ili könnte) uz infinitiv na kraju: „Wenn ich Zeit habe, werde ich dich besuchen.“"
            ]
          }
        ]
      }
    ]
  }
];
