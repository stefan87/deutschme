// DeutschMe A2.2: 100 original lessons imported from A 2.2.csv.
export type GrammarA22Lesson = {id:string;title:string;description:string;pages:{number:number;lines:string[]}[]};
export type GrammarA22Module = {id:string;title:string;lessons:GrammarA22Lesson[]};
export const grammarA22Modules: GrammarA22Module[] = [
  {
    "id": "grammar-A2.2-m01",
    "title": "Akuzativ i dativ – razlike i upotreba",
    "lessons": [
      {
        "id": "grammar-A2.2-m01-l01",
        "title": "Razlika između akuzativa i dativa",
        "description": "Funkcija dva padeža.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Akuzativ označava direktni objekat, a dativ najčešće indirektni objekat."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich sehe den Mann. – Vidim čoveka.",
              "• Ich helfe dem Mann. – Pomažem čoveku.",
              "• Ich gebe dem Kind einen Ball. – Dajem detetu loptu."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Akuzativ odgovara na koga/šta, a dativ na kome/čemu."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m01-l02",
        "title": "Članovi u akuzativu i dativu",
        "description": "Promena određenih članova.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U akuzativu se menja muški rod: der → den. U dativu: der → dem, die → der, das → dem, die (množina) → den."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich kaufe den Tisch. – Kupujem sto.",
              "• Ich sitze auf dem Stuhl. – Sedim na stolici.",
              "• Ich helfe der Frau. – Pomažem ženi."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Posebno obrati pažnju na muški akuzativ i sva tri roda u dativu."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m01-l03",
        "title": "Neodređeni članovi u oba padeža",
        "description": "Promena ein i eine.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U akuzativu muški rod postaje einen. U dativu koristimo einem za muški i srednji rod i einer za ženski."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich sehe einen Hund. – Vidim psa.",
              "• Ich spreche mit einem Lehrer. – Razgovaram sa nastavnikom.",
              "• Sie hilft einer Freundin. – Pomaže prijateljici."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Einen je muški akuzativ, a einem/einer dativ."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m01-l04",
        "title": "Lične zamenice u akuzativu",
        "description": "Zamenice za direktni objekat.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Akuzativne zamenice su mich, dich, ihn, sie, es, uns, euch, sie/Sie."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Er sieht mich. – On me vidi.",
              "• Ich kenne sie. – Poznajem je.",
              "• Wir besuchen euch. – Posećujemo vas."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Zamenica mora biti u akuzativu kada predstavlja direktni objekat."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m01-l05",
        "title": "Lične zamenice u dativu",
        "description": "Zamenice za indirektni objekat.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Dativne zamenice su mir, dir, ihm, ihr, ihm, uns, euch, ihnen/Ihnen."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich helfe dir. – Pomažem ti.",
              "• Er gibt mir das Buch. – Daje mi knjigu.",
              "• Wir danken ihnen. – Zahvaljujemo im se."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Nauči dativne oblike zajedno sa glagolima koji ih zahtevaju."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m01-l06",
        "title": "Glagoli koji zahtevaju akuzativ",
        "description": "Glagoli sa direktnim objektom.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Glagoli kao sehen, kaufen, brauchen, besuchen i fragen zahtevaju akuzativ."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich brauche einen Computer. – Potreban mi je računar.",
              "• Sie besucht ihre Mutter. – Posećuje majku.",
              "• Wir fragen den Lehrer. – Pitamo nastavnika."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Padež često određuje glagol, a ne prevod na srpski."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m01-l07",
        "title": "Glagoli koji zahtevaju dativ",
        "description": "Glagoli sa indirektnim objektom.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Glagoli helfen, danken, gefallen, gehören i antworten zahtevaju dativ."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich helfe meinem Bruder. – Pomažem bratu.",
              "• Das Buch gehört meiner Schwester. – Knjiga pripada mojoj sestri.",
              "• Der Film gefällt mir. – Film mi se dopada."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Uči glagol zajedno sa padežom koji zahteva."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m01-l08",
        "title": "Konstrukcije sa dva objekta",
        "description": "Akuzativ i dativ u istoj rečenici.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kod glagola geben, schicken, zeigen i erklären osoba je najčešće u dativu, a stvar u akuzativu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich gebe meinem Vater das Geschenk. – Dajem ocu poklon.",
              "• Sie zeigt dem Kind ein Bild. – Pokazuje detetu sliku.",
              "• Er schickt seiner Freundin eine Nachricht. – Šalje devojci poruku."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Kod dve imenice najčešće prvo dolazi dativ, pa akuzativ."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m01-l09",
        "title": "Redosled zamenica u rečenici",
        "description": "Položaj dativnih i akuzativnih zamenica.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kada su oba objekta zamenice, akuzativna obično dolazi pre dativne."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich gebe es dir. – Dajem ti to.",
              "• Sie zeigt ihn mir. – Pokazuje mi ga.",
              "• Er erklärt mir die Aufgabe. – Objašnjava mi zadatak."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Redosled zavisi od toga da li koristimo imenice ili zamenice."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m01-l10",
        "title": "Ponavljanje akuzativa i dativa",
        "description": "Primena oba padeža.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Poveži članove, zamenice i glagole koji zahtevaju akuzativ ili dativ."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich kaufe meiner Tochter einen Mantel. – Kupujem ćerki kaput.",
              "• Der Lehrer erklärt uns die Grammatik. – Nastavnik nam objašnjava gramatiku.",
              "• Kannst du mir den Schlüssel geben? – Možeš li da mi daš ključ?"
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Proveri glagol i padež koji zahteva."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-A2.2-m02",
    "title": "Dvosmerni predlozi – Wechselpräpositionen",
    "lessons": [
      {
        "id": "grammar-A2.2-m02-l01",
        "title": "Šta su dvosmerni predlozi?",
        "description": "Uvod u predloge koji koriste akuzativ i dativ.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "An, auf, hinter, in, neben, über, unter, vor i zwischen koriste akuzativ za pravac i dativ za položaj."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich gehe in die Küche. – Idem u kuhinju.",
              "• Ich bin in der Küche. – U kuhinji sam.",
              "• Das Bild hängt an der Wand. – Slika visi na zidu."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Wo? obično traži dativ, a wohin? akuzativ."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m02-l02",
        "title": "Predlog IN",
        "description": "Kretanje u prostor i položaj u prostoru.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "In + akuzativ označava kretanje ka unutrašnjosti, a in + dativ lokaciju."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich gehe in den Supermarkt. – Idem u supermarket.",
              "• Ich bin im Supermarkt. – U supermarketu sam.",
              "• Sie legt das Buch in die Tasche. – Stavlja knjigu u torbu."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Razlikuj ulazak od boravka."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m02-l03",
        "title": "Predlog AUF",
        "description": "Površina i kretanje na površinu.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Auf označava površinu. Akuzativ se koristi za postavljanje na površinu, a dativ za položaj."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich lege das Handy auf den Tisch. – Stavljam telefon na sto.",
              "• Das Handy liegt auf dem Tisch. – Telefon leži na stolu.",
              "• Die Kinder gehen auf den Spielplatz. – Deca idu na igralište."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Razlikuj postavljanje od položaja."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m02-l04",
        "title": "Predlog AN",
        "description": "Položaj uz ivicu, zid ili površinu.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "An se koristi za položaj uz nešto ili uz vertikalnu površinu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich hänge das Bild an die Wand. – Kačim sliku na zid.",
              "• Das Bild hängt an der Wand. – Slika visi na zidu.",
              "• Wir setzen uns ans Fenster. – Sedamo pored prozora."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "An često označava kontakt sa ivicom ili površinom."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m02-l05",
        "title": "Predlozi HINTER i VOR",
        "description": "Iza i ispred.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Hinter znači iza, a vor ispred. Akuzativ označava pravac, dativ lokaciju."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich stelle den Stuhl vor den Tisch. – Stavljam stolicu ispred stola.",
              "• Der Stuhl steht vor dem Tisch. – Stolica stoji ispred stola.",
              "• Das Auto fährt hinter das Haus. – Automobil ide iza kuće."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Padež zavisi od značenja rečenice."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m02-l06",
        "title": "Predlozi NEBEN i ZWISCHEN",
        "description": "Položaj pored i između.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Neben znači pored, a zwischen između."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich stelle die Lampe neben das Sofa. – Stavljam lampu pored sofe.",
              "• Die Lampe steht neben dem Sofa. – Lampa stoji pored sofe.",
              "• Der Tisch steht zwischen den Stühlen. – Sto je između stolica."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "U dativu množine često se koristi den uz imenicu sa nastavkom -n."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m02-l07",
        "title": "Predlozi ÜBER i UNTER",
        "description": "Iznad i ispod.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Über znači iznad/preko, a unter ispod. Padež zavisi od pravca ili položaja."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Die Lampe hängt über dem Tisch. – Lampa visi iznad stola.",
              "• Ich hänge die Lampe über den Tisch. – Kačim lampu iznad stola.",
              "• Die Katze liegt unter dem Bett. – Mačka leži ispod kreveta."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Proveri da li opisuješ položaj ili promenu položaja."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m02-l08",
        "title": "Glagoli kretanja i položaja",
        "description": "Stellen, legen, setzen, stehen, liegen i sitzen.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Stellen, legen i setzen opisuju postavljanje, a stehen, liegen i sitzen položaj."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich stelle die Flasche auf den Tisch. – Stavljam flašu na sto.",
              "• Die Flasche steht auf dem Tisch. – Flaša stoji na stolu.",
              "• Das Kind sitzt auf dem Stuhl. – Dete sedi na stolici."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Uči parove stellen–stehen, legen–liegen, setzen–sitzen."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m02-l09",
        "title": "Skraćeni oblici predloga",
        "description": "Spajanje predloga i člana.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "In dem postaje im, an dem am, in das ins, a an das ans."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich bin im Büro. – U kancelariji sam.",
              "• Wir gehen ins Kino. – Idemo u bioskop.",
              "• Er sitzt am Fenster. – On sedi pored prozora."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Skraćeni oblik ne menja padež."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m02-l10",
        "title": "Ponavljanje dvosmernih predloga",
        "description": "Razlikovanje pravca i lokacije.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Primeni svih devet predloga i izaberi padež prema značenju."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich gehe hinter das Haus. – Idem iza kuće.",
              "• Ich warte hinter dem Haus. – Čekam iza kuće.",
              "• Die Kinder spielen auf dem Boden. – Deca se igraju na podu."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Prvo odredi wo ili wohin, pa izaberi padež."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-A2.2-m03",
    "title": "Zamenice u akuzativu i dativu",
    "lessons": [
      {
        "id": "grammar-A2.2-m03-l01",
        "title": "Ponavljanje ličnih zamenica",
        "description": "Oblici u nominativu, akuzativu i dativu.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Nominativ označava vršioca radnje, akuzativ direktni objekat, a dativ indirektni objekat."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich sehe dich. – Vidim te.",
              "• Du hilfst mir. – Pomažeš mi.",
              "• Er besucht uns. – On nas posećuje."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Kada je zamenica objekat, ne koristi nominativni oblik."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m03-l02",
        "title": "Akuzativne zamenice u svakodnevnim rečenicama",
        "description": "Upotreba mich, dich, ihn, sie i es.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Akuzativne zamenice zamenjuju direktni objekat."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Kennst du meinen Bruder? – Poznaješ li mog brata?",
              "• Ja, ich kenne ihn. – Da, poznajem ga.",
              "• Wo ist deine Tasche? Ich suche sie. – Gde je torba? Tražim je."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Oblik odgovara rodu i broju imenice koju zamenjuje."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m03-l03",
        "title": "Dativne zamenice u svakodnevnim rečenicama",
        "description": "Upotreba mir, dir, ihm, ihr i ihnen.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Dativne zamenice zamenjuju imenicu u dativu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Kannst du mir helfen? – Možeš li da mi pomogneš?",
              "• Das Kleid gefällt ihr. – Haljina joj se dopada.",
              "• Wir danken Ihnen. – Zahvaljujemo Vam se."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Poveži dativne zamenice sa glagolima koji zahtevaju dativ."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m03-l04",
        "title": "Razlikovanje MIR i MICH",
        "description": "Razlika između dativa i akuzativa prvog lica.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Mich je akuzativni, a mir dativni oblik zamenice ich."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Er sieht mich. – On me vidi.",
              "• Er hilft mir. – On mi pomaže.",
              "• Kannst du mich hören? – Možeš li da me čuješ?"
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Mich je direktni objekat, mir je dativni objekat."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m03-l05",
        "title": "Razlikovanje IHN i IHM",
        "description": "Razlika između akuzativa i dativa muškog roda.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Ihn je akuzativni, a ihm dativni oblik zamenice er."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich sehe ihn. – Vidim ga.",
              "• Ich helfe ihm. – Pomažem mu.",
              "• Sie fragt ihn nach dem Weg. – Pita ga za put."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Ihn i ihm nisu zamenljivi."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m03-l06",
        "title": "Dve zamenice u jednoj rečenici",
        "description": "Kombinovanje akuzativa i dativa.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kada su oba objekta zamenice, akuzativna obično dolazi pre dativne."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich gebe es dir. – Dajem ti to.",
              "• Sie erklärt sie ihm. – Ona mu ih objašnjava.",
              "• Kannst du ihn mir zeigen? – Možeš li da mi ga pokažeš?"
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Najčešći redosled je akuzativ pa dativ."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m03-l07",
        "title": "Zamenice uz modalne glagole",
        "description": "Položaj zamenice uz modalni glagol.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Modalni glagol se menja, a glavni glagol stoji u infinitivu na kraju."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich kann dir helfen. – Mogu da ti pomognem.",
              "• Du musst ihn anrufen. – Moraš da ga pozoveš.",
              "• Wir wollen es ihr zeigen. – Želimo da joj to pokažemo."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Infinitiv glavnog glagola stoji na kraju."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m03-l08",
        "title": "Zamenice uz perfekt",
        "description": "Položaj zamenica u prošlom vremenu.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U perfektu pomoćni glagol stoji na drugom mestu, a particip II na kraju."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich habe ihn gesehen. – Video sam ga.",
              "• Sie hat mir geholfen. – Ona mi je pomogla.",
              "• Wir haben es ihnen gegeben. – Dali smo im to."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Perfekt ne menja padežni oblik zamenice."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m03-l09",
        "title": "Zamenice u pitanjima i odgovorima",
        "description": "Zamenice u upitnim konstrukcijama.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Zamenice u pitanjima izbegavaju ponavljanje imenica. Padež zavisi od glagola i značenja."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Hast du mich verstanden? – Da li si me razumeo?",
              "• Kann ich dir helfen? – Mogu li da ti pomognem?",
              "• Hat er euch eingeladen? – Da li vas je pozvao?"
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Pitanje ne menja pravila padeža."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m03-l10",
        "title": "Ponavljanje zamenica u oba padeža",
        "description": "Samostalna primena akuzativa i dativa.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Poveži oblike zamenica sa glagolima i konstrukcijama koje zahtevaju akuzativ ili dativ."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Meine Mutter ruft mich jeden Tag an. – Majka me zove svakog dana.",
              "• Ich schreibe dir eine Nachricht. – Pišem ti poruku.",
              "• Er hat sie uns vorgestellt. – On nam ju je predstavio."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Prvo odredi funkciju zamenice, pa izaberi padež."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-A2.2-m04",
    "title": "Povratni glagoli – proširena upotreba",
    "lessons": [
      {
        "id": "grammar-A2.2-m04-l01",
        "title": "Ponavljanje povratnih glagola",
        "description": "Osnovna funkcija povratne zamenice.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Povratni glagoli opisuju radnju koja se odnosi na vršioca. Zamenice su mich, dich, sich, uns, euch, sich."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich wasche mich. – Perem se.",
              "• Du erinnerst dich. – Sećaš se.",
              "• Wir freuen uns. – Radujemo se."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Povratna zamenica odgovara licu subjekta."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m04-l02",
        "title": "Povratni glagoli sa akuzativom",
        "description": "Akuzativna povratna zamenica.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Glagoli sich waschen, sich anziehen, sich setzen i sich interessieren koriste povratnu zamenicu u akuzativu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich ziehe mich an. – Oblačim se.",
              "• Sie setzt sich auf den Stuhl. – Seda na stolicu.",
              "• Wir interessieren uns für Musik. – Interesujemo se za muziku."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Kod ovih glagola povratna zamenica je akuzativni objekat."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m04-l03",
        "title": "Povratni glagoli sa dativom",
        "description": "Razlikovanje dativne i akuzativne povratne zamenice.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kada rečenica već ima direktni objekat, povratna zamenica može biti u dativu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich wasche mir die Hände. – Perem ruke.",
              "• Du putzt dir die Zähne. – Pereš zube.",
              "• Sie kauft sich ein neues Kleid. – Kupuje sebi novu haljinu."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Kada postoji dodatni direktni objekat, povratna zamenica često je u dativu."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m04-l04",
        "title": "Glagol SICH FREUEN",
        "description": "Razlika između radovanja budućem i postojećem događaju.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Sich freuen auf koristi se za nešto čemu se radujemo u budućnosti, a sich freuen über za postojeći razlog za radost."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich freue mich auf den Urlaub. – Radujem se odmoru.",
              "• Sie freut sich über das Geschenk. – Raduje se poklonu.",
              "• Wir freuen uns auf deinen Besuch. – Radujemo se tvojoj poseti."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Auf je tipično za budući događaj, über za razlog koji već postoji."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m04-l05",
        "title": "Glagol SICH INTERESSIEREN",
        "description": "Izražavanje interesovanja.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Sich interessieren koristi se sa für + akuzativ."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich interessiere mich für Geschichte. – Interesujem se za istoriju.",
              "• Er interessiert sich für Technik. – Interesuje se za tehnologiju.",
              "• Interessierst du dich für Sport? – Da li se interesuješ za sport?"
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Konstrukcija je sich interessieren für + Akkusativ."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m04-l06",
        "title": "Glagol SICH ERINNERN",
        "description": "Govor o sećanju.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Sich erinnern koristi se sa an + akuzativ."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich erinnere mich an meine Kindheit. – Sećam se detinjstva.",
              "• Er erinnert sich an den Urlaub. – Seća se odmora.",
              "• Erinnerst du dich an mich? – Da li me se sećaš?"
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Konstrukcija je sich erinnern an + Akkusativ."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m04-l07",
        "title": "Glagol SICH ENTSCHEIDEN",
        "description": "Izražavanje odluke.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Sich entscheiden für + akuzativ označava izbor određene mogućnosti."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich entscheide mich für das blaue Hemd. – Odlučujem se za plavu košulju.",
              "• Sie hat sich für eine Ausbildung entschieden. – Odlučila se za stručno obrazovanje.",
              "• Wir müssen uns heute entscheiden. – Moramo danas da odlučimo."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Nauči konstrukciju sich entscheiden für."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m04-l08",
        "title": "Povratni glagoli u perfektu",
        "description": "Građenje prošlog vremena.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Povratni glagoli u perfektu najčešće koriste haben. Povratna zamenica ostaje u rečenici, a particip II dolazi na kraj."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich habe mich beeilt. – Požurio sam.",
              "• Sie hat sich ausgeruht. – Odmorila se.",
              "• Wir haben uns getroffen. – Sreli smo se."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Najčešća konstrukcija je haben + povratna zamenica + Partizip II."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m04-l09",
        "title": "Povratni glagoli u zavisnim rečenicama",
        "description": "Položaj zamenice i glagola.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U zavisnim rečenicama sa weil i dass konjugovani glagol ide na kraj."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich bleibe zu Hause, weil ich mich nicht gut fühle. – Ostajem kod kuće jer se ne osećam dobro.",
              "• Sie sagt, dass sie sich freut. – Kaže da se raduje.",
              "• Er geht früh schlafen, weil er sich ausruhen möchte. – Ide rano na spavanje jer želi da se odmori."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Konjugovani glagol zavisne rečenice stoji na kraju."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m04-l10",
        "title": "Ponavljanje povratnih glagola",
        "description": "Primena različitih povratnih konstrukcija.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Povratni glagoli mogu zahtevati akuzativ, dativ ili određeni predlog."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich bereite mich auf die Prüfung vor. – Pripremam se za ispit.",
              "• Sie wäscht sich die Hände. – Pere ruke.",
              "• Wir erinnern uns an den schönen Tag. – Sećamo se lepog dana."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Uči povratni glagol zajedno sa padežom i predlogom koji zahteva."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-A2.2-m05",
    "title": "Deklinacija prideva – određeni i neodređeni član",
    "lessons": [
      {
        "id": "grammar-A2.2-m05-l01",
        "title": "Uvod u deklinaciju prideva",
        "description": "Zašto pridev menja nastavak?",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Pridev ispred imenice dobija nastavak koji zavisi od roda, broja, padeža i člana."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Das ist ein schönes Haus. – To je lepa kuća.",
              "• Ich sehe einen kleinen Hund. – Vidim malog psa.",
              "• Sie trägt eine rote Jacke. – Nosi crvenu jaknu."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Pridev ispred imenice menja nastavak; iza glagola sein uglavnom nema nastavak."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m05-l02",
        "title": "Pridevi uz određeni član – nominativ",
        "description": "Nastavci u nominativu.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Uz der, die i das pridev u nominativu dobija nastavak -e."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Der alte Mann ist freundlich. – Stariji čovek je ljubazan.",
              "• Die schöne Stadt ist groß. – Lep grad je velik.",
              "• Das kleine Kind spielt. – Malo dete se igra."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "U nominativu uz određeni član sva tri roda imaju nastavak -e."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m05-l03",
        "title": "Pridevi uz određeni član – akuzativ",
        "description": "Nastavci u akuzativu.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U muškom akuzativu pridev dobija -en, a u ženskom i srednjem -e."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich sehe den alten Mann. – Vidim starijeg čoveka.",
              "• Sie kauft die rote Tasche. – Kupuje crvenu torbu.",
              "• Er liest das interessante Buch. – Čita zanimljivu knjigu."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Muški akuzativ: den + pridev na -en."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m05-l04",
        "title": "Pridevi uz određeni član – dativ",
        "description": "Nastavci u dativu.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U dativu pridev uz određeni član dobija nastavak -en u svim rodovima i množini."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich helfe dem alten Mann. – Pomažem starijem čoveku.",
              "• Sie wohnt in der schönen Stadt. – Živi u lepom gradu.",
              "• Wir spielen mit den kleinen Kindern. – Igramo se sa malom decom."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Dativ uz određeni član: pridev na -en."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m05-l05",
        "title": "Pridevi uz neodređeni član – nominativ",
        "description": "Nastavci uz ein i eine.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Uz neodređeni član pridev često preuzima nastavak koji pokazuje rod imenice."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Das ist ein guter Lehrer. – To je dobar nastavnik.",
              "• Sie ist eine nette Frau. – Ona je prijatna žena.",
              "• Das ist ein kleines Problem. – To je mali problem."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "U nominativu nastavak prideva pomaže da se prepozna rod."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m05-l06",
        "title": "Pridevi uz neodređeni član – akuzativ",
        "description": "Nastavci uz einen, eine i ein.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U akuzativu muški rod dobija -en, ženski -e, a srednji -es."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich kaufe einen neuen Computer. – Kupujem novi računar.",
              "• Sie trägt eine schwarze Hose. – Nosi crne pantalone.",
              "• Er hat ein großes Auto. – Ima veliki automobil."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Posebno zapamti muški oblik einen + pridev na -en."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m05-l07",
        "title": "Pridevi uz neodređeni član – dativ",
        "description": "Nastavci u dativu uz ein i eine.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U dativu pridev uz neodređeni član dobija nastavak -en, a član postaje einem ili einer."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich spreche mit einem netten Kollegen. – Razgovaram sa prijatnim kolegom.",
              "• Sie wohnt in einer kleinen Wohnung. – Živi u malom stanu.",
              "• Er spielt mit einem kleinen Kind. – Igra se sa malim detetom."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Dativ: einem/einer + pridev na -en."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m05-l08",
        "title": "Pridevi u množini",
        "description": "Deklinacija prideva uz množinu.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Uz određeni član u množini pridev najčešće dobija -en u nominativu, akuzativu i dativu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Die kleinen Kinder spielen. – Mala deca se igraju.",
              "• Ich sehe die neuen Häuser. – Vidim nove kuće.",
              "• Wir sprechen mit den freundlichen Nachbarn. – Razgovaramo sa ljubaznim komšijama."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Uz određeni član u množini najčešće se koristi -en."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m05-l09",
        "title": "Više prideva uz jednu imenicu",
        "description": "Deklinacija dva ili više prideva.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kada više prideva stoji ispred imenice, svaki dobija odgovarajući nastavak."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Sie trägt ein schönes rotes Kleid. – Nosi lepu crvenu haljinu.",
              "• Ich kaufe einen großen neuen Tisch. – Kupujem veliki novi sto.",
              "• Wir wohnen in einer kleinen alten Wohnung. – Živimo u malom starom stanu."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Svaki pridev ispred imenice dobija svoj nastavak."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m05-l10",
        "title": "Ponavljanje deklinacije prideva",
        "description": "Primena nastavaka kroz padeže i rodove.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Najpre odredi padež i rod, zatim član, pa nastavak prideva."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Der freundliche Arzt hilft dem kranken Mann. – Ljubazni lekar pomaže bolesnom čoveku.",
              "• Ich besuche eine alte Freundin. – Posećujem staru prijateljicu.",
              "• Wir kaufen die neuen Möbel. – Kupujemo novi nameštaj."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Redosled razmišljanja: padež → član → nastavak prideva."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-A2.2-m06",
    "title": "Zavisne rečenice sa ALS i WENN",
    "lessons": [
      {
        "id": "grammar-A2.2-m06-l01",
        "title": "Uvod u ALS i WENN",
        "description": "Razlika između dva veznika.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Als koristimo za jedan događaj ili period u prošlosti, a wenn za ponavljanje, sadašnjost i budućnost."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Als ich ein Kind war, spielte ich viel. – Kada sam bio dete, mnogo sam se igrao.",
              "• Wenn ich Zeit habe, lese ich. – Kada imam vremena, čitam.",
              "• Wenn ich früher krank war, blieb ich zu Hause. – Kada sam ranije bio bolestan, ostajao sam kod kuće."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Als – pojedinačni događaj ili period u prošlosti; wenn – ponavljanje, sadašnjost ili budućnost."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m06-l02",
        "title": "ALS za jedan događaj u prošlosti",
        "description": "Jednokratni događaj.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Als koristimo za događaj koji se jednom desio u prošlosti. Glagol u zavisnoj rečenici ide na kraj."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Als ich nach Hause kam, war niemand da. – Kada sam došao kući, nikoga nije bilo.",
              "• Als sie anrief, schlief ich. – Kada je pozvala, spavao sam.",
              "• Als wir in Berlin ankamen, regnete es. – Kada smo stigli u Berlin, padala je kiša."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Jedan konkretan događaj u prošlosti – als."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m06-l03",
        "title": "ALS za opis prošlog perioda",
        "description": "Govor o životnim periodima.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Als se koristi i za opis određenog perioda života u prošlosti."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Als ich Student war, wohnte ich in Wien. – Kada sam bio student, živeo sam u Beču.",
              "• Als sie klein war, spielte sie Klavier. – Kada je bila mala, svirala je klavir.",
              "• Als wir Kinder waren, hatten wir einen Hund. – Kada smo bili deca, imali smo psa."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Als može označavati čitav period u prošlosti."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m06-l04",
        "title": "WENN za ponavljanje u prošlosti",
        "description": "Ponavljane radnje u prošlosti.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Wenn koristimo kada se neka radnja ponavljala u prošlosti."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Wenn ich krank war, blieb ich im Bett. – Kada sam bio bolestan, ostajao sam u krevetu.",
              "• Wenn wir Oma besuchten, aßen wir Kuchen. – Kada smo posećivali baku, jeli smo kolač.",
              "• Wenn es schneite, spielten die Kinder draußen. – Kada je padao sneg, deca su se igrala napolju."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Za ponavljane situacije u prošlosti koristi wenn."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m06-l05",
        "title": "WENN za sadašnjost",
        "description": "Uslovi i ponavljane situacije.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Wenn koristimo za radnje koje se redovno dešavaju ili kada se ispuni određeni uslov."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Wenn ich müde bin, trinke ich Kaffee. – Kada sam umoran, pijem kafu.",
              "• Wenn es regnet, bleiben wir zu Hause. – Kada pada kiša, ostajemo kod kuće.",
              "• Wenn meine Kinder schlafen, lese ich. – Kada moja deca spavaju, čitam."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Wenn se koristi za ponavljane situacije u sadašnjosti."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m06-l06",
        "title": "WENN za budućnost",
        "description": "Budući događaji i uslovi.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Wenn koristimo za buduće situacije. Često se koristi prezent, a buduće značenje određuje kontekst."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Wenn ich morgen Zeit habe, besuche ich dich. – Ako sutra budem imao vremena, posetiću te.",
              "• Wenn der Zug ankommt, rufe ich dich an. – Kada voz stigne, pozvaću te.",
              "• Wenn wir Urlaub haben, fahren wir ans Meer. – Kada budemo imali odmor, ići ćemo na more."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Za buduće uslove često je dovoljan prezent uz wenn."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m06-l07",
        "title": "Red reči sa ALS i WENN",
        "description": "Položaj glagola u zavisnoj i glavnoj rečenici.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U zavisnoj rečenici glagol ide na kraj. Ako zavisna rečenica stoji prva, glagol glavne rečenice dolazi odmah posle zareza."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Wenn ich Zeit habe, gehe ich spazieren. – Kada imam vremena, idem u šetnju.",
              "• Ich gehe spazieren, wenn ich Zeit habe. – Idem u šetnju kada imam vremena.",
              "• Als ich ankam, war er schon weg. – Kada sam stigao, već je otišao."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Zavisna rečenica na početku → glagol glavne rečenice odmah posle zareza."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m06-l08",
        "title": "ALS i WENN uz perfekt",
        "description": "Povezivanje prošlih događaja.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Als i wenn mogu se koristiti uz perfekt. Izbor zavisi od toga da li je događaj jednokratan ili ponavljan."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Als ich nach Hause gekommen bin, habe ich dich angerufen. – Kada sam došao kući, pozvao sam te.",
              "• Wenn wir Oma besucht haben, haben wir Kuchen gegessen. – Kada smo posećivali baku, jeli smo kolač.",
              "• Als sie angekommen ist, hat es geregnet. – Kada je stigla, padala je kiša."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Veznik određuje značenje, a perfekt prošlo vreme."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m06-l09",
        "title": "Česte greške sa ALS i WENN",
        "description": "Razlikovanje pravilne upotrebe.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Nemoj koristiti als za ponavljane događaje u prošlosti ili wenn za jedan konkretan događaj u prošlosti."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Als ich gestern ankam, war er nicht da. – Kada sam juče stigao, njega nije bilo.",
              "• Wenn ich früher dort war, besuchte ich meine Tante. – Kada sam ranije bio tamo, posećivao sam tetku.",
              "• Wenn du morgen kommst, rufe mich an. – Ako sutra dođeš, pozovi me."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Jednom u prošlosti – als; ponavljanje, sadašnjost ili budućnost – wenn."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m06-l10",
        "title": "Ponavljanje ALS i WENN",
        "description": "Samostalno razlikovanje veznika.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Izaberi veznik na osnovu vremena i značenja rečenice."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Als ich zehn Jahre alt war, lernte ich Deutsch. – Kada sam imao deset godina, učio sam nemački.",
              "• Wenn ich frei habe, besuche ich meine Eltern. – Kada sam slobodan, posećujem roditelje.",
              "• Wenn wir früher Urlaub hatten, fuhren wir nach Italien. – Kada smo ranije imali odmor, putovali smo u Italiju."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Ne prevodi oba veznika automatski kao „kada“."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-A2.2-m07",
    "title": "Zavisne rečenice sa OBWOHL",
    "lessons": [
      {
        "id": "grammar-A2.2-m07-l01",
        "title": "Značenje veznika OBWOHL",
        "description": "Izražavanje suprotnosti.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Obwohl znači „iako“ ili „mada“ i uvodi informaciju suprotnu očekivanju."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Obwohl es regnet, gehen wir spazieren. – Iako pada kiša, idemo u šetnju.",
              "• Obwohl er müde ist, arbeitet er. – Iako je umoran, radi.",
              "• Obwohl sie wenig Zeit hat, hilft sie mir. – Iako ima malo vremena, pomaže mi."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Obwohl povezuje dve informacije koje su u suprotnosti."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m07-l02",
        "title": "Red reči posle OBWOHL",
        "description": "Položaj glagola u zavisnoj rečenici.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Obwohl uvodi zavisnu rečenicu, pa konjugovani glagol stoji na kraju."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Obwohl ich krank bin, gehe ich zur Arbeit. – Iako sam bolestan, idem na posao.",
              "• Ich gehe zur Arbeit, obwohl ich krank bin. – Idem na posao iako sam bolestan.",
              "• Obwohl sie viel lernt, ist sie nervös. – Iako mnogo uči, nervozna je."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Posle obwohl glagol ide na kraj zavisne rečenice."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m07-l03",
        "title": "OBWOHL na početku rečenice",
        "description": "Zavisna rečenica ispred glavne.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kada obwohl rečenica stoji prva, posle zareza odmah dolazi konjugovani glagol glavne rečenice."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Obwohl ich müde bin, lerne ich Deutsch. – Iako sam umoran, učim nemački.",
              "• Obwohl das Wetter schlecht ist, fahren wir ans Meer. – Iako je vreme loše, idemo na more.",
              "• Obwohl er kein Auto hat, kommt er pünktlich. – Iako nema automobil, dolazi na vreme."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol glavne rečenice dolazi odmah posle zareza."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m07-l04",
        "title": "OBWOHL na kraju rečenice",
        "description": "Zavisna rečenica posle glavne.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Zavisna rečenica može stajati na kraju. Glavna rečenica zadržava uobičajen red reči, a glagol zavisne ide na kraj."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich gehe spazieren, obwohl es regnet. – Idem u šetnju iako pada kiša.",
              "• Sie kauft das Kleid, obwohl es teuer ist. – Kupuje haljinu iako je skupa.",
              "• Wir spielen Fußball, obwohl es kalt ist. – Igramo fudbal iako je hladno."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Položaj zavisne rečenice može da se menja, ali njen glagol ostaje na kraju."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m07-l05",
        "title": "OBWOHL u perfektu",
        "description": "Izražavanje suprotnosti u prošlosti.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U perfektu konjugovani pomoćni glagol u zavisnoj rečenici stoji na kraju."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Obwohl ich wenig geschlafen habe, bin ich fit. – Iako sam malo spavao, dobro sam.",
              "• Sie ist zur Arbeit gegangen, obwohl sie krank gewesen ist. – Otišla je na posao iako je bila bolesna.",
              "• Obwohl wir spät angekommen sind, haben wir noch gegessen. – Iako smo stigli kasno, još smo jeli."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Pomoćni glagol u zavisnoj rečenici dolazi na sam kraj."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m07-l06",
        "title": "OBWOHL sa modalnim glagolima",
        "description": "Modalni glagoli u zavisnoj rečenici.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kada se koristi modalni glagol, infinitiv i modalni glagol nalaze se na kraju, a konjugovani modalni glagol je poslednji."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Obwohl ich arbeiten muss, helfe ich dir. – Iako moram da radim, pomažem ti.",
              "• Obwohl sie früh aufstehen muss, sieht sie fern. – Iako mora rano da ustane, gleda televiziju.",
              "• Obwohl wir sparen müssen, machen wir Urlaub. – Iako moramo da štedimo, idemo na odmor."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Konjugovani modalni glagol stoji na kraju zavisne rečenice."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m07-l07",
        "title": "OBWOHL i TROTZDEM",
        "description": "Razlika između veznika i priloga.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Obwohl uvodi zavisnu rečenicu, a trotzdem je prilog koji znači „ipak“ i koristi se u glavnoj rečenici."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Obwohl es regnet, gehe ich raus. – Iako pada kiša, izlazim.",
              "• Es regnet. Trotzdem gehe ich raus. – Pada kiša. Ipak izlazim.",
              "• Obwohl er müde ist, lernt er. – Iako je umoran, uči."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Posle obwohl glagol ide na kraj; posle trotzdem glagol dolazi odmah iza njega."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m07-l08",
        "title": "OBWOHL i ABER",
        "description": "Razlikovanje veznika suprotnosti.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Obwohl uvodi zavisnu rečenicu, aber povezuje glavne rečenice, a trotzdem naglašava neočekivani rezultat."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Obwohl er krank ist, geht er zur Arbeit. – Iako je bolestan, ide na posao.",
              "• Er ist krank, aber er geht zur Arbeit. – Bolestan je, ali ide na posao.",
              "• Er ist krank. Trotzdem geht er zur Arbeit. – Bolestan je. Ipak ide na posao."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Značenje je slično, ali gramatička struktura nije ista."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m07-l09",
        "title": "Česte greške sa OBWOHL",
        "description": "Ispravljanje redosleda reči.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Česta greška je stavljanje glagola na drugo mesto u zavisnoj rečenici sa obwohl."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Obwohl er müde ist, arbeitet er. – Iako je umoran, radi.",
              "• Ich komme, obwohl ich keine Zeit habe. – Dolazim iako nemam vremena.",
              "• Obwohl sie viel Geld verdient, spart sie. – Iako dobro zarađuje, štedi."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Konjugovani glagol u obwohl rečenici stoji na kraju."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m07-l10",
        "title": "Ponavljanje OBWOHL",
        "description": "Primena različitih vremena i konstrukcija.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kombinuj obwohl sa prezentom, perfektom i modalnim glagolima."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Obwohl ich müde bin, gehe ich ins Fitnessstudio. – Iako sam umoran, idem u teretanu.",
              "• Obwohl sie viel gelernt hat, hat sie die Prüfung nicht bestanden. – Iako je mnogo učila, nije položila ispit.",
              "• Obwohl er früh aufstehen muss, bleibt er lange wach. – Iako mora rano da ustane, ostaje dugo budan."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Obwohl uvek uvodi zavisnu rečenicu sa glagolom na kraju."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-A2.2-m08",
    "title": "Infinitiv sa ZU",
    "lessons": [
      {
        "id": "grammar-A2.2-m08-l01",
        "title": "Šta je konstrukcija ZU + infinitiv?",
        "description": "Uvod u infinitivne konstrukcije.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Konstrukcija zu + infinitiv koristi se posle određenih glagola, prideva i imenica."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich hoffe, dich zu sehen. – Nadam se da ću te videti.",
              "• Es ist wichtig, Deutsch zu lernen. – Važno je učiti nemački.",
              "• Sie hat vergessen, mich anzurufen. – Zaboravila je da me pozove."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Zu stoji ispred infinitiva, osim kod razdvojivih glagola."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m08-l02",
        "title": "ZU posle određenih glagola",
        "description": "Glagoli hoffen, versuchen i vergessen.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Posle glagola hoffen, versuchen, vergessen, planen i beginnen često koristimo zu + infinitiv."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich versuche, pünktlich zu sein. – Pokušavam da budem tačan.",
              "• Er plant, in Deutschland zu studieren. – Planira da studira u Nemačkoj.",
              "• Sie hat vergessen, die Tür zu schließen. – Zaboravila je da zatvori vrata."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Nauči glagole zajedno sa konstrukcijom koju zahtevaju."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m08-l03",
        "title": "ZU posle prideva",
        "description": "Izražavanje procene i osećanja.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Konstrukcija es ist + pridev + zu + infinitiv izražava procenu ili mišljenje o nekoj radnji."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Es ist wichtig, genug zu schlafen. – Važno je dovoljno spavati.",
              "• Es ist schwierig, diese Aufgabe zu lösen. – Teško je rešiti ovaj zadatak.",
              "• Es ist schön, dich wiederzusehen. – Lepo je ponovo te videti."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Česta struktura je Es ist + pridev + zu + infinitiv."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m08-l04",
        "title": "ZU posle imenica",
        "description": "Konstrukcije sa imenicom i infinitivom.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Infinitiv sa zu može dodatno da objasni imenicu koja izražava želju, mogućnost ili nameru."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich habe keine Zeit, heute einzukaufen. – Nemam vremena da danas idem u kupovinu.",
              "• Sie hat den Wunsch, Ärztin zu werden. – Želi da postane lekarka.",
              "• Wir haben die Möglichkeit, online zu lernen. – Imamo mogućnost da učimo onlajn."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Infinitivna konstrukcija može da dopuni značenje imenice."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m08-l05",
        "title": "ZU kod razdvojivih glagola",
        "description": "Položaj čestice zu.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kod razdvojivih glagola zu se umeće između prefiksa i osnove: anrufen → anzurufen, einkaufen → einzukaufen."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich habe vergessen, dich anzurufen. – Zaboravio sam da te pozovem.",
              "• Sie versucht, früh aufzustehen. – Pokušava rano da ustane.",
              "• Er hat keine Zeit, einzukaufen. – Nema vremena za kupovinu."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Kod razdvojivih glagola zu se umeće između prefiksa i glagola."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m08-l06",
        "title": "ZU uz glagole koji izražavaju plan i pokušaj",
        "description": "Izražavanje namere i aktivnosti.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Infinitiv sa zu koristi se posle glagola koji izražavaju planiranje, pokušaj ili početak neke radnje."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich habe vor, morgen zu reisen. – Nameravam da putujem sutra.",
              "• Sie beginnt, Deutsch zu sprechen. – Počinje da govori nemački.",
              "• Wir versuchen, weniger zu arbeiten. – Pokušavamo manje da radimo."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol koji uvodi konstrukciju određuje upotrebu zu."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m08-l07",
        "title": "ZU ili infinitiv bez ZU",
        "description": "Razlikovanje dve infinitivne konstrukcije.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Posle modalnih glagola koristi se infinitiv bez zu. Posle glagola kao što su versuchen i hoffen koristi se zu + infinitiv."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich kann schwimmen. – Umem da plivam.",
              "• Ich versuche, schwimmen zu lernen. – Pokušavam da naučim da plivam.",
              "• Sie muss heute arbeiten. – Ona danas mora da radi."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Posle modalnih glagola nema zu."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m08-l08",
        "title": "UM ... ZU",
        "description": "Izražavanje cilja i namere.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Um ... zu koristimo kada želimo da izrazimo cilj neke radnje. Subjekat obe radnje uglavnom je isti."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich lerne Deutsch, um in Deutschland zu arbeiten. – Učim nemački da bih radio u Nemačkoj.",
              "• Sie spart Geld, um ein Auto zu kaufen. – Štedi novac da bi kupila automobil.",
              "• Wir gehen früh los, um den Zug zu erreichen. – Polazimo rano da bismo stigli na voz."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Um ... zu znači „da bi“ i označava svrhu."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m08-l09",
        "title": "ZU u dužim rečenicama",
        "description": "Proširivanje infinitivne konstrukcije.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Infinitivna konstrukcija može sadržati objekat, prilog i vremensku odrednicu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich hoffe, dich bald wiederzusehen. – Nadam se da ću te uskoro ponovo videti.",
              "• Er versucht, jeden Tag eine Stunde zu lernen. – Pokušava da svakog dana uči jedan sat.",
              "• Sie hat beschlossen, nächstes Jahr nach Deutschland zu ziehen. – Odlučila je da se sledeće godine preseli u Nemačku."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Dodatne informacije stoje unutar infinitivne konstrukcije."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m08-l10",
        "title": "Ponavljanje ZU i UM ... ZU",
        "description": "Primena različitih infinitivnih konstrukcija.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Razlikuj običan infinitiv sa zu, um ... zu i infinitiv bez zu posle modalnih glagola."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich hoffe, bald eine Arbeit zu finden. – Nadam se da ću uskoro pronaći posao.",
              "• Sie lernt viel, um die Prüfung zu bestehen. – Mnogo uči da bi položila ispit.",
              "• Wir müssen heute länger arbeiten. – Danas moramo duže da radimo."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Obrati pažnju na glagol koji uvodi infinitiv i značenje konstrukcije."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-A2.2-m09",
    "title": "Futur I i izražavanje budućnosti",
    "lessons": [
      {
        "id": "grammar-A2.2-m09-l01",
        "title": "Građenje Futur I",
        "description": "Osnovna struktura budućeg vremena.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Futur I se gradi pomoću glagola werden u prezentu i infinitiva glavnog glagola na kraju."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich werde morgen arbeiten. – Sutra ću raditi.",
              "• Sie wird bald kommen. – Uskoro će doći.",
              "• Wir werden Deutsch lernen. – Učićemo nemački."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Formula je werden + infinitiv."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m09-l02",
        "title": "Promena glagola WERDEN",
        "description": "Konjugacija pomoćnog glagola.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Oblici su ich werde, du wirst, er/sie/es wird, wir werden, ihr werdet, sie/Sie werden."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich werde Arzt. – Postaću lekar.",
              "• Du wirst morgen lernen. – Sutra ćeš učiti.",
              "• Sie werden uns besuchen. – Posetiće nas."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Nauči sve oblike glagola werden."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m09-l03",
        "title": "Futur I sa vremenskim izrazima",
        "description": "Izražavanje budućih planova.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Futur I se često koristi sa izrazima morgen, nächste Woche, bald i nächstes Jahr."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich werde morgen einkaufen. – Sutra ću ići u kupovinu.",
              "• Wir werden nächste Woche umziehen. – Sledeće nedelje ćemo se preseliti.",
              "• Er wird bald eine neue Arbeit finden. – Uskoro će pronaći novi posao."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Vremenski izrazi preciziraju kada se radnja očekuje."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m09-l04",
        "title": "Futur I za obećanja i odluke",
        "description": "Izražavanje obećanja i namera.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Futur I može naglasiti obećanje ili odluku da će se nešto uraditi."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich werde dir helfen. – Pomoći ću ti.",
              "• Wir werden pünktlich sein. – Bićemo tačni.",
              "• Ich werde das nie vergessen. – Nikada to neću zaboraviti."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Futur I može da izrazi odlučnost i obećanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m09-l05",
        "title": "Futur I za predviđanja",
        "description": "Izražavanje pretpostavki o budućnosti.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Futur I se koristi za predviđanja i očekivanja o budućim događajima."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Morgen wird es regnen. – Sutra će padati kiša.",
              "• Die Preise werden steigen. – Cene će porasti.",
              "• Er wird bald zu Hause sein. – Uskoro će biti kod kuće."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Futur I je čest za predviđanja, ali nije obavezan za svaku buduću radnju."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m09-l06",
        "title": "Futur I u pitanjima",
        "description": "Pitanja o budućim događajima.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U pitanju bez upitne reči werden dolazi na prvo mesto. Uz upitnu reč ona stoji prva, a werden odmah iza nje."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Wirst du morgen kommen? – Hoćeš li doći sutra?",
              "• Wann werdet ihr abreisen? – Kada ćete otputovati?",
              "• Wird sie uns helfen? – Hoće li nam pomoći?"
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Infinitiv ostaje na kraju rečenice."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m09-l07",
        "title": "Futur I sa negacijom",
        "description": "Negiranje budućih radnji.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Nicht se koristi za negiranje radnje u Futur I."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich werde morgen nicht arbeiten. – Sutra neću raditi.",
              "• Er wird das Auto nicht kaufen. – Neće kupiti automobil.",
              "• Wir werden nicht zu spät kommen. – Nećemo zakasniti."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Položaj nicht zavisi od toga šta se negira."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m09-l08",
        "title": "Prezent ili Futur I za budućnost",
        "description": "Razlika između dve mogućnosti.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Nemački često koristi prezent za buduće događaje, posebno kada postoji vremenska odrednica. Futur I naglašava predviđanje, nameru ili obećanje."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Morgen fahre ich nach München. – Sutra putujem u Minhen.",
              "• Morgen werde ich nach München fahren. – Sutra ću putovati u Minhen.",
              "• Nächste Woche beginnt der Kurs. – Sledeće nedelje počinje kurs."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Futur I nije obavezan kada kontekst jasno pokazuje budućnost."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m09-l09",
        "title": "Futur I u zavisnim rečenicama",
        "description": "Položaj glagola u zavisnoj rečenici.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U zavisnim rečenicama sa dass ili weil konjugovani oblik werden dolazi na kraj, iza infinitiva."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich glaube, dass er morgen kommen wird. – Verujem da će sutra doći.",
              "• Sie sagt, dass sie uns helfen wird. – Kaže da će nam pomoći.",
              "• Wir hoffen, dass das Wetter besser werden wird. – Nadamo se da će vreme postati bolje."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "U zavisnoj rečenici werden je poslednji glagol."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m09-l10",
        "title": "Ponavljanje Futur I",
        "description": "Primena budućeg vremena.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Koristi Futur I za predviđanja, obećanja, odluke i pitanja."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich werde dich später anrufen. – Pozvaću te kasnije.",
              "• Wirst du nächstes Jahr umziehen? – Da li ćeš se sledeće godine preseliti?",
              "• Sie glaubt, dass alles gut werden wird. – Veruje da će sve biti dobro."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Werden se menja po licima, a glavni glagol ostaje u infinitivu."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-A2.2-m10",
    "title": "Prilozi, veznički izrazi i povezivanje rečenica",
    "lessons": [
      {
        "id": "grammar-A2.2-m10-l01",
        "title": "Prilozi za vreme",
        "description": "Izražavanje vremena i redosleda.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Prilozi za vreme odgovaraju na pitanje kada se nešto dešava. Primeri su heute, morgen, gestern, bald, später, zuerst i danach."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Heute arbeite ich von zu Hause. – Danas radim od kuće.",
              "• Zuerst frühstücke ich, danach gehe ich zur Arbeit. – Prvo doručkujem, zatim idem na posao.",
              "• Wir treffen uns später. – Videćemo se kasnije."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Prilozi za vreme pokazuju kada se radnja dešava ili kojim redosledom."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m10-l02",
        "title": "Prilozi za mesto",
        "description": "Izražavanje lokacije i pravca.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Prilozi za mesto odgovaraju na pitanja gde, kuda i odakle. Primeri su hier, dort, draußen, drinnen, oben, unten i überall."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Meine Tasche ist hier. – Moja torba je ovde.",
              "• Die Kinder spielen draußen. – Deca se igraju napolju.",
              "• Oben ist mein Schlafzimmer. – Gore je moja spavaća soba."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Prilozi za mesto ne menjaju se prema rodu ili padežu."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m10-l03",
        "title": "Prilozi za način",
        "description": "Opisivanje kako se nešto radi.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Prilozi za način opisuju kako se radnja obavlja. Primeri su schnell, langsam, gern, gut, schlecht i gemeinsam."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Er fährt sehr vorsichtig. – Vozi veoma pažljivo.",
              "• Sie spricht langsam. – Govori polako.",
              "• Wir arbeiten gemeinsam. – Radimo zajedno."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Prilozi za način dodatno opisuju glagol i ne menjaju oblik."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m10-l04",
        "title": "Zuerst, dann, danach i schließlich",
        "description": "Povezivanje događaja po redosledu.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Zuerst znači prvo, dann zatim, danach nakon toga, a schließlich na kraju."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Zuerst dusche ich, dann frühstücke ich. – Prvo se tuširam, zatim doručkujem.",
              "• Danach fahre ich zur Arbeit. – Nakon toga idem na posao.",
              "• Schließlich gehe ich schlafen. – Na kraju idem na spavanje."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Ovi prilozi čine opis događaja jasnijim i logičnijim."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m10-l05",
        "title": "DESHALB i DESWEGEN",
        "description": "Izražavanje posledice.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Deshalb i deswegen znače „zato“ ili „zbog toga“. Kada stoje na početku glavne rečenice, glagol dolazi odmah iza njih."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich bin krank, deshalb bleibe ich zu Hause. – Bolestan sam, zato ostajem kod kuće.",
              "• Es regnet, deswegen nehmen wir einen Schirm. – Pada kiša, zato uzimamo kišobran.",
              "• Der Zug hat Verspätung, deshalb warten wir. – Voz kasni, zato čekamo."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Posle deshalb i deswegen konjugovani glagol dolazi odmah iza njih."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m10-l06",
        "title": "TROTZDEM",
        "description": "Izražavanje neočekivanog rezultata.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Trotzdem znači „ipak“ i koristi se kada se nešto dešava uprkos prethodnoj okolnosti."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Es ist kalt. Trotzdem gehen wir spazieren. – Hladno je. Ipak idemo u šetnju.",
              "• Er ist müde. Trotzdem arbeitet er weiter. – Umoran je. Ipak nastavlja da radi.",
              "• Sie hat wenig Zeit. Trotzdem hilft sie uns. – Ima malo vremena. Ipak nam pomaže."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Posle trotzdem glagol dolazi odmah iza njega."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m10-l07",
        "title": "SONST",
        "description": "Izražavanje posledice ako se nešto ne uradi.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Sonst znači „inače“ i često upozorava na moguću posledicu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Beeil dich, sonst verpasst du den Bus. – Požuri, inače ćeš propustiti autobus.",
              "• Lern regelmäßig, sonst vergisst du alles. – Uči redovno, inače ćeš sve zaboraviti.",
              "• Nimm einen Regenschirm mit, sonst wirst du nass. – Ponesi kišobran, inače ćeš pokisnuti."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Sonst povezuje radnju sa mogućom posledicom."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m10-l08",
        "title": "AUSSERDEM i ZUSÄTZLICH",
        "description": "Dodavanje informacija.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Außerdem i zusätzlich znače „osim toga“ i „dodatno“. Kada stoje na početku rečenice, glagol dolazi odmah iza njih."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Das Hotel ist günstig. Außerdem liegt es zentral. – Hotel je povoljan. Osim toga, nalazi se u centru.",
              "• Ich lerne Deutsch. Zusätzlich besuche ich einen Kurs. – Učim nemački. Dodatno pohađam kurs.",
              "• Sie ist freundlich und außerdem sehr hilfsbereit. – Ljubazna je i veoma spremna da pomogne."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Ovi izrazi dodaju informaciju, ne izražavaju razlog ili suprotnost."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m10-l09",
        "title": "DESHALB, TROTZDEM i SONST – razlike",
        "description": "Razlikovanje posledice, suprotnosti i upozorenja.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Deshalb označava posledicu, trotzdem nešto što se dešava uprkos okolnosti, a sonst moguću posledicu ako se nešto ne uradi."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich bin müde, deshalb gehe ich schlafen. – Umoran sam, zato idem na spavanje.",
              "• Ich bin müde, trotzdem lerne ich weiter. – Umoran sam, ipak nastavljam da učim.",
              "• Geh jetzt schlafen, sonst bist du morgen müde. – Idi sada na spavanje, inače ćeš sutra biti umoran."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Razlikuj posledicu, suprotnost i upozorenje."
            ]
          }
        ]
      },
      {
        "id": "grammar-A2.2-m10-l10",
        "title": "Povezivanje više rečenica",
        "description": "Kombinovanje priloga i vezničkih izraza.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U dužem tekstu koristi priloge i vezničke izraze da povežeš događaje, objasniš razloge, dodaš informacije ili izraziš suprotnost."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Zuerst gehe ich einkaufen, danach koche ich das Essen. – Prvo idem u kupovinu, zatim kuvam jelo.",
              "• Ich bin krank, deshalb bleibe ich zu Hause. Außerdem muss ich mich ausruhen. – Bolestan sam, zato ostajem kod kuće. Osim toga, moram da se odmorim.",
              "• Es regnet, trotzdem gehen wir raus, sonst verpassen die Kinder ihr Training. – Pada kiša, ipak izlazimo, inače će deca propustiti trening."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Izaberi izraz prema značenju i pazi na položaj glagola."
            ]
          }
        ]
      }
    ]
  }
];
