// Source: Book 10 (2).xlsx. Column D determines pages, column E is original lesson text.
export type GrammarA12Page = {number:number;lines:string[]};
export type GrammarA12Lesson = {id:string;title:string;description:string;pages:GrammarA12Page[]};
export type GrammarA12Module = {id:string;title:string;lessons:GrammarA12Lesson[]};
export const grammarA12Modules: GrammarA12Module[] = [
  {
    "id": "grammar-A1.2-m01",
    "title": "Veznici i povezivanje rečenica",
    "lessons": [
      {
        "id": "grammar-A1.2-m01-l01",
        "title": "Veznik UND",
        "description": "Povezivanje dve reči ili rečenice veznikom und.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Und povezuje ravnopravne delove rečenice i ne menja osnovni red reči."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich lerne Deutsch und Englisch. – Učim nemački i engleski.",
              "• Ich bin müde und ich arbeite. – Umoran sam i radim."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Posle und glagol ostaje na drugom mestu."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m01-l02",
        "title": "Veznik ODER",
        "description": "Upotreba veznika oder za izražavanje izbora.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Oder znači ili i povezuje alternative."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Tee oder Kaffee? – Čaj ili kafa?",
              "• Lernst du Deutsch oder Englisch? – Učiš li nemački ili engleski?"
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Oder ne zahteva promenu redosleda reči."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m01-l03",
        "title": "Veznik ABER",
        "description": "Izražavanje suprotnosti između dve izjave.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Aber znači ali i povezuje dve suprotstavljene informacije."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich bin müde, aber ich lerne. – Umoran sam, ali učim.",
              "• Er ist klein, aber stark. – On je nizak, ali snažan."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Aber ne šalje glagol na kraj rečenice."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m01-l04",
        "title": "Veznik DENN",
        "description": "Izražavanje razloga pomoću veznika denn.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Denn znači jer i povezuje izjavu sa razlogom."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich bleibe zu Hause, denn ich bin krank. – Ostajem kod kuće jer sam bolestan.",
              "• Er lernt, denn er hat eine Prüfung. – Uči jer ima ispit."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Posle denn važi uobičajeni red reči."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m01-l05",
        "title": "Povezivanje dve izjave",
        "description": "Formiranje složenijih izjava povezivanjem jednostavnih rečenica.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Dve samostalne izjave mogu se povezati veznicima und, aber, oder i denn."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich wohne in München und ich arbeite hier. – Živim u Minhenu i ovde radim."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Svaka povezana izjava zadržava svoj osnovni red reči."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m01-l06",
        "title": "Red reči uz UND",
        "description": "Položaj glagola u rečenicama povezanim veznikom und.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Und povezuje dve rečenice, a u svakoj važi pravilo drugog mesta za promenjeni glagol."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich koche und meine Frau deckt den Tisch. – Kuvam, a moja žena postavlja sto."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Und ne menja red reči."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m01-l07",
        "title": "Red reči uz ODER",
        "description": "Položaj glagola u rečenicama sa izborom.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Oder povezuje mogućnosti ili alternativne izjave."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Wir fahren mit dem Bus oder wir gehen zu Fuß. – Idemo autobusom ili peške."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol ostaje na drugom mestu u svakoj izjavi."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m01-l08",
        "title": "Red reči uz ABER",
        "description": "Povezivanje suprotnih izjava bez promene osnovne strukture.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Aber uvodi suprotnu informaciju, ali ne menja položaj glagola."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Sie spricht langsam, aber ich verstehe sie. – Ona govori polako, ali je razumem."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Aber nije zavisni veznik."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m01-l09",
        "title": "Razlika DENN i WEIL",
        "description": "Razlikovanje dva veznika koja izražavaju razlog.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Denn povezuje glavne rečenice, dok weil uvodi zavisnu rečenicu i šalje glagol na kraj."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich bleibe zu Hause, denn ich bin krank. – Ostajem kod kuće jer sam bolestan.",
              "• Ich bleibe zu Hause, weil ich krank bin. – Ostajem kod kuće jer sam bolestan."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Posle weil glagol ide na kraj."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m01-l10",
        "title": "Ponavljanje veznika",
        "description": "Sistematizacija veznika und, oder, aber, denn i weil.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Veznici povezuju reči i rečenice, ali nemaju svi isti uticaj na red reči."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich lerne, weil ich Zeit habe. – Učim jer imam vremena.",
              "• Ich lerne und ich schreibe. – Učim i pišem."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Razlikuj glavne i zavisne veznike."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-A1.2-m02",
    "title": "Dativ – osnovna upotreba",
    "lessons": [
      {
        "id": "grammar-A1.2-m02-l01",
        "title": "Šta je dativ",
        "description": "Upoznavanje sa dativom i njegovom funkcijom u rečenici.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Dativ najčešće označava osobu kojoj je nešto namenjeno ili kojoj se nešto daje."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich helfe dem Mann. – Pomažem čoveku.",
              "• Ich gebe der Frau ein Buch. – Dajem ženi knjigu."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Pitanje za dativ je Wem? – Kome?"
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m02-l02",
        "title": "MIT + dativ",
        "description": "Upotreba predloga mit uz dativ.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Mit znači sa i uvek zahteva dativ."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich fahre mit dem Bus. – Idem autobusom.",
              "• Sie spricht mit ihrer Mutter. – Razgovara sa svojom majkom."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Posle mit uvek ide dativ."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m02-l03",
        "title": "Članovi uz MIT",
        "description": "Promena članova posle predloga mit.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Der postaje dem, die postaje der, das postaje dem, a množinsko die postaje den."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• mit dem Vater – sa ocem",
              "• mit der Mutter – sa majkom",
              "• mit dem Kind – sa detetom."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Mit zahteva dativ bez obzira na rod."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m02-l04",
        "title": "DEM",
        "description": "Upotreba dativskog člana dem za muški i srednji rod.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Dem je određeni član u dativu za imenice muškog i srednjeg roda."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich helfe dem Lehrer. – Pomažem nastavniku.",
              "• Ich spiele mit dem Kind. – Igram se sa detetom."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Der i das u dativu postaju dem."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m02-l05",
        "title": "DER",
        "description": "Upotreba dativskog člana der za ženski rod.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Ženski član die u dativu prelazi u der."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich helfe der Frau. – Pomažem ženi.",
              "• Er spricht mit der Lehrerin. – Razgovara sa nastavnicom."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Die u dativu postaje der."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m02-l06",
        "title": "DEN",
        "description": "Upotreba dativskog člana den u množini.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U dativu množine određeni član die postaje den. Imenica često dobija dodatno -n ako ga već nema."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• mit den Kindern – sa decom",
              "• bei den Freunden – kod prijatelja."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Dativ množine često dodaje -n imenici."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m02-l07",
        "title": "Lične zamenice u dativu",
        "description": "Oblici ličnih zamenica u dativu.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Lične zamenice menjaju oblik u dativu: mir, dir, ihm, ihr, ihm, uns, euch, ihnen, Ihnen."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Er hilft mir. – On mi pomaže.",
              "• Ich gebe dir das Buch. – Dajem ti knjigu."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Nauči dativske oblike napamet."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m02-l08",
        "title": "Glagoli sa dativom",
        "description": "Upoznavanje sa glagolima koji zahtevaju dativ.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Neki nemački glagoli zahtevaju dativsku dopunu. Česti su helfen, danken i gefallen."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich helfe dir. – Pomažem ti.",
              "• Wir danken Ihnen. – Zahvaljujemo vam."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol određuje padež dopune."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m02-l09",
        "title": "Pitanje WEM?",
        "description": "Postavljanje pitanja za osobu u dativu.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Wem znači kome i koristi se kada pitamo za dativsku dopunu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Wem hilfst du? – Kome pomažeš?",
              "• Wem gehört das Buch? – Kome pripada knjiga?"
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Wem je pitanje za dativ."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m02-l10",
        "title": "Ponavljanje dativa",
        "description": "Sistematizacija članova, zamenica i glagola u dativu.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Dativ se koristi uz određene predloge i glagole."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich fahre mit dem Vater. – Idem sa ocem.",
              "• Sie hilft ihrer Freundin. – Pomaže svojoj prijateljici."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Prepoznavanje predloga ili glagola pomaže u izboru dativa."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-A1.2-m03",
    "title": "Predlozi za mesto i pravac",
    "lessons": [
      {
        "id": "grammar-A1.2-m03-l01",
        "title": "WO? i WOHIN?",
        "description": "Razlikovanje pitanja o mestu i pravcu kretanja.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Wo pita gde se nešto nalazi, a wohin pita kuda se neko ili nešto kreće."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Wo bist du? – Gde si?",
              "• Wohin gehst du? – Kuda ideš?"
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Wo označava položaj, wohin pravac."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m03-l02",
        "title": "IN + dativ",
        "description": "Upotreba predloga in za položaj unutar prostora.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kada in odgovara na pitanje wo, koristi se dativ."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich bin in der Schule. – U školi sam.",
              "• Er ist im Zimmer. – On je u sobi."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "IN + WO = dativ."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m03-l03",
        "title": "IN + akuzativ",
        "description": "Upotreba predloga in za kretanje ka unutrašnjosti prostora.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kada in odgovara na pitanje wohin, koristi se akuzativ."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich gehe in die Schule. – Idem u školu.",
              "• Er geht ins Zimmer. – Ulazi u sobu."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "IN + WOHIN = akuzativ."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m03-l04",
        "title": "Predlozi sa dativom",
        "description": "Osnovni predlozi koji uvek zahtevaju dativ.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Aus, bei, mit, nach, seit, von i zu zahtevaju dativ."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich komme aus Serbien. – Dolazim iz Srbije.",
              "• Ich fahre zu meiner Mutter. – Idem kod svoje majke."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Ove predloge uči kao grupu koja uvek traži dativ."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m03-l05",
        "title": "Predlozi sa akuzativom",
        "description": "Upoznavanje sa predlozima koji zahtevaju akuzativ.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Predlozi durch, für, gegen, ohne i um zahtevaju akuzativ."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Das Geschenk ist für dich. – Poklon je za tebe.",
              "• Ich gehe ohne meinen Bruder. – Idem bez svog brata."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Ovi predlozi uvek zahtevaju akuzativ."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m03-l06",
        "title": "Wechselpräpositionen",
        "description": "Upoznavanje sa dvosmernim predlozima.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "An, auf, hinter, in, neben, über, unter, vor i zwischen mogu koristiti dativ ili akuzativ."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Das Buch liegt auf dem Tisch. – Knjiga je na stolu.",
              "• Ich lege das Buch auf den Tisch. – Stavljam knjigu na sto."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Položaj – dativ; pravac – akuzativ."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m03-l07",
        "title": "Skraćeni oblici IM i INS",
        "description": "Razumevanje spajanja predloga i člana.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Im je skraćeno od in dem, a ins od in das."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich bin im Kino. – U bioskopu sam.",
              "• Ich gehe ins Kino. – Idem u bioskop."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Im se često koristi za mesto, ins za pravac."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m03-l08",
        "title": "Kretanje i položaj",
        "description": "Razlikovanje glagola i padeža u opisivanju položaja i kretanja.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Glagoli kao stehen, liegen i sitzen često opisuju položaj, dok stellen, legen i setzen označavaju postavljanje."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Das Buch liegt auf dem Tisch. – Knjiga leži na stolu.",
              "• Ich lege das Buch auf den Tisch. – Stavljam knjigu na sto."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Važno je da li opisuješ položaj ili promenu položaja."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m03-l09",
        "title": "Razlikovanje WO i WOHIN",
        "description": "Primena dativa i akuzativa uz dvosmerne predloge.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kod dvosmernih predloga pitanje određuje padež: wo – dativ, wohin – akuzativ."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Die Katze ist unter dem Tisch. – Mačka je ispod stola.",
              "• Die Katze geht unter den Tisch. – Mačka ide ispod stola."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Uvek prvo postavi pitanje wo ili wohin."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m03-l10",
        "title": "Ponavljanje predloga",
        "description": "Sistematizacija predloga za mesto, pravac i padeža.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Predlozi određuju padež imenice koja sledi."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich bin bei meinem Freund. – Kod svog prijatelja sam.",
              "• Ich gehe zu meinem Freund. – Idem kod svog prijatelja."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Nauči predloge zajedno sa padežom koji zahtevaju."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-A1.2-m04",
    "title": "Imperativ – zapovedni način",
    "lessons": [
      {
        "id": "grammar-A1.2-m04-l01",
        "title": "Šta je imperativ",
        "description": "Upoznavanje sa zapovednim načinom.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Imperativ se koristi za naredbe, molbe, savete i uputstva."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Komm! – Dođi!",
              "• Hör zu! – Slušaj!"
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Imperativ je oblik kojim se obraćamo sagovorniku."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m04-l02",
        "title": "Imperativ sa DU",
        "description": "Građenje imperativa za neformalno obraćanje jednoj osobi.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Imperativ za du obično se gradi od osnove glagola bez lične zamenice."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Lern Deutsch! – Uči nemački!",
              "• Mach die Tür auf! – Otvori vrata!"
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Zamenica du se uglavnom izostavlja."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m04-l03",
        "title": "Imperativ sa IHR",
        "description": "Građenje imperativa za neformalno obraćanje grupi.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Oblik za ihr odgovara obliku prezenta za ihr, ali se zamenica izostavlja."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Lernt Deutsch! – Učite nemački!",
              "• Kommt bitte! – Dođite, molim vas!"
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Zadržava se nastavak -t."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m04-l04",
        "title": "Imperativ sa SIE",
        "description": "Formalno zapovedanje i obraćanje sa poštovanjem.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Formalni imperativ gradi se glagolom u infinitivnom obliku, a zatim zamenicom Sie."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Kommen Sie bitte! – Dođite, molim vas!",
              "• Warten Sie hier! – Sačekajte ovde!"
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Sie stoji iza glagola."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m04-l05",
        "title": "Pravilni glagoli u imperativu",
        "description": "Građenje imperativa pravilnih glagola.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kod pravilnih glagola osnova se koristi za oblik du, dok se za ihr koristi odgovarajući oblik bez zamenice."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Mach die Aufgabe! – Uradi zadatak!",
              "• Macht die Aufgabe! – Uradite zadatak!"
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Oblik zavisi od toga kome se obraćamo."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m04-l06",
        "title": "Nepravilni glagoli u imperativu",
        "description": "Posebni oblici čestih nepravilnih glagola.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Neki nepravilni glagoli menjaju samoglasnik i u imperativu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Lies das Buch! – Pročitaj knjigu!",
              "• Nimm den Schlüssel! – Uzmi ključ!"
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Česte nepravilne oblike treba naučiti napamet."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m04-l07",
        "title": "Imperativ glagola SEIN",
        "description": "Posebni oblici glagola sein u imperativu.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Glagol sein ima posebne oblike: sei, seid i seien Sie."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Sei ruhig! – Budi miran!",
              "• Seid vorsichtig! – Budite oprezni!",
              "• Seien Sie bitte ruhig! – Budite, molim vas, mirni!"
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Sein je nepravilan."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m04-l08",
        "title": "Negacija u imperativu",
        "description": "Izražavanje zabrane i negativnih naredbi.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Negacija se najčešće gradi pomoću nicht."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Mach das nicht! – Nemoj to da radiš!",
              "• Sei nicht traurig! – Nemoj biti tužan!"
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Nicht stoji uz deo rečenice koji se negira."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m04-l09",
        "title": "Red reči u imperativu",
        "description": "Položaj glagola i ostalih delova u imperativnoj rečenici.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Glagol u imperativu uglavnom stoji na početku rečenice."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Öffne bitte das Fenster! – Otvori, molim te, prozor!"
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Imperativne rečenice često završavaju uzvičnikom."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m04-l10",
        "title": "Ponavljanje imperativa",
        "description": "Sistematizacija oblika du, ihr i Sie.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Imperativ se menja u zavisnosti od načina obraćanja."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Komm! – Dođi!",
              "• Kommt! – Dođite!",
              "• Kommen Sie! – Dođite!"
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Razlikuj tri osnovna oblika."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-A1.2-m05",
    "title": "Modalni glagoli – proširena osnova",
    "lessons": [
      {
        "id": "grammar-A1.2-m05-l01",
        "title": "SOLLEN",
        "description": "Upotreba modalnog glagola sollen za obavezu, savet ili tuđi zahtev.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Sollen označava da neko treba nešto da uradi."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich soll lernen. – Treba da učim.",
              "• Du sollst zum Arzt gehen. – Treba da ideš kod lekara."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glavni glagol ide na kraj u infinitivu."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m05-l02",
        "title": "MÜSSEN",
        "description": "Izražavanje nužnosti i obaveze.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Müssen označava da je nešto neophodno."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich muss arbeiten. – Moram da radim.",
              "• Wir müssen gehen. – Moramo da idemo."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Müssen + infinitiv na kraju."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m05-l03",
        "title": "DÜRFEN",
        "description": "Izražavanje dozvole.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Dürfen označava da neko sme nešto da uradi."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Darf ich hereinkommen? – Smem li da uđem?",
              "• Du darfst hier sitzen. – Smeš ovde da sediš."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Dürfen se koristi za dozvolu."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m05-l04",
        "title": "NICHT DÜRFEN",
        "description": "Izražavanje zabrane.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Nicht dürfen znači da nešto nije dozvoljeno."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Du darfst hier nicht rauchen. – Ovde ne smeš da pušiš.",
              "• Wir dürfen nicht parken. – Ne smemo da parkiramo."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Nicht dürfen znači zabranu, a ne odsustvo potrebe."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m05-l05",
        "title": "KÖNNEN – ponavljanje i proširenje",
        "description": "Izražavanje sposobnosti i mogućnosti.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Können označava da neko ume ili može nešto da uradi."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich kann schwimmen. – Znam da plivam.",
              "• Kannst du mir helfen? – Možeš li da mi pomogneš?"
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Können + infinitiv."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m05-l06",
        "title": "Modalni glagol i infinitiv",
        "description": "Kombinovanje modalnog i glavnog glagola.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Modalni glagol se menja prema licu, a glavni glagol ostaje u infinitivu na kraju."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Er muss heute lernen. – On danas mora da uči.",
              "• Wir können kommen. – Možemo da dođemo."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Samo modalni glagol se konjuguje."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m05-l07",
        "title": "Konjugacija modalnih glagola",
        "description": "Promena modalnih glagola kroz lica.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Modalni glagoli imaju posebne oblike, naročito u jednini."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• ich kann, du kannst, er kann",
              "• wir können, ihr könnt, sie können."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Nauči promenu svakog modalnog glagola."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m05-l08",
        "title": "Red reči sa modalnim glagolima",
        "description": "Položaj modalnog i glavnog glagola u izjavi.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Modalni glagol je na drugom mestu, a glavni infinitiv na kraju."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich muss heute arbeiten. – Danas moram da radim."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Modalni glagol pravi rečenički okvir."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m05-l09",
        "title": "Pitanja sa modalnim glagolima",
        "description": "Formiranje pitanja sa modalnim glagolima.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U pitanju bez upitne reči modalni glagol prelazi na prvo mesto."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Kannst du kommen? – Možeš li da dođeš?",
              "• Musst du arbeiten? – Moraš li da radiš?"
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "U DA/NE pitanju glagol je prvi."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m05-l10",
        "title": "Negacija modalnih glagola",
        "description": "Negiranje mogućnosti, obaveze i dozvole.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Negacija nicht stoji uz modalnu konstrukciju i menja njeno značenje."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich kann heute nicht kommen. – Danas ne mogu da dođem.",
              "• Du musst nicht arbeiten. – Ne moraš da radiš."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Nicht müssen znači da nešto nije obavezno."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-A1.2-m06",
    "title": "Perfekt – pravilni glagoli",
    "lessons": [
      {
        "id": "grammar-A1.2-m06-l01",
        "title": "Šta je Perfekt",
        "description": "Upoznavanje sa prošlim vremenom Perfekt.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Perfekt je prošlo vreme koje se gradi pomoću pomoćnog glagola haben ili sein i participa II."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich habe gelernt. – Učio sam.",
              "• Wir haben gespielt. – Igrali smo se."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Perfekt ima dva glagolska dela."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m06-l02",
        "title": "HABEN kao pomoćni glagol",
        "description": "Upotreba haben u građenju Perfekta.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Većina glagola gradi Perfekt sa haben. Pomoćni glagol se menja prema licu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich habe gearbeitet. – Radio sam.",
              "• Sie hat gekocht. – Ona je kuvala."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Haben je promenjeni deo konstrukcije."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m06-l03",
        "title": "Građenje participa II",
        "description": "Osnovno pravilo za građenje participa pravilnih glagola.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kod mnogih pravilnih glagola particip se gradi sa ge- + osnova + -t."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• machen – gemacht",
              "• lernen – gelernt",
              "• spielen – gespielt."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Particip II se uči zajedno sa infinitivom."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m06-l04",
        "title": "Pravilni glagoli sa -t",
        "description": "Građenje participa kod pravilnih glagola.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Pravilni glagoli najčešće dobijaju nastavak -t, a osnova ostaje nepromenjena."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• kaufen – gekauft",
              "• fragen – gefragt",
              "• wohnen – gewohnt."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Pravilni particip obično ima ge- na početku i -t na kraju."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m06-l05",
        "title": "Glagoli sa prefiksom GE-",
        "description": "Građenje participa kod glagola sa razdvojivim prefiksima.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kod razdvojivih glagola ge se umeće između prefiksa i osnove."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• einkaufen – eingekauft",
              "• aufmachen – aufgemacht",
              "• anrufen – angerufen."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Ge stoji između prefiksa i osnove."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m06-l06",
        "title": "Glagoli na -IEREN",
        "description": "Posebno pravilo za particip glagola koji se završavaju na -ieren.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Glagoli na -ieren ne dobijaju ge- u participu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• studieren – studiert",
              "• telefonieren – telefoniert",
              "• reparieren – repariert."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Kod glagola na -ieren nema ge-."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m06-l07",
        "title": "Glagoli sa nerazdvojivim prefiksom",
        "description": "Particip glagola sa be-, ver-, er-, ent-, emp-, ge-, miss- i zer-.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Glagoli sa nerazdvojivim prefiksima uglavnom ne dobijaju ge-."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• besuchen – besucht",
              "• verkaufen – verkauft",
              "• erzählen – erzählt."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Prefiks ostaje, a ge se ne dodaje."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m06-l08",
        "title": "Rečenični okvir u Perfektu",
        "description": "Položaj pomoćnog glagola i participa u rečenici.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Pomoćni glagol je na drugom mestu, a particip najčešće na kraju."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich habe gestern gearbeitet. – Juče sam radio."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Particip II najčešće stoji na kraju glavne rečenice."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m06-l09",
        "title": "Negacija u Perfektu",
        "description": "Upotreba negacije u prošlim rečenicama.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Nicht negira radnju ili deo iskaza, dok kein negira imenicu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich habe nicht gearbeitet. – Nisam radio.",
              "• Ich habe kein Brot gekauft. – Nisam kupio hleb."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Negacija ne menja građenje Perfekta."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m06-l10",
        "title": "Ponavljanje Perfekta sa HABEN",
        "description": "Sistematizacija pravilnih participa i pomoćnog glagola haben.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Perfekt sa haben koristi se kod velikog broja glagola."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Wir haben gelernt. – Učili smo.",
              "• Er hat die Tür geöffnet. – Otvorio je vrata."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Proveri pomoćni glagol i particip."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-A1.2-m07",
    "title": "Perfekt – nepravilni glagoli i SEIN",
    "lessons": [
      {
        "id": "grammar-A1.2-m07-l01",
        "title": "Nepravilni particip II",
        "description": "Upoznavanje sa nepravilnim oblicima participa.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Nepravilni glagoli često menjaju osnovu u participu II i završavaju se na -en."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• schreiben – geschrieben",
              "• trinken – getrunken",
              "• sehen – gesehen."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Nepravilni participi se uče napamet."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m07-l02",
        "title": "Promena osnove",
        "description": "Prepoznavanje promena samoglasnika u participu.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kod nepravilnih glagola osnova se često menja između infinitiva i participa."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• sprechen – gesprochen",
              "• finden – gefunden",
              "• nehmen – genommen."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Ne oslanjaj se samo na pravilo ge- + osnova."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m07-l03",
        "title": "Najčešći nepravilni participi",
        "description": "Učenje čestih nepravilnih oblika.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Mnogi često korišćeni glagoli imaju nepravilni particip."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• gehen – gegangen",
              "• kommen – gekommen",
              "• essen – gegessen."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Uči infinitiv i particip zajedno."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m07-l04",
        "title": "Glagoli kretanja",
        "description": "Upoznavanje sa glagolima kretanja koji često koriste sein.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Glagoli koji označavaju promenu mesta često grade Perfekt sa sein."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich bin nach Hause gegangen. – Otišao sam kući.",
              "• Sie ist nach Berlin gefahren. – Otišla je u Berlin."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Mnogi glagoli kretanja koriste sein."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m07-l05",
        "title": "HABEN ili SEIN",
        "description": "Izbor pomoćnog glagola u Perfektu.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Haben se koristi kod većine glagola, dok sein koriste mnogi glagoli kretanja i promene stanja."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich habe geschlafen. – Spavao sam.",
              "• Ich bin eingeschlafen. – Zaspao sam."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Pomoćni glagol zavisi od glagola i njegovog značenja."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m07-l06",
        "title": "Perfekt sa SEIN",
        "description": "Građenje Perfekta pomoću pomoćnog glagola sein.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Sein se menja prema licu, a particip stoji na kraju."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich bin gekommen. – Došao sam.",
              "• Wir sind gefahren. – Putovali smo."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Sein je pomoćni glagol, a ne glavni glagol u ovoj konstrukciji."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m07-l07",
        "title": "Glagoli promene stanja",
        "description": "Perfekt glagola koji označavaju promenu stanja.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Glagoli kao einschlafen, aufwachen i sterben grade Perfekt sa sein."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Das Kind ist eingeschlafen. – Dete je zaspalo.",
              "• Er ist aufgewacht. – Probudio se."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Promena stanja često zahteva sein."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m07-l08",
        "title": "Red reči sa SEIN",
        "description": "Položaj pomoćnog glagola i participa.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U glavnoj rečenici sein stoji na drugom mestu, a particip na kraju."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Sie ist gestern gekommen. – Došla je juče."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Pravilo rečeničkog okvira važi i uz sein."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m07-l09",
        "title": "Pitanja u Perfektu",
        "description": "Formiranje pitanja sa pomoćnim glagolima haben i sein.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U DA/NE pitanju pomoćni glagol dolazi na prvo mesto."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Hast du gegessen? – Jesi li jeo?",
              "• Bist du gekommen? – Jesi li došao?"
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Particip ostaje na kraju."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m07-l10",
        "title": "Ponavljanje Perfekta sa SEIN",
        "description": "Sistematizacija upotrebe sein i nepravilnih participa.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Perfekt sa sein koristi se kod brojnih glagola kretanja i promene stanja."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Wir sind angekommen. – Stigli smo.",
              "• Er ist geblieben. – Ostao je."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Proveri glagol i odgovarajući pomoćni oblik."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-A1.2-m08",
    "title": "Präteritum glagola SEIN i HABEN",
    "lessons": [
      {
        "id": "grammar-A1.2-m08-l01",
        "title": "Šta je Präteritum",
        "description": "Upoznavanje sa jednostavnim prošlim vremenom.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Präteritum je prošlo vreme koje se često koristi u pisanom jeziku, a glagoli sein i haben veoma često i u govoru."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich war müde. – Bio sam umoran.",
              "• Wir hatten Zeit. – Imali smo vremena."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Präteritum se gradi promenom oblika glagola."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m08-l02",
        "title": "SEIN u Präteritumu",
        "description": "Osnovna upotreba oblika war.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Glagol sein u Präteritumu ima osnovu war."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich war zu Hause. – Bio sam kod kuće.",
              "• Sie war krank. – Bila je bolesna."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "War je prošli oblik glagola sein za jedninu."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m08-l03",
        "title": "HABEN u Präteritumu",
        "description": "Osnovna upotreba oblika hatte.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Glagol haben u Präteritumu ima osnovu hatt."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich hatte keine Zeit. – Nisam imao vremena.",
              "• Er hatte ein Auto. – Imao je automobil."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Hatte je prošli oblik glagola haben za jedninu."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m08-l04",
        "title": "Konjugacija WAR",
        "description": "Promena glagola sein kroz sva lica.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Oblici su ich war, du warst, er war, wir waren, ihr wart, sie waren."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Wir waren müde. – Bili smo umorni.",
              "• Ihr wart hier. – Bili ste ovde."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Nauči svih šest oblika."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m08-l05",
        "title": "Konjugacija HATTE",
        "description": "Promena glagola haben kroz sva lica.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Oblici su ich hatte, du hattest, er hatte, wir hatten, ihr hattet, sie hatten."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Wir hatten Urlaub. – Bili smo na odmoru.",
              "• Du hattest Recht. – Bio si u pravu."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Obrati pažnju na nastavke u množini."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m08-l06",
        "title": "Izjavne rečenice sa WAR",
        "description": "Upotreba war u jednostavnim izjavama.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "War se koristi za opisivanje stanja, osobina i mesta u prošlosti."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Das Wetter war schön. – Vreme je bilo lepo.",
              "• Ich war gestern krank. – Juče sam bio bolestan."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "War se menja prema licu."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m08-l07",
        "title": "Izjavne rečenice sa HATTE",
        "description": "Upotreba hatte za posedovanje i stanja u prošlosti.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Hatte se koristi kada govorimo o tome šta je neko imao u prošlosti."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Sie hatte einen Hund. – Imala je psa.",
              "• Wir hatten viel Arbeit. – Imali smo mnogo posla."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Hatte označava prošlost glagola haben."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m08-l08",
        "title": "Negacija u Präteritumu",
        "description": "Negiranje prošlih stanja i posedovanja.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Nicht negira glagolsku ili pridevsku informaciju, a kein negira imenicu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich war nicht müde. – Nisam bio umoran.",
              "• Ich hatte kein Geld. – Nisam imao novca."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Negacija ne menja oblik war ili hatte."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m08-l09",
        "title": "Pitanja sa WAR i HATTE",
        "description": "Formiranje pitanja u Präteritumu.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U DA/NE pitanju glagol stoji na prvom mestu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Warst du krank? – Da li si bio bolestan?",
              "• Hattest du Zeit? – Da li si imao vremena?"
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol dolazi pre subjekta."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m08-l10",
        "title": "Poređenje Präterituma i Perfekta",
        "description": "Razlikovanje dva oblika prošlog vremena.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Perfekt se često koristi u svakodnevnom govoru, dok se sein i haben u Präteritumu takođe često koriste u govoru."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich bin müde gewesen. – Bio sam umoran.",
              "• Ich war müde. – Bio sam umoran."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Oba oblika mogu izražavati prošlost."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-A1.2-m09",
    "title": "Pridevi i poređenje",
    "lessons": [
      {
        "id": "grammar-A1.2-m09-l01",
        "title": "Pridevi kao opisne reči",
        "description": "Upoznavanje sa pridevima i njihovom funkcijom.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Pridevi opisuju osobine ljudi, predmeta i pojava."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Das Haus ist groß. – Kuća je velika.",
              "• Der Kaffee ist heiß. – Kafa je vruća."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Pridev posle sein ostaje u osnovnom obliku."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m09-l02",
        "title": "Pridev posle SEIN",
        "description": "Predikativna upotreba prideva.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kada pridev stoji posle glagola sein, ne menja se prema rodu ili broju."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Der Mann ist alt. – Čovek je star.",
              "• Die Kinder sind müde. – Deca su umorna."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Posle sein pridev nema nastavak."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m09-l03",
        "title": "Komparativ – poređenje",
        "description": "Upoznavanje sa drugim stepenom prideva.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Komparativ se koristi kada poredimo dve osobe ili stvari."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Mein Auto ist schneller. – Moj automobil je brži.",
              "• Anna ist größer. – Ana je viša."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Komparativ se najčešće gradi dodavanjem -er."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m09-l04",
        "title": "Građenje komparativa",
        "description": "Pravila za dodavanje nastavka -er.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Većina prideva dobija nastavak -er. Kod nekih kratkih prideva javlja se umlaut."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• klein – kleiner",
              "• schnell – schneller",
              "• alt – älter."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Obrati pažnju na promenu samoglasnika."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m09-l05",
        "title": "Nepravilni komparativi",
        "description": "Najčešći nepravilni oblici prideva.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Neki pridevi imaju posebne oblike komparativa."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• gut – besser",
              "• viel – mehr",
              "• gern – lieber."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Ove oblike treba naučiti napamet."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m09-l06",
        "title": "Superlativ – najviši stepen",
        "description": "Izražavanje najvišeg stepena osobine.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Superlativ označava da neko ili nešto ima osobinu u najvećoj meri."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Er ist am schnellsten. – On je najbrži.",
              "• Sie ist am größten. – Ona je najviša."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Čest oblik je am + pridev + sten."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m09-l07",
        "title": "Građenje superlativa",
        "description": "Pravila za tvorbu superlativa.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Superlativ se često gradi dodavanjem -sten, a kod nekih prideva pojavljuje se dodatno -e radi izgovora."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• schnell – am schnellsten",
              "• alt – am ältesten",
              "• interessant – am interessantesten."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Oblik zavisi od završetka prideva."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m09-l08",
        "title": "Poređenje sa ALS",
        "description": "Upotreba als u poređenju dve osobe ili stvari.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Als se koristi uz komparativ kada izražavamo razliku."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Mein Bruder ist älter als ich. – Moj brat je stariji od mene.",
              "• Berlin ist größer als Bonn. – Berlin je veći od Bona."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Komparativ + als."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m09-l09",
        "title": "Poređenje sa SO…WIE",
        "description": "Izražavanje jednakosti pomoću wie.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "So…wie se koristi kada su dve osobine jednake ili slične."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Er ist so groß wie ich. – On je visok kao ja.",
              "• Das Auto ist so schnell wie mein Auto. – Automobil je brz kao moj automobil."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "So…wie označava jednakost."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m09-l10",
        "title": "Ponavljanje poređenja",
        "description": "Sistematizacija pozitivа, komparativa i superlativa.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Pridevi mogu izražavati osnovni, viši i najviši stepen osobine."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• schnell – schneller – am schnellsten."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Razlikuj poređenje razlike i poređenje jednakosti."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-A1.2-m10",
    "title": "Posebne gramatičke konstrukcije A1.2",
    "lessons": [
      {
        "id": "grammar-A1.2-m10-l01",
        "title": "Zamenica MAN",
        "description": "Upotreba neodređene lične zamenice man.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Man se koristi kada govorimo uopšteno o ljudima ili nekoj radnji bez navođenja konkretne osobe."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• In Deutschland spricht man Deutsch. – U Nemačkoj se govori nemački.",
              "• Hier darf man nicht rauchen. – Ovde nije dozvoljeno pušenje."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Man se koristi sa glagolom u trećem licu jednine."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m10-l02",
        "title": "Upotreba MAN u rečenici",
        "description": "Položaj zamenice man u izjavama i pitanjima.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Man se ponaša kao subjekat i zauzima mesto subjekta u rečenici."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Wie sagt man das auf Deutsch? – Kako se to kaže na nemačkom?",
              "• Man lernt hier Deutsch. – Ovde se uči nemački."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Man se ne menja prema licu."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m10-l03",
        "title": "Glagolski oblik uz MAN",
        "description": "Konjugacija glagola uz neodređenu zamenicu man.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Uz man glagol u prezentu ima oblik trećeg lica jednine."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Man arbeitet viel. – Mnogo se radi.",
              "• Man spricht Deutsch. – Govori se nemački."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Man + oblik er/sie/es."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m10-l04",
        "title": "Pitanja sa MAN",
        "description": "Formiranje pitanja sa zamenicom man.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Man može biti subjekat u pitanjima sa upitnim rečima."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Wie schreibt man das? – Kako se to piše?",
              "• Wo kauft man Brot? – Gde se kupuje hleb?"
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Upitna reč dolazi prva, a glagol na drugom mestu."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m10-l05",
        "title": "Veznik DENN",
        "description": "Izražavanje razloga pomoću denn.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Denn uvodi objašnjenje ili razlog i ne menja red reči u narednoj rečenici."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich lerne Deutsch, denn ich lebe in Deutschland. – Učim nemački jer živim u Nemačkoj."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Posle denn glagol ostaje na drugom mestu."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m10-l06",
        "title": "Razlika DENN i ABER",
        "description": "Razlikovanje uzročnog i suprotnog veznika.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Denn daje razlog, dok aber uvodi suprotnost."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich lerne, denn ich habe eine Prüfung. – Učim jer imam ispit.",
              "• Ich bin müde, aber ich lerne. – Umoran sam, ali učim."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Značenje veznika određuje odnos između izjava."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m10-l07",
        "title": "Vremenske konstrukcije sa PERFEKTOM",
        "description": "Izražavanje vremena u prošlosti pomoću vremenskih odredbi.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Vremenske odredbe kao gestern, letzte Woche i am Montag mogu se koristiti uz Perfekt."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich habe gestern gearbeitet. – Juče sam radio.",
              "• Wir sind letzte Woche gefahren. – Putovali smo prošle nedelje."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Vremenska odredba ne menja građenje Perfekta."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m10-l08",
        "title": "Izražavanje prošlih događaja",
        "description": "Povezivanje više događaja u prošlosti.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Perfekt omogućava opisivanje završenih događaja i aktivnosti iz prošlosti."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich bin aufgestanden und habe gefrühstückt. – Ustao sam i doručkovao."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Svaki glagol ima svoj particip i odgovarajući pomoćni glagol."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m10-l09",
        "title": "Povezivanje rečenica u prošlom vremenu",
        "description": "Upotreba veznika uz Perfekt.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Glavne rečenice u Perfektu mogu se povezivati veznicima und, aber i denn."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich habe gelernt und meine Schwester hat gelesen. – Učio sam, a moja sestra je čitala."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Svaka glavna rečenica ima svoj pomoćni glagol i particip."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.2-m10-l10",
        "title": "Završno ponavljanje A1.2",
        "description": "Sistematizacija gramatičkih oblasti podnivoa A1.2.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Završna lekcija povezuje dativ, akuzativ, modalne glagole, predloge, imperativ, Perfekt, prideve i veznike."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich muss heute arbeiten. – Danas moram da radim.",
              "• Gestern bin ich nach Hause gefahren. – Juče sam otišao kući."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Pravilno prepoznavanje konstrukcije važno je za izbor oblika i reda reči."
            ]
          }
        ]
      }
    ]
  }
];
