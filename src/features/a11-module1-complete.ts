import type { Session } from "../core/types";
import { a11M01L01 } from "./a11-module1";

export const a11M01L02: Session = {
  "id": "A1.1-M01-L02",
  "title": [
    "Predstavljanje imena",
    "Sich mit Namen vorstellen"
  ],
  "type": "lesson",
  "level": "A1.1",
  "intro": [
    "Ich heiße ... i Mein Name ist ... su dva pravilna načina predstavljanja. U izrazu Ich heiße glagol heißen stoji u prvom licu jednine. U Mein Name ist ... glagol ist dolazi od sein. Ne mešaj ich heiße sa du heißt.",
    "Übe diese Ausdrücke in einer passenden Alltagssituation."
  ],
  "example": "Ich heiße Ana.",
  "items": [
    {
      "id": "A1.1-M01-L02:q01",
      "kind": "fill",
      "prompt": "Na prvom času kažeš svoje ime. Koja je pravilna rečenica?",
      "accept": [
        "Ich heiße Ana."
      ],
      "explain": [
        "Uz ich ide heiße, a ne heißt ili heißen.",
        "Richtig: Ich heiße Ana."
      ],
      "options": [
        "Ich heiße Ana.",
        "Ich heißt Ana.",
        "Ich heißen Ana."
      ]
    },
    {
      "id": "A1.1-M01-L02:q02",
      "kind": "fill",
      "prompt": "Na recepciji želiš formalno da se predstaviš. Šta kažeš?",
      "accept": [
        "Mein Name ist Marko Petrović."
      ],
      "explain": [
        "Name je muškog roda (der Name), zato mein Name; glagol je ist.",
        "Richtig: Mein Name ist Marko Petrović."
      ],
      "options": [
        "Mein Name ist Marko Petrović.",
        "Mein Name bin Marko Petrović.",
        "Meine Name ist Marko Petrović."
      ]
    },
    {
      "id": "A1.1-M01-L02:q03",
      "kind": "fill",
      "prompt": "Lena se predstavlja rečima „Ich bin Lena.” Šta je rekla?",
      "accept": [
        "Ja sam Lena."
      ],
      "explain": [
        "Ich bin znači „ja sam”; uz ich ide bin.",
        "Die richtige Antwort lautet: Ja sam Lena."
      ],
      "options": [
        "Ja sam Lena.",
        "Drago mi je.",
        "Zovem se Ana."
      ]
    },
    {
      "id": "A1.1-M01-L02:q04",
      "kind": "fill",
      "prompt": "Pri prvom susretu čuješ „Freut mich!”. Šta to znači?",
      "accept": [
        "Drago mi je."
      ],
      "explain": [
        "Freut mich je skraćeni, uobičajeni izraz pri upoznavanju.",
        "Die richtige Antwort lautet: Drago mi je."
      ],
      "options": [
        "Drago mi je.",
        "Zovem se Ana.",
        "Moje ime je Marko."
      ]
    },
    {
      "id": "A1.1-M01-L02:q05",
      "kind": "listen",
      "prompt": "Zamisli razgovor na temu „Predstavljanje imena”. Poslušaj snimak i izaberi tačno ono što je izgovoreno.",
      "accept": [
        "Ich heiße Ana."
      ],
      "explain": [
        "Na snimku se čuje „Ich heiße Ana.”. Obrati pažnju na izgovor i razlikuj slične izraze.",
        "Du hörst: „Ich heiße Ana.”."
      ],
      "options": [
        "Ich heiße Ana.",
        "Mein Name ist Marko Petrović.",
        "Ich bin Lena."
      ],
      "audio": "a11-m01-l02-audio-01"
    },
    {
      "id": "A1.1-M01-L02:q06",
      "kind": "listen",
      "prompt": "Zamisli razgovor na temu „Predstavljanje imena”. Poslušaj snimak i izaberi tačno ono što je izgovoreno.",
      "accept": [
        "Mein Name ist Marko Petrović."
      ],
      "explain": [
        "Na snimku se čuje „Mein Name ist Marko Petrović.”. Obrati pažnju na izgovor i razlikuj slične izraze.",
        "Du hörst: „Mein Name ist Marko Petrović.”."
      ],
      "options": [
        "Mein Name ist Marko Petrović.",
        "Ich bin Lena.",
        "Freut mich!"
      ],
      "audio": "a11-m01-l02-audio-02"
    },
    {
      "id": "A1.1-M01-L02:q07",
      "kind": "order",
      "prompt": "Vežba iz teme „Predstavljanje imena”: složi reči tako da dobiješ pravilnu nemačku rečenicu.",
      "accept": [
        "Ich heiße Ana."
      ],
      "explain": [
        "Pravilno je „Ich heiße Ana.”. Proveri redosled reči i položaj glagola ili upitne reči.",
        "Die richtige Reihenfolge ist: „Ich heiße Ana.”."
      ],
      "tokens": [
        "Ana.",
        "heiße",
        "Ich"
      ]
    },
    {
      "id": "A1.1-M01-L02:q08",
      "kind": "order",
      "prompt": "Vežba iz teme „Predstavljanje imena”: složi reči tako da dobiješ pravilnu nemačku rečenicu.",
      "accept": [
        "Mein Name ist Marko Petrović."
      ],
      "explain": [
        "Pravilno je „Mein Name ist Marko Petrović.”. Proveri redosled reči i položaj glagola ili upitne reči.",
        "Die richtige Reihenfolge ist: „Mein Name ist Marko Petrović.”."
      ],
      "tokens": [
        "Petrović.",
        "Marko",
        "ist",
        "Name",
        "Mein"
      ]
    },
    {
      "id": "A1.1-M01-L02:q09",
      "kind": "fill",
      "prompt": "Lena želi kratko da se predstavi bez glagola heißen. Koji izraz koristi?",
      "accept": [
        "Ich bin Lena."
      ],
      "explain": [
        "Uz ich koristimo bin: Ich bin Lena.",
        "Die richtige Antwort lautet: Ich bin Lena."
      ],
      "options": [
        "Ich bin Lena.",
        "Freut mich!",
        "Ich heiße Ana."
      ]
    },
    {
      "id": "A1.1-M01-L02:q10",
      "kind": "fill",
      "prompt": "Posle predstavljanja želiš da kažeš „Drago mi je!”. Šta odgovara?",
      "accept": [
        "Freut mich!"
      ],
      "explain": [
        "Freut mich je prirodan odgovor nakon predstavljanja.",
        "Die richtige Antwort lautet: Freut mich!"
      ],
      "options": [
        "Freut mich!",
        "Ich heiße Ana.",
        "Mein Name ist Marko Petrović."
      ]
    }
  ]
};

export const a11M01L03: Session = {
  "id": "A1.1-M01-L03",
  "title": [
    "Pitanje o imenu druge osobe",
    "Nach dem Namen fragen"
  ],
  "type": "lesson",
  "level": "A1.1",
  "intro": [
    "Za prijatelja koristi Wie heißt du?, a za formalno obraćanje Wie heißen Sie? Du i Sie zahtevaju različite oblike glagola heißen. Formalno Sie se piše velikim slovom.",
    "Übe diese Ausdrücke in einer passenden Alltagssituation."
  ],
  "example": "Wie heißt du?",
  "items": [
    {
      "id": "A1.1-M01-L03:q01",
      "kind": "fill",
      "prompt": "Pitaš novog vršnjaka kako se zove. Šta kažeš?",
      "accept": [
        "Wie heißt du?"
      ],
      "explain": [
        "Du se kombinuje sa heißt.",
        "Richtig: Wie heißt du?"
      ],
      "options": [
        "Wie heißt du?",
        "Wie heißen du?",
        "Wie heißt Sie?"
      ]
    },
    {
      "id": "A1.1-M01-L03:q02",
      "kind": "fill",
      "prompt": "Na šalteru pitaš službenika za ime. Koje je formalno pitanje?",
      "accept": [
        "Wie heißen Sie?"
      ],
      "explain": [
        "Uz formalno Sie ide heißen, sa velikim S.",
        "Richtig: Wie heißen Sie?"
      ],
      "options": [
        "Wie heißen Sie?",
        "Wie heißt Sie?",
        "Wie heißen du?"
      ]
    },
    {
      "id": "A1.1-M01-L03:q03",
      "kind": "fill",
      "prompt": "Lea odgovara na pitanje o imenu. Šta znači „Ich heiße Lea.”?",
      "accept": [
        "Zovem se Lea."
      ],
      "explain": [
        "Ich heiße je prvo lice jednine glagola heißen.",
        "Die richtige Antwort lautet: Zovem se Lea."
      ],
      "options": [
        "Zovem se Lea.",
        "A ti?",
        "Kako se zoveš?"
      ]
    },
    {
      "id": "A1.1-M01-L03:q04",
      "kind": "fill",
      "prompt": "Sagovornik pita „Und du?”. Šta želi da sazna?",
      "accept": [
        "A ti?"
      ],
      "explain": [
        "Und du? uzvraća pitanje sagovorniku u neformalnom obraćanju.",
        "Die richtige Antwort lautet: A ti?"
      ],
      "options": [
        "A ti?",
        "Kako se zoveš?",
        "Kako se zovete?"
      ]
    },
    {
      "id": "A1.1-M01-L03:q05",
      "kind": "listen",
      "prompt": "Zamisli razgovor na temu „Pitanje o imenu druge osobe”. Poslušaj snimak i izaberi tačno ono što je izgovoreno.",
      "accept": [
        "Wie heißt du?"
      ],
      "explain": [
        "Na snimku se čuje „Wie heißt du?”. Obrati pažnju na izgovor i razlikuj slične izraze.",
        "Du hörst: „Wie heißt du?”."
      ],
      "options": [
        "Wie heißt du?",
        "Wie heißen Sie?",
        "Ich heiße Lea."
      ],
      "audio": "a11-m01-l03-audio-01"
    },
    {
      "id": "A1.1-M01-L03:q06",
      "kind": "listen",
      "prompt": "Zamisli razgovor na temu „Pitanje o imenu druge osobe”. Poslušaj snimak i izaberi tačno ono što je izgovoreno.",
      "accept": [
        "Wie heißen Sie?"
      ],
      "explain": [
        "Na snimku se čuje „Wie heißen Sie?”. Obrati pažnju na izgovor i razlikuj slične izraze.",
        "Du hörst: „Wie heißen Sie?”."
      ],
      "options": [
        "Wie heißen Sie?",
        "Ich heiße Lea.",
        "Und du?"
      ],
      "audio": "a11-m01-l03-audio-02"
    },
    {
      "id": "A1.1-M01-L03:q07",
      "kind": "order",
      "prompt": "Vežba iz teme „Pitanje o imenu druge osobe”: složi reči tako da dobiješ pravilnu nemačku rečenicu.",
      "accept": [
        "Wie heißt du?"
      ],
      "explain": [
        "Pravilno je „Wie heißt du?”. Proveri redosled reči i položaj glagola ili upitne reči.",
        "Die richtige Reihenfolge ist: „Wie heißt du?”."
      ],
      "tokens": [
        "du?",
        "heißt",
        "Wie"
      ]
    },
    {
      "id": "A1.1-M01-L03:q08",
      "kind": "order",
      "prompt": "Vežba iz teme „Pitanje o imenu druge osobe”: složi reči tako da dobiješ pravilnu nemačku rečenicu.",
      "accept": [
        "Wie heißen Sie?"
      ],
      "explain": [
        "Pravilno je „Wie heißen Sie?”. Proveri redosled reči i položaj glagola ili upitne reči.",
        "Die richtige Reihenfolge ist: „Wie heißen Sie?”."
      ],
      "tokens": [
        "Sie?",
        "heißen",
        "Wie"
      ]
    },
    {
      "id": "A1.1-M01-L03:q09",
      "kind": "fill",
      "prompt": "Lea kaže svoje ime. Koja je ispravna rečenica?",
      "accept": [
        "Ich heiße Lea."
      ],
      "explain": [
        "Uz ich ide heiße, ne heißt.",
        "Die richtige Antwort lautet: Ich heiße Lea."
      ],
      "options": [
        "Ich heiße Lea.",
        "Und du?",
        "Wie heißt du?"
      ]
    },
    {
      "id": "A1.1-M01-L03:q10",
      "kind": "fill",
      "prompt": "Posle predstavljanja želiš da uzvratiš pitanje „A ti?”. Šta kažeš?",
      "accept": [
        "Und du?"
      ],
      "explain": [
        "Und du? je kratko neformalno uzvraćanje pitanja.",
        "Die richtige Antwort lautet: Und du?"
      ],
      "options": [
        "Und du?",
        "Wie heißt du?",
        "Wie heißen Sie?"
      ]
    }
  ]
};

export const a11M01L04: Session = {
  "id": "A1.1-M01-L04",
  "title": [
    "Poreklo i nacionalnost",
    "Herkunft"
  ],
  "type": "lesson",
  "level": "A1.1",
  "intro": [
    "Poreklo pitamo sa Woher kommst du? i odgovaramo Ich komme aus ... . Većina država je bez člana: aus Serbien, aus Deutschland. Uz Schweiz se koristi aus der Schweiz.",
    "Übe diese Ausdrücke in einer passenden Alltagssituation."
  ],
  "example": "Woher kommst du?",
  "items": [
    {
      "id": "A1.1-M01-L04:q01",
      "kind": "fill",
      "prompt": "Neko te pita: Woher kommst du? Odgovori da dolaziš iz Srbije.",
      "accept": [
        "Ich komme aus Serbien."
      ],
      "explain": [
        "Aus označava poreklo, dok nach često označava pravac.",
        "Richtig: Ich komme aus Serbien."
      ],
      "options": [
        "Ich komme aus Serbien.",
        "Ich komme in Serbien.",
        "Ich komme nach Serbien."
      ]
    },
    {
      "id": "A1.1-M01-L04:q02",
      "kind": "fill",
      "prompt": "Predstavljaš poreklo iz Švajcarske. Koja rečenica je pravilna?",
      "accept": [
        "Ich komme aus der Schweiz."
      ],
      "explain": [
        "Schweiz se koristi sa članom: aus der Schweiz.",
        "Richtig: Ich komme aus der Schweiz."
      ],
      "options": [
        "Ich komme aus der Schweiz.",
        "Ich komme aus Schweiz.",
        "Ich komme nach der Schweiz."
      ]
    },
    {
      "id": "A1.1-M01-L04:q03",
      "kind": "fill",
      "prompt": "Na kursu neko kaže „Ich komme aus Deutschland.” Iz koje zemlje dolazi?",
      "accept": [
        "Dolazim iz Nemačke."
      ],
      "explain": [
        "Deutschland znači Nemačka; aus označava poreklo.",
        "Die richtige Antwort lautet: Dolazim iz Nemačke."
      ],
      "options": [
        "Dolazim iz Nemačke.",
        "Dolazim iz Švajcarske.",
        "Odakle dolaziš?"
      ]
    },
    {
      "id": "A1.1-M01-L04:q04",
      "kind": "fill",
      "prompt": "Neko kaže „Ich komme aus der Schweiz.” Šta je rekao?",
      "accept": [
        "Dolazim iz Švajcarske."
      ],
      "explain": [
        "Schweiz je imenica sa članom, zato aus der Schweiz.",
        "Die richtige Antwort lautet: Dolazim iz Švajcarske."
      ],
      "options": [
        "Dolazim iz Švajcarske.",
        "Odakle dolaziš?",
        "Dolazim iz Srbije."
      ]
    },
    {
      "id": "A1.1-M01-L04:q05",
      "kind": "listen",
      "prompt": "Zamisli razgovor na temu „Poreklo i nacionalnost”. Poslušaj snimak i izaberi tačno ono što je izgovoreno.",
      "accept": [
        "Woher kommst du?"
      ],
      "explain": [
        "Na snimku se čuje „Woher kommst du?”. Obrati pažnju na izgovor i razlikuj slične izraze.",
        "Du hörst: „Woher kommst du?”."
      ],
      "options": [
        "Woher kommst du?",
        "Ich komme aus Serbien.",
        "Ich komme aus Deutschland."
      ],
      "audio": "a11-m01-l04-audio-01"
    },
    {
      "id": "A1.1-M01-L04:q06",
      "kind": "listen",
      "prompt": "Zamisli razgovor na temu „Poreklo i nacionalnost”. Poslušaj snimak i izaberi tačno ono što je izgovoreno.",
      "accept": [
        "Ich komme aus Serbien."
      ],
      "explain": [
        "Na snimku se čuje „Ich komme aus Serbien.”. Obrati pažnju na izgovor i razlikuj slične izraze.",
        "Du hörst: „Ich komme aus Serbien.”."
      ],
      "options": [
        "Ich komme aus Serbien.",
        "Ich komme aus Deutschland.",
        "Ich komme aus der Schweiz."
      ],
      "audio": "a11-m01-l04-audio-02"
    },
    {
      "id": "A1.1-M01-L04:q07",
      "kind": "order",
      "prompt": "Vežba iz teme „Poreklo i nacionalnost”: složi reči tako da dobiješ pravilnu nemačku rečenicu.",
      "accept": [
        "Woher kommst du?"
      ],
      "explain": [
        "Pravilno je „Woher kommst du?”. Proveri redosled reči i položaj glagola ili upitne reči.",
        "Die richtige Reihenfolge ist: „Woher kommst du?”."
      ],
      "tokens": [
        "du?",
        "kommst",
        "Woher"
      ]
    },
    {
      "id": "A1.1-M01-L04:q08",
      "kind": "order",
      "prompt": "Vežba iz teme „Poreklo i nacionalnost”: složi reči tako da dobiješ pravilnu nemačku rečenicu.",
      "accept": [
        "Ich komme aus Serbien."
      ],
      "explain": [
        "Pravilno je „Ich komme aus Serbien.”. Proveri redosled reči i položaj glagola ili upitne reči.",
        "Die richtige Reihenfolge ist: „Ich komme aus Serbien.”."
      ],
      "tokens": [
        "Serbien.",
        "aus",
        "komme",
        "Ich"
      ]
    },
    {
      "id": "A1.1-M01-L04:q09",
      "kind": "fill",
      "prompt": "Predstavljaš poreklo iz Nemačke. Koju rečenicu biraš?",
      "accept": [
        "Ich komme aus Deutschland."
      ],
      "explain": [
        "Za poreklo kažemo komme aus, ne komme nach.",
        "Die richtige Antwort lautet: Ich komme aus Deutschland."
      ],
      "options": [
        "Ich komme aus Deutschland.",
        "Ich komme aus der Schweiz.",
        "Woher kommst du?"
      ]
    },
    {
      "id": "A1.1-M01-L04:q10",
      "kind": "fill",
      "prompt": "Predstavljaš poreklo iz Švajcarske. Koju rečenicu biraš?",
      "accept": [
        "Ich komme aus der Schweiz."
      ],
      "explain": [
        "Uz Schweiz koristimo aus der Schweiz.",
        "Die richtige Antwort lautet: Ich komme aus der Schweiz."
      ],
      "options": [
        "Ich komme aus der Schweiz.",
        "Woher kommst du?",
        "Ich komme aus Serbien."
      ]
    }
  ]
};

export const a11M01L05: Session = {
  "id": "A1.1-M01-L05",
  "title": [
    "Jezici koje govorimo",
    "Sprachen"
  ],
  "type": "lesson",
  "level": "A1.1",
  "intro": [
    "Za jezik koji govoriš kažeš Ich spreche Deutsch. Uz du je sprichst: Sprichst du Englisch? Imena jezika u nemačkom pišu se velikim slovom.",
    "Übe diese Ausdrücke in einer passenden Alltagssituation."
  ],
  "example": "Ich spreche Deutsch.",
  "items": [
    {
      "id": "A1.1-M01-L05:q01",
      "kind": "fill",
      "prompt": "Na kursu želiš da kažeš da govoriš nemački.",
      "accept": [
        "Ich spreche Deutsch."
      ],
      "explain": [
        "Uz ich ide spreche, a ime jezika Deutsch piše se velikim slovom.",
        "Richtig: Ich spreche Deutsch."
      ],
      "options": [
        "Ich spreche Deutsch.",
        "Ich sprichst Deutsch.",
        "Ich spreche deutsch."
      ]
    },
    {
      "id": "A1.1-M01-L05:q02",
      "kind": "fill",
      "prompt": "Pitaš prijatelja da li govori engleski.",
      "accept": [
        "Sprichst du Englisch?"
      ],
      "explain": [
        "Glagol sprechen menja osnovu u drugom licu: du sprichst.",
        "Richtig: Sprichst du Englisch?"
      ],
      "options": [
        "Sprichst du Englisch?",
        "Spreche du Englisch?",
        "Spricht du Englisch?"
      ]
    },
    {
      "id": "A1.1-M01-L05:q03",
      "kind": "fill",
      "prompt": "Prijatelj pita „Sprichst du Englisch?”. Šta te pita?",
      "accept": [
        "Govoriš li engleski?"
      ],
      "explain": [
        "Sprichst du je pitanje za drugo lice jednine.",
        "Die richtige Antwort lautet: Govoriš li engleski?"
      ],
      "options": [
        "Govoriš li engleski?",
        "Da, pomalo.",
        "Govorim nemački."
      ]
    },
    {
      "id": "A1.1-M01-L05:q04",
      "kind": "fill",
      "prompt": "Na pitanje o znanju jezika čuješ „Ja, ein bisschen.” Šta to znači?",
      "accept": [
        "Da, pomalo."
      ],
      "explain": [
        "Ein bisschen znači pomalo; odgovor se odnosi na poznavanje jezika.",
        "Die richtige Antwort lautet: Da, pomalo."
      ],
      "options": [
        "Da, pomalo.",
        "Govorim nemački.",
        "Govorim srpski."
      ]
    },
    {
      "id": "A1.1-M01-L05:q05",
      "kind": "listen",
      "prompt": "Zamisli razgovor na temu „Jezici koje govorimo”. Poslušaj snimak i izaberi tačno ono što je izgovoreno.",
      "accept": [
        "Ich spreche Deutsch."
      ],
      "explain": [
        "Na snimku se čuje „Ich spreche Deutsch.”. Obrati pažnju na izgovor i razlikuj slične izraze.",
        "Du hörst: „Ich spreche Deutsch.”."
      ],
      "options": [
        "Ich spreche Deutsch.",
        "Ich spreche Serbisch.",
        "Sprichst du Englisch?"
      ],
      "audio": "a11-m01-l05-audio-01"
    },
    {
      "id": "A1.1-M01-L05:q06",
      "kind": "listen",
      "prompt": "Zamisli razgovor na temu „Jezici koje govorimo”. Poslušaj snimak i izaberi tačno ono što je izgovoreno.",
      "accept": [
        "Ich spreche Serbisch."
      ],
      "explain": [
        "Na snimku se čuje „Ich spreche Serbisch.”. Obrati pažnju na izgovor i razlikuj slične izraze.",
        "Du hörst: „Ich spreche Serbisch.”."
      ],
      "options": [
        "Ich spreche Serbisch.",
        "Sprichst du Englisch?",
        "Ja, ein bisschen."
      ],
      "audio": "a11-m01-l05-audio-02"
    },
    {
      "id": "A1.1-M01-L05:q07",
      "kind": "order",
      "prompt": "Vežba iz teme „Jezici koje govorimo”: složi reči tako da dobiješ pravilnu nemačku rečenicu.",
      "accept": [
        "Ich spreche Deutsch."
      ],
      "explain": [
        "Pravilno je „Ich spreche Deutsch.”. Proveri redosled reči i položaj glagola ili upitne reči.",
        "Die richtige Reihenfolge ist: „Ich spreche Deutsch.”."
      ],
      "tokens": [
        "Deutsch.",
        "spreche",
        "Ich"
      ]
    },
    {
      "id": "A1.1-M01-L05:q08",
      "kind": "order",
      "prompt": "Vežba iz teme „Jezici koje govorimo”: složi reči tako da dobiješ pravilnu nemačku rečenicu.",
      "accept": [
        "Ich spreche Serbisch."
      ],
      "explain": [
        "Pravilno je „Ich spreche Serbisch.”. Proveri redosled reči i položaj glagola ili upitne reči.",
        "Die richtige Reihenfolge ist: „Ich spreche Serbisch.”."
      ],
      "tokens": [
        "Serbisch.",
        "spreche",
        "Ich"
      ]
    },
    {
      "id": "A1.1-M01-L05:q09",
      "kind": "fill",
      "prompt": "Pitaš prijatelja govori li engleski. Koje je ispravno pitanje?",
      "accept": [
        "Sprichst du Englisch?"
      ],
      "explain": [
        "Uz du glagol sprechen menja osnovu: sprichst.",
        "Die richtige Antwort lautet: Sprichst du Englisch?"
      ],
      "options": [
        "Sprichst du Englisch?",
        "Ja, ein bisschen.",
        "Ich spreche Deutsch."
      ]
    },
    {
      "id": "A1.1-M01-L05:q10",
      "kind": "fill",
      "prompt": "Želiš da kažeš da govoriš samo pomalo. Koji je prirodan odgovor?",
      "accept": [
        "Ja, ein bisschen."
      ],
      "explain": [
        "Ja, ein bisschen je kratak prirodan odgovor na pitanje o znanju jezika.",
        "Die richtige Antwort lautet: Ja, ein bisschen."
      ],
      "options": [
        "Ja, ein bisschen.",
        "Ich spreche Deutsch.",
        "Ich spreche Serbisch."
      ]
    }
  ]
};

export const a11M01L06: Session = {
  "id": "A1.1-M01-L06",
  "title": [
    "Brojevi od 0 do 20",
    "Zahlen von null bis zwanzig"
  ],
  "type": "lesson",
  "level": "A1.1",
  "intro": [
    "Brojevi 0–12 uče se kao osnovne reči. Brojevi 13–19 obično se završavaju na -zehn, uz skraćene oblike sechzehn i siebzehn. Zwanzig znači dvadeset.",
    "Übe diese Ausdrücke in einer passenden Alltagssituation."
  ],
  "example": "eins",
  "items": [
    {
      "id": "A1.1-M01-L06:q01",
      "kind": "fill",
      "prompt": "Na karti piše broj 12. Koja je nemačka reč?",
      "accept": [
        "zwölf"
      ],
      "explain": [
        "Zwölf je dvanaest; zwanzig je dvadeset.",
        "Richtig: zwölf"
      ],
      "options": [
        "zwölf",
        "zwanzig",
        "zwei"
      ]
    },
    {
      "id": "A1.1-M01-L06:q02",
      "kind": "fill",
      "prompt": "Kupuješ dve karte. Koji broj izgovaraš?",
      "accept": [
        "zwei"
      ],
      "explain": [
        "Zwei je dva, a zwölf dvanaest.",
        "Richtig: zwei"
      ],
      "options": [
        "zwei",
        "zwölf",
        "zwanzig"
      ]
    },
    {
      "id": "A1.1-M01-L06:q03",
      "kind": "fill",
      "prompt": "Na brojčaniku vidiš 12. Koja nemačka reč odgovara broju dvanaest?",
      "accept": [
        "dvanaest"
      ],
      "explain": [
        "Zwölf znači dvanaest; razlikuj od zwei (dva).",
        "Die richtige Antwort lautet: dvanaest"
      ],
      "options": [
        "dvanaest",
        "dvadeset",
        "jedan"
      ]
    },
    {
      "id": "A1.1-M01-L06:q04",
      "kind": "fill",
      "prompt": "U zadatku čuješ broj 20. Kako se taj broj kaže na nemačkom?",
      "accept": [
        "dvadeset"
      ],
      "explain": [
        "Zwanzig znači dvadeset, ne dvanaest.",
        "Die richtige Antwort lautet: dvadeset"
      ],
      "options": [
        "dvadeset",
        "jedan",
        "dva"
      ]
    },
    {
      "id": "A1.1-M01-L06:q05",
      "kind": "listen",
      "prompt": "Zamisli razgovor na temu „Brojevi od 0 do 20”. Poslušaj snimak i izaberi tačno ono što je izgovoreno.",
      "accept": [
        "eins"
      ],
      "explain": [
        "Na snimku se čuje „eins”. Obrati pažnju na izgovor i razlikuj slične izraze.",
        "Du hörst: „eins”."
      ],
      "options": [
        "eins",
        "zwei",
        "zwölf"
      ],
      "audio": "a11-m01-l06-audio-02"
    },
    {
      "id": "A1.1-M01-L06:q06",
      "kind": "listen",
      "prompt": "Zamisli razgovor na temu „Brojevi od 0 do 20”. Poslušaj snimak i izaberi tačno ono što je izgovoreno.",
      "accept": [
        "zwei"
      ],
      "explain": [
        "Na snimku se čuje „zwei”. Obrati pažnju na izgovor i razlikuj slične izraze.",
        "Du hörst: „zwei”."
      ],
      "options": [
        "zwei",
        "zwölf",
        "zwanzig"
      ],
      "audio": "a11-m01-l06-audio-03"
    },
    {
      "id": "A1.1-M01-L06:q07",
      "kind": "fill",
      "prompt": "Sastavi gramatički ispravnu nemačku rečenicu za situaciju iz ove lekcije.",
      "accept": [
        "eins"
      ],
      "explain": [
        "Tačan redosled je „eins”. U izjavi konjugovani glagol obično stoji na drugom mestu, a u W-pitanju posle upitne reči.",
        "Richtige Wortfolge: eins"
      ],
      "options": [
        "eins",
        "zwei",
        "zwölf"
      ]
    },
    {
      "id": "A1.1-M01-L06:q08",
      "kind": "fill",
      "prompt": "Sastavi gramatički ispravnu nemačku rečenicu za situaciju iz ove lekcije.",
      "accept": [
        "zwei"
      ],
      "explain": [
        "Tačan redosled je „zwei”. U izjavi konjugovani glagol obično stoji na drugom mestu, a u W-pitanju posle upitne reči.",
        "Richtige Wortfolge: zwei"
      ],
      "options": [
        "zwei",
        "zwölf",
        "zwanzig"
      ]
    },
    {
      "id": "A1.1-M01-L06:q09",
      "kind": "fill",
      "prompt": "Na karti piše broj 12. Koju nemačku reč biraš?",
      "accept": [
        "zwölf"
      ],
      "explain": [
        "Zwölf je 12; zwanzig je 20.",
        "Die richtige Antwort lautet: zwölf"
      ],
      "options": [
        "zwölf",
        "zwanzig",
        "eins"
      ]
    },
    {
      "id": "A1.1-M01-L06:q10",
      "kind": "fill",
      "prompt": "Cena je 20 evra. Koja nemačka reč znači dvadeset?",
      "accept": [
        "zwanzig"
      ],
      "explain": [
        "Zwanzig je 20, a zwölf je 12.",
        "Die richtige Antwort lautet: zwanzig"
      ],
      "options": [
        "zwanzig",
        "eins",
        "zwei"
      ]
    }
  ]
};

export const a11M01L07: Session = {
  "id": "A1.1-M01-L07",
  "title": [
    "Abeceda i spelovanje",
    "Alphabet und Buchstabieren"
  ],
  "type": "lesson",
  "level": "A1.1",
  "intro": [
    "Za pitanje o pisanju imena kažeš Wie schreibt man das? Kada želiš da neko speluje, koristi Kannst du das buchstabieren? Nemački alfabet sadrži i ä, ö, ü i ß.",
    "Übe diese Ausdrücke in einer passenden Alltagssituation."
  ],
  "example": "Wie schreibt man das?",
  "items": [
    {
      "id": "A1.1-M01-L07:q01",
      "kind": "fill",
      "prompt": "Ne razumeš kako se piše prezime. Šta pitaš?",
      "accept": [
        "Wie schreibt man das?"
      ],
      "explain": [
        "Wie fragt nach der Art: kako se nešto piše.",
        "Richtig: Wie schreibt man das?"
      ],
      "options": [
        "Wie schreibt man das?",
        "Wo schreibt man das?",
        "Was schreibt das?"
      ]
    },
    {
      "id": "A1.1-M01-L07:q02",
      "kind": "fill",
      "prompt": "Zamoliš druga da speluje ime.",
      "accept": [
        "Kannst du das buchstabieren?"
      ],
      "explain": [
        "Buchstabieren znači spelovati slovo po slovo.",
        "Richtig: Kannst du das buchstabieren?"
      ],
      "options": [
        "Kannst du das buchstabieren?",
        "Kannst du das sprechen?",
        "Kannst du das hören?"
      ]
    },
    {
      "id": "A1.1-M01-L07:q03",
      "kind": "fill",
      "prompt": "Ne razumeš pisanje prezimena. Šta znači „Mein Name ist Mia.” u razgovoru?",
      "accept": [
        "Moje ime je Mia."
      ],
      "explain": [
        "Mein Name ist ... znači Moje ime je ...; ime je Mia.",
        "Die richtige Antwort lautet: Moje ime je Mia."
      ],
      "options": [
        "Moje ime je Mia.",
        "Hvala!",
        "Kako se to piše?"
      ]
    },
    {
      "id": "A1.1-M01-L07:q04",
      "kind": "fill",
      "prompt": "Neko ti je pomogao da speluješ ime. Šta znači „Danke!”?",
      "accept": [
        "Hvala!"
      ],
      "explain": [
        "Danke je uobičajena zahvalnica.",
        "Die richtige Antwort lautet: Hvala!"
      ],
      "options": [
        "Hvala!",
        "Kako se to piše?",
        "Možeš li to da speluješ?"
      ]
    },
    {
      "id": "A1.1-M01-L07:q05",
      "kind": "listen",
      "prompt": "Zamisli razgovor na temu „Abeceda i spelovanje”. Poslušaj snimak i izaberi tačno ono što je izgovoreno.",
      "accept": [
        "Wie schreibt man das?"
      ],
      "explain": [
        "Na snimku se čuje „Wie schreibt man das?”. Obrati pažnju na izgovor i razlikuj slične izraze.",
        "Du hörst: „Wie schreibt man das?”."
      ],
      "options": [
        "Wie schreibt man das?",
        "Kannst du das buchstabieren?",
        "Mein Name ist Mia."
      ],
      "audio": "a11-m01-l07-audio-01"
    },
    {
      "id": "A1.1-M01-L07:q06",
      "kind": "listen",
      "prompt": "Zamisli razgovor na temu „Abeceda i spelovanje”. Poslušaj snimak i izaberi tačno ono što je izgovoreno.",
      "accept": [
        "Kannst du das buchstabieren?"
      ],
      "explain": [
        "Na snimku se čuje „Kannst du das buchstabieren?”. Obrati pažnju na izgovor i razlikuj slične izraze.",
        "Du hörst: „Kannst du das buchstabieren?”."
      ],
      "options": [
        "Kannst du das buchstabieren?",
        "Mein Name ist Mia.",
        "Danke!"
      ],
      "audio": "a11-m01-l07-audio-02"
    },
    {
      "id": "A1.1-M01-L07:q07",
      "kind": "order",
      "prompt": "Vežba iz teme „Abeceda i spelovanje”: složi reči tako da dobiješ pravilnu nemačku rečenicu.",
      "accept": [
        "Wie schreibt man das?"
      ],
      "explain": [
        "Pravilno je „Wie schreibt man das?”. Proveri redosled reči i položaj glagola ili upitne reči.",
        "Die richtige Reihenfolge ist: „Wie schreibt man das?”."
      ],
      "tokens": [
        "das?",
        "man",
        "schreibt",
        "Wie"
      ]
    },
    {
      "id": "A1.1-M01-L07:q08",
      "kind": "order",
      "prompt": "Vežba iz teme „Abeceda i spelovanje”: složi reči tako da dobiješ pravilnu nemačku rečenicu.",
      "accept": [
        "Kannst du das buchstabieren?"
      ],
      "explain": [
        "Pravilno je „Kannst du das buchstabieren?”. Proveri redosled reči i položaj glagola ili upitne reči.",
        "Die richtige Reihenfolge ist: „Kannst du das buchstabieren?”."
      ],
      "tokens": [
        "buchstabieren?",
        "das",
        "du",
        "Kannst"
      ]
    },
    {
      "id": "A1.1-M01-L07:q09",
      "kind": "fill",
      "prompt": "Na formularu Mia kaže svoje ime. Koju rečenicu koristi?",
      "accept": [
        "Mein Name ist Mia."
      ],
      "explain": [
        "Mein Name ist koristi glagol ist, ne bin.",
        "Die richtige Antwort lautet: Mein Name ist Mia."
      ],
      "options": [
        "Mein Name ist Mia.",
        "Danke!",
        "Wie schreibt man das?"
      ]
    },
    {
      "id": "A1.1-M01-L07:q10",
      "kind": "fill",
      "prompt": "Nakon pomoći želiš da se zahvališ. Šta kažeš?",
      "accept": [
        "Danke!"
      ],
      "explain": [
        "Danke je prikladan odgovor nakon pomoći.",
        "Die richtige Antwort lautet: Danke!"
      ],
      "options": [
        "Danke!",
        "Wie schreibt man das?",
        "Kannst du das buchstabieren?"
      ]
    }
  ]
};

export const a11M01L08: Session = {
  "id": "A1.1-M01-L08",
  "title": [
    "Lični podaci",
    "Persönliche Angaben"
  ],
  "type": "lesson",
  "level": "A1.1",
  "intro": [
    "Na formularu Vorname znači ime, Nachname prezime, a Adresse adresa. Mesto stanovanja izražavamo sa Ich wohne in ... . Ne upisuj stvarne privatne podatke u vežbu.",
    "Übe diese Ausdrücke in einer passenden Alltagssituation."
  ],
  "example": "Ich wohne in München.",
  "items": [
    {
      "id": "A1.1-M01-L08:q01",
      "kind": "fill",
      "prompt": "Na formularu traže Vorname. Šta unosiš?",
      "accept": [
        "ime"
      ],
      "explain": [
        "Vorname je lično ime, Nachname je prezime.",
        "Richtig: ime"
      ],
      "options": [
        "ime",
        "prezime",
        "adresu"
      ]
    },
    {
      "id": "A1.1-M01-L08:q02",
      "kind": "fill",
      "prompt": "Želiš da kažeš da živiš u Minhenu.",
      "accept": [
        "Ich wohne in München."
      ],
      "explain": [
        "Wohnen in opisuje mesto stanovanja, kommen aus poreklo.",
        "Richtig: Ich wohne in München."
      ],
      "options": [
        "Ich wohne in München.",
        "Ich wohne aus München.",
        "Ich komme in München."
      ]
    },
    {
      "id": "A1.1-M01-L08:q03",
      "kind": "fill",
      "prompt": "Na obrascu vidiš „Mein Nachname ist Novak.” Koji podatak osoba navodi?",
      "accept": [
        "Moje prezime je Novak."
      ],
      "explain": [
        "Nachname je prezime, a Vorname ime.",
        "Die richtige Antwort lautet: Moje prezime je Novak."
      ],
      "options": [
        "Moje prezime je Novak.",
        "Kako se zoveš?",
        "Živim u Minhenu."
      ]
    },
    {
      "id": "A1.1-M01-L08:q04",
      "kind": "fill",
      "prompt": "Upoznaješ vršnjaka i čuješ „Wie heißt du?”. Šta te pita?",
      "accept": [
        "Kako se zoveš?"
      ],
      "explain": [
        "Wie heißt du? je neformalno pitanje za ime.",
        "Die richtige Antwort lautet: Kako se zoveš?"
      ],
      "options": [
        "Kako se zoveš?",
        "Živim u Minhenu.",
        "Moje ime je Sara."
      ]
    },
    {
      "id": "A1.1-M01-L08:q05",
      "kind": "listen",
      "prompt": "Zamisli razgovor na temu „Lični podaci”. Poslušaj snimak i izaberi tačno ono što je izgovoreno.",
      "accept": [
        "Ich wohne in München."
      ],
      "explain": [
        "Na snimku se čuje „Ich wohne in München.”. Obrati pažnju na izgovor i razlikuj slične izraze.",
        "Du hörst: „Ich wohne in München.”."
      ],
      "options": [
        "Ich wohne in München.",
        "Mein Vorname ist Sara.",
        "Mein Nachname ist Novak."
      ],
      "audio": "a11-m01-l08-audio-01"
    },
    {
      "id": "A1.1-M01-L08:q06",
      "kind": "listen",
      "prompt": "Zamisli razgovor na temu „Lični podaci”. Poslušaj snimak i izaberi tačno ono što je izgovoreno.",
      "accept": [
        "Mein Vorname ist Sara."
      ],
      "explain": [
        "Na snimku se čuje „Mein Vorname ist Sara.”. Obrati pažnju na izgovor i razlikuj slične izraze.",
        "Du hörst: „Mein Vorname ist Sara.”."
      ],
      "options": [
        "Mein Vorname ist Sara.",
        "Mein Nachname ist Novak.",
        "Wie heißt du?"
      ],
      "audio": "a11-m01-l08-audio-02"
    },
    {
      "id": "A1.1-M01-L08:q07",
      "kind": "order",
      "prompt": "Vežba iz teme „Lični podaci”: složi reči tako da dobiješ pravilnu nemačku rečenicu.",
      "accept": [
        "Ich wohne in München."
      ],
      "explain": [
        "Pravilno je „Ich wohne in München.”. Proveri redosled reči i položaj glagola ili upitne reči.",
        "Die richtige Reihenfolge ist: „Ich wohne in München.”."
      ],
      "tokens": [
        "München.",
        "in",
        "wohne",
        "Ich"
      ]
    },
    {
      "id": "A1.1-M01-L08:q08",
      "kind": "order",
      "prompt": "Vežba iz teme „Lični podaci”: složi reči tako da dobiješ pravilnu nemačku rečenicu.",
      "accept": [
        "Mein Vorname ist Sara."
      ],
      "explain": [
        "Pravilno je „Mein Vorname ist Sara.”. Proveri redosled reči i položaj glagola ili upitne reči.",
        "Die richtige Reihenfolge ist: „Mein Vorname ist Sara.”."
      ],
      "tokens": [
        "Sara.",
        "ist",
        "Vorname",
        "Mein"
      ]
    },
    {
      "id": "A1.1-M01-L08:q09",
      "kind": "fill",
      "prompt": "U obrascu treba da kažeš da ti je prezime Novak. Koju rečenicu biraš?",
      "accept": [
        "Mein Nachname ist Novak."
      ],
      "explain": [
        "Nachname je prezime; koristi se Mein Nachname ist ... .",
        "Die richtige Antwort lautet: Mein Nachname ist Novak."
      ],
      "options": [
        "Mein Nachname ist Novak.",
        "Wie heißt du?",
        "Ich wohne in München."
      ]
    },
    {
      "id": "A1.1-M01-L08:q10",
      "kind": "fill",
      "prompt": "Na kursu želiš da pitaš drugu osobu za ime. Koje je pitanje?",
      "accept": [
        "Wie heißt du?"
      ],
      "explain": [
        "Uz du u pitanju ide heißt.",
        "Die richtige Antwort lautet: Wie heißt du?"
      ],
      "options": [
        "Wie heißt du?",
        "Ich wohne in München.",
        "Mein Vorname ist Sara."
      ]
    }
  ]
};

export const a11M01L09: Session = {
  "id": "A1.1-M01-L09",
  "title": [
    "Upoznavanje na kursu",
    "Kennenlernen im Kurs"
  ],
  "type": "lesson",
  "level": "A1.1",
  "intro": [
    "Kada dođeš prvi put na kurs, možeš reći Ich bin neu hier. Za učenje jezika koristi Ich lerne Deutsch. Pri upoznavanju odgovor Freut mich znači Drago mi je.",
    "Übe diese Ausdrücke in einer passenden Alltagssituation."
  ],
  "example": "Hallo, ich bin neu hier.",
  "items": [
    {
      "id": "A1.1-M01-L09:q01",
      "kind": "fill",
      "prompt": "Ulaziš prvi put na kurs. Šta kažeš?",
      "accept": [
        "Hallo, ich bin neu hier."
      ],
      "explain": [
        "Uz ich ide bin, a neu hier znači nov/a sam ovde.",
        "Richtig: Hallo, ich bin neu hier."
      ],
      "options": [
        "Hallo, ich bin neu hier.",
        "Hallo, ich habe neu hier.",
        "Hallo, ich bist neu hier."
      ]
    },
    {
      "id": "A1.1-M01-L09:q02",
      "kind": "fill",
      "prompt": "Kažeš da učiš nemački.",
      "accept": [
        "Ich lerne Deutsch."
      ],
      "explain": [
        "Uz ich glagol lernen dobija oblik lerne.",
        "Richtig: Ich lerne Deutsch."
      ],
      "options": [
        "Ich lerne Deutsch.",
        "Ich lernen Deutsch.",
        "Ich lernt Deutsch."
      ]
    },
    {
      "id": "A1.1-M01-L09:q03",
      "kind": "fill",
      "prompt": "Lina se predstavlja na kursu. Šta znači „Ich heiße Lina.”?",
      "accept": [
        "Zovem se Lina."
      ],
      "explain": [
        "Ich heiße je pravilan oblik za „zovem se”.",
        "Die richtige Antwort lautet: Zovem se Lina."
      ],
      "options": [
        "Zovem se Lina.",
        "Drago mi je!",
        "Zdravo, nov/a sam ovde."
      ]
    },
    {
      "id": "A1.1-M01-L09:q04",
      "kind": "fill",
      "prompt": "Pri upoznavanju čuješ „Freut mich!”. Šta znači?",
      "accept": [
        "Drago mi je!"
      ],
      "explain": [
        "Freut mich znači „drago mi je” u upoznavanju.",
        "Die richtige Antwort lautet: Drago mi je!"
      ],
      "options": [
        "Drago mi je!",
        "Zdravo, nov/a sam ovde.",
        "Učim nemački."
      ]
    },
    {
      "id": "A1.1-M01-L09:q05",
      "kind": "listen",
      "prompt": "Zamisli razgovor na temu „Upoznavanje na kursu”. Poslušaj snimak i izaberi tačno ono što je izgovoreno.",
      "accept": [
        "Hallo, ich bin neu hier."
      ],
      "explain": [
        "Na snimku se čuje „Hallo, ich bin neu hier.”. Obrati pažnju na izgovor i razlikuj slične izraze.",
        "Du hörst: „Hallo, ich bin neu hier.”."
      ],
      "options": [
        "Hallo, ich bin neu hier.",
        "Ich lerne Deutsch.",
        "Ich heiße Lina."
      ],
      "audio": "a11-m01-l09-audio-01"
    },
    {
      "id": "A1.1-M01-L09:q06",
      "kind": "listen",
      "prompt": "Zamisli razgovor na temu „Upoznavanje na kursu”. Poslušaj snimak i izaberi tačno ono što je izgovoreno.",
      "accept": [
        "Ich lerne Deutsch."
      ],
      "explain": [
        "Na snimku se čuje „Ich lerne Deutsch.”. Obrati pažnju na izgovor i razlikuj slične izraze.",
        "Du hörst: „Ich lerne Deutsch.”."
      ],
      "options": [
        "Ich lerne Deutsch.",
        "Ich heiße Lina.",
        "Freut mich!"
      ],
      "audio": "a11-m01-l09-audio-02"
    },
    {
      "id": "A1.1-M01-L09:q07",
      "kind": "order",
      "prompt": "Vežba iz teme „Upoznavanje na kursu”: složi reči tako da dobiješ pravilnu nemačku rečenicu.",
      "accept": [
        "Hallo, ich bin neu hier."
      ],
      "explain": [
        "Pravilno je „Hallo, ich bin neu hier.”. Proveri redosled reči i položaj glagola ili upitne reči.",
        "Die richtige Reihenfolge ist: „Hallo, ich bin neu hier.”."
      ],
      "tokens": [
        "hier.",
        "neu",
        "bin",
        "ich",
        "Hallo,"
      ]
    },
    {
      "id": "A1.1-M01-L09:q08",
      "kind": "order",
      "prompt": "Vežba iz teme „Upoznavanje na kursu”: složi reči tako da dobiješ pravilnu nemačku rečenicu.",
      "accept": [
        "Ich lerne Deutsch."
      ],
      "explain": [
        "Pravilno je „Ich lerne Deutsch.”. Proveri redosled reči i položaj glagola ili upitne reči.",
        "Die richtige Reihenfolge ist: „Ich lerne Deutsch.”."
      ],
      "tokens": [
        "Deutsch.",
        "lerne",
        "Ich"
      ]
    },
    {
      "id": "A1.1-M01-L09:q09",
      "kind": "fill",
      "prompt": "Nova polaznica se predstavlja kao Lina. Šta kaže?",
      "accept": [
        "Ich heiße Lina."
      ],
      "explain": [
        "Uz ich koristimo heiße.",
        "Die richtige Antwort lautet: Ich heiße Lina."
      ],
      "options": [
        "Ich heiße Lina.",
        "Freut mich!",
        "Hallo, ich bin neu hier."
      ]
    },
    {
      "id": "A1.1-M01-L09:q10",
      "kind": "fill",
      "prompt": "Posle predstavljanja želiš da kažeš „Drago mi je!”. Šta odgovara?",
      "accept": [
        "Freut mich!"
      ],
      "explain": [
        "Freut mich je kratak izraz koji se koristi pri upoznavanju.",
        "Die richtige Antwort lautet: Freut mich!"
      ],
      "options": [
        "Freut mich!",
        "Hallo, ich bin neu hier.",
        "Ich lerne Deutsch."
      ]
    }
  ]
};

export const a11M01L10: Session = {
  "id": "A1.1-M01-L10",
  "title": [
    "Kratak razgovor pri upoznavanju",
    "Ein kurzes Kennenlerngespräch"
  ],
  "type": "lesson",
  "level": "A1.1",
  "intro": [
    "Kratak razgovor počinje pozdravom i pitanjem za ime, nastavlja se poreklom ili jezikom, a završava rastankom. Und du? omogućava da uzvratiš pitanje bez ponavljanja cele rečenice.",
    "Übe diese Ausdrücke in einer passenden Alltagssituation."
  ],
  "example": "Hallo! Wie heißt du?",
  "items": [
    {
      "id": "A1.1-M01-L10:q01",
      "kind": "fill",
      "prompt": "Novi poznanik pita: Wie heißt du? Kako odgovaraš?",
      "accept": [
        "Ich heiße Tom. Und du?"
      ],
      "explain": [
        "Ich heiße ... je pravilno predstavljanje, a Und du? uzvraća pitanje.",
        "Richtig: Ich heiße Tom. Und du?"
      ],
      "options": [
        "Ich heiße Tom. Und du?",
        "Du heiße Tom.",
        "Ich heißen Tom."
      ]
    },
    {
      "id": "A1.1-M01-L10:q02",
      "kind": "fill",
      "prompt": "Posle kursa želiš da kažeš Vidimo se sutra.",
      "accept": [
        "Bis morgen!"
      ],
      "explain": [
        "Bis morgen je rastanak, a Guten Morgen je jutarnji pozdrav.",
        "Richtig: Bis morgen!"
      ],
      "options": [
        "Bis morgen!",
        "Guten Morgen!",
        "Gute Nacht!"
      ]
    },
    {
      "id": "A1.1-M01-L10:q03",
      "kind": "fill",
      "prompt": "Posle predstavljanja sagovornik pita „Woher kommst du?”. Šta pita?",
      "accept": [
        "Odakle dolaziš?"
      ],
      "explain": [
        "Woher znači odakle, a kommst du znači dolaziš.",
        "Die richtige Antwort lautet: Odakle dolaziš?"
      ],
      "options": [
        "Odakle dolaziš?",
        "Vidimo se sutra!",
        "Zdravo! Kako se zoveš?"
      ]
    },
    {
      "id": "A1.1-M01-L10:q04",
      "kind": "fill",
      "prompt": "Na rastanku čuješ „Bis morgen!”. Šta to znači?",
      "accept": [
        "Vidimo se sutra!"
      ],
      "explain": [
        "Bis morgen znači „vidimo se sutra”, za rastanak.",
        "Die richtige Antwort lautet: Vidimo se sutra!"
      ],
      "options": [
        "Vidimo se sutra!",
        "Zdravo! Kako se zoveš?",
        "Zovem se Tom. A ti?"
      ]
    },
    {
      "id": "A1.1-M01-L10:q05",
      "kind": "listen",
      "prompt": "Zamisli razgovor na temu „Kratak razgovor pri upoznavanju”. Poslušaj snimak i izaberi tačno ono što je izgovoreno.",
      "accept": [
        "Hallo! Wie heißt du?"
      ],
      "explain": [
        "Na snimku se čuje „Hallo! Wie heißt du?”. Obrati pažnju na izgovor i razlikuj slične izraze.",
        "Du hörst: „Hallo! Wie heißt du?”."
      ],
      "options": [
        "Hallo! Wie heißt du?",
        "Ich heiße Tom. Und du?",
        "Woher kommst du?"
      ],
      "audio": "a11-m01-l10-audio-01"
    },
    {
      "id": "A1.1-M01-L10:q06",
      "kind": "listen",
      "prompt": "Zamisli razgovor na temu „Kratak razgovor pri upoznavanju”. Poslušaj snimak i izaberi tačno ono što je izgovoreno.",
      "accept": [
        "Ich heiße Tom. Und du?"
      ],
      "explain": [
        "Na snimku se čuje „Ich heiße Tom. Und du?”. Obrati pažnju na izgovor i razlikuj slične izraze.",
        "Du hörst: „Ich heiße Tom. Und du?”."
      ],
      "options": [
        "Ich heiße Tom. Und du?",
        "Woher kommst du?",
        "Bis morgen!"
      ],
      "audio": "a11-m01-l10-audio-02"
    },
    {
      "id": "A1.1-M01-L10:q07",
      "kind": "order",
      "prompt": "Vežba iz teme „Kratak razgovor pri upoznavanju”: složi reči tako da dobiješ pravilnu nemačku rečenicu.",
      "accept": [
        "Hallo! Wie heißt du?"
      ],
      "explain": [
        "Pravilno je „Hallo! Wie heißt du?”. Proveri redosled reči i položaj glagola ili upitne reči.",
        "Die richtige Reihenfolge ist: „Hallo! Wie heißt du?”."
      ],
      "tokens": [
        "du?",
        "heißt",
        "Wie",
        "Hallo!"
      ]
    },
    {
      "id": "A1.1-M01-L10:q08",
      "kind": "order",
      "prompt": "Vežba iz teme „Kratak razgovor pri upoznavanju”: složi reči tako da dobiješ pravilnu nemačku rečenicu.",
      "accept": [
        "Ich heiße Tom. Und du?"
      ],
      "explain": [
        "Pravilno je „Ich heiße Tom. Und du?”. Proveri redosled reči i položaj glagola ili upitne reči.",
        "Die richtige Reihenfolge ist: „Ich heiße Tom. Und du?”."
      ],
      "tokens": [
        "du?",
        "Und",
        "Tom.",
        "heiße",
        "Ich"
      ]
    },
    {
      "id": "A1.1-M01-L10:q09",
      "kind": "fill",
      "prompt": "Želiš da pitaš odakle neko dolazi. Koje pitanje biraš?",
      "accept": [
        "Woher kommst du?"
      ],
      "explain": [
        "Woher kommst du? pita za poreklo, ne za stanovanje.",
        "Die richtige Antwort lautet: Woher kommst du?"
      ],
      "options": [
        "Woher kommst du?",
        "Bis morgen!",
        "Hallo! Wie heißt du?"
      ]
    },
    {
      "id": "A1.1-M01-L10:q10",
      "kind": "fill",
      "prompt": "Posle kursa dogovorili ste se za sutra. Kako se opraštaš?",
      "accept": [
        "Bis morgen!"
      ],
      "explain": [
        "Bis morgen je rastanak, za razliku od Guten Morgen (jutarnji pozdrav).",
        "Die richtige Antwort lautet: Bis morgen!"
      ],
      "options": [
        "Bis morgen!",
        "Hallo! Wie heißt du?",
        "Ich heiße Tom. Und du?"
      ]
    }
  ]
};

export const a11Module01: Session[] = [a11M01L01, a11M01L02, a11M01L03, a11M01L04, a11M01L05, a11M01L06, a11M01L07, a11M01L08, a11M01L09, a11M01L10];
