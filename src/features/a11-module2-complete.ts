import type { Session } from "../core/types";

export const a11Module02: Session[] = [
  {
    "id": "A1.1-M02-L01",
    "title": [
      "Članovi porodice",
      "Familienmitglieder"
    ],
    "type": "lesson",
    "level": "A1.1",
    "intro": [
      "Die Mutter znači majka, der Vater otac, die Schwester sestra, a der Bruder brat. U nemačkom imenice uvek pišemo velikim slovom i učimo ih zajedno sa članom.",
      "Lerne die Ausdrücke und übe sie in kurzen Alltagssituationen."
    ],
    "example": "Das ist meine Mutter.",
    "items": [
      {
        "id": "A1.1-M02-L01:q01",
        "kind": "fill",
        "prompt": "Šta znači „die Mutter”?",
        "accept": [
          "majka"
        ],
        "explain": [
          "Tačan odgovor: majka",
          "Richtig: majka"
        ],
        "options": [
          "majka",
          "otac",
          "sestra"
        ]
      },
      {
        "id": "A1.1-M02-L01:q02",
        "kind": "fill",
        "prompt": "Šta znači „der Vater”?",
        "accept": [
          "otac"
        ],
        "explain": [
          "Tačan odgovor: otac",
          "Richtig: otac"
        ],
        "options": [
          "otac",
          "majka",
          "sestra"
        ]
      },
      {
        "id": "A1.1-M02-L01:q03",
        "kind": "fill",
        "prompt": "Šta znači „die Schwester”?",
        "accept": [
          "sestra"
        ],
        "explain": [
          "Tačan odgovor: sestra",
          "Richtig: sestra"
        ],
        "options": [
          "sestra",
          "majka",
          "otac"
        ]
      },
      {
        "id": "A1.1-M02-L01:q04",
        "kind": "fill",
        "prompt": "Šta znači „der Bruder”?",
        "accept": [
          "brat"
        ],
        "explain": [
          "Tačan odgovor: brat",
          "Richtig: brat"
        ],
        "options": [
          "brat",
          "majka",
          "otac"
        ]
      },
      {
        "id": "A1.1-M02-L01:q05",
        "kind": "listen",
        "prompt": "Poslušaj izraz i izaberi ono što čuješ.",
        "accept": [
          "die Mutter"
        ],
        "explain": [
          "Tačan odgovor: die Mutter",
          "Richtig: die Mutter"
        ],
        "options": [
          "die Mutter",
          "der Vater",
          "die Schwester"
        ],
        "audio": "a11-m02-l01-audio-01"
      },
      {
        "id": "A1.1-M02-L01:q06",
        "kind": "listen",
        "prompt": "Poslušaj izraz i izaberi ono što čuješ.",
        "accept": [
          "der Vater"
        ],
        "explain": [
          "Tačan odgovor: der Vater",
          "Richtig: der Vater"
        ],
        "options": [
          "der Vater",
          "die Schwester",
          "der Bruder"
        ],
        "audio": "a11-m02-l01-audio-02"
      },
      {
        "id": "A1.1-M02-L01:q07",
        "kind": "order",
        "prompt": "Složi nemački izraz za „majka”.",
        "accept": [
          "die Mutter"
        ],
        "explain": [
          "Tačan odgovor: die Mutter",
          "Richtig: die Mutter"
        ],
        "tokens": [
          "Mutter",
          "die"
        ]
      },
      {
        "id": "A1.1-M02-L01:q08",
        "kind": "order",
        "prompt": "Složi nemački izraz za „otac”.",
        "accept": [
          "der Vater"
        ],
        "explain": [
          "Tačan odgovor: der Vater",
          "Richtig: der Vater"
        ],
        "tokens": [
          "Vater",
          "der"
        ]
      },
      {
        "id": "A1.1-M02-L01:q09",
        "kind": "fill",
        "prompt": "Kako na nemačkom kažeš „baka“?",
        "accept": [
          "die Großmutter"
        ],
        "explain": [
          "Pravilno: die Großmutter To znači „baka“.",
          "Richtig: die Großmutter"
        ],
        "options": [
          "die Großmutter",
          "der Bruder",
          "die Mutter"
        ]
      },
      {
        "id": "A1.1-M02-L01:q10",
        "kind": "fill",
        "prompt": "Kako na nemačkom kažeš „deda“?",
        "accept": [
          "der Großvater"
        ],
        "explain": [
          "Pravilno: der Großvater To znači „deda“.",
          "Richtig: der Großvater"
        ],
        "options": [
          "der Großvater",
          "die Mutter",
          "der Vater"
        ]
      }
    ]
  },
  {
    "id": "A1.1-M02-L02",
    "title": [
      "Opis porodice",
      "Meine Familie beschreiben"
    ],
    "type": "lesson",
    "level": "A1.1",
    "intro": [
      "Za jednostavan opis porodice koristimo Ich habe ... (Imam ...) i Das ist ... (Ovo je ...). Kod jednine obratimo pažnju na član: einen Bruder, eine Schwester.",
      "Lerne die Ausdrücke und übe sie in kurzen Alltagssituationen."
    ],
    "example": "Ich habe eine Schwester.",
    "items": [
      {
        "id": "A1.1-M02-L02:q01",
        "kind": "fill",
        "prompt": "Šta znači „Ich habe eine Schwester.”?",
        "accept": [
          "Imam sestru."
        ],
        "explain": [
          "Tačan odgovor: Imam sestru.",
          "Richtig: Imam sestru."
        ],
        "options": [
          "Imam sestru.",
          "Imam brata.",
          "Ovo je moja porodica."
        ]
      },
      {
        "id": "A1.1-M02-L02:q02",
        "kind": "fill",
        "prompt": "Šta znači „Ich habe einen Bruder.”?",
        "accept": [
          "Imam brata."
        ],
        "explain": [
          "Tačan odgovor: Imam brata.",
          "Richtig: Imam brata."
        ],
        "options": [
          "Imam brata.",
          "Imam sestru.",
          "Ovo je moja porodica."
        ]
      },
      {
        "id": "A1.1-M02-L02:q03",
        "kind": "fill",
        "prompt": "Šta znači „Das ist meine Familie.”?",
        "accept": [
          "Ovo je moja porodica."
        ],
        "explain": [
          "Tačan odgovor: Ovo je moja porodica.",
          "Richtig: Ovo je moja porodica."
        ],
        "options": [
          "Ovo je moja porodica.",
          "Imam sestru.",
          "Imam brata."
        ]
      },
      {
        "id": "A1.1-M02-L02:q04",
        "kind": "fill",
        "prompt": "Šta znači „Wir wohnen zusammen.”?",
        "accept": [
          "Živimo zajedno."
        ],
        "explain": [
          "Tačan odgovor: Živimo zajedno.",
          "Richtig: Živimo zajedno."
        ],
        "options": [
          "Živimo zajedno.",
          "Imam sestru.",
          "Imam brata."
        ]
      },
      {
        "id": "A1.1-M02-L02:q05",
        "kind": "listen",
        "prompt": "Poslušaj izraz i izaberi ono što čuješ.",
        "accept": [
          "Ich habe eine Schwester."
        ],
        "explain": [
          "Tačan odgovor: Ich habe eine Schwester.",
          "Richtig: Ich habe eine Schwester."
        ],
        "options": [
          "Ich habe eine Schwester.",
          "Ich habe einen Bruder.",
          "Das ist meine Familie."
        ],
        "audio": "a11-m02-l02-audio-01"
      },
      {
        "id": "A1.1-M02-L02:q06",
        "kind": "listen",
        "prompt": "Poslušaj izraz i izaberi ono što čuješ.",
        "accept": [
          "Ich habe einen Bruder."
        ],
        "explain": [
          "Tačan odgovor: Ich habe einen Bruder.",
          "Richtig: Ich habe einen Bruder."
        ],
        "options": [
          "Ich habe einen Bruder.",
          "Das ist meine Familie.",
          "Wir wohnen zusammen."
        ],
        "audio": "a11-m02-l02-audio-02"
      },
      {
        "id": "A1.1-M02-L02:q07",
        "kind": "order",
        "prompt": "Složi nemački izraz za „Imam sestru.”.",
        "accept": [
          "Ich habe eine Schwester."
        ],
        "explain": [
          "Tačan odgovor: Ich habe eine Schwester.",
          "Richtig: Ich habe eine Schwester."
        ],
        "tokens": [
          "Schwester.",
          "eine",
          "habe",
          "Ich"
        ]
      },
      {
        "id": "A1.1-M02-L02:q08",
        "kind": "order",
        "prompt": "Složi nemački izraz za „Imam brata.”.",
        "accept": [
          "Ich habe einen Bruder."
        ],
        "explain": [
          "Tačan odgovor: Ich habe einen Bruder.",
          "Richtig: Ich habe einen Bruder."
        ],
        "tokens": [
          "Bruder.",
          "einen",
          "habe",
          "Ich"
        ]
      },
      {
        "id": "A1.1-M02-L02:q09",
        "kind": "fill",
        "prompt": "Kako na nemačkom kažeš „Moja porodica je velika.“?",
        "accept": [
          "Meine Familie ist groß."
        ],
        "explain": [
          "Pravilno: Meine Familie ist groß. To znači „Moja porodica je velika.“.",
          "Richtig: Meine Familie ist groß."
        ],
        "options": [
          "Meine Familie ist groß.",
          "Wir wohnen zusammen.",
          "Ich habe eine Schwester."
        ]
      },
      {
        "id": "A1.1-M02-L02:q10",
        "kind": "fill",
        "prompt": "Kako na nemačkom kažeš „Imam dvoje braće i sestara.“?",
        "accept": [
          "Ich habe zwei Geschwister."
        ],
        "explain": [
          "Pravilno: Ich habe zwei Geschwister. To znači „Imam dvoje braće i sestara.“.",
          "Richtig: Ich habe zwei Geschwister."
        ],
        "options": [
          "Ich habe zwei Geschwister.",
          "Ich habe eine Schwester.",
          "Ich habe einen Bruder."
        ]
      }
    ]
  },
  {
    "id": "A1.1-M02-L03",
    "title": [
      "Bračni status",
      "Familienstand"
    ],
    "type": "lesson",
    "level": "A1.1",
    "intro": [
      "Ich bin ledig znači nisam u braku. Ich bin verheiratet znači u braku sam. Ich bin geschieden znači razveden/a sam. To su izrazi za lični status, ne za opis nečijeg karaktera.",
      "Lerne die Ausdrücke und übe sie in kurzen Alltagssituationen."
    ],
    "example": "Ich bin ledig.",
    "items": [
      {
        "id": "A1.1-M02-L03:q01",
        "kind": "fill",
        "prompt": "Šta znači „Ich bin ledig.”?",
        "accept": [
          "Nisam u braku."
        ],
        "explain": [
          "Tačan odgovor: Nisam u braku.",
          "Richtig: Nisam u braku."
        ],
        "options": [
          "Nisam u braku.",
          "U braku sam.",
          "Razveden/a sam."
        ]
      },
      {
        "id": "A1.1-M02-L03:q02",
        "kind": "fill",
        "prompt": "Šta znači „Ich bin verheiratet.”?",
        "accept": [
          "U braku sam."
        ],
        "explain": [
          "Tačan odgovor: U braku sam.",
          "Richtig: U braku sam."
        ],
        "options": [
          "U braku sam.",
          "Nisam u braku.",
          "Razveden/a sam."
        ]
      },
      {
        "id": "A1.1-M02-L03:q03",
        "kind": "fill",
        "prompt": "Šta znači „Ich bin geschieden.”?",
        "accept": [
          "Razveden/a sam."
        ],
        "explain": [
          "Tačan odgovor: Razveden/a sam.",
          "Richtig: Razveden/a sam."
        ],
        "options": [
          "Razveden/a sam.",
          "Nisam u braku.",
          "U braku sam."
        ]
      },
      {
        "id": "A1.1-M02-L03:q04",
        "kind": "fill",
        "prompt": "Šta znači „Ich bin nicht verheiratet.”?",
        "accept": [
          "Nisam u braku."
        ],
        "explain": [
          "Tačan odgovor: Nisam u braku.",
          "Richtig: Nisam u braku."
        ],
        "options": [
          "Nisam u braku.",
          "U braku sam.",
          "Razveden/a sam."
        ]
      },
      {
        "id": "A1.1-M02-L03:q05",
        "kind": "listen",
        "prompt": "Poslušaj izraz i izaberi ono što čuješ.",
        "accept": [
          "Ich bin ledig."
        ],
        "explain": [
          "Tačan odgovor: Ich bin ledig.",
          "Richtig: Ich bin ledig."
        ],
        "options": [
          "Ich bin ledig.",
          "Ich bin verheiratet.",
          "Ich bin geschieden."
        ],
        "audio": "a11-m02-l03-audio-01"
      },
      {
        "id": "A1.1-M02-L03:q06",
        "kind": "listen",
        "prompt": "Poslušaj izraz i izaberi ono što čuješ.",
        "accept": [
          "Ich bin verheiratet."
        ],
        "explain": [
          "Tačan odgovor: Ich bin verheiratet.",
          "Richtig: Ich bin verheiratet."
        ],
        "options": [
          "Ich bin verheiratet.",
          "Ich bin geschieden.",
          "Ich bin nicht verheiratet."
        ],
        "audio": "a11-m02-l03-audio-02"
      },
      {
        "id": "A1.1-M02-L03:q07",
        "kind": "order",
        "prompt": "Složi nemački izraz za „Nisam u braku.”.",
        "accept": [
          "Ich bin ledig."
        ],
        "explain": [
          "Tačan odgovor: Ich bin ledig.",
          "Richtig: Ich bin ledig."
        ],
        "tokens": [
          "ledig.",
          "bin",
          "Ich"
        ]
      },
      {
        "id": "A1.1-M02-L03:q08",
        "kind": "order",
        "prompt": "Složi nemački izraz za „U braku sam.”.",
        "accept": [
          "Ich bin verheiratet."
        ],
        "explain": [
          "Tačan odgovor: Ich bin verheiratet.",
          "Richtig: Ich bin verheiratet."
        ],
        "tokens": [
          "verheiratet.",
          "bin",
          "Ich"
        ]
      },
      {
        "id": "A1.1-M02-L03:q09",
        "kind": "fill",
        "prompt": "Kako na nemačkom kažeš „Nisam u braku.“?",
        "accept": [
          "Ich bin ledig."
        ],
        "explain": [
          "Pravilno: Ich bin ledig. To znači „Nisam u braku.“.",
          "Richtig: Ich bin ledig."
        ],
        "options": [
          "Ich bin ledig.",
          "Ich bin nicht verheiratet.",
          "Nisam u braku."
        ]
      },
      {
        "id": "A1.1-M02-L03:q10",
        "kind": "fill",
        "prompt": "Kako na nemačkom kažeš „U braku sam.“?",
        "accept": [
          "Ich bin verheiratet."
        ],
        "explain": [
          "Pravilno: Ich bin verheiratet. To znači „U braku sam.“.",
          "Richtig: Ich bin verheiratet."
        ],
        "options": [
          "Ich bin verheiratet.",
          "Ich bin ledig.",
          "Nisam u braku."
        ]
      }
    ]
  },
  {
    "id": "A1.1-M02-L04",
    "title": [
      "Prijatelji i poznanici",
      "Freunde und Bekannte"
    ],
    "type": "lesson",
    "level": "A1.1",
    "intro": [
      "Mein Freund može značiti moj prijatelj, a u kontekstu i moj partner. Meine Freundin može značiti prijateljica ili partnerka. Za neutralno predstavljanje korisno je Das ist ...",
      "Lerne die Ausdrücke und übe sie in kurzen Alltagssituationen."
    ],
    "example": "Wir sind Freunde.",
    "items": [
      {
        "id": "A1.1-M02-L04:q01",
        "kind": "fill",
        "prompt": "Šta znači „Das ist mein Freund.”?",
        "accept": [
          "Ovo je moj prijatelj."
        ],
        "explain": [
          "Tačan odgovor: Ovo je moj prijatelj.",
          "Richtig: Ovo je moj prijatelj."
        ],
        "options": [
          "Ovo je moj prijatelj.",
          "Ovo je moja prijateljica.",
          "Mi smo prijatelji."
        ]
      },
      {
        "id": "A1.1-M02-L04:q02",
        "kind": "fill",
        "prompt": "Šta znači „Das ist meine Freundin.”?",
        "accept": [
          "Ovo je moja prijateljica."
        ],
        "explain": [
          "Tačan odgovor: Ovo je moja prijateljica.",
          "Richtig: Ovo je moja prijateljica."
        ],
        "options": [
          "Ovo je moja prijateljica.",
          "Ovo je moj prijatelj.",
          "Mi smo prijatelji."
        ]
      },
      {
        "id": "A1.1-M02-L04:q03",
        "kind": "fill",
        "prompt": "Šta znači „Wir sind Freunde.”?",
        "accept": [
          "Mi smo prijatelji."
        ],
        "explain": [
          "Tačan odgovor: Mi smo prijatelji.",
          "Richtig: Mi smo prijatelji."
        ],
        "options": [
          "Mi smo prijatelji.",
          "Ovo je moj prijatelj.",
          "Ovo je moja prijateljica."
        ]
      },
      {
        "id": "A1.1-M02-L04:q04",
        "kind": "fill",
        "prompt": "Šta znači „Wir kennen uns.”?",
        "accept": [
          "Poznajemo se."
        ],
        "explain": [
          "Tačan odgovor: Poznajemo se.",
          "Richtig: Poznajemo se."
        ],
        "options": [
          "Poznajemo se.",
          "Ovo je moj prijatelj.",
          "Ovo je moja prijateljica."
        ]
      },
      {
        "id": "A1.1-M02-L04:q05",
        "kind": "listen",
        "prompt": "Poslušaj izraz i izaberi ono što čuješ.",
        "accept": [
          "Das ist mein Freund."
        ],
        "explain": [
          "Tačan odgovor: Das ist mein Freund.",
          "Richtig: Das ist mein Freund."
        ],
        "options": [
          "Das ist mein Freund.",
          "Das ist meine Freundin.",
          "Wir sind Freunde."
        ],
        "audio": "a11-m02-l04-audio-01"
      },
      {
        "id": "A1.1-M02-L04:q06",
        "kind": "listen",
        "prompt": "Poslušaj izraz i izaberi ono što čuješ.",
        "accept": [
          "Das ist meine Freundin."
        ],
        "explain": [
          "Tačan odgovor: Das ist meine Freundin.",
          "Richtig: Das ist meine Freundin."
        ],
        "options": [
          "Das ist meine Freundin.",
          "Wir sind Freunde.",
          "Wir kennen uns."
        ],
        "audio": "a11-m02-l04-audio-02"
      },
      {
        "id": "A1.1-M02-L04:q07",
        "kind": "order",
        "prompt": "Složi nemački izraz za „Ovo je moj prijatelj.”.",
        "accept": [
          "Das ist mein Freund."
        ],
        "explain": [
          "Tačan odgovor: Das ist mein Freund.",
          "Richtig: Das ist mein Freund."
        ],
        "tokens": [
          "Freund.",
          "mein",
          "ist",
          "Das"
        ]
      },
      {
        "id": "A1.1-M02-L04:q08",
        "kind": "order",
        "prompt": "Složi nemački izraz za „Ovo je moja prijateljica.”.",
        "accept": [
          "Das ist meine Freundin."
        ],
        "explain": [
          "Tačan odgovor: Das ist meine Freundin.",
          "Richtig: Das ist meine Freundin."
        ],
        "tokens": [
          "Freundin.",
          "meine",
          "ist",
          "Das"
        ]
      },
      {
        "id": "A1.1-M02-L04:q09",
        "kind": "fill",
        "prompt": "Kako na nemačkom kažeš „Ovo je moj prijatelj.“?",
        "accept": [
          "Das ist mein Freund."
        ],
        "explain": [
          "Pravilno: Das ist mein Freund. To znači „Ovo je moj prijatelj.“.",
          "Richtig: Das ist mein Freund."
        ],
        "options": [
          "Das ist mein Freund.",
          "Wir kennen uns.",
          "Ovo je moj prijatelj."
        ]
      },
      {
        "id": "A1.1-M02-L04:q10",
        "kind": "fill",
        "prompt": "Kako na nemačkom kažeš „Ovo je moja prijateljica.“?",
        "accept": [
          "Das ist meine Freundin."
        ],
        "explain": [
          "Pravilno: Das ist meine Freundin. To znači „Ovo je moja prijateljica.“.",
          "Richtig: Das ist meine Freundin."
        ],
        "options": [
          "Das ist meine Freundin.",
          "Das ist mein Freund.",
          "Ovo je moj prijatelj."
        ]
      }
    ]
  },
  {
    "id": "A1.1-M02-L05",
    "title": [
      "Lični opisi",
      "Personen beschreiben"
    ],
    "type": "lesson",
    "level": "A1.1",
    "intro": [
      "Za jednostavan opis koristimo sein + pridev: Er ist groß. Sie ist freundlich. Pridev posle sein nema nastavak za rod. Ne treba mešati groß (visok/velik) i alt (star).",
      "Lerne die Ausdrücke und übe sie in kurzen Alltagssituationen."
    ],
    "example": "Sie ist freundlich.",
    "items": [
      {
        "id": "A1.1-M02-L05:q01",
        "kind": "fill",
        "prompt": "Šta znači „Er ist groß.”?",
        "accept": [
          "On je visok."
        ],
        "explain": [
          "Tačan odgovor: On je visok.",
          "Richtig: On je visok."
        ],
        "options": [
          "On je visok.",
          "Ona je ljubazna.",
          "On je mlad."
        ]
      },
      {
        "id": "A1.1-M02-L05:q02",
        "kind": "fill",
        "prompt": "Šta znači „Sie ist freundlich.”?",
        "accept": [
          "Ona je ljubazna."
        ],
        "explain": [
          "Tačan odgovor: Ona je ljubazna.",
          "Richtig: Ona je ljubazna."
        ],
        "options": [
          "Ona je ljubazna.",
          "On je visok.",
          "On je mlad."
        ]
      },
      {
        "id": "A1.1-M02-L05:q03",
        "kind": "fill",
        "prompt": "Šta znači „Er ist jung.”?",
        "accept": [
          "On je mlad."
        ],
        "explain": [
          "Tačan odgovor: On je mlad.",
          "Richtig: On je mlad."
        ],
        "options": [
          "On je mlad.",
          "On je visok.",
          "Ona je ljubazna."
        ]
      },
      {
        "id": "A1.1-M02-L05:q04",
        "kind": "fill",
        "prompt": "Šta znači „Sie ist klein.”?",
        "accept": [
          "Ona je niska."
        ],
        "explain": [
          "Tačan odgovor: Ona je niska.",
          "Richtig: Ona je niska."
        ],
        "options": [
          "Ona je niska.",
          "On je visok.",
          "Ona je ljubazna."
        ]
      },
      {
        "id": "A1.1-M02-L05:q05",
        "kind": "listen",
        "prompt": "Poslušaj izraz i izaberi ono što čuješ.",
        "accept": [
          "Er ist groß."
        ],
        "explain": [
          "Tačan odgovor: Er ist groß.",
          "Richtig: Er ist groß."
        ],
        "options": [
          "Er ist groß.",
          "Sie ist freundlich.",
          "Er ist jung."
        ],
        "audio": "a11-m02-l05-audio-01"
      },
      {
        "id": "A1.1-M02-L05:q06",
        "kind": "listen",
        "prompt": "Poslušaj izraz i izaberi ono što čuješ.",
        "accept": [
          "Sie ist freundlich."
        ],
        "explain": [
          "Tačan odgovor: Sie ist freundlich.",
          "Richtig: Sie ist freundlich."
        ],
        "options": [
          "Sie ist freundlich.",
          "Er ist jung.",
          "Sie ist klein."
        ],
        "audio": "a11-m02-l05-audio-02"
      },
      {
        "id": "A1.1-M02-L05:q07",
        "kind": "order",
        "prompt": "Složi nemački izraz za „On je visok.”.",
        "accept": [
          "Er ist groß."
        ],
        "explain": [
          "Tačan odgovor: Er ist groß.",
          "Richtig: Er ist groß."
        ],
        "tokens": [
          "groß.",
          "ist",
          "Er"
        ]
      },
      {
        "id": "A1.1-M02-L05:q08",
        "kind": "order",
        "prompt": "Složi nemački izraz za „Ona je ljubazna.”.",
        "accept": [
          "Sie ist freundlich."
        ],
        "explain": [
          "Tačan odgovor: Sie ist freundlich.",
          "Richtig: Sie ist freundlich."
        ],
        "tokens": [
          "freundlich.",
          "ist",
          "Sie"
        ]
      },
      {
        "id": "A1.1-M02-L05:q09",
        "kind": "fill",
        "prompt": "Kako na nemačkom kažeš „On ima plave oči.“?",
        "accept": [
          "Er hat blaue Augen."
        ],
        "explain": [
          "Pravilno: Er hat blaue Augen. To znači „On ima plave oči.“.",
          "Richtig: Er hat blaue Augen."
        ],
        "options": [
          "Er hat blaue Augen.",
          "Sie ist klein.",
          "Er ist groß."
        ]
      },
      {
        "id": "A1.1-M02-L05:q10",
        "kind": "fill",
        "prompt": "Kako na nemačkom kažeš „Ona ima smeđu kosu.“?",
        "accept": [
          "Sie hat braune Haare."
        ],
        "explain": [
          "Pravilno: Sie hat braune Haare. To znači „Ona ima smeđu kosu.“.",
          "Richtig: Sie hat braune Haare."
        ],
        "options": [
          "Sie hat braune Haare.",
          "Er ist groß.",
          "Sie ist freundlich."
        ]
      }
    ]
  },
  {
    "id": "A1.1-M02-L06",
    "title": [
      "Godine i rođendani",
      "Alter und Geburtstag"
    ],
    "type": "lesson",
    "level": "A1.1",
    "intro": [
      "Za godine se kaže Ich bin ... Jahre alt, a ne Ich habe ... Jahre. Geburtstag znači rođendan. Pitanje Wie alt bist du? koristi se neformalno.",
      "Lerne die Ausdrücke und übe sie in kurzen Alltagssituationen."
    ],
    "example": "Wie alt bist du?",
    "items": [
      {
        "id": "A1.1-M02-L06:q01",
        "kind": "fill",
        "prompt": "Šta znači „Wie alt bist du?”?",
        "accept": [
          "Koliko imaš godina?"
        ],
        "explain": [
          "Tačan odgovor: Koliko imaš godina?",
          "Richtig: Koliko imaš godina?"
        ],
        "options": [
          "Koliko imaš godina?",
          "Imam dvadeset godina.",
          "Kada ti je rođendan?"
        ]
      },
      {
        "id": "A1.1-M02-L06:q02",
        "kind": "fill",
        "prompt": "Šta znači „Ich bin zwanzig Jahre alt.”?",
        "accept": [
          "Imam dvadeset godina."
        ],
        "explain": [
          "Tačan odgovor: Imam dvadeset godina.",
          "Richtig: Imam dvadeset godina."
        ],
        "options": [
          "Imam dvadeset godina.",
          "Koliko imaš godina?",
          "Kada ti je rođendan?"
        ]
      },
      {
        "id": "A1.1-M02-L06:q03",
        "kind": "fill",
        "prompt": "Šta znači „Wann hast du Geburtstag?”?",
        "accept": [
          "Kada ti je rođendan?"
        ],
        "explain": [
          "Tačan odgovor: Kada ti je rođendan?",
          "Richtig: Kada ti je rođendan?"
        ],
        "options": [
          "Kada ti je rođendan?",
          "Koliko imaš godina?",
          "Imam dvadeset godina."
        ]
      },
      {
        "id": "A1.1-M02-L06:q04",
        "kind": "fill",
        "prompt": "Šta znači „Heute habe ich Geburtstag.”?",
        "accept": [
          "Danas mi je rođendan."
        ],
        "explain": [
          "Tačan odgovor: Danas mi je rođendan.",
          "Richtig: Danas mi je rođendan."
        ],
        "options": [
          "Danas mi je rođendan.",
          "Koliko imaš godina?",
          "Imam dvadeset godina."
        ]
      },
      {
        "id": "A1.1-M02-L06:q05",
        "kind": "listen",
        "prompt": "Poslušaj izraz i izaberi ono što čuješ.",
        "accept": [
          "Wie alt bist du?"
        ],
        "explain": [
          "Tačan odgovor: Wie alt bist du?",
          "Richtig: Wie alt bist du?"
        ],
        "options": [
          "Wie alt bist du?",
          "Ich bin zwanzig Jahre alt.",
          "Wann hast du Geburtstag?"
        ],
        "audio": "a11-m02-l06-audio-01"
      },
      {
        "id": "A1.1-M02-L06:q06",
        "kind": "listen",
        "prompt": "Poslušaj izraz i izaberi ono što čuješ.",
        "accept": [
          "Ich bin zwanzig Jahre alt."
        ],
        "explain": [
          "Tačan odgovor: Ich bin zwanzig Jahre alt.",
          "Richtig: Ich bin zwanzig Jahre alt."
        ],
        "options": [
          "Ich bin zwanzig Jahre alt.",
          "Wann hast du Geburtstag?",
          "Heute habe ich Geburtstag."
        ],
        "audio": "a11-m02-l06-audio-02"
      },
      {
        "id": "A1.1-M02-L06:q07",
        "kind": "order",
        "prompt": "Složi nemački izraz za „Koliko imaš godina?”.",
        "accept": [
          "Wie alt bist du?"
        ],
        "explain": [
          "Tačan odgovor: Wie alt bist du?",
          "Richtig: Wie alt bist du?"
        ],
        "tokens": [
          "du?",
          "bist",
          "alt",
          "Wie"
        ]
      },
      {
        "id": "A1.1-M02-L06:q08",
        "kind": "order",
        "prompt": "Složi nemački izraz za „Imam dvadeset godina.”.",
        "accept": [
          "Ich bin zwanzig Jahre alt."
        ],
        "explain": [
          "Tačan odgovor: Ich bin zwanzig Jahre alt.",
          "Richtig: Ich bin zwanzig Jahre alt."
        ],
        "tokens": [
          "alt.",
          "Jahre",
          "zwanzig",
          "bin",
          "Ich"
        ]
      },
      {
        "id": "A1.1-M02-L06:q09",
        "kind": "fill",
        "prompt": "Kako na nemačkom kažeš „Kada ti je rođendan?“?",
        "accept": [
          "Wann hast du Geburtstag?"
        ],
        "explain": [
          "Pravilno: Wann hast du Geburtstag? To znači „Kada ti je rođendan?“.",
          "Richtig: Wann hast du Geburtstag?"
        ],
        "options": [
          "Wann hast du Geburtstag?",
          "Heute habe ich Geburtstag.",
          "Wie alt bist du?"
        ]
      },
      {
        "id": "A1.1-M02-L06:q10",
        "kind": "fill",
        "prompt": "Kako na nemačkom kažeš „Rođendan mi je u maju.“?",
        "accept": [
          "Ich habe im Mai Geburtstag."
        ],
        "explain": [
          "Pravilno: Ich habe im Mai Geburtstag. To znači „Rođendan mi je u maju.“.",
          "Richtig: Ich habe im Mai Geburtstag."
        ],
        "options": [
          "Ich habe im Mai Geburtstag.",
          "Wie alt bist du?",
          "Ich bin zwanzig Jahre alt."
        ]
      }
    ]
  },
  {
    "id": "A1.1-M02-L07",
    "title": [
      "Zamenice za osobe",
      "Personalpronomen"
    ],
    "type": "lesson",
    "level": "A1.1",
    "intro": [
      "Osnovne lične zamenice su ich (ja), du (ti), er (on), sie (ona), wir (mi), ihr (vi, neformalno množina) i sie (oni/one). Formalno Sie piše se velikim slovom.",
      "Lerne die Ausdrücke und übe sie in kurzen Alltagssituationen."
    ],
    "example": "Wir lernen Deutsch.",
    "items": [
      {
        "id": "A1.1-M02-L07:q01",
        "kind": "fill",
        "prompt": "Šta znači „ich”?",
        "accept": [
          "ja"
        ],
        "explain": [
          "Tačan odgovor: ja",
          "Richtig: ja"
        ],
        "options": [
          "ja",
          "ti",
          "mi"
        ]
      },
      {
        "id": "A1.1-M02-L07:q02",
        "kind": "fill",
        "prompt": "Šta znači „du”?",
        "accept": [
          "ti"
        ],
        "explain": [
          "Tačan odgovor: ti",
          "Richtig: ti"
        ],
        "options": [
          "ti",
          "ja",
          "mi"
        ]
      },
      {
        "id": "A1.1-M02-L07:q03",
        "kind": "fill",
        "prompt": "Šta znači „wir”?",
        "accept": [
          "mi"
        ],
        "explain": [
          "Tačan odgovor: mi",
          "Richtig: mi"
        ],
        "options": [
          "mi",
          "ja",
          "ti"
        ]
      },
      {
        "id": "A1.1-M02-L07:q04",
        "kind": "fill",
        "prompt": "Šta znači „ihr”?",
        "accept": [
          "vi (neformalno, množina)"
        ],
        "explain": [
          "Tačan odgovor: vi (neformalno, množina)",
          "Richtig: vi (neformalno, množina)"
        ],
        "options": [
          "vi (neformalno, množina)",
          "ja",
          "ti"
        ]
      },
      {
        "id": "A1.1-M02-L07:q05",
        "kind": "listen",
        "prompt": "Poslušaj izraz i izaberi ono što čuješ.",
        "accept": [
          "ich"
        ],
        "explain": [
          "Tačan odgovor: ich",
          "Richtig: ich"
        ],
        "options": [
          "ich",
          "du",
          "wir"
        ],
        "audio": "a11-m02-l07-audio-01"
      },
      {
        "id": "A1.1-M02-L07:q06",
        "kind": "listen",
        "prompt": "Poslušaj izraz i izaberi ono što čuješ.",
        "accept": [
          "du"
        ],
        "explain": [
          "Tačan odgovor: du",
          "Richtig: du"
        ],
        "options": [
          "du",
          "wir",
          "ihr"
        ],
        "audio": "a11-m02-l07-audio-02"
      },
      {
        "id": "A1.1-M02-L07:q07",
        "kind": "fill",
        "prompt": "Izaberi nemačku reč za „ja”.",
        "accept": [
          "ich"
        ],
        "explain": [
          "Tačan odgovor: ich",
          "Richtig: ich"
        ],
        "options": [
          "ich",
          "du",
          "wir"
        ]
      },
      {
        "id": "A1.1-M02-L07:q08",
        "kind": "fill",
        "prompt": "Izaberi nemačku reč za „ti”.",
        "accept": [
          "du"
        ],
        "explain": [
          "Tačan odgovor: du",
          "Richtig: du"
        ],
        "options": [
          "du",
          "wir",
          "ihr"
        ]
      },
      {
        "id": "A1.1-M02-L07:q09",
        "kind": "fill",
        "prompt": "Kako na nemačkom kažeš „Mi smo prijatelji.“?",
        "accept": [
          "Wir sind Freunde."
        ],
        "explain": [
          "Pravilno: Wir sind Freunde. To znači „Mi smo prijatelji.“.",
          "Richtig: Wir sind Freunde."
        ],
        "options": [
          "Wir sind Freunde.",
          "ihr",
          "ich"
        ]
      },
      {
        "id": "A1.1-M02-L07:q10",
        "kind": "fill",
        "prompt": "Kako na nemačkom kažeš „Vi ste ljubazni.“?",
        "accept": [
          "Ihr seid nett."
        ],
        "explain": [
          "Pravilno: Ihr seid nett. To znači „Vi ste ljubazni.“.",
          "Richtig: Ihr seid nett."
        ],
        "options": [
          "Ihr seid nett.",
          "ich",
          "du"
        ]
      }
    ]
  },
  {
    "id": "A1.1-M02-L08",
    "title": [
      "Prisvojne reči mein i dein",
      "Mein und dein"
    ],
    "type": "lesson",
    "level": "A1.1",
    "intro": [
      "Mein znači moj, dein znači tvoj. Ispred imenice ženskog roda često stoji meine/deine: meine Mutter, deine Schwester. Kod muškog roda u nominativu: mein Vater, dein Bruder.",
      "Lerne die Ausdrücke und übe sie in kurzen Alltagssituationen."
    ],
    "example": "Das ist meine Mutter.",
    "items": [
      {
        "id": "A1.1-M02-L08:q01",
        "kind": "fill",
        "prompt": "Šta znači „mein Vater”?",
        "accept": [
          "moj otac"
        ],
        "explain": [
          "Tačan odgovor: moj otac",
          "Richtig: moj otac"
        ],
        "options": [
          "moj otac",
          "moja majka",
          "tvoj brat"
        ]
      },
      {
        "id": "A1.1-M02-L08:q02",
        "kind": "fill",
        "prompt": "Šta znači „meine Mutter”?",
        "accept": [
          "moja majka"
        ],
        "explain": [
          "Tačan odgovor: moja majka",
          "Richtig: moja majka"
        ],
        "options": [
          "moja majka",
          "moj otac",
          "tvoj brat"
        ]
      },
      {
        "id": "A1.1-M02-L08:q03",
        "kind": "fill",
        "prompt": "Šta znači „dein Bruder”?",
        "accept": [
          "tvoj brat"
        ],
        "explain": [
          "Tačan odgovor: tvoj brat",
          "Richtig: tvoj brat"
        ],
        "options": [
          "tvoj brat",
          "moj otac",
          "moja majka"
        ]
      },
      {
        "id": "A1.1-M02-L08:q04",
        "kind": "fill",
        "prompt": "Šta znači „deine Schwester”?",
        "accept": [
          "tvoja sestra"
        ],
        "explain": [
          "Tačan odgovor: tvoja sestra",
          "Richtig: tvoja sestra"
        ],
        "options": [
          "tvoja sestra",
          "moj otac",
          "moja majka"
        ]
      },
      {
        "id": "A1.1-M02-L08:q05",
        "kind": "listen",
        "prompt": "Poslušaj izraz i izaberi ono što čuješ.",
        "accept": [
          "mein Vater"
        ],
        "explain": [
          "Tačan odgovor: mein Vater",
          "Richtig: mein Vater"
        ],
        "options": [
          "mein Vater",
          "meine Mutter",
          "dein Bruder"
        ],
        "audio": "a11-m02-l08-audio-01"
      },
      {
        "id": "A1.1-M02-L08:q06",
        "kind": "listen",
        "prompt": "Poslušaj izraz i izaberi ono što čuješ.",
        "accept": [
          "meine Mutter"
        ],
        "explain": [
          "Tačan odgovor: meine Mutter",
          "Richtig: meine Mutter"
        ],
        "options": [
          "meine Mutter",
          "dein Bruder",
          "deine Schwester"
        ],
        "audio": "a11-m02-l08-audio-02"
      },
      {
        "id": "A1.1-M02-L08:q07",
        "kind": "order",
        "prompt": "Složi nemački izraz za „moj otac”.",
        "accept": [
          "mein Vater"
        ],
        "explain": [
          "Tačan odgovor: mein Vater",
          "Richtig: mein Vater"
        ],
        "tokens": [
          "Vater",
          "mein"
        ]
      },
      {
        "id": "A1.1-M02-L08:q08",
        "kind": "order",
        "prompt": "Složi nemački izraz za „moja majka”.",
        "accept": [
          "meine Mutter"
        ],
        "explain": [
          "Tačan odgovor: meine Mutter",
          "Richtig: meine Mutter"
        ],
        "tokens": [
          "Mutter",
          "meine"
        ]
      },
      {
        "id": "A1.1-M02-L08:q09",
        "kind": "fill",
        "prompt": "Kako na nemačkom kažeš „Ovo je tvoja knjiga.“?",
        "accept": [
          "Das ist dein Buch."
        ],
        "explain": [
          "Pravilno: Das ist dein Buch. To znači „Ovo je tvoja knjiga.“.",
          "Richtig: Das ist dein Buch."
        ],
        "options": [
          "Das ist dein Buch.",
          "deine Schwester",
          "mein Vater"
        ]
      },
      {
        "id": "A1.1-M02-L08:q10",
        "kind": "fill",
        "prompt": "Kako na nemačkom kažeš „Ovo je moja torba.“?",
        "accept": [
          "Das ist meine Tasche."
        ],
        "explain": [
          "Pravilno: Das ist meine Tasche. To znači „Ovo je moja torba.“.",
          "Richtig: Das ist meine Tasche."
        ],
        "options": [
          "Das ist meine Tasche.",
          "mein Vater",
          "meine Mutter"
        ]
      }
    ]
  },
  {
    "id": "A1.1-M02-L09",
    "title": [
      "Pitanja o porodici",
      "Fragen zur Familie"
    ],
    "type": "lesson",
    "level": "A1.1",
    "intro": [
      "Pitanja često počinju sa Wer? (Ko?), Wie viele? (Koliko?) i Hast du ...? (Imaš li ...?). Odgovaramo kratko, ali celom rečenicom kada je moguće.",
      "Lerne die Ausdrücke und übe sie in kurzen Alltagssituationen."
    ],
    "example": "Hast du Geschwister?",
    "items": [
      {
        "id": "A1.1-M02-L09:q01",
        "kind": "fill",
        "prompt": "Šta znači „Hast du Geschwister?”?",
        "accept": [
          "Imaš li braću ili sestre?"
        ],
        "explain": [
          "Tačan odgovor: Imaš li braću ili sestre?",
          "Richtig: Imaš li braću ili sestre?"
        ],
        "options": [
          "Imaš li braću ili sestre?",
          "Koliko braće i sestara imaš?",
          "Ko je to?"
        ]
      },
      {
        "id": "A1.1-M02-L09:q02",
        "kind": "fill",
        "prompt": "Šta znači „Wie viele Geschwister hast du?”?",
        "accept": [
          "Koliko braće i sestara imaš?"
        ],
        "explain": [
          "Tačan odgovor: Koliko braće i sestara imaš?",
          "Richtig: Koliko braće i sestara imaš?"
        ],
        "options": [
          "Koliko braće i sestara imaš?",
          "Imaš li braću ili sestre?",
          "Ko je to?"
        ]
      },
      {
        "id": "A1.1-M02-L09:q03",
        "kind": "fill",
        "prompt": "Šta znači „Wer ist das?”?",
        "accept": [
          "Ko je to?"
        ],
        "explain": [
          "Tačan odgovor: Ko je to?",
          "Richtig: Ko je to?"
        ],
        "options": [
          "Ko je to?",
          "Imaš li braću ili sestre?",
          "Koliko braće i sestara imaš?"
        ]
      },
      {
        "id": "A1.1-M02-L09:q04",
        "kind": "fill",
        "prompt": "Šta znači „Das ist mein Bruder.”?",
        "accept": [
          "Ovo je moj brat."
        ],
        "explain": [
          "Tačan odgovor: Ovo je moj brat.",
          "Richtig: Ovo je moj brat."
        ],
        "options": [
          "Ovo je moj brat.",
          "Imaš li braću ili sestre?",
          "Koliko braće i sestara imaš?"
        ]
      },
      {
        "id": "A1.1-M02-L09:q05",
        "kind": "listen",
        "prompt": "Poslušaj izraz i izaberi ono što čuješ.",
        "accept": [
          "Hast du Geschwister?"
        ],
        "explain": [
          "Tačan odgovor: Hast du Geschwister?",
          "Richtig: Hast du Geschwister?"
        ],
        "options": [
          "Hast du Geschwister?",
          "Wie viele Geschwister hast du?",
          "Wer ist das?"
        ],
        "audio": "a11-m02-l09-audio-01"
      },
      {
        "id": "A1.1-M02-L09:q06",
        "kind": "listen",
        "prompt": "Poslušaj izraz i izaberi ono što čuješ.",
        "accept": [
          "Wie viele Geschwister hast du?"
        ],
        "explain": [
          "Tačan odgovor: Wie viele Geschwister hast du?",
          "Richtig: Wie viele Geschwister hast du?"
        ],
        "options": [
          "Wie viele Geschwister hast du?",
          "Wer ist das?",
          "Das ist mein Bruder."
        ],
        "audio": "a11-m02-l09-audio-02"
      },
      {
        "id": "A1.1-M02-L09:q07",
        "kind": "order",
        "prompt": "Složi nemački izraz za „Imaš li braću ili sestre?”.",
        "accept": [
          "Hast du Geschwister?"
        ],
        "explain": [
          "Tačan odgovor: Hast du Geschwister?",
          "Richtig: Hast du Geschwister?"
        ],
        "tokens": [
          "Geschwister?",
          "du",
          "Hast"
        ]
      },
      {
        "id": "A1.1-M02-L09:q08",
        "kind": "order",
        "prompt": "Složi nemački izraz za „Koliko braće i sestara imaš?”.",
        "accept": [
          "Wie viele Geschwister hast du?"
        ],
        "explain": [
          "Tačan odgovor: Wie viele Geschwister hast du?",
          "Richtig: Wie viele Geschwister hast du?"
        ],
        "tokens": [
          "du?",
          "hast",
          "Geschwister",
          "viele",
          "Wie"
        ]
      },
      {
        "id": "A1.1-M02-L09:q09",
        "kind": "fill",
        "prompt": "Kako na nemačkom kažeš „Imaš li braću ili sestre?“?",
        "accept": [
          "Hast du Geschwister?"
        ],
        "explain": [
          "Pravilno: Hast du Geschwister? To znači „Imaš li braću ili sestre?“.",
          "Richtig: Hast du Geschwister?"
        ],
        "options": [
          "Hast du Geschwister?",
          "Das ist mein Bruder.",
          "Imaš li braću ili sestre?"
        ]
      },
      {
        "id": "A1.1-M02-L09:q10",
        "kind": "fill",
        "prompt": "Kako na nemačkom kažeš „Koliko godina ima tvoj brat?“?",
        "accept": [
          "Wie alt ist dein Bruder?"
        ],
        "explain": [
          "Pravilno: Wie alt ist dein Bruder? To znači „Koliko godina ima tvoj brat?“.",
          "Richtig: Wie alt ist dein Bruder?"
        ],
        "options": [
          "Wie alt ist dein Bruder?",
          "Hast du Geschwister?",
          "Wie viele Geschwister hast du?"
        ]
      }
    ]
  },
  {
    "id": "A1.1-M02-L10",
    "title": [
      "Predstavljanje člana porodice",
      "Ein Familienmitglied vorstellen"
    ],
    "type": "lesson",
    "level": "A1.1",
    "intro": [
      "Pri predstavljanju člana porodice povezujemo ime, odnos i jednostavan opis: Das ist meine Schwester. Sie heißt Lea. Sie ist zwanzig Jahre alt. Redosled je prirodan i razumljiv na nivou A1.",
      "Lerne die Ausdrücke und übe sie in kurzen Alltagssituationen."
    ],
    "example": "Das ist meine Schwester.",
    "items": [
      {
        "id": "A1.1-M02-L10:q01",
        "kind": "fill",
        "prompt": "Šta znači „Das ist meine Schwester.”?",
        "accept": [
          "Ovo je moja sestra."
        ],
        "explain": [
          "Tačan odgovor: Ovo je moja sestra.",
          "Richtig: Ovo je moja sestra."
        ],
        "options": [
          "Ovo je moja sestra.",
          "Zove se Lea.",
          "Ima dvadeset godina."
        ]
      },
      {
        "id": "A1.1-M02-L10:q02",
        "kind": "fill",
        "prompt": "Šta znači „Sie heißt Lea.”?",
        "accept": [
          "Zove se Lea."
        ],
        "explain": [
          "Tačan odgovor: Zove se Lea.",
          "Richtig: Zove se Lea."
        ],
        "options": [
          "Zove se Lea.",
          "Ovo je moja sestra.",
          "Ima dvadeset godina."
        ]
      },
      {
        "id": "A1.1-M02-L10:q03",
        "kind": "fill",
        "prompt": "Šta znači „Sie ist zwanzig Jahre alt.”?",
        "accept": [
          "Ima dvadeset godina."
        ],
        "explain": [
          "Tačan odgovor: Ima dvadeset godina.",
          "Richtig: Ima dvadeset godina."
        ],
        "options": [
          "Ima dvadeset godina.",
          "Ovo je moja sestra.",
          "Zove se Lea."
        ]
      },
      {
        "id": "A1.1-M02-L10:q04",
        "kind": "fill",
        "prompt": "Šta znači „Wir wohnen in Berlin.”?",
        "accept": [
          "Živimo u Berlinu."
        ],
        "explain": [
          "Tačan odgovor: Živimo u Berlinu.",
          "Richtig: Živimo u Berlinu."
        ],
        "options": [
          "Živimo u Berlinu.",
          "Ovo je moja sestra.",
          "Zove se Lea."
        ]
      },
      {
        "id": "A1.1-M02-L10:q05",
        "kind": "listen",
        "prompt": "Poslušaj izraz i izaberi ono što čuješ.",
        "accept": [
          "Das ist meine Schwester."
        ],
        "explain": [
          "Tačan odgovor: Das ist meine Schwester.",
          "Richtig: Das ist meine Schwester."
        ],
        "options": [
          "Das ist meine Schwester.",
          "Sie heißt Lea.",
          "Sie ist zwanzig Jahre alt."
        ],
        "audio": "a11-m02-l10-audio-01"
      },
      {
        "id": "A1.1-M02-L10:q06",
        "kind": "listen",
        "prompt": "Poslušaj izraz i izaberi ono što čuješ.",
        "accept": [
          "Sie heißt Lea."
        ],
        "explain": [
          "Tačan odgovor: Sie heißt Lea.",
          "Richtig: Sie heißt Lea."
        ],
        "options": [
          "Sie heißt Lea.",
          "Sie ist zwanzig Jahre alt.",
          "Wir wohnen in Berlin."
        ],
        "audio": "a11-m02-l10-audio-02"
      },
      {
        "id": "A1.1-M02-L10:q07",
        "kind": "order",
        "prompt": "Složi nemački izraz za „Ovo je moja sestra.”.",
        "accept": [
          "Das ist meine Schwester."
        ],
        "explain": [
          "Tačan odgovor: Das ist meine Schwester.",
          "Richtig: Das ist meine Schwester."
        ],
        "tokens": [
          "Schwester.",
          "meine",
          "ist",
          "Das"
        ]
      },
      {
        "id": "A1.1-M02-L10:q08",
        "kind": "order",
        "prompt": "Složi nemački izraz za „Zove se Lea.”.",
        "accept": [
          "Sie heißt Lea."
        ],
        "explain": [
          "Tačan odgovor: Sie heißt Lea.",
          "Richtig: Sie heißt Lea."
        ],
        "tokens": [
          "Lea.",
          "heißt",
          "Sie"
        ]
      },
      {
        "id": "A1.1-M02-L10:q09",
        "kind": "fill",
        "prompt": "Kako na nemačkom kažeš „Moja sestra živi u Bonu.“?",
        "accept": [
          "Meine Schwester wohnt in Bonn."
        ],
        "explain": [
          "Pravilno: Meine Schwester wohnt in Bonn. To znači „Moja sestra živi u Bonu.“.",
          "Richtig: Meine Schwester wohnt in Bonn."
        ],
        "options": [
          "Meine Schwester wohnt in Bonn.",
          "Wir wohnen in Berlin.",
          "Das ist meine Schwester."
        ]
      },
      {
        "id": "A1.1-M02-L10:q10",
        "kind": "fill",
        "prompt": "Kako na nemačkom kažeš „Moj otac radi u kancelariji.“?",
        "accept": [
          "Mein Vater arbeitet im Büro."
        ],
        "explain": [
          "Pravilno: Mein Vater arbeitet im Büro. To znači „Moj otac radi u kancelariji.“.",
          "Richtig: Mein Vater arbeitet im Büro."
        ],
        "options": [
          "Mein Vater arbeitet im Büro.",
          "Das ist meine Schwester.",
          "Sie heißt Lea."
        ]
      }
    ]
  }
];
