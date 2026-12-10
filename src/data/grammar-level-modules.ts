import type { GrammarLevel, GrammarModule } from "../features/GrammarLevelsShared";
// Struktura za dizajn: naslovi koji nisu posebno razrađeni su privremeni.
// Nema izmišljenih objašnjenja niti lažnog napretka.
export const grammarLevelModules: Partial<Record<GrammarLevel, GrammarModule[]>> =    {
  "A1.1": [
    {
      "id": "grammar-A1.1-m01",
      "title": "Lične zamenice i osnovna konjugacija",
      "lessons": [
        {
          "id": "grammar-A1.1-m01-l01",
          "title": "Lične zamenice u nominativu – ich, du, er, sie, es",
          "explanation": "Lične zamenice (Personalpronomen) koriste se umesto imenica i označavaju osobu ili stvar o kojoj govorimo.\n\nNominativ (Nominativ) je prvi padež i označava subjekat rečenice, odnosno osobu ili stvar koja vrši radnju ili o kojoj nešto tvrdimo.\n\nU nemačkom se subjekat u običnoj izjavnoj rečenici ne izostavlja.",
          "rule": "U izjavi sa subjektom na početku: LIČNA ZAMENICA + KONJUGOVANI GLAGOL + OSTATAK.\n\nich lerne · du lernst · er/sie/es lernt · wir lernen · ihr lernt · sie/Sie lernen.\n\nGlagol mora odgovarati gramatičkom licu i broju zamenice.",
          "examples": [
            {
              "de": "Ich bin Stefan.",
              "sr": "Ja sam Stefan.",
              "highlight": "Ich bin"
            },
            {
              "de": "Du bist mein Freund.",
              "sr": "Ti si moj prijatelj.",
              "highlight": "Du bist"
            },
            {
              "de": "Er ist Lehrer.",
              "sr": "On je nastavnik.",
              "highlight": "Er ist"
            },
            {
              "de": "Sie ist müde.",
              "sr": "Ona je umorna.",
              "highlight": "Sie ist"
            },
            {
              "de": "Es ist ein Buch.",
              "sr": "To je knjiga.",
              "highlight": "Es ist"
            },
            {
              "de": "Er kommt aus Deutschland.",
              "sr": "On dolazi iz Nemačke.",
              "highlight": "Er kommt"
            }
          ],
          "remember": "U običnoj nemačkoj izjavi nemoj izostavljati ličnu zamenicu kao subjekat. Razlikuj sie (ona), sie (oni/one) i Sie (učtivo Vi) prema kontekstu, velikom slovu i obliku glagola. Nominativ odgovara na pitanje wer? (ko?) ili was? (šta?).",
          "pronouns": [
            {
              "word": "ICH",
              "description": "ja (prvo lice jednine)"
            },
            {
              "word": "DU",
              "description": "ti (drugo lice jednine)"
            },
            {
              "word": "ER",
              "description": "on (treće lice jednine, muški rod)"
            },
            {
              "word": "SIE",
              "description": "ona (treće lice jednine, ženski rod)"
            },
            {
              "word": "ES",
              "description": "ono (treće lice jednine, srednji rod)"
            }
          ],
          "pluralPronouns": [
            {
              "word": "WIR",
              "description": "mi (prvo lice množine)"
            },
            {
              "word": "IHR",
              "description": "vi (drugo lice množine, neformalno)"
            },
            {
              "word": "SIE",
              "description": "oni/one (treće lice množine)"
            },
            {
              "word": "Sie",
              "description": "Vi (učtivo obraćanje)"
            }
          ]
        },
        {
          "id": "grammar-A1.1-m01-l02",
          "title": "Ich: kada govorim o sebi"
        },
        {
          "id": "grammar-A1.1-m01-l03",
          "title": "Du: obraćanje jednoj osobi"
        },
        {
          "id": "grammar-A1.1-m01-l04",
          "title": "Er i sie za osobe"
        },
        {
          "id": "grammar-A1.1-m01-l05",
          "title": "Er, sie i es za stvari"
        },
        {
          "id": "grammar-A1.1-m01-l06",
          "title": "Wir: govornik i drugi"
        },
        {
          "id": "grammar-A1.1-m01-l07",
          "title": "Ihr: neformalno obraćanje grupi"
        },
        {
          "id": "grammar-A1.1-m01-l08",
          "title": "Sie i sie: učtivo obraćanje"
        },
        {
          "id": "grammar-A1.1-m01-l09",
          "title": "Bezlično es"
        },
        {
          "id": "grammar-A1.1-m01-l10",
          "title": "Zamenica iza glagola"
        }
      ]
    },
    {
      "id": "grammar-A1.1-m02",
      "title": "Glagol SEIN",
      "lessons": [
        {
          "id": "grammar-A1.1-m02-l01",
          "title": "Glagol SEIN: Uvod i osnovno pravilo"
        },
        {
          "id": "grammar-A1.1-m02-l02",
          "title": "Glagol SEIN: Oblici u jednini"
        },
        {
          "id": "grammar-A1.1-m02-l03",
          "title": "Glagol SEIN: Oblici u množini"
        },
        {
          "id": "grammar-A1.1-m02-l04",
          "title": "Glagol SEIN: Primena u izjavama"
        },
        {
          "id": "grammar-A1.1-m02-l05",
          "title": "Glagol SEIN: Primena u pitanjima"
        },
        {
          "id": "grammar-A1.1-m02-l06",
          "title": "Glagol SEIN: Odrične konstrukcije"
        },
        {
          "id": "grammar-A1.1-m02-l07",
          "title": "Glagol SEIN: Položaj u rečenici"
        },
        {
          "id": "grammar-A1.1-m02-l08",
          "title": "Glagol SEIN: Posebni slučajevi"
        },
        {
          "id": "grammar-A1.1-m02-l09",
          "title": "Glagol SEIN: Česte greške"
        },
        {
          "id": "grammar-A1.1-m02-l10",
          "title": "Glagol SEIN: Sistematizacija"
        }
      ]
    },
    {
      "id": "grammar-A1.1-m03",
      "title": "Glagol HABEN",
      "lessons": [
        {
          "id": "grammar-A1.1-m03-l01",
          "title": "Glagol HABEN: Uvod i osnovno pravilo"
        },
        {
          "id": "grammar-A1.1-m03-l02",
          "title": "Glagol HABEN: Oblici u jednini"
        },
        {
          "id": "grammar-A1.1-m03-l03",
          "title": "Glagol HABEN: Oblici u množini"
        },
        {
          "id": "grammar-A1.1-m03-l04",
          "title": "Glagol HABEN: Primena u izjavama"
        },
        {
          "id": "grammar-A1.1-m03-l05",
          "title": "Glagol HABEN: Primena u pitanjima"
        },
        {
          "id": "grammar-A1.1-m03-l06",
          "title": "Glagol HABEN: Odrične konstrukcije"
        },
        {
          "id": "grammar-A1.1-m03-l07",
          "title": "Glagol HABEN: Položaj u rečenici"
        },
        {
          "id": "grammar-A1.1-m03-l08",
          "title": "Glagol HABEN: Posebni slučajevi"
        },
        {
          "id": "grammar-A1.1-m03-l09",
          "title": "Glagol HABEN: Česte greške"
        },
        {
          "id": "grammar-A1.1-m03-l10",
          "title": "Glagol HABEN: Sistematizacija"
        }
      ]
    },
    {
      "id": "grammar-A1.1-m04",
      "title": "Prezent – pravilni glagoli",
      "lessons": [
        {
          "id": "grammar-A1.1-m04-l01",
          "title": "Prezent – pravilni glagoli: Uvod i osnovno pravilo"
        },
        {
          "id": "grammar-A1.1-m04-l02",
          "title": "Prezent – pravilni glagoli: Oblici u jednini"
        },
        {
          "id": "grammar-A1.1-m04-l03",
          "title": "Prezent – pravilni glagoli: Oblici u množini"
        },
        {
          "id": "grammar-A1.1-m04-l04",
          "title": "Prezent – pravilni glagoli: Primena u izjavama"
        },
        {
          "id": "grammar-A1.1-m04-l05",
          "title": "Prezent – pravilni glagoli: Primena u pitanjima"
        },
        {
          "id": "grammar-A1.1-m04-l06",
          "title": "Prezent – pravilni glagoli: Odrične konstrukcije"
        },
        {
          "id": "grammar-A1.1-m04-l07",
          "title": "Prezent – pravilni glagoli: Položaj u rečenici"
        },
        {
          "id": "grammar-A1.1-m04-l08",
          "title": "Prezent – pravilni glagoli: Posebni slučajevi"
        },
        {
          "id": "grammar-A1.1-m04-l09",
          "title": "Prezent – pravilni glagoli: Česte greške"
        },
        {
          "id": "grammar-A1.1-m04-l10",
          "title": "Prezent – pravilni glagoli: Sistematizacija"
        }
      ]
    },
    {
      "id": "grammar-A1.1-m05",
      "title": "Prezent – nepravilni glagoli",
      "lessons": [
        {
          "id": "grammar-A1.1-m05-l01",
          "title": "Prezent – nepravilni glagoli: Uvod i osnovno pravilo"
        },
        {
          "id": "grammar-A1.1-m05-l02",
          "title": "Prezent – nepravilni glagoli: Oblici u jednini"
        },
        {
          "id": "grammar-A1.1-m05-l03",
          "title": "Prezent – nepravilni glagoli: Oblici u množini"
        },
        {
          "id": "grammar-A1.1-m05-l04",
          "title": "Prezent – nepravilni glagoli: Primena u izjavama"
        },
        {
          "id": "grammar-A1.1-m05-l05",
          "title": "Prezent – nepravilni glagoli: Primena u pitanjima"
        },
        {
          "id": "grammar-A1.1-m05-l06",
          "title": "Prezent – nepravilni glagoli: Odrične konstrukcije"
        },
        {
          "id": "grammar-A1.1-m05-l07",
          "title": "Prezent – nepravilni glagoli: Položaj u rečenici"
        },
        {
          "id": "grammar-A1.1-m05-l08",
          "title": "Prezent – nepravilni glagoli: Posebni slučajevi"
        },
        {
          "id": "grammar-A1.1-m05-l09",
          "title": "Prezent – nepravilni glagoli: Česte greške"
        },
        {
          "id": "grammar-A1.1-m05-l10",
          "title": "Prezent – nepravilni glagoli: Sistematizacija"
        }
      ]
    },
    {
      "id": "grammar-A1.1-m06",
      "title": "Izjavne rečenice i red reči",
      "lessons": [
        {
          "id": "grammar-A1.1-m06-l01",
          "title": "Izjavne rečenice i red reči: Uvod i osnovno pravilo"
        },
        {
          "id": "grammar-A1.1-m06-l02",
          "title": "Izjavne rečenice i red reči: Oblici u jednini"
        },
        {
          "id": "grammar-A1.1-m06-l03",
          "title": "Izjavne rečenice i red reči: Oblici u množini"
        },
        {
          "id": "grammar-A1.1-m06-l04",
          "title": "Izjavne rečenice i red reči: Primena u izjavama"
        },
        {
          "id": "grammar-A1.1-m06-l05",
          "title": "Izjavne rečenice i red reči: Primena u pitanjima"
        },
        {
          "id": "grammar-A1.1-m06-l06",
          "title": "Izjavne rečenice i red reči: Odrične konstrukcije"
        },
        {
          "id": "grammar-A1.1-m06-l07",
          "title": "Izjavne rečenice i red reči: Položaj u rečenici"
        },
        {
          "id": "grammar-A1.1-m06-l08",
          "title": "Izjavne rečenice i red reči: Posebni slučajevi"
        },
        {
          "id": "grammar-A1.1-m06-l09",
          "title": "Izjavne rečenice i red reči: Česte greške"
        },
        {
          "id": "grammar-A1.1-m06-l10",
          "title": "Izjavne rečenice i red reči: Sistematizacija"
        }
      ]
    },
    {
      "id": "grammar-A1.1-m07",
      "title": "Upitne rečenice i upitne reči",
      "lessons": [
        {
          "id": "grammar-A1.1-m07-l01",
          "title": "Upitne rečenice i upitne reči: Uvod i osnovno pravilo"
        },
        {
          "id": "grammar-A1.1-m07-l02",
          "title": "Upitne rečenice i upitne reči: Oblici u jednini"
        },
        {
          "id": "grammar-A1.1-m07-l03",
          "title": "Upitne rečenice i upitne reči: Oblici u množini"
        },
        {
          "id": "grammar-A1.1-m07-l04",
          "title": "Upitne rečenice i upitne reči: Primena u izjavama"
        },
        {
          "id": "grammar-A1.1-m07-l05",
          "title": "Upitne rečenice i upitne reči: Primena u pitanjima"
        },
        {
          "id": "grammar-A1.1-m07-l06",
          "title": "Upitne rečenice i upitne reči: Odrične konstrukcije"
        },
        {
          "id": "grammar-A1.1-m07-l07",
          "title": "Upitne rečenice i upitne reči: Položaj u rečenici"
        },
        {
          "id": "grammar-A1.1-m07-l08",
          "title": "Upitne rečenice i upitne reči: Posebni slučajevi"
        },
        {
          "id": "grammar-A1.1-m07-l09",
          "title": "Upitne rečenice i upitne reči: Česte greške"
        },
        {
          "id": "grammar-A1.1-m07-l10",
          "title": "Upitne rečenice i upitne reči: Sistematizacija"
        }
      ]
    },
    {
      "id": "grammar-A1.1-m08",
      "title": "Određeni i neodređeni članovi",
      "lessons": [
        {
          "id": "grammar-A1.1-m08-l01",
          "title": "Određeni i neodređeni članovi: Uvod i osnovno pravilo"
        },
        {
          "id": "grammar-A1.1-m08-l02",
          "title": "Određeni i neodređeni članovi: Oblici u jednini"
        },
        {
          "id": "grammar-A1.1-m08-l03",
          "title": "Određeni i neodređeni članovi: Oblici u množini"
        },
        {
          "id": "grammar-A1.1-m08-l04",
          "title": "Određeni i neodređeni članovi: Primena u izjavama"
        },
        {
          "id": "grammar-A1.1-m08-l05",
          "title": "Određeni i neodređeni članovi: Primena u pitanjima"
        },
        {
          "id": "grammar-A1.1-m08-l06",
          "title": "Određeni i neodređeni članovi: Odrične konstrukcije"
        },
        {
          "id": "grammar-A1.1-m08-l07",
          "title": "Određeni i neodređeni članovi: Položaj u rečenici"
        },
        {
          "id": "grammar-A1.1-m08-l08",
          "title": "Određeni i neodređeni članovi: Posebni slučajevi"
        },
        {
          "id": "grammar-A1.1-m08-l09",
          "title": "Određeni i neodređeni članovi: Česte greške"
        },
        {
          "id": "grammar-A1.1-m08-l10",
          "title": "Određeni i neodređeni članovi: Sistematizacija"
        }
      ]
    },
    {
      "id": "grammar-A1.1-m09",
      "title": "Rod i množina imenica",
      "lessons": [
        {
          "id": "grammar-A1.1-m09-l01",
          "title": "Rod i množina imenica: Uvod i osnovno pravilo"
        },
        {
          "id": "grammar-A1.1-m09-l02",
          "title": "Rod i množina imenica: Oblici u jednini"
        },
        {
          "id": "grammar-A1.1-m09-l03",
          "title": "Rod i množina imenica: Oblici u množini"
        },
        {
          "id": "grammar-A1.1-m09-l04",
          "title": "Rod i množina imenica: Primena u izjavama"
        },
        {
          "id": "grammar-A1.1-m09-l05",
          "title": "Rod i množina imenica: Primena u pitanjima"
        },
        {
          "id": "grammar-A1.1-m09-l06",
          "title": "Rod i množina imenica: Odrične konstrukcije"
        },
        {
          "id": "grammar-A1.1-m09-l07",
          "title": "Rod i množina imenica: Položaj u rečenici"
        },
        {
          "id": "grammar-A1.1-m09-l08",
          "title": "Rod i množina imenica: Posebni slučajevi"
        },
        {
          "id": "grammar-A1.1-m09-l09",
          "title": "Rod i množina imenica: Česte greške"
        },
        {
          "id": "grammar-A1.1-m09-l10",
          "title": "Rod i množina imenica: Sistematizacija"
        }
      ]
    },
    {
      "id": "grammar-A1.1-m10",
      "title": "Prisvojne zamenice i negacija",
      "lessons": [
        {
          "id": "grammar-A1.1-m10-l01",
          "title": "Prisvojne zamenice i negacija: Uvod i osnovno pravilo"
        },
        {
          "id": "grammar-A1.1-m10-l02",
          "title": "Prisvojne zamenice i negacija: Oblici u jednini"
        },
        {
          "id": "grammar-A1.1-m10-l03",
          "title": "Prisvojne zamenice i negacija: Oblici u množini"
        },
        {
          "id": "grammar-A1.1-m10-l04",
          "title": "Prisvojne zamenice i negacija: Primena u izjavama"
        },
        {
          "id": "grammar-A1.1-m10-l05",
          "title": "Prisvojne zamenice i negacija: Primena u pitanjima"
        },
        {
          "id": "grammar-A1.1-m10-l06",
          "title": "Prisvojne zamenice i negacija: Odrične konstrukcije"
        },
        {
          "id": "grammar-A1.1-m10-l07",
          "title": "Prisvojne zamenice i negacija: Položaj u rečenici"
        },
        {
          "id": "grammar-A1.1-m10-l08",
          "title": "Prisvojne zamenice i negacija: Posebni slučajevi"
        },
        {
          "id": "grammar-A1.1-m10-l09",
          "title": "Prisvojne zamenice i negacija: Česte greške"
        },
        {
          "id": "grammar-A1.1-m10-l10",
          "title": "Prisvojne zamenice i negacija: Sistematizacija"
        }
      ]
    }
  ],
  "A1.2": [
    {
      "id": "grammar-A1.2-m01",
      "title": "Akuzativ",
      "lessons": [
        {
          "id": "grammar-A1.2-m01-l01",
          "title": "Šta je akuzativ i kada se koristi"
        },
        {
          "id": "grammar-A1.2-m01-l02",
          "title": "Određeni članovi u akuzativu"
        },
        {
          "id": "grammar-A1.2-m01-l03",
          "title": "Neodređeni članovi u akuzativu"
        },
        {
          "id": "grammar-A1.2-m01-l04",
          "title": "Muški rod u akuzativu"
        },
        {
          "id": "grammar-A1.2-m01-l05",
          "title": "Lične zamenice mich i dich"
        },
        {
          "id": "grammar-A1.2-m01-l06",
          "title": "Lične zamenice ihn, sie, es"
        },
        {
          "id": "grammar-A1.2-m01-l07",
          "title": "Glagoli sa akuzativom"
        },
        {
          "id": "grammar-A1.2-m01-l08",
          "title": "Predlozi sa akuzativom"
        },
        {
          "id": "grammar-A1.2-m01-l09",
          "title": "Akuzativ u pitanjima"
        },
        {
          "id": "grammar-A1.2-m01-l10",
          "title": "Negacija u akuzativu"
        }
      ]
    },
    {
      "id": "grammar-A1.2-m02",
      "title": "Modalni glagoli",
      "lessons": [
        {
          "id": "grammar-A1.2-m02-l01",
          "title": "Modalni glagoli: Uvod i osnovno pravilo"
        },
        {
          "id": "grammar-A1.2-m02-l02",
          "title": "Modalni glagoli: Oblici u jednini"
        },
        {
          "id": "grammar-A1.2-m02-l03",
          "title": "Modalni glagoli: Oblici u množini"
        },
        {
          "id": "grammar-A1.2-m02-l04",
          "title": "Modalni glagoli: Primena u izjavama"
        },
        {
          "id": "grammar-A1.2-m02-l05",
          "title": "Modalni glagoli: Primena u pitanjima"
        },
        {
          "id": "grammar-A1.2-m02-l06",
          "title": "Modalni glagoli: Odrične konstrukcije"
        },
        {
          "id": "grammar-A1.2-m02-l07",
          "title": "Modalni glagoli: Položaj u rečenici"
        },
        {
          "id": "grammar-A1.2-m02-l08",
          "title": "Modalni glagoli: Posebni slučajevi"
        },
        {
          "id": "grammar-A1.2-m02-l09",
          "title": "Modalni glagoli: Česte greške"
        },
        {
          "id": "grammar-A1.2-m02-l10",
          "title": "Modalni glagoli: Sistematizacija"
        }
      ]
    },
    {
      "id": "grammar-A1.2-m03",
      "title": "Negacija NICHT i KEIN",
      "lessons": [
        {
          "id": "grammar-A1.2-m03-l01",
          "title": "Negacija NICHT i KEIN: Uvod i osnovno pravilo"
        },
        {
          "id": "grammar-A1.2-m03-l02",
          "title": "Negacija NICHT i KEIN: Oblici u jednini"
        },
        {
          "id": "grammar-A1.2-m03-l03",
          "title": "Negacija NICHT i KEIN: Oblici u množini"
        },
        {
          "id": "grammar-A1.2-m03-l04",
          "title": "Negacija NICHT i KEIN: Primena u izjavama"
        },
        {
          "id": "grammar-A1.2-m03-l05",
          "title": "Negacija NICHT i KEIN: Primena u pitanjima"
        },
        {
          "id": "grammar-A1.2-m03-l06",
          "title": "Negacija NICHT i KEIN: Odrične konstrukcije"
        },
        {
          "id": "grammar-A1.2-m03-l07",
          "title": "Negacija NICHT i KEIN: Položaj u rečenici"
        },
        {
          "id": "grammar-A1.2-m03-l08",
          "title": "Negacija NICHT i KEIN: Posebni slučajevi"
        },
        {
          "id": "grammar-A1.2-m03-l09",
          "title": "Negacija NICHT i KEIN: Česte greške"
        },
        {
          "id": "grammar-A1.2-m03-l10",
          "title": "Negacija NICHT i KEIN: Sistematizacija"
        }
      ]
    },
    {
      "id": "grammar-A1.2-m04",
      "title": "Razdvojivi glagoli",
      "lessons": [
        {
          "id": "grammar-A1.2-m04-l01",
          "title": "Razdvojivi glagoli: Uvod i osnovno pravilo"
        },
        {
          "id": "grammar-A1.2-m04-l02",
          "title": "Razdvojivi glagoli: Oblici u jednini"
        },
        {
          "id": "grammar-A1.2-m04-l03",
          "title": "Razdvojivi glagoli: Oblici u množini"
        },
        {
          "id": "grammar-A1.2-m04-l04",
          "title": "Razdvojivi glagoli: Primena u izjavama"
        },
        {
          "id": "grammar-A1.2-m04-l05",
          "title": "Razdvojivi glagoli: Primena u pitanjima"
        },
        {
          "id": "grammar-A1.2-m04-l06",
          "title": "Razdvojivi glagoli: Odrične konstrukcije"
        },
        {
          "id": "grammar-A1.2-m04-l07",
          "title": "Razdvojivi glagoli: Položaj u rečenici"
        },
        {
          "id": "grammar-A1.2-m04-l08",
          "title": "Razdvojivi glagoli: Posebni slučajevi"
        },
        {
          "id": "grammar-A1.2-m04-l09",
          "title": "Razdvojivi glagoli: Česte greške"
        },
        {
          "id": "grammar-A1.2-m04-l10",
          "title": "Razdvojivi glagoli: Sistematizacija"
        }
      ]
    },
    {
      "id": "grammar-A1.2-m05",
      "title": "Povratni glagoli – uvod",
      "lessons": [
        {
          "id": "grammar-A1.2-m05-l01",
          "title": "Povratni glagoli – uvod: Uvod i osnovno pravilo"
        },
        {
          "id": "grammar-A1.2-m05-l02",
          "title": "Povratni glagoli – uvod: Oblici u jednini"
        },
        {
          "id": "grammar-A1.2-m05-l03",
          "title": "Povratni glagoli – uvod: Oblici u množini"
        },
        {
          "id": "grammar-A1.2-m05-l04",
          "title": "Povratni glagoli – uvod: Primena u izjavama"
        },
        {
          "id": "grammar-A1.2-m05-l05",
          "title": "Povratni glagoli – uvod: Primena u pitanjima"
        },
        {
          "id": "grammar-A1.2-m05-l06",
          "title": "Povratni glagoli – uvod: Odrične konstrukcije"
        },
        {
          "id": "grammar-A1.2-m05-l07",
          "title": "Povratni glagoli – uvod: Položaj u rečenici"
        },
        {
          "id": "grammar-A1.2-m05-l08",
          "title": "Povratni glagoli – uvod: Posebni slučajevi"
        },
        {
          "id": "grammar-A1.2-m05-l09",
          "title": "Povratni glagoli – uvod: Česte greške"
        },
        {
          "id": "grammar-A1.2-m05-l10",
          "title": "Povratni glagoli – uvod: Sistematizacija"
        }
      ]
    },
    {
      "id": "grammar-A1.2-m06",
      "title": "Imperativ",
      "lessons": [
        {
          "id": "grammar-A1.2-m06-l01",
          "title": "Imperativ: Uvod i osnovno pravilo"
        },
        {
          "id": "grammar-A1.2-m06-l02",
          "title": "Imperativ: Oblici u jednini"
        },
        {
          "id": "grammar-A1.2-m06-l03",
          "title": "Imperativ: Oblici u množini"
        },
        {
          "id": "grammar-A1.2-m06-l04",
          "title": "Imperativ: Primena u izjavama"
        },
        {
          "id": "grammar-A1.2-m06-l05",
          "title": "Imperativ: Primena u pitanjima"
        },
        {
          "id": "grammar-A1.2-m06-l06",
          "title": "Imperativ: Odrične konstrukcije"
        },
        {
          "id": "grammar-A1.2-m06-l07",
          "title": "Imperativ: Položaj u rečenici"
        },
        {
          "id": "grammar-A1.2-m06-l08",
          "title": "Imperativ: Posebni slučajevi"
        },
        {
          "id": "grammar-A1.2-m06-l09",
          "title": "Imperativ: Česte greške"
        },
        {
          "id": "grammar-A1.2-m06-l10",
          "title": "Imperativ: Sistematizacija"
        }
      ]
    },
    {
      "id": "grammar-A1.2-m07",
      "title": "Predlozi za vreme",
      "lessons": [
        {
          "id": "grammar-A1.2-m07-l01",
          "title": "Predlozi za vreme: Uvod i osnovno pravilo"
        },
        {
          "id": "grammar-A1.2-m07-l02",
          "title": "Predlozi za vreme: Oblici u jednini"
        },
        {
          "id": "grammar-A1.2-m07-l03",
          "title": "Predlozi za vreme: Oblici u množini"
        },
        {
          "id": "grammar-A1.2-m07-l04",
          "title": "Predlozi za vreme: Primena u izjavama"
        },
        {
          "id": "grammar-A1.2-m07-l05",
          "title": "Predlozi za vreme: Primena u pitanjima"
        },
        {
          "id": "grammar-A1.2-m07-l06",
          "title": "Predlozi za vreme: Odrične konstrukcije"
        },
        {
          "id": "grammar-A1.2-m07-l07",
          "title": "Predlozi za vreme: Položaj u rečenici"
        },
        {
          "id": "grammar-A1.2-m07-l08",
          "title": "Predlozi za vreme: Posebni slučajevi"
        },
        {
          "id": "grammar-A1.2-m07-l09",
          "title": "Predlozi za vreme: Česte greške"
        },
        {
          "id": "grammar-A1.2-m07-l10",
          "title": "Predlozi za vreme: Sistematizacija"
        }
      ]
    },
    {
      "id": "grammar-A1.2-m08",
      "title": "Predlozi za mesto",
      "lessons": [
        {
          "id": "grammar-A1.2-m08-l01",
          "title": "Predlozi za mesto: Uvod i osnovno pravilo"
        },
        {
          "id": "grammar-A1.2-m08-l02",
          "title": "Predlozi za mesto: Oblici u jednini"
        },
        {
          "id": "grammar-A1.2-m08-l03",
          "title": "Predlozi za mesto: Oblici u množini"
        },
        {
          "id": "grammar-A1.2-m08-l04",
          "title": "Predlozi za mesto: Primena u izjavama"
        },
        {
          "id": "grammar-A1.2-m08-l05",
          "title": "Predlozi za mesto: Primena u pitanjima"
        },
        {
          "id": "grammar-A1.2-m08-l06",
          "title": "Predlozi za mesto: Odrične konstrukcije"
        },
        {
          "id": "grammar-A1.2-m08-l07",
          "title": "Predlozi za mesto: Položaj u rečenici"
        },
        {
          "id": "grammar-A1.2-m08-l08",
          "title": "Predlozi za mesto: Posebni slučajevi"
        },
        {
          "id": "grammar-A1.2-m08-l09",
          "title": "Predlozi za mesto: Česte greške"
        },
        {
          "id": "grammar-A1.2-m08-l10",
          "title": "Predlozi za mesto: Sistematizacija"
        }
      ]
    },
    {
      "id": "grammar-A1.2-m09",
      "title": "Nepravilni glagoli u prezentu",
      "lessons": [
        {
          "id": "grammar-A1.2-m09-l01",
          "title": "Nepravilni glagoli u prezentu: Uvod i osnovno pravilo"
        },
        {
          "id": "grammar-A1.2-m09-l02",
          "title": "Nepravilni glagoli u prezentu: Oblici u jednini"
        },
        {
          "id": "grammar-A1.2-m09-l03",
          "title": "Nepravilni glagoli u prezentu: Oblici u množini"
        },
        {
          "id": "grammar-A1.2-m09-l04",
          "title": "Nepravilni glagoli u prezentu: Primena u izjavama"
        },
        {
          "id": "grammar-A1.2-m09-l05",
          "title": "Nepravilni glagoli u prezentu: Primena u pitanjima"
        },
        {
          "id": "grammar-A1.2-m09-l06",
          "title": "Nepravilni glagoli u prezentu: Odrične konstrukcije"
        },
        {
          "id": "grammar-A1.2-m09-l07",
          "title": "Nepravilni glagoli u prezentu: Položaj u rečenici"
        },
        {
          "id": "grammar-A1.2-m09-l08",
          "title": "Nepravilni glagoli u prezentu: Posebni slučajevi"
        },
        {
          "id": "grammar-A1.2-m09-l09",
          "title": "Nepravilni glagoli u prezentu: Česte greške"
        },
        {
          "id": "grammar-A1.2-m09-l10",
          "title": "Nepravilni glagoli u prezentu: Sistematizacija"
        }
      ]
    },
    {
      "id": "grammar-A1.2-m10",
      "title": "Veznici i red reči",
      "lessons": [
        {
          "id": "grammar-A1.2-m10-l01",
          "title": "Veznici i red reči: Uvod i osnovno pravilo"
        },
        {
          "id": "grammar-A1.2-m10-l02",
          "title": "Veznici i red reči: Oblici u jednini"
        },
        {
          "id": "grammar-A1.2-m10-l03",
          "title": "Veznici i red reči: Oblici u množini"
        },
        {
          "id": "grammar-A1.2-m10-l04",
          "title": "Veznici i red reči: Primena u izjavama"
        },
        {
          "id": "grammar-A1.2-m10-l05",
          "title": "Veznici i red reči: Primena u pitanjima"
        },
        {
          "id": "grammar-A1.2-m10-l06",
          "title": "Veznici i red reči: Odrične konstrukcije"
        },
        {
          "id": "grammar-A1.2-m10-l07",
          "title": "Veznici i red reči: Položaj u rečenici"
        },
        {
          "id": "grammar-A1.2-m10-l08",
          "title": "Veznici i red reči: Posebni slučajevi"
        },
        {
          "id": "grammar-A1.2-m10-l09",
          "title": "Veznici i red reči: Česte greške"
        },
        {
          "id": "grammar-A1.2-m10-l10",
          "title": "Veznici i red reči: Sistematizacija"
        }
      ]
    }
  ]
};
