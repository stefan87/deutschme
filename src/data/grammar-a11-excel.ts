// DeutschMe A1.1: all 100 original lessons imported from the supplied CSV.
// Stable IDs follow the existing grammar-A1.1-mXX-lXX scheme.
export type A11ExcelLesson = {id:string;title:string;description:string;pages:{number:number;lines:string[]}[]};
export type A11ExcelModule = {id:string;title:string;lessons:A11ExcelLesson[]};
export const grammarA11ExcelModules: A11ExcelModule[] = [
  {
    "id": "grammar-A1.1-m01",
    "title": "Lične zamenice",
    "lessons": [
      {
        "id": "grammar-A1.1-m01-l01",
        "title": "Lične zamenice u nominativu",
        "description": "Prepoznavanje zamenice koja vrši radnju.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Subjekat govori ko ili šta vrši radnju ili ima neku osobinu. Kada lična zamenica ima tu ulogu, kažemo da je u nominativu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Jednina: ich, du, er/sie/es. Množina: wir, ihr, sie. Učtivo obraćanje: Sie."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Ich male. — Crtam.",
              "• Du singst. — Pevaš.",
              "• Er wartet. — On čeka.",
              "• Wir üben. — Vežbamo.",
              "• Ihr spielt. — Igrate se."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "U nemačkom se subjekat u običnoj izjavi uglavnom ne izostavlja kao u srpskom."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m01-l02",
        "title": "Ich: kada govorim o sebi",
        "description": "Upotreba prvog lica jednine.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Ich označava osobu koja govori. U srpskom često kažemo samo „radim“, dok nemački u običnoj izjavi navodi i ich."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Ich + glagol u prvom licu jednine. Kod većine pravilnih glagola oblik se završava na -e."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Ich koche heute. — Danas kuvam.",
              "• Ich zeichne gern. — Rado crtam.",
              "• Ich wohne hier. — Stanujem ovde.",
              "• Heute arbeite ich. — Danas radim.",
              "• Ich höre Musik. — Slušam muziku."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Unutar rečenice piše se ich malim slovom."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m01-l03",
        "title": "Du: obraćanje jednoj osobi",
        "description": "Upotreba neformalnog drugog lica jednine.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Du koristiš kada se jednoj osobi obraćaš sa „ti“. Ista zamenica stoji u izjavi i u pitanju."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Du + glagol u drugom licu jednine. U pitanju bez upitne reči glagol dolazi ispred du."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Du wohnst hier. — Ti stanuješ ovde.",
              "• Du kochst gut. — Dobro kuvaš.",
              "• Du spielst Gitarre. — Sviraš gitaru.",
              "• Kommst du morgen? — Dolaziš li sutra?",
              "• Du fragst viel. — Mnogo pitaš."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Za više osoba kojima se obraćaš neformalno koristi ihr, ne du."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m01-l04",
        "title": "Er i sie za osobe",
        "description": "Razlikovanje trećeg lica jednine za osobe.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kada je već jasno o kome govorimo, umesto imena možemo koristiti er ili sie. Tako ne moramo da ponavljamo ime u svakoj rečenici."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Er i sie u jednini traže isti oblik glagola, na primer er kommt i sie kommt."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Paul arbeitet. Er kommt später. — Paul radi. On dolazi kasnije.",
              "• Lena lernt. Sie bleibt hier. — Lena uči. Ona ostaje ovde.",
              "• Er wohnt in Bonn. — On živi u Bonu.",
              "• Sie tanzt gern. — Ona rado pleše.",
              "• Wo arbeitet er? — Gde on radi?"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Sie na početku rečenice može imati više značenja. Pogledaj glagol i kontekst."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m01-l05",
        "title": "Er, sie i es za stvari",
        "description": "Zamena imenice prema gramatičkom rodu.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Nemačka zamenica za stvar prati gramatički rod imenice, ne rod srpskog prevoda. Zato uz die Lampe ide sie, iako u srpskom često ne ponavljamo zamenicu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Der → er, die u jednini → sie, das → es. Glagol je u trećem licu jednine."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Der Tisch ist neu. Er ist groß. — Sto je nov. Velik je.",
              "• Die Lampe ist alt. Sie funktioniert. — Lampa je stara. Radi.",
              "• Das Buch ist hier. Es ist dick. — Knjiga je ovde. Debela je.",
              "• Der Stuhl ist frei. Er steht dort. — Stolica je slobodna. Tamo je.",
              "• Das Radio ist klein. Es ist laut. — Radio je mali. Glasan je."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Za das Buch koristi es, ne er samo zato što je predmet."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m01-l06",
        "title": "Wir: govornik i drugi",
        "description": "Upotreba prvog lica množine.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Wir uključuje osobu koja govori i najmanje još jednu osobu. Može uključivati sagovornika, ali ne mora."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Wir + glagol u prvom licu množine. Kod mnogih glagola oblik odgovara infinitivu."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Wir lernen zusammen. — Učimo zajedno.",
              "• Wir wohnen in Köln. — Živimo u Kelnu.",
              "• Wir kommen gleich. — Dolazimo odmah.",
              "• Heute kochen wir. — Danas kuvamo.",
              "• Arbeiten wir morgen? — Radimo li sutra?"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Ako govornik nije deo grupe, koristi sie za „oni/one“."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m01-l07",
        "title": "Ihr: neformalno obraćanje grupi",
        "description": "Razlikovanje ihr od du i učtivog Sie.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Ihr označava više osoba kojima se pojedinačno obraćaš sa „ti“. To nije isto što i učtivo „Vi“."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Ihr + glagol u drugom licu množine. Kod pravilnih glagola najčešće se dodaje -t."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Ihr lernt schnell. — Brzo učite.",
              "• Ihr wohnt in Bonn. — Živite u Bonu.",
              "• Kommt ihr heute? — Dolazite li danas?",
              "• Ihr spielt draußen. — Igrate se napolju.",
              "• Heute bleibt ihr hier. — Danas ostajete ovde."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Uz ihr ide ihr lernt, ne ihr lernen."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m01-l08",
        "title": "Sie i sie: učtivo obraćanje i množina",
        "description": "Razlikovanje učtivog Vi od trećeg lica.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Sie sa velikim slovom označava učtivo obraćanje jednoj ili više osoba. Sie na početku rečenice može biti i obično sie, pa je kontekst važan."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Učtivo Sie i množinsko sie imaju isti oblik glagola. Jedninsko sie ima oblik trećeg lica jednine."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Wo wohnen Sie? — Gde stanujete?",
              "• Arbeiten Sie hier? — Radite li ovde?",
              "• Heute kommen sie später. — Danas oni dolaze kasnije.",
              "• Heute kommt sie später. — Danas ona dolazi kasnije.",
              "• Spielen Sie Klavier? — Svirate li klavir?"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Učtivo Sie ostaje veliko i usred rečenice."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m01-l09",
        "title": "Bezlično es",
        "description": "Upotreba obaveznog subjekta u izrazima za vreme.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U rečenici o vremenskim prilikama es ne zamenjuje konkretnu imenicu. Ono popunjava mesto subjekta koje u srpskom ne moramo da izrazimo."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Es + glagol u trećem licu jednine. Ako je vreme na prvom mestu, es dolazi iza glagola."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Es regnet. — Pada kiša.",
              "• Es schneit. — Pada sneg.",
              "• Es ist windig. — Vetrovito je.",
              "• Heute friert es. — Danas mrzne.",
              "• Morgen regnet es wieder. — Sutra opet pada kiša."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Ne izostavljaj es u rečenici „Heute regnet es“."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m01-l10",
        "title": "Zamenica iza glagola",
        "description": "Zadržavanje subjekta pri promeni reda reči.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Lična zamenica može biti subjekat i kada nije prva. U izjavnoj rečenici vreme ili mesto mogu zauzeti prvo mesto, a subjekat tada obično dolazi posle glagola."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Vreme ili mesto + konjugovani glagol + lična zamenica + ostatak."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Morgen komme ich. — Sutra dolazim.",
              "• Hier wohnst du. — Ovde stanuješ.",
              "• Heute bleibt er zu Hause. — Danas on ostaje kod kuće.",
              "• Am Montag arbeiten wir. — U ponedeljak radimo.",
              "• Dort wartet ihr. — Tamo čekate."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Ne zadržavaj i odredbu i zamenicu ispred glagola u neutralnoj izjavi."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-A1.1-m02",
    "title": "Glagol SEIN",
    "lessons": [
      {
        "id": "grammar-A1.1-m02-l01",
        "title": "Šta je glagol sein?",
        "description": "Upoznavanje sa značenjem i osnovnom upotrebom glagola sein.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Glagol sein znači „biti“. Koristi se za predstavljanje, opisivanje osoba i stvari, zanimanje, poreklo i mesto gde se neko ili nešto nalazi. Sein je nepravilni glagol, zato se njegovi oblici uče napamet."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Sein povezuje subjekat sa identitetom, stanjem ili mestom."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Das ist meine Schwester. — To je moja sestra.",
              "• Ihr seid im Garten. — Vi ste u bašti.",
              "• Ich bin Stefan. — Ja sam Stefan.",
              "• Sie ist müde. — Ona je umorna.",
              "• Wir sind in München. — Mi smo u Minhenu."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Sein često povezuje subjekat sa informacijom o njemu: ko je, kakav je ili gde je."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m02-l02",
        "title": "Konjugacija glagola sein",
        "description": "Učenje svih oblika glagola sein u prezentu.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Sein se menja prema licu. Za razliku od pravilnih glagola, oblici ne nastaju dodavanjem uobičajenih nastavaka na infinitiv. Zato je važno naučiti celu tabelu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "ich bin; du bist; er/sie/es ist; wir sind; ihr seid; sie/Sie sind."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• ich bin — ja sam",
              "• du bist — ti si",
              "• er/sie/es ist — on/ona/ono je",
              "• wir sind — mi smo",
              "• ihr seid — vi ste"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Oblici su: bin, bist, ist, sind, seid, sind."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m02-l03",
        "title": "Sein uz ich, du i er/sie/es",
        "description": "Razumevanje oblika bin, bist i ist u jednini.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U jednini se koriste tri osnovna oblika: bin uz ich, bist uz du i ist uz er, sie ili es. Izbor oblika zavisi od subjekta, a ne od toga da li je rečenica kratka ili duga."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Ich bin; du bist; er/sie/es ist. Subjekat određuje oblik."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Ich bin zu Hause. — Ja sam kod kuće.",
              "• Du bist nett. — Ti si ljubazan/ljubazna.",
              "• Er ist Student. — On je student.",
              "• Sie ist Ärztin. — Ona je doktorka.",
              "• Es ist kalt. — Hladno je."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Ne govori se „ich ist“ ili „du bin“; svaki subjekat ima svoj oblik."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m02-l04",
        "title": "Sein uz wir, ihr i sie/Sie",
        "description": "Učenje oblika sind i seid za množinu i formalno obraćanje.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Uz wir koristi se sind, uz ihr koristi se seid, a uz sie i formalno Sie koristi se sind. Malo početno slovo u sie označava „oni/one“, dok veliko Sie označava formalno „Vi“."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Wir sind; ihr seid; sie/Sie sind. Učtivo Sie piše se velikim slovom."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Die Nachbarn kommen. Jetzt sind sie da. — Komšije dolaze. Sada su tu.",
              "• Wir sind Freunde. — Mi smo prijatelji.",
              "• Ihr seid müde. — Vi ste umorni.",
              "• Sie sind zu Hause. — Oni su kod kuće.",
              "• Sind Sie Herr Müller? — Da li ste Vi gospodin Miler?"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "I sie (oni/one) i Sie (formalno Vi) imaju oblik sind."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m02-l05",
        "title": "Sein za predstavljanje i lične podatke",
        "description": "Upotreba glagola sein pri predstavljanju i davanju osnovnih informacija.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Sein se koristi kada govorimo o identitetu, imenu, zanimanju i drugim osnovnim podacima. Ime se često izražava i glagolom heißen, ali sein se koristi u konstrukcijama kao što su „Ich bin Stefan“ i „Ich bin Lehrer“."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Ime ili zanimanje mogu doći posle sein. Uz neutralan naziv zanimanja često nema člana. Za godine: sein + broj + Jahre alt."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Nora ist Ingenieurin. — Nora je inženjerka.",
              "• Mein Bruder ist achtzehn Jahre alt. — Moj brat ima osamnaest godina.",
              "• Ich bin 30 Jahre alt. — Imam 30 godina.",
              "• Er ist Lehrer. — On je nastavnik.",
              "• Wir sind aus Serbien. — Mi smo iz Srbije."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "U nemačkom se godine izražavaju konstrukcijom „sein + broj + Jahre alt“."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m02-l06",
        "title": "Sein za osobine i stanje",
        "description": "Opisivanje raspoloženja, osobina i trenutnog stanja.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Posle glagola sein često dolazi pridev koji opisuje osobu ili stvar. Pridev u ovakvoj upotrebi stoji uz sein i ne dobija nastavak zbog roda ili broja subjekta."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Subjekat + sein u odgovarajućem licu + pridev bez nastavka."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Die Kinder sind wach. — Deca su budna.",
              "• Ich bin müde. — Ja sam umoran/umorna.",
              "• Du bist freundlich. — Ti si ljubazan/ljubazna.",
              "• Das Wetter ist schön. — Vreme je lepo.",
              "• Die Kinder sind glücklich. — Deca su srećna."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Pridev posle sein ostaje u osnovnom obliku: „Sie ist nett“, ne „Sie ist nette“."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m02-l07",
        "title": "Sein za zanimanje, poreklo i mesto",
        "description": "Razlikovanje čestih načina upotrebe sein u osnovnim informacijama.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Sein može povezati osobu sa zanimanjem ili opisom, a koristi se i u iskazima o lokaciji. Za poreklo se često koristi „kommen aus“, dok „sein aus“ može označavati od čega je nešto napravljeno ili odakle je neko u određenim kontekstima."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Za mesto koristi sein + izraz za mesto. Sein aus može označiti poreklo ili materijal, zavisno od subjekta."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Der Ring ist aus Silber. — Prsten je od srebra.",
              "• Die Gäste sind im Hotel. — Gosti su u hotelu.",
              "• Ich bin Lehrer. — Ja sam nastavnik.",
              "• Sie ist in Berlin. — Ona je u Berlinu.",
              "• Wir sind zu Hause. — Mi smo kod kuće."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Za lokaciju koristi se „sein + mesto“; za poreklo početnici najčešće uče „kommen aus“."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m02-l08",
        "title": "Pitanja sa glagolom sein",
        "description": "Formiranje pitanja u kojima je sein na prvom mestu.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kod pitanja na koja se odgovara sa ja ili nein, glagol sein dolazi ispred subjekta. Redosled je: sein + subjekat + ostatak rečenice. Kod pitanja sa upitnom rečju, upitna reč dolazi prva, a glagol je obično na drugom mestu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Pitanje bez upitne reči: sein + subjekat. Sa upitnom rečju: upitna reč + sein + subjekat."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Bist du müde? — Da li si umoran/umorna?",
              "• Ist er hier? — Da li je on ovde?",
              "• Sind wir spät? — Da li kasnimo?",
              "• Wo bist du? — Gde si?",
              "• Wie ist das Wetter? — Kakvo je vreme?"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Izjavna rečenica: „Du bist hier.“ Pitanje: „Bist du hier?“"
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m02-l09",
        "title": "Negacija sa glagolom sein",
        "description": "Izražavanje negacije uz sein pomoću reči nicht.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Za negiranje tvrdnje sa sein najčešće se koristi nicht. Njime se negira osobina, stanje, identitet ili lokacija. Položaj reči nicht zavisi od toga šta se negira, ali u jednostavnim iskazima često stoji iza dopune ili pred deo koji se negira."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Nicht stoji ispred prideva ili prostornog izraza koji se negira: nicht krank, nicht im Büro."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Der Lehrer ist nicht im Büro. — Nastavnik nije u kancelariji.",
              "• Ich bin nicht müde. — Nisam umoran/umorna.",
              "• Er ist nicht zu Hause. — On nije kod kuće.",
              "• Das ist nicht richtig. — To nije tačno.",
              "• Wir sind heute nicht hier. — Mi danas nismo ovde."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Nicht znači „ne“ i koristi se za negiranje prideva, mesta ili cele tvrdnje."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m02-l10",
        "title": "Razlika između sein i heißen + sažetak",
        "description": "Utvrđivanje razlike između predstavljanja pomoću sein i heißen.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Sein znači „biti“, a heißen znači „zvati se“. Ova dva glagola se često pojavljuju u predstavljanju, ali nisu zamenljiva. U završnom pregledu povezuju se oblici sein sa ličnim zamenicama i najčešćim tipovima rečenica."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Sein + opis ili identitet. Heißen + ime. U pitanjima: Wer bist du? traži identitet; Wie heißt du? traži ime."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Meine Schwester heißt Jana. — Moja sestra se zove Jana.",
              "• Jana ist meine Schwester. — Jana je moja sestra.",
              "• Ich heiße Stefan. — Zovem se Stefan.",
              "• Wie heißt du? — Kako se zoveš?",
              "• Wir sind eine Familie. — Mi smo porodica."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Koristi „heißen“ za ime, a „sein“ za identitet, stanje, osobinu ili lokaciju."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-A1.1-m03",
    "title": "Glagol HABEN",
    "lessons": [
      {
        "id": "grammar-A1.1-m03-l01",
        "title": "Šta je glagol haben?",
        "description": "Upoznavanje sa značenjem i osnovnom upotrebom glagola haben.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Haben znači „imati“. Koristi se za izražavanje posedovanja, porodičnih i drugih odnosa, kao i u čestim izrazima. Haben je nepravilni glagol u prezentu i menja se prema licu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Haben se menja prema subjektu. Ono što neko ima često je direktni objekat; oblike tog padeža detaljno učimo u A1.2."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Ihr habt einen Garten. — Imate baštu.",
              "• Paul hat eine Uhr. — Paul ima sat.",
              "• Ich habe ein Auto. — Imam automobil.",
              "• Wir haben zwei Kinder. — Imamo dvoje dece.",
              "• Sie hat eine Schwester. — Ona ima sestru."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Haben najčešće odgovara na pitanje „šta neko ima?“"
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m03-l02",
        "title": "Konjugacija glagola haben",
        "description": "Učenje svih oblika glagola haben u prezentu.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Haben ima oblike habe, hast, hat, haben, habt, haben. Posebno obrati pažnju na promenu osnove u drugom i trećem licu jednine: du hast i er/sie/es hat."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "ich habe; du hast; er/sie/es hat; wir haben; ihr habt; sie/Sie haben."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• ich habe — ja imam",
              "• du hast — ti imaš",
              "• er/sie/es hat — on/ona/ono ima",
              "• wir haben — mi imamo",
              "• ihr habt — vi imate"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Najvažniji nepravilni oblici su hast i hat."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m03-l03",
        "title": "Haben uz ich, du i er/sie/es",
        "description": "Upotreba oblika habe, hast i hat u jednini.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U jednini se koriste habe uz ich, hast uz du i hat uz er, sie ili es. Imenica koja označava ono što neko ima obično dolazi posle glagola."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Ich habe; du hast; er/sie/es hat. U hast i hat nema b iz infinitiva."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Ich habe eine Frage. — Imam pitanje.",
              "• Ich habe einen Bruder. — Imam brata.",
              "• Du hast eine Katze. — Imaš mačku.",
              "• Er hat ein Fahrrad. — On ima bicikl.",
              "• Sie hat Zeit. — Ona ima vremena."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Oblik „hat“ koristi se za er, sie i es."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m03-l04",
        "title": "Haben uz wir, ihr i sie/Sie",
        "description": "Upotreba oblika haben i habt u množini i formalnom obraćanju.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Uz wir, sie i formalno Sie koristi se haben, dok uz ihr koristimo habt. Ovi oblici su pravilniji i lakši za pamćenje od oblika u jednini."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Wir haben; ihr habt; sie/Sie haben. Uz ihr je nastavak -t."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Die Kinder haben Ferien. — Deca su na raspustu.",
              "• Wir haben heute Unterricht. — Danas imamo nastavu.",
              "• Ihr habt viele Bücher. — Vi imate mnogo knjiga.",
              "• Sie haben ein Haus. — Oni imaju kuću.",
              "• Haben Sie einen Termin? — Imate li Vi termin?"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Zapamti: wir haben, ihr habt, sie/Sie haben."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m03-l05",
        "title": "Haben za posedovanje",
        "description": "Izražavanje stvari, predmeta i životinja koje neko poseduje.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Haben se koristi kada govorimo o tome šta neko poseduje. Imenica posle haben može imati različit član. U ovoj fazi važno je prepoznati konstrukciju i povezati je sa značenjem „imati“."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Subjekat + oblik haben + ono što neko poseduje."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Mila hat einen Regenschirm. — Mila ima kišobran.",
              "• Ich habe ein Handy. — Imam mobilni telefon.",
              "• Du hast einen Hund. — Imaš psa.",
              "• Wir haben eine Wohnung. — Imamo stan.",
              "• Meine Eltern haben ein Auto. — Moji roditelji imaju automobil."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Haben + imenica je osnovna konstrukcija za posedovanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m03-l06",
        "title": "Haben za porodicu i odnose",
        "description": "Govor o članovima porodice i bliskim odnosima pomoću haben.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Haben se često koristi uz članove porodice: Bruder, Schwester, Eltern, Kinder i slično. U srpskom se neke konstrukcije mogu izraziti drugačije, ali nemački koristi glagol haben."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Haben + imenica koja označava odnos. Broj, ako postoji, ide ispred imenice."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Paul hat eine Tochter. — Paul ima ćerku.",
              "• Habt ihr Cousins? — Imate li rođake?",
              "• Sie hat zwei Schwestern. — Ona ima dve sestre.",
              "• Wir haben drei Kinder. — Imamo troje dece.",
              "• Hast du Geschwister? — Imaš li braće ili sestara?"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Za pitanje o braći i sestrama često se koristi „Hast du Geschwister?“"
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m03-l07",
        "title": "Haben u čestim izrazima",
        "description": "Upoznavanje sa čestim izrazima u kojima se koristi haben.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U nemačkom se haben koristi u brojnim izrazima koji se ne prevode uvek doslovno. Primeri su Hunger haben (biti gladan), Durst haben (biti žedan), Zeit haben (imati vremena) i Angst haben (plašiti se)."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Haben + imenica, često bez člana: Hunger, Durst, Zeit, Angst."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Die Kinder haben Spaß. — Deca se zabavljaju.",
              "• Ich habe Hunger. — Gladan/gladna sam.",
              "• Wir haben Durst. — Žedni smo.",
              "• Hast du Zeit? — Imaš li vremena?",
              "• Er hat Angst. — On se plaši."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Uči ove izraze kao celinu, jer su veoma česti u svakodnevnom govoru."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m03-l08",
        "title": "Pitanja sa glagolom haben",
        "description": "Formiranje pitanja sa haben i upitnim rečima.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kod pitanja sa odgovorom ja/nein, oblik glagola haben dolazi na prvo mesto. Kod W-pitanja upitna reč stoji prva, a glagol dolazi na drugom mestu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Haben + subjekat u pitanju bez upitne reči; upitna reč + haben + subjekat u W-pitanju."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Hast du ein Auto? — Imaš li automobil?",
              "• Hat sie Kinder? — Ima li ona decu?",
              "• Habt ihr Zeit? — Imate li vremena?",
              "• Was hast du? — Šta imaš?",
              "• Wie viele Geschwister hast du? — Koliko braće i sestara imaš?"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Pitanje: „Du hast Zeit.“ → „Hast du Zeit?“"
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m03-l09",
        "title": "Negacija sa haben: kein",
        "description": "Upoznavanje sa negacijom imenica uz glagol haben.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kada želimo da kažemo da nešto nemamo, često koristimo kein. Kein se menja prema rodu, broju i padežu imenice. U početku se upoznaju osnovni oblici kein, keine i keinen, a detaljna promena obrađuje se u lekciji o padežima."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Uz haben: kein Auto, keine Zeit, keinen Hund, keine Kinder. Nastavak zavisi od imenice i njene uloge."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Er hat keine Geschwister. — On nema braće ni sestara.",
              "• Ich habe kein Auto. — Nemam automobil.",
              "• Sie hat keine Kinder. — Ona nema decu.",
              "• Wir haben keinen Hund. — Nemamo psa.",
              "• Hast du keine Zeit? — Zar nemaš vremena?"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Kein negira imenicu; nicht se koristi za negiranje drugih delova rečenice."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m03-l10",
        "title": "Razlika između haben i sein + sažetak",
        "description": "Razlikovanje značenja i upotrebe glagola haben i sein.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Haben znači imati, a sein znači biti. U nemačkom se koriste u različitim konstrukcijama. Neki izrazi se razlikuju od srpskog: na primer, za godine se kaže „Ich bin 30 Jahre alt“, a ne „Ich habe 30 Jahre“."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Sein + pridev ili identitet; haben + imenica. U srpskom prevodu ne mora ostati ista konstrukcija."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Die Kinder sind durstig. — Deca su žedna.",
              "• Die Kinder haben Durst. — Deca su žedna.",
              "• Ich bin 25 Jahre alt. — Imam 25 godina.",
              "• Sie hat Hunger. — Ona je gladna.",
              "• Mila ist krank. — Mila je bolesna."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Ne prevodi doslovno sa srpskog: nauči nemačku konstrukciju kao celinu."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-A1.1-m04",
    "title": "Prezent – pravilni glagoli",
    "lessons": [
      {
        "id": "grammar-A1.1-m04-l01",
        "title": "Šta je prezent – Präsens?",
        "description": "Razumevanje kada se koristi sadašnje vreme u nemačkom.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Präsens je osnovno sadašnje vreme. Koristi se za radnje koje se dešavaju sada, navike, opšte činjenice i često za buduće događaje uz vremensku odredbu. Većina pravilnih glagola u prezentu prati predvidljiv obrazac."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Präsens: oblik glagola prilagođen subjektu. Vremenska odredba može pokazati da je radnja buduća."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Die Erde dreht sich. — Zemlja se okreće.",
              "• Wir besuchen euch nächste Woche. — Posećujemo vas sledeće nedelje.",
              "• Ich lerne Deutsch. — Učim nemački.",
              "• Er arbeitet jeden Tag. — On radi svakog dana.",
              "• Morgen fahre ich nach Berlin. — Sutra putujem u Berlin."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Präsens može označavati sadašnjost, naviku ili planiranu budućnost."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m04-l02",
        "title": "Infinitiv i osnova glagola",
        "description": "Razlikovanje infinitiva i osnove potrebne za konjugaciju.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Infinitiv je osnovni oblik glagola, često sa završetkom -en ili -n: lernen, machen, wohnen, sammeln. Kod pravilne konjugacije uklanja se završetak -en ili -n da bi se dobila osnova, a zatim se dodaje nastavak za lice."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Lernen → lern-, machen → mach-, wohnen → wohn-, sammeln → sammel-. U obliku ich sammle često ispada e iz osnove."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Du machst Sport. — Baviš se sportom.",
              "• Sie wohnt allein. — Ona živi sama.",
              "• Wir sammeln Steine. — Skupljamo kamenčiće.",
              "• Ich lerne. — Ja učim.",
              "• Wir machen Pause. — Pravimо pauzu."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Infinitiv je oblik iz rečnika; osnova se koristi za građenje konjugovanih oblika."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m04-l03",
        "title": "Nastavci pravilnih glagola",
        "description": "Učenje nastavaka za svih šest lica u prezentu.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kod većine pravilnih glagola nastavci su: -e, -st, -t, -en, -t, -en. Na osnovu glagola dodaje se odgovarajući nastavak prema licu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "ich -e; du -st; er/sie/es -t; wir -en; ihr -t; sie/Sie -en. Posebni završeci osnove mogu promeniti obrazac."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• ich lern-e — ja učim",
              "• du lern-st — ti učiš",
              "• er lern-t — on uči",
              "• wir lern-en — mi učimo",
              "• ihr lern-t — vi učite"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Nauči redosled nastavaka: -e, -st, -t, -en, -t, -en."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m04-l04",
        "title": "Konjugacija glagola lernen",
        "description": "Primena pravilne konjugacije na glagolu lernen.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Lernen znači učiti. Osnova je lern-, pa se dodaju nastavci za svako lice. Ovaj glagol je dobar model za razumevanje pravilne konjugacije."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Lern- + nastavak: lerne, lernst, lernt, lernen, lernt, lernen."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Du lernst schnell. — Ti brzo učiš.",
              "• Er lernt Englisch. — On uči engleski.",
              "• Ihr lernt viel. — Vi mnogo učite.",
              "• Sie lernen jeden Tag. — Oni uče svakog dana.",
              "• Ich lerne abends Deutsch. — Uveče učim nemački."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Kod pravilnog glagola osnova ostaje ista u svim licima."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m04-l05",
        "title": "Konjugacija glagola machen",
        "description": "Učenje i primena konjugacije glagola machen.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Machen znači raditi ili praviti. Konjugacija je pravilna: ich mache, du machst, er macht, wir machen, ihr macht, sie machen. U svakodnevnom jeziku pojavljuje se u brojnim izrazima."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Mach- + nastavak: mache, machst, macht, machen, macht, machen."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Ihr macht zu viel Lärm. — Pravite previše buke.",
              "• Was machst du? — Šta radiš?",
              "• Ich mache Hausaufgaben. — Radim domaći zadatak.",
              "• Er macht Kaffee. — On pravi kafu.",
              "• Wir machen eine Pause. — Pravimo pauzu."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Machen je čest glagol i često se koristi u kombinacijama sa imenicama."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m04-l06",
        "title": "Konjugacija glagola wohnen",
        "description": "Primena pravilne konjugacije na glagolu wohnen.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Wohnen znači stanovati ili živeti na određenom mestu. Glagol se pravilno menja po licima. U rečenici se često dopunjuje mestom uz predlog in."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Wohn- + nastavak: wohne, wohnst, wohnt, wohnen, wohnt, wohnen."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Ihr wohnt in einem Altbau. — Stanujete u staroj zgradi.",
              "• Ich wohne in München. — Živim u Minhenu.",
              "• Wo wohnst du? — Gde živiš?",
              "• Sie wohnt in Berlin. — Ona živi u Berlinu.",
              "• Wir wohnen in Deutschland. — Živimo u Nemačkoj."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Za pitanje o mestu stanovanja koristi se „Wo wohnst du?“"
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m04-l07",
        "title": "Glagoli na -t i -d u osnovi",
        "description": "Razumevanje dodatnog e kod određenih oblika radi lakšeg izgovora.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kod pravilnih glagola čija se osnova završava na -t ili -d dodajemo e ispred nastavka u nekim licima. Tako je oblik lakše izgovoriti. Osnova se ne menja."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Kod pravilnih glagola sa osnovom na -t ili -d: du -est, er/sie/es -et, ihr -et."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Ihr redet sehr leise. — Govorite veoma tiho.",
              "• Du wartest draußen. — Čekaš napolju.",
              "• Das Kind badet. — Dete se kupa.",
              "• Der Zug wartet nicht. — Voz ne čeka.",
              "• Ihr arbeitet bis sechs. — Radite do šest."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Uz ich ostaje obično -e, a uz wir i sie/Sie -en. Pravilo ovde važi za pravilne glagole."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m04-l08",
        "title": "Glagoli na -s, -ß, -z i -x",
        "description": "Učenje nastavka u drugom licu jednine kod glagola sa posebnim završetkom osnove.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kada se osnova pravilnog glagola završava na -s, -ß, -z ili -x, u drugom licu jednine ne dodaje se još jedno s. Zato su oblici uz du i er često isti."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Posle osnove na -s, -ß, -z ili -x, du najčešće dobija -t, ne -st."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Du reist morgen ab. — Sutra odlaziš.",
              "• Du mixt den Saft. — Miksaš sok.",
              "• Du putzt das Bad. — Čistiš kupatilo.",
              "• Du tanzt sehr gut. — Veoma dobro plešeš.",
              "• Du grüßt die Nachbarn. — Pozdravljaš komšije."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Du tanzt i er tanzt imaju isti oblik, ali različite subjekte."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m04-l09",
        "title": "Pravilni glagoli u izjavnim rečenicama",
        "description": "Korišćenje konjugovanih pravilnih glagola u jednostavnim rečenicama.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U običnoj izjavnoj rečenici glagol na konjugovanom obliku stoji na drugom mestu. Subjekat može biti lična zamenica ili imenica. Ostatak rečenice daje dodatne informacije."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Prvi rečenični deo + konjugovani glagol + ostatak. Prvi deo može biti subjekat ili odredba."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Heute besucht Eva ihre Tante. — Danas Eva posećuje tetku.",
              "• Ich kaufe Brot. — Kupujem hleb.",
              "• Maria spielt Tennis. — Marija igra tenis.",
              "• Wir besuchen Freunde. — Posećujemo prijatelje.",
              "• Die Kinder machen Sport. — Deca se bave sportom."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "U izjavnoj rečenici glagol zauzima drugo mesto, bez obzira na dužinu rečenice."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m04-l10",
        "title": "Pitanja i negacija pravilnih glagola",
        "description": "Formiranje osnovnih pitanja i negacija sa pravilnim glagolima.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kod pitanja sa odgovorom ja/nein, konjugovani glagol dolazi na prvo mesto. Za negaciju glagolske radnje koristi se nicht. Ove konstrukcije omogućavaju da od izjavne rečenice napravimo pitanje ili odričnu rečenicu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Pitanje bez upitne reči počinje glagolom. U negaciji nicht ne menja oblik glagola."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Heute tanzen wir nicht. — Danas ne plešemo.",
              "• Lernst du Deutsch? — Da li učiš nemački?",
              "• Ich lerne nicht Englisch. — Ne učim engleski.",
              "• Arbeitet er heute? — Da li on danas radi?",
              "• Wir wohnen nicht in Berlin. — Ne živimo u Berlinu."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Izjava: „Du lernst.“ Pitanje: „Lernst du?“ Negacija: „Du lernst nicht.“"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-A1.1-m05",
    "title": "Prezent – nepravilni glagoli",
    "lessons": [
      {
        "id": "grammar-A1.1-m05-l01",
        "title": "Šta su nepravilni glagoli?",
        "description": "Upoznavanje sa glagolima čija se konjugacija ne prati u potpunosti pravilni obrazac.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Nepravilni glagoli imaju promene koje se moraju posebno naučiti. U prezentu se kod nekih menja samoglasnik u osnovi, dok drugi imaju posebne oblike. Promena se često pojavljuje u drugom i trećem licu jednine."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Kod mnogih nepravilnih glagola promena osnove u prezentu javlja se samo uz du i er/sie/es. Nije ista kod svih."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Du fährst morgen. — Sutra putuješ.",
              "• Mila liest leise. — Mila čita tiho.",
              "• Der Lehrer spricht langsam. — Nastavnik govori polako.",
              "• Paul sieht den Bus. — Paul vidi autobus.",
              "• fahren — voziti se"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Nepravilnost se ne pojavljuje uvek u svim licima; proveri oblike svakog glagola."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m05-l02",
        "title": "Glagoli sa promenom a u ä",
        "description": "Prepoznavanje promene samoglasnika a u ä u prezentu.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kod određenih glagola sa a u osnovi, samoglasnik se menja u ä u drugom i trećem licu jednine. Ostala lica uglavnom zadržavaju osnovni samoglasnik."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Kod ovih glagola: fahren → fährst/fährt, schlafen → schläfst/schläft, tragen → trägst/trägt. U množini ostaje a."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Du schläfst lange. — Dugo spavaš.",
              "• Mila trägt eine Jacke. — Mila nosi jaknu.",
              "• Der Bus fährt nach Bonn. — Autobus ide u Bon.",
              "• Ihr tragt schwere Taschen. — Nosite teške torbe.",
              "• Er fährt mit dem Bus. — On ide autobusom."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Promena a → ä tipično se javlja uz du i er/sie/es."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m05-l03",
        "title": "Glagoli sa promenom e u i",
        "description": "Učenje čestih glagola kod kojih e prelazi u i.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kod nekih nepravilnih glagola e u osnovi prelazi u i u drugom i trećem licu jednine. Promena je ograničena na određena lica i ne treba je automatski primenjivati na sve glagole."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Geben → gibst/gibt, sprechen → sprichst/spricht, helfen → hilfst/hilft. Promena se uči uz svaki glagol."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Du gibst mir das Heft. — Daješ mi svesku.",
              "• Paul spricht leise. — Paul govori tiho.",
              "• Mila hilft ihrer Schwester. — Mila pomaže sestri.",
              "• Wir helfen heute. — Danas pomažemo.",
              "• Ich spreche Deutsch. — Govorim nemački."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Promena e → i pojavljuje se, između ostalog, u glagolima geben, sprechen i helfen."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m05-l04",
        "title": "Glagoli sa promenom e u ie",
        "description": "Učenje glagola kod kojih se e menja u ie u drugom i trećem licu jednine.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kod nekih glagola e u osnovi prelazi u ie u oblicima du i er/sie/es. Ova promena se uči zajedno sa konkretnim glagolom."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Lesen → liest/liest; sehen → siehst/sieht; empfehlen → empfiehlst/empfiehlt. U množini nema te promene."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Du siehst die Berge. — Vidiš planine.",
              "• Eva empfiehlt den Film. — Eva preporučuje film.",
              "• Ihr lest den Text. — Čitate tekst.",
              "• Der Fahrer sieht das Schild. — Vozač vidi znak.",
              "• Sie liest ein Buch. — Ona čita knjigu."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Promena e → ie tipična je za sehen i lesen."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m05-l05",
        "title": "Glagol fahren",
        "description": "Detaljna obrada čestog glagola fahren i njegovih oblika.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Fahren znači voziti ili putovati nekim prevoznim sredstvom. U prezentu se u drugom i trećem licu jednine menja a u ä. Glagol se često koristi sa prevoznim sredstvom ili odredištem."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Fahre, fährst, fährt, fahren, fahrt, fahren. Samo du i er/sie/es imaju ä."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Ich fahre langsam. — Vozim polako.",
              "• Du fährst heute allein. — Danas putuješ sam/sama.",
              "• Ihr fahrt mit dem Rad. — Idete biciklom.",
              "• Wir fahren nach Berlin. — Putujemo u Berlin.",
              "• Fährst du mit dem Auto? — Da li ideš automobilom?"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Zapamti: ich fahre, ali du fährst i er fährt."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m05-l06",
        "title": "Glagol lesen",
        "description": "Detaljna obrada glagola lesen u prezentu.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Lesen znači čitati. U drugom i trećem licu jednine e prelazi u ie. Glagol se koristi uz knjige, novine, poruke i druge tekstove."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Lese, liest, liest, lesen, lest, lesen. U du ne dodaje se još jedno s."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Ich lese gerade einen Brief. — Upravo čitam pismo.",
              "• Du liest die Nachricht. — Čitaš poruku.",
              "• Er liest abends im Bett. — On uveče čita u krevetu.",
              "• Wir lesen ein Buch. — Čitamo knjigu.",
              "• Liest du die Zeitung? — Da li čitaš novine?"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Zapamti promenu: lesen → du liest, er liest."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m05-l07",
        "title": "Glagol sprechen",
        "description": "Detaljna obrada glagola sprechen i upotrebe za jezike i razgovor.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Sprechen znači govoriti ili razgovarati. U drugom i trećem licu jednine e prelazi u i. Kada se govori o jeziku, često se koristi konstrukcija sprechen + naziv jezika."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Spreche, sprichst, spricht, sprechen, sprecht, sprechen. U množini ostaje e."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Ich spreche sehr leise. — Govorim veoma tiho.",
              "• Du sprichst zu schnell. — Govoriš prebrzo.",
              "• Er spricht mit Eva. — On razgovara sa Evom.",
              "• Wir sprechen Deutsch. — Govorimo nemački.",
              "• Sprichst du Englisch? — Govoriš li engleski?"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Zapamti: du sprichst, er/sie/es spricht."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m05-l08",
        "title": "Glagol geben i nehmen",
        "description": "Upoznavanje sa čestim nepravilnim glagolima davanja i uzimanja.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Geben znači dati, a nehmen znači uzeti. Oba glagola imaju promenu u osnovi u drugom i trećem licu jednine. Kod geben e prelazi u i; nehmen ima promenu e u i uz izmenu osnove."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Geben: gibst/gibt. Nehmen: nimmst/nimmt. Uz ich ostaje gebe ili nehme."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Du nimmst die Treppe. — Ideš stepenicama.",
              "• Er gibt mir den Schlüssel. — Daje mi ključ.",
              "• Wir nehmen den nächsten Zug. — Idemo sledećim vozom.",
              "• Ich gebe dir das Buch. — Dajem ti knjigu.",
              "• Sie nimmt den Bus. — Ona ide autobusom."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Uči konjugaciju zajedno sa infinitivom, jer se promena ne može uvek predvideti."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m05-l09",
        "title": "Glagol essen i sehen",
        "description": "Obrada glagola za jelo i gledanje/viđenje.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Essen znači jesti i u drugom i trećem licu jednine menja e u i: du isst, er isst. Sehen znači videti i menja e u ie: du siehst, er sieht."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Essen: isst/isst. Sehen: siehst/sieht. Uz wir ostaju essen i sehen."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Paul isst einen Apfel. — Paul jede jabuku.",
              "• Du siehst das Fenster. — Vidiš prozor.",
              "• Wir essen um zwölf. — Jedemo u dvanaest.",
              "• Was isst du? — Šta jedeš?",
              "• Sie sieht einen Film. — Ona gleda film."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Essen i sehen imaju različite promene: e → i i e → ie."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m05-l10",
        "title": "Pregled i upotreba nepravilnih glagola",
        "description": "Povezivanje najčešćih nepravilnih glagola sa ličnim zamenicama.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Nepravilne glagole treba učiti kroz infinitiv i karakteristične oblike du i er/sie/es. U ostalim licima često se vraća osnovni samoglasnik. Ova lekcija objedinjuje glagole koji su obrađeni u modulu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Uporedi obrasce a → ä, e → i i e → ie. Prvo pronađi subjekat, pa odluči da li se menja osnova."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Der Hund schläft im Flur. — Pas spava u hodniku.",
              "• Sie gibt dem Kind Wasser. — Ona daje detetu vodu.",
              "• Du liest sehr schnell. — Čitaš veoma brzo.",
              "• Ihr seht den Turm. — Vidite toranj.",
              "• Die Kinder essen Suppe. — Deca jedu supu."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Pri učenju novog glagola zabeleži najmanje infinitiv, oblik du i oblik er/sie/es."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-A1.1-m06",
    "title": "Izjavne rečenice i red reči",
    "lessons": [
      {
        "id": "grammar-A1.1-m06-l01",
        "title": "Subjekat i glagol",
        "description": "Prepoznavanje osnovnih delova izjave.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Subjekat pokazuje o kome ili čemu govorimo, a konjugovani glagol ima oblik koji odgovara subjektu. U najjednostavnijoj izjavi subjekat dolazi prvi."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Subjekat + konjugovani glagol + ostatak."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Der Hund bellt. — Pas laje.",
              "• Die Kinder lachen. — Deca se smeju.",
              "• Mein Bruder schläft. — Moj brat spava.",
              "• Die Tür quietscht. — Vrata škripe.",
              "• Zwei Busse warten. — Dva autobusa čekaju."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Glagol uskladi sa subjektom, a ne sa najbližom imenicom."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m06-l02",
        "title": "Glagol na drugom mestu",
        "description": "Brojanje rečeničnih delova umesto pojedinačnih reči.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Drugo mesto znači da ispred konjugovanog glagola stoji jedan rečenični deo. Taj deo može imati više reči."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Jedan rečenični deo + konjugovani glagol + ostatak."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Meine kleine Schwester spielt draußen. — Moja mlađa sestra igra se napolju.",
              "• Der Mann dort winkt. — Onaj čovek tamo maše.",
              "• Die beiden Kinder malen. — Ono dvoje dece crta.",
              "• Das neue Radio funktioniert. — Novi radio radi.",
              "• Unser alter Bus fährt noch. — Naš stari autobus još vozi."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "U „Meine kleine Schwester spielt“ tri prve reči zajedno čine subjekat."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m06-l03",
        "title": "Vreme na početku izjave",
        "description": "Postavljanje vremenske odredbe na prvo mesto.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kada želiš da istakneš kada se nešto dešava, vremenski izraz može stajati prvi. Glagol ostaje drugi, pa subjekat ide iza njega."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Vremenska odredba + konjugovani glagol + subjekat + ostatak."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Am frühen Morgen fährt der Bus. — Rano ujutru polazi autobus.",
              "• Heute liest Mila die Zeitung. — Danas Mila čita novine.",
              "• Morgen beginnt der Kurs. — Sutra počinje kurs.",
              "• Um acht Uhr klingelt der Wecker. — Budilnik zvoni u osam.",
              "• Am Sonntag schlafen die Kinder länger. — Nedeljom deca duže spavaju."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "I izraz od više reči, kao „Am frühen Morgen“, zauzima jedno mesto."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m06-l04",
        "title": "Mesto na početku izjave",
        "description": "Postavljanje prostorne odredbe ispred glagola.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Prvo mesto može označiti i gde se nešto događa. To je korisno kada je mesto već tema ili kada ga porediš sa drugim mestom."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Mesto + konjugovani glagol + subjekat + ostatak."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Im Garten spielt ein Kind. — U bašti se igra jedno dete.",
              "• Draußen wartet der Fahrer. — Napolju čeka vozač.",
              "• Hier steht dein Fahrrad. — Ovde je tvoj bicikl.",
              "• In der Küche kocht das Wasser. — U kuhinji ključa voda.",
              "• Dort liegt der Schlüssel. — Ključ je tamo."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "U ovoj konstrukciji ne stavljaš subjekat između mesta i glagola."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m06-l05",
        "title": "Izjava sa direktnim objektom",
        "description": "Razlikovanje vršioca radnje od onoga na šta radnja prelazi.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Objekat je dopuna glagola. U neutralnoj izjavi sa subjektom na početku, direktni objekat često dolazi posle glagola. Ovde prepoznajemo ulogu, a promenu člana učimo u akuzativu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Subjekat + konjugovani glagol + direktni objekat."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Mila liest das Heft. — Mila čita svesku.",
              "• Der Koch schneidet das Brot. — Kuvar seče hleb.",
              "• Das Kind malt ein Bild. — Dete crta sliku.",
              "• Die Frau öffnet die Tür. — Žena otvara vrata.",
              "• Paul sucht den Stift. — Paul traži olovku."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Prvi imenički izraz u ovim primerima vrši radnju, drugi je prima."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m06-l06",
        "title": "Vreme i mesto u istoj izjavi",
        "description": "Građenje neutralne rečenice sa dve odredbe.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kada vreme i mesto nisu posebno naglašeni, vreme često dolazi pre mesta. To je koristan početni obrazac, ne pravilo bez izuzetaka."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Subjekat + konjugovani glagol + vreme + mesto."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Wir essen heute draußen. — Danas jedemo napolju.",
              "• Der Kurs beginnt morgen hier. — Kurs sutra počinje ovde.",
              "• Mila arbeitet abends zu Hause. — Mila uveče radi kod kuće.",
              "• Paul wartet um neun Uhr am Eingang. — Paul u devet čeka na ulazu.",
              "• Die Kinder spielen nachmittags im Hof. — Deca se posle podne igraju u dvorištu."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Ako vreme prebaciš na početak, glagol i dalje mora biti drugi."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m06-l07",
        "title": "Prilozi učestalosti",
        "description": "Upotreba oft, immer, selten, manchmal i nie.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Prilog učestalosti govori koliko se često nešto dešava. U jednostavnoj izjavi sa subjektom na početku često stoji iza glagola, pre mesta ili načina."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Subjekat + glagol + prilog učestalosti + ostatak. Prilog može biti i prvi, uz glagol na drugom mestu."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Ich lese oft abends. — Često čitam uveče.",
              "• Mila kommt immer pünktlich. — Mila uvek dolazi na vreme.",
              "• Wir essen selten draußen. — Retko jedemo napolju.",
              "• Manchmal singt Paul. — Paul ponekad peva.",
              "• Er raucht nie. — On nikada ne puši."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Nie već znači „nikada“ i ne traži dodatno nicht."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m06-l08",
        "title": "Pridev posle sein",
        "description": "Razlikovanje opisa iza glagola od prideva uz imenicu.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Pridev iza sein govori kakav je subjekat. Taj pridev nije deo izraza sa imenicom i zato ne dobija nastavak za rod ili množinu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Subjekat + oblik sein + pridev u osnovnom obliku."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Der Flur ist dunkel. — Hodnik je mračan.",
              "• Die Tasche ist schwer. — Torba je teška.",
              "• Das Glas ist leer. — Čaša je prazna.",
              "• Die Zimmer sind hell. — Sobe su svetle.",
              "• Heute ist die Straße ruhig. — Danas je ulica mirna."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Oblik sein se menja, ali pridev ostaje isti."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m06-l09",
        "title": "Dve izjave povezane sa und",
        "description": "Povezivanje dve glavne rečenice bez promene položaja glagola.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Und povezuje dve ravnopravne izjave. U svakoj od njih glagol zadržava drugo mesto; und se ne računa kao prvi rečenični deo."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Prva izjava + und + prvi deo druge izjave + glagol + ostatak."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Mila liest und Paul zeichnet. — Mila čita, a Paul crta.",
              "• Ich koche und du deckst den Tisch. — Ja kuvam, a ti postavljaš sto.",
              "• Heute arbeite ich und morgen habe ich frei. — Danas radim, a sutra sam slobodan/slobodna.",
              "• Der Bus kommt und die Leute warten schon. — Autobus dolazi, a ljudi već čekaju.",
              "• Es regnet und draußen ist es kalt. — Pada kiša, a napolju je hladno."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Proveri položaj glagola u svakoj izjavi zasebno."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m06-l10",
        "title": "Ista poruka, različit početak",
        "description": "Razumevanje kako promena prvog mesta menja naglasak.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Subjekat, vreme ili mesto mogu biti prvi bez promene osnovne poruke. Prvi deo određuje od čega govornik polazi; oblik glagola ostaje isti."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Subjekat / vreme / mesto + glagol na drugom mestu + ostali delovi."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Mila arbeitet heute zu Hause. — Mila danas radi kod kuće.",
              "• Heute arbeitet Mila zu Hause. — Danas Mila radi kod kuće.",
              "• Zu Hause arbeitet Mila heute. — Kod kuće Mila radi danas.",
              "• Im Hof wartet jetzt Paul. — U dvorištu sada čeka Paul.",
              "• Jetzt wartet Paul im Hof. — Sada Paul čeka u dvorištu."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Ne prevodi slobodniji srpski red reči doslovno: u nemačkoj izjavi sačuvaj drugo mesto glagola."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-A1.1-m07",
    "title": "Upitne rečenice i upitne reči",
    "lessons": [
      {
        "id": "grammar-A1.1-m07-l01",
        "title": "Pitanja sa odgovorom ja ili nein",
        "description": "Prepoznavanje pitanja bez upitne reči.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kada proveravaš da li nešto važi, možeš postaviti pitanje na koje je moguć odgovor ja ili nein. Za razliku od izjave, glagol dolazi prvi."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Konjugovani glagol + subjekat + ostatak + upitnik."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Arbeitest du morgen? — Radiš li sutra?",
              "• Ist die Tür offen? — Da li su vrata otvorena?",
              "• Wartet der Bus? — Da li autobus čeka?",
              "• Lernt ihr zusammen? — Učite li zajedno?",
              "• Haben Sie Zeit? — Imate li vremena?"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Ne dodaje se posebna reč koja odgovara srpskom „da li“."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m07-l02",
        "title": "Wer: pitanje o subjektu",
        "description": "Pitanje o osobi koja vrši radnju.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Wer znači „ko“. Kada pitamo ko vrši radnju, wer već zauzima mesto subjekta. Ne dodajemo još jednu zamenicu za osobu koju tražimo."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Wer + glagol, uobičajeno u trećem licu jednine + ostatak."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Wer kommt heute? — Ko danas dolazi?",
              "• Wer wohnt hier? — Ko ovde stanuje?",
              "• Wer öffnet die Tür? — Ko otvara vrata?",
              "• Wer arbeitet am Sonntag? — Ko radi u nedelju?",
              "• Wer spielt Klavier? — Ko svira klavir?"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "„Wer kommt?“ je celo pitanje. Ne dodaj er posle glagola."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m07-l03",
        "title": "Was: pitanje o stvari ili radnji",
        "description": "Razlikovanje was kao subjekta i kao objekta.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Was znači „šta“. U „Was passiert?“ ono je subjekat, a u „Was liest du?“ pita za ono što čitaš, dok je du subjekat."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Was + glagol + subjekat kada je was objekat. Kada je was subjekat, drugi subjekat nije potreban."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Was passiert hier? — Šta se ovde dešava?",
              "• Was fehlt? — Šta nedostaje?",
              "• Was kaufst du? — Šta kupuješ?",
              "• Was schreibt Mila? — Šta Mila piše?",
              "• Was macht ihr? — Šta radite?"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Ako u pitanju već postoji du, proveri da li was pita za dopunu glagola."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m07-l04",
        "title": "Wo: pitanje o mestu",
        "description": "Postavljanje pitanja o lokaciji.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Wo traži odgovor o mestu gde se neko ili nešto nalazi ili gde se radnja odvija. Ne pita za cilj kretanja."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Wo + konjugovani glagol + subjekat + ostatak."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Wo liegt das Heft? — Gde je sveska?",
              "• Wo arbeitet dein Bruder? — Gde radi tvoj brat?",
              "• Wo wartet Mila? — Gde Mila čeka?",
              "• Wo spielen die Kinder? — Gde se deca igraju?",
              "• Wo steht das Fahrrad? — Gde je bicikl?"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Za „kuda“ koristi wohin, a za „odakle“ woher."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m07-l05",
        "title": "Wohin i woher",
        "description": "Razlikovanje odredišta od polazišta.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Wohin pita kuda neko ide ili kuda nešto šaljemo. Woher pita odakle neko ili nešto dolazi. Obe reči traže smer, ali gledaju suprotne krajeve puta."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Wohin / Woher + glagol + subjekat + ostatak."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Wohin fährt der Zug? — Kuda ide voz?",
              "• Wohin gehst du jetzt? — Kuda sada ideš?",
              "• Woher kommt dieser Bus? — Odakle dolazi ovaj autobus?",
              "• Woher kommt ihr? — Odakle dolazite?",
              "• Wohin schickst du den Brief? — Kuda šalješ pismo?"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Wo pita za mesto, ne za odredište ili poreklo."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m07-l06",
        "title": "Wann i um wie viel Uhr",
        "description": "Pitanja o vremenu i tačnom satu.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Wann pita kada se nešto dešava. Izraz um wie viel Uhr traži tačan sat. Ceo izraz može stajati na prvom mestu, iako se sastoji od više reči."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Vremenska upitna reč ili izraz + konjugovani glagol + subjekat."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Wann beginnt der Film? — Kada počinje film?",
              "• Wann arbeitet ihr? — Kada radite?",
              "• Wann kommt der nächste Bus? — Kada dolazi sledeći autobus?",
              "• Um wie viel Uhr öffnet das Museum? — U koliko sati se otvara muzej?",
              "• Um wie viel Uhr endet der Kurs? — U koliko sati se završava kurs?"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Za tačan sat u ovom obrascu koristi se um, ne am."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m07-l07",
        "title": "Wie: način i stanje",
        "description": "Pitanja o načinu radnje ili o osobini.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Wie može pitati kako se nešto radi ili kakvo je nešto. Glagol i ostatak rečenice pokazuju koju informaciju tražimo."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Wie + konjugovani glagol + subjekat + ostatak."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Wie lernst du neue Wörter? — Kako učiš nove reči?",
              "• Wie funktioniert das Gerät? — Kako radi uređaj?",
              "• Wie ist der Kaffee? — Kakva je kafa?",
              "• Wie ist die Wohnung? — Kakav je stan?",
              "• Wie schreibt man das? — Kako se to piše?"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "„Wie ist ...?“ često se prevodi sa „Kakav/Kakva je ...?“, ne doslovno sa „Kako je ...?“."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m07-l08",
        "title": "Wie viel i wie viele",
        "description": "Razlikovanje količine od broja.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Wie viel pita za količinu koja se posmatra kao celina. Wie viele stoji uz imenicu u množini kada pitamo za broj pojedinačnih stvari."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Wie viel + nebrojiva imenica ili samostalno. Wie viele + brojiva imenica u množini."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Wie viel Wasser trinkst du? — Koliko vode piješ?",
              "• Wie viel kostet das? — Koliko to košta?",
              "• Wie viele Bücher hast du? — Koliko knjiga imaš?",
              "• Wie viele Kinder kommen? — Koliko dece dolazi?",
              "• Wie viel Zeit bleibt uns? — Koliko nam vremena ostaje?"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Ceo izraz „Wie viele Bücher“ stoji ispred glagola kao jedna celina."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m07-l09",
        "title": "Warum: pitanje o razlogu",
        "description": "Formiranje pitanja o uzroku ili razlogu.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Warum znači „zašto“. U direktnom pitanju glagol dolazi odmah posle warum, a subjekat obično iza glagola."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Warum + konjugovani glagol + subjekat + ostatak."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Warum lachst du? — Zašto se smeješ?",
              "• Warum bleibt das Fenster offen? — Zašto prozor ostaje otvoren?",
              "• Warum arbeitet Mila heute? — Zašto Mila danas radi?",
              "• Warum kommt der Zug später? — Zašto voz dolazi kasnije?",
              "• Warum wartet ihr draußen? — Zašto čekate napolju?"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Nemoj preneti red reči iz obične izjave posle warum."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m07-l10",
        "title": "Welcher, welche i welches",
        "description": "Pitanja o izboru među poznatim mogućnostima.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Welch- stoji uz imenicu kada pitamo koji predmet ili osobu biramo. Ovde gledamo samo nominativ, kada upitni izraz ima ulogu subjekta."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Muški rod welcher, ženski welche, srednji welches, množina welche."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Welcher Bus fährt zum Bahnhof? — Koji autobus ide do stanice?",
              "• Welche Tür ist offen? — Koja vrata su otvorena?",
              "• Welches Buch fehlt? — Koja knjiga nedostaje?",
              "• Welche Züge fahren heute? — Koji vozovi danas saobraćaju?",
              "• Welcher Stift schreibt gut? — Koja olovka dobro piše?"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Ne koristi welches za sve imenice. Pogledaj rod ili broj imenice."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-A1.1-m08",
    "title": "Određeni i neodređeni članovi",
    "lessons": [
      {
        "id": "grammar-A1.1-m08-l01",
        "title": "Šta član govori o imenici",
        "description": "Prepoznavanje člana i njegove uloge.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Član stoji uz imenicu. Pokazuje gramatički rod i broj, a izbor između određenog i neodređenog člana pomaže da razlikujemo poznatu stvar od neke nove ili neodređene."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "U nominativu: der/ein, die/eine, das/ein. Određeni član u množini je die."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Der Tisch wackelt. — Sto se klima.",
              "• Die Uhr tickt. — Sat otkucava.",
              "• Das Telefon klingelt. — Telefon zvoni.",
              "• Ein Hund bellt draußen. — Napolju laje neki pas.",
              "• Eine Frau wartet. — Jedna žena čeka."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Uči imenicu zajedno sa članom, ne samo njen prevod."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m08-l02",
        "title": "Der: određeni član muškog roda",
        "description": "Upotreba der uz subjekat muškog roda.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Der je određeni član za muški rod u nominativu. U ovim primerima imenica je subjekat, a govornik misli na određenog čoveka ili predmet."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Der + imenica muškog roda kao subjekat."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Der Schrank ist voll. — Ormar je pun.",
              "• Der Teppich ist sauber. — Tepih je čist.",
              "• Der Zug hält. — Voz staje.",
              "• Der Bleistift ist spitz. — Olovka je naoštrena.",
              "• Der Computer startet. — Računar se pokreće."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Der nije član za sve imenice koje u srpskom imaju muški rod."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m08-l03",
        "title": "Die: određeni član ženskog roda",
        "description": "Upotreba die uz imenicu ženskog roda u jednini.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Die u jednini označava ženski rod u nominativu. Isti oblik postoji u množini, pa broj prepoznajemo i po imenici i po glagolu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Die + imenica ženskog roda u jednini + glagol u jednini."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Die Flasche ist leer. — Flaša je prazna.",
              "• Die Suppe ist heiß. — Supa je vruća.",
              "• Die Brücke ist alt. — Most je star.",
              "• Die Schule öffnet bald. — Škola se uskoro otvara.",
              "• Die Katze schläft. — Mačka spava."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Ne zaključuj da je imenica u množini samo zato što vidiš die."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m08-l04",
        "title": "Das: određeni član srednjeg roda",
        "description": "Upotreba das uz imenicu srednjeg roda.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Das je određeni član srednjeg roda u nominativu. Rod nemačke imenice ne mora odgovarati rodu srpskog prevoda."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Das + imenica srednjeg roda kao subjekat."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Das Mädchen lacht. — Devojčica se smeje.",
              "• Das Messer ist scharf. — Nož je oštar.",
              "• Das Bett ist bequem. — Krevet je udoban.",
              "• Das Bild hängt an der Wand. — Slika visi na zidu.",
              "• Das Brot ist frisch. — Hleb je svež."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Das Mädchen ima srednji gramatički rod zbog nastavka -chen."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m08-l05",
        "title": "Ein uz muški rod",
        "description": "Uvođenje neodređenog subjekta muškog roda.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Ein koristimo uz imenicu muškog roda u nominativu kada sagovornik ne mora znati o kom tačno pripadniku grupe govorimo."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Der Mann → ein Mann kada govorimo o nekom čoveku, ne o već određenom čoveku."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Ein Mann winkt. — Neki čovek maše.",
              "• Ein Vogel singt. — Jedna ptica peva.",
              "• Ein Bus hält hier. — Ovde staje jedan autobus.",
              "• Ein Kollege hilft. — Jedan kolega pomaže.",
              "• Ein Brief liegt auf dem Tisch. — Na stolu je jedno pismo."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Ein ne mora u prevodu uvek biti „jedan“."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m08-l06",
        "title": "Eine uz ženski rod",
        "description": "Uvođenje neodređenog subjekta ženskog roda.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Uz imenicu ženskog roda u nominativu koristi se eine. Ovaj oblik ima -e, za razliku od ein uz muški i srednji rod."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Die Tasche → eine Tasche. Imenica ostaje ista, menja se član."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Eine Frage bleibt offen. — Jedno pitanje ostaje otvoreno.",
              "• Eine Tasche liegt hier. — Ovde je jedna torba.",
              "• Eine Lehrerin kommt herein. — Ulazi jedna nastavnica.",
              "• Eine Lampe fehlt. — Nedostaje jedna lampa.",
              "• Eine Tür ist offen. — Jedna vrata su otvorena."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Ne izostavljaj -e u „eine Frage“."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m08-l07",
        "title": "Ein uz srednji rod",
        "description": "Uvođenje neodređenog subjekta srednjeg roda.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "I muški i srednji rod u nominativu koriste ein. Zbog toga sam oblik ein nije dovoljan da prepoznaš rod imenice."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Das Kind → ein Kind. Rod proveri prema određenom članu."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Ein Kind weint. — Jedno dete plače.",
              "• Ein Glas fehlt. — Nedostaje jedna čaša.",
              "• Ein Auto hält vor dem Haus. — Jedan automobil staje ispred kuće.",
              "• Ein Fenster ist offen. — Jedan prozor je otvoren.",
              "• Ein Paket kommt morgen. — Jedan paket stiže sutra."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Ne dodaj -s na ein uz srednji rod u ovoj konstrukciji."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m08-l08",
        "title": "Poznato i novo: ein pa der",
        "description": "Praćenje istog predmeta kroz dve rečenice.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kada prvi put uvodiš neku osobu ili stvar, često koristiš ein ili eine. Kada ponovo govoriš o istoj osobi ili stvari, sagovornik zna na šta misliš i možeš koristiti određeni član."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Novo: ein/eine. Već uvedeno i prepoznatljivo: der/die/das."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Ein Hund bellt. Der Hund ist klein. — Laje neki pas. Taj pas je mali.",
              "• Eine Lampe steht dort. Die Lampe ist neu. — Tamo je jedna lampa. Ta lampa je nova.",
              "• Ein Kind kommt herein. Das Kind trägt eine Mütze. — Ulazi jedno dete. Dete nosi kapu.",
              "• Eine Frau wartet. Die Frau heißt Eva. — Čeka jedna žena. Ta žena se zove Eva.",
              "• Ein Zug hält. Der Zug fährt gleich weiter. — Staje jedan voz. Voz odmah nastavlja dalje."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Određeni član može se koristiti i pri prvom pominjanju ako je iz situacije jasno na šta misliš."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m08-l09",
        "title": "Množina sa die i bez člana",
        "description": "Razlikovanje određene i neodređene množine.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Određena množina u nominativu ima die, bez obzira na rod u jednini. Kada govorimo o neodređenom broju stvari, množina može stajati bez člana."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Die Bücher = određene knjige. Bücher = knjige bez određenog člana. Ein nema množinu."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Die Bücher liegen hier. — Knjige su ovde.",
              "• Bücher liegen auf dem Tisch. — Na stolu su knjige.",
              "• Die Vögel singen wieder. — Ptice opet pevaju.",
              "• Kinder spielen im Hof. — Deca se igraju u dvorištu.",
              "• Die Fenster sind sauber. — Prozori su čisti."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Ne koristi eine kao množinski član."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m08-l10",
        "title": "Kada imenica stoji bez člana",
        "description": "Prepoznavanje osnovnih slučajeva bez člana.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Imena ljudi i većina imena gradova obično stoje bez člana. U neutralnom iskazu o zanimanju posle sein često nema člana. Uz nebrojivu materiju takođe može izostati kada ne mislimo na određenu količinu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Ime kao subjekat; sein + naziv zanimanja bez opisa; neodređena materija bez člana."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Eva kommt später. — Eva dolazi kasnije.",
              "• Berlin ist groß. — Berlin je velik.",
              "• Mila ist Ärztin. — Mila je lekarka.",
              "• Paul ist Lehrer. — Paul je nastavnik.",
              "• Milch ist im Kühlschrank. — U frižideru ima mleka."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Ne generalizuj na sve geografske nazive: die Schweiz ima član."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-A1.1-m09",
    "title": "Rod i množina imenica",
    "lessons": [
      {
        "id": "grammar-A1.1-m09-l01",
        "title": "Tri gramatička roda",
        "description": "Razlikovanje gramatičkog roda od roda u prevodu.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Nemačke imenice imaju muški, ženski ili srednji rod. Gramatički rod je svojstvo reči i ne mora odgovarati rodu prevoda na srpski."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Muški: der. Ženski: die. Srednji: das. Imenice se pišu velikim početnim slovom."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• der Löffel — kašika",
              "• die Gabel — viljuška",
              "• das Messer — nož",
              "• der Mond — mesec",
              "• die Sonne — sunce"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Uz novu imenicu zabeleži član i množinu."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m09-l02",
        "title": "Završeci -ung, -heit i -keit",
        "description": "Prepoznavanje čestih pokazatelja ženskog roda.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kada je -ung, -heit ili -keit pravi tvorbeni nastavak imenice, imenica je ženskog roda. To je korisnije od nagađanja prema prevodu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Die + imenica sa nastavkom -ung, -heit ili -keit."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• die Wohnung — stan",
              "• die Zeitung — novine",
              "• die Freiheit — sloboda",
              "• die Krankheit — bolest",
              "• die Möglichkeit — mogućnost"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Nije dovoljno da se reč završava istim slovima: der Sprung nema nastavak -ung u ovom smislu."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m09-l03",
        "title": "Umanjenice na -chen i -lein",
        "description": "Prepoznavanje srednjeg roda kod umanjenica.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Nastavci -chen i -lein mogu označiti umanjenicu. Takve imenice imaju srednji rod čak i kada označavaju osobu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Das + imenica sa nastavkom -chen ili -lein. Osnovni samoglasnik često dobija umlaut."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• das Mädchen — devojčica",
              "• das Häuschen — kućica",
              "• das Hündchen — psić",
              "• das Büchlein — knjižica",
              "• das Blümchen — cvetić"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Das Mädchen je srednjeg gramatičkog roda, iako znači „devojčica“."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m09-l04",
        "title": "Množina na -e",
        "description": "Prepoznavanje množine sa nastavkom -e.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Mnoge imenice u množini dobijaju -e. Kod nekih se menja i samoglasnik osnove. Ne možeš uvek pogoditi da li se ta promena javlja."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Jednina → osnova + -e, ponekad uz umlaut. Određeni član množine je die."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• die Tage — dani",
              "• die Tische — stolovi",
              "• die Hunde — psi",
              "• die Stühle — stolice",
              "• die Züge — vozovi"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Uči parove, na primer der Stuhl i die Stühle."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m09-l05",
        "title": "Množina na -n i -en",
        "description": "Razlikovanje nastavaka -n i -en.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Mnoge imenice ženskog roda imaju množinu na -n ili -en. Ako se jednina završava na nenaglašeno -e, često se dodaje samo -n."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Die Lampe → die Lampen. Die Uhr → die Uhren. Neke imenice drugih rodova takođe imaju -en."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• die Lampen — lampe",
              "• die Türen — vrata",
              "• die Uhren — satovi",
              "• die Flaschen — flaše",
              "• die Blumen — cveće"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Ne dodaj -en na već postojeće završno -e u „Lampen“."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m09-l06",
        "title": "Množina na -er",
        "description": "Prepoznavanje oblika sa -er i promenom osnove.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Neke imenice, naročito srednjeg roda, imaju množinu na -er. Kod pojedinih se uz nastavak javlja i umlaut."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Das Kind → die Kinder, ali das Buch → die Bücher. Umlaut se uči uz konkretan oblik."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• die Kinder — deca",
              "• die Bücher — knjige",
              "• die Häuser — kuće",
              "• die Bilder — slike",
              "• die Wörter — reči"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Ne dodaj -er svakoj imenici srednjeg roda."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m09-l07",
        "title": "Množina na -s",
        "description": "Prepoznavanje množine kod čestih pozajmljenica i skraćenica.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Neke pozajmljenice, skraćenice i imenice na samoglasnik grade množinu na -s. To nije opšti nastavak za sve nemačke imenice."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Auto → Autos, Hotel → Hotels. U množini se piše -s bez apostrofa."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• die Autos — automobili",
              "• die Hotels — hoteli",
              "• die Fotos — fotografije",
              "• die Teams — timovi",
              "• die Taxis — taksiji"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Ne koristi -s automatski za reč čiju množinu još ne znaš."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m09-l08",
        "title": "Množina bez novog nastavka",
        "description": "Prepoznavanje broja kada imenica ne menja završetak.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Neke imenice u množini ne dobijaju novi nastavak. Broj tada vidiš po članu, broju ispred imenice ili obliku glagola. Kod nekih se ipak menja samoglasnik."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Der Lehrer → die Lehrer. Der Apfel → die Äpfel. U drugom paru promena je u osnovi, ne u nastavku."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• die Lehrer — nastavnici",
              "• die Fenster — prozori",
              "• die Zimmer — sobe",
              "• die Äpfel — jabuke",
              "• die Brüder — braća"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Kada oblik izgleda isto, pogledaj glagol: ist ili sind."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m09-l09",
        "title": "Imenice koje se obično ne broje",
        "description": "Razlikovanje materije od pojedinačnih predmeta.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Materije kao Wasser i Reis u osnovnom značenju ne brojimo direktno. Količinu izražavamo jedinicom ili posudom. U drugim značenjima neke takve imenice ipak mogu imati množinu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Broj + mera ili posuda + imenica: zwei Liter Wasser. Broj se odnosi na meru."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• zwei Liter Wasser — dva litra vode",
              "• ein Kilo Reis — kilogram pirinča",
              "• drei Gläser Milch — tri čaše mleka",
              "• eine Tasse Tee — šolja čaja",
              "• zwei Stück Zucker — dve kocke šećera"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Ne dodaj množinski nastavak samo zato što ispred mere stoji broj."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m09-l10",
        "title": "Slaganje imenice i glagola u množini",
        "description": "Upotreba množine kao subjekta.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kada je imenica u množini subjekat, glagol se takođe koristi u množini. Član die sam po sebi nije dovoljan jer postoji i u ženskom rodu jednine."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Die Tür ist offen → Die Türen sind offen. Menjaju se imenica i glagol."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Die Türen sind geschlossen. — Vrata su zatvorena.",
              "• Die Autos stehen draußen. — Automobili su napolju.",
              "• Die Stühle wackeln. — Stolice se klimaju.",
              "• Die Gläser sind leer. — Čaše su prazne.",
              "• Die Lehrer kommen gleich. — Nastavnici dolaze odmah."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Uporedi i oblik imenice i oblik glagola, ne samo član."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-A1.1-m10",
    "title": "Prisvojne zamenice i negacija",
    "lessons": [
      {
        "id": "grammar-A1.1-m10-l01",
        "title": "Mein i dein u nominativu",
        "description": "Označavanje pripadnosti govorniku i sagovorniku.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Mein znači „moj“, a dein „tvoj“. Kada stoje ispred imenice, nastavak zavisi od roda i broja te imenice, ne od roda osobe kojoj nešto pripada."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Muški i srednji: mein/dein. Ženski i množina: meine/deine."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Mein Hund schläft. — Moj pas spava.",
              "• Meine Tasche ist neu. — Moja torba je nova.",
              "• Dein Fahrrad steht draußen. — Tvoj bicikl je napolju.",
              "• Deine Bücher liegen hier. — Tvoje knjige su ovde.",
              "• Mein Zimmer ist hell. — Moja soba je svetla."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Ne koristi određeni član ispred mein u ovoj konstrukciji."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m10-l02",
        "title": "Sein i ihr u nominativu",
        "description": "Izbor osnove prema vlasniku i nastavka prema imenici.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Sein- koristimo kada nešto pripada osobi ili stvari označenoj sa er ili es. Ihr- koristimo uz sie, bilo da znači „ona“ ili „oni/one“."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Er/es → sein-. Sie → ihr-. Za ženski rod i množinu dodaj -e."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Paul sucht etwas. Sein Schlüssel fehlt. — Paul nešto traži. Nedostaje mu ključ.",
              "• Mila wartet. Ihr Bus kommt gleich. — Mila čeka. Njen autobus stiže odmah.",
              "• Eva hat Besuch. Ihre Freunde sind da. — Eva ima goste. Njeni prijatelji su tu.",
              "• Das Kind lacht. Sein Spielzeug ist neu. — Dete se smeje. Njegova igračka je nova.",
              "• Die Kinder kommen. Ihre Taschen sind schwer. — Deca dolaze. Njihove torbe su teške."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "„Ihre“ na početku rečenice nije nužno učtivo Vi: značenje određuje kontekst."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m10-l03",
        "title": "Unser i euer",
        "description": "Upotreba prisvojnih oblika za nas i neformalnu grupu.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Unser znači „naš“, a euer „vaš“ kada se neformalno obraćamo grupi. Uz ženski rod ili množinu euer dobija oblik eure."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Unser Hund / unsere Katze. Euer Hund / eure Katze."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Unser Garten ist klein. — Naša bašta je mala.",
              "• Unsere Katze ist draußen. — Naša mačka je napolju.",
              "• Euer Haus ist alt. — Vaša kuća je stara.",
              "• Eure Jacken sind trocken. — Vaše jakne su suve.",
              "• Ist eure Lehrerin da? — Da li je vaša nastavnica tu?"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Uz nastavak -e piše se eure, ne euere u osnovnom obrascu koji ovde učimo."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m10-l04",
        "title": "Učtivo Ihr i neformalno dein",
        "description": "Izbor prisvojnog oblika prema načinu obraćanja.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Učtivo Sie ima prisvojni oblik Ihr-. Piše se velikim slovom i usred rečenice. Dein- pripada neformalnom du."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Sie → Ihr/Ihre. Du → dein/deine. Nastavak zavisi od imenice."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Ist Ihr Platz frei? — Da li je Vaše mesto slobodno?",
              "• Wo ist Ihre Tasche? — Gde je Vaša torba?",
              "• Ist Ihr Handy hier? — Da li je Vaš telefon ovde?",
              "• Wo ist dein Rucksack? — Gde je tvoj ranac?",
              "• Sind Ihre Kinder schon da? — Da li su Vaša deca već tu?"
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Ne mešaj učtivo Ihr sa ihr koje znači „njen“ ili „njihov“."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m10-l05",
        "title": "Prisvojni oblici uz množinu",
        "description": "Upotreba nastavka -e uz množinske imenice u nominativu.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kod množinskog subjekta svi prisvojni oblici u nominativu imaju -e. To važi i ako je imenica u jednini muškog ili srednjeg roda."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Mein Stift → meine Stifte. Unser Kind → unsere Kinder."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Meine Stifte sind blau. — Moje olovke su plave.",
              "• Deine Schuhe sind nass. — Tvoje cipele su mokre.",
              "• Seine Freunde kommen. — Njegovi prijatelji dolaze.",
              "• Unsere Kinder spielen. — Naša deca se igraju.",
              "• Eure Fenster sind offen. — Vaši prozori su otvoreni."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Broj određuje imenica koja sledi, a ne broj vlasnika."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m10-l06",
        "title": "Nicht ispred prideva",
        "description": "Negiranje osobine ili stanja.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kada pridev posle sein govori kakav je subjekat, nicht obično dolazi neposredno ispred tog prideva. Tako negiramo opis, ne imenicu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Subjekat + oblik sein + nicht + pridev."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Das Ticket ist nicht teuer. — Karta nije skupa.",
              "• Die Tasche ist nicht schwer. — Torba nije teška.",
              "• Die Milch ist nicht kalt. — Mleko nije hladno.",
              "• Die Kinder sind nicht müde. — Deca nisu umorna.",
              "• Der Weg ist nicht lang. — Put nije dug."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Za „nije skup“ koristi nicht teuer, ne kein teuer."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m10-l07",
        "title": "Nicht uz mesto i vreme",
        "description": "Negiranje odredbe umesto imenice.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Nicht može da negira mesto ili vreme. U jasnom kontrastu stoji neposredno ispred dela koji ispravljamo, a nastavak sa sondern pokazuje šta je tačno."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Nicht + odredba koja se negira; po potrebi sondern + zamena."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Ich wohne nicht in Bonn. — Ne živim u Bonu.",
              "• Der Schlüssel liegt nicht hier. — Ključ nije ovde.",
              "• Wir fahren nicht heute, sondern morgen. — Ne putujemo danas, nego sutra.",
              "• Sie arbeitet nicht zu Hause. — Ona ne radi kod kuće.",
              "• Paul wartet nicht draußen, sondern drinnen. — Paul ne čeka napolju, nego unutra."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Položaj nicht zavisi od toga šta negiraš; ne postoji jedno mesto za sve rečenice."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m10-l08",
        "title": "Kein i keine u nominativu",
        "description": "Negiranje neodređene imenice kao subjekta.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kein pokazuje da nema nijednog pripadnika pomenute grupe. U nominativu prati obrazac ein u jednini, a ima i oblik za množinu."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Muški i srednji: kein. Ženski i množina: keine."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Kein Bus fährt heute. — Danas ne saobraća nijedan autobus.",
              "• Keine Lampe funktioniert. — Nijedna lampa ne radi.",
              "• Kein Fenster ist offen. — Nijedan prozor nije otvoren.",
              "• Keine Kinder spielen draußen. — Nijedno dete se ne igra napolju.",
              "• Keine Frage bleibt offen. — Nijedno pitanje ne ostaje otvoreno."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "U množini nema ein, ali postoji keine."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m10-l09",
        "title": "Kein naspram nicht uz imenicu",
        "description": "Razlikovanje neodređene imenice od određenog izraza.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kein se često koristi umesto ein ili uz imenicu koja bi u potvrdnoj rečenici stajala bez člana. Ako negiramo identitet određene stvari ili pripadnost, koristimo nicht uz određeni ili prisvojni izraz."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Ein Stift → kein Stift. Mein Stift → nicht mein Stift."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Das ist kein Stift. — To nije olovka.",
              "• Das ist nicht mein Stift. — To nije moja olovka.",
              "• Das ist keine Uhr. — To nije sat.",
              "• Das ist nicht die Uhr aus der Küche. — To nije sat iz kuhinje.",
              "• Das ist nicht unser Hund. — To nije naš pas."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Nemoj staviti kein ispred mein. Ta dva oblika ne stoje zajedno kao članovi iste imenice."
            ]
          }
        ]
      },
      {
        "id": "grammar-A1.1-m10-l10",
        "title": "Doch kao odgovor na odrično pitanje",
        "description": "Potvrđivanje tvrdnje suprotno negaciji u pitanju.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "Kada neko pita sa nicht ili kein, doch koristimo da kažemo da pozitivna tvrdnja ipak važi. Nein potvrđuje negativan sadržaj odgovora."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRAVILO",
              "Odrično pitanje → Doch, + potvrdna rečenica. Nein, + odrična rečenica."
            ]
          },
          {
            "number": 3,
            "lines": [
              "PRIMERI",
              "• Kommst du nicht? Doch, ich komme. — Zar ne dolaziš? Dolazim.",
              "• Ist die Tür nicht offen? Doch, sie ist offen. — Zar vrata nisu otvorena? Jesu, otvorena su.",
              "• Ist das nicht dein Buch? Doch, das ist mein Buch. — Zar to nije tvoja knjiga? Jeste, moja je.",
              "• Ist kein Platz frei? Doch, hier ist ein Platz frei. — Zar nema slobodnog mesta? Ima, ovde je jedno slobodno.",
              "• Arbeitest du heute nicht? Nein, heute arbeite ich nicht. — Zar danas ne radiš? Ne, danas ne radim."
            ]
          },
          {
            "number": 4,
            "lines": [
              "ZAPAMTI",
              "Doch ovde nije isto što i nein: njime pobijaš negaciju."
            ]
          }
        ]
      }
    ]
  }
];
