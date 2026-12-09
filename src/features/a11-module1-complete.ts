import type { Session } from "../core/types";
import { a11M01L01 } from "./a11-module1";

// Revidirane lekcije L02-L10; ID-jevi, audio kljucevi i tipovi su sacuvani.

export const a11M01L02: Session = {
  "id": "A1.1-M01-L02",
  "title": [
    "Predstavljanje imena",
    "Sich mit Namen vorstellen"
  ],
  "type": "lesson",
  "level": "A1.1",
  "intro": [
    "Predstavi se sa Ich heiße ... ili Mein Name ist ... . Uz ich ide heiße, a uz Mein Name ide ist.",
    "Pročitaj objašnjenje, zatim reši zadatke."
  ],
  "example": "Ich heiße Ana.",
  "items": [
    {
      "id": "A1.1-M01-L02:q01",
      "kind": "fill",
      "prompt": "Na kursu se predstavljaš kao Tatjana. Koja rečenica je pravilna?",
      "accept": [
        "Ich heiße Tatjana."
      ],
      "explain": [
        "Uz ich ide heiße.",
        "Richtige Antwort: Ich heiße Tatjana."
      ],
      "options": [
        "Ich heiße Tatjana.",
        "Ich heißt Tatjana.",
        "Ich heißen Tatjana."
      ]
    },
    {
      "id": "A1.1-M01-L02:q02",
      "kind": "fill",
      "prompt": "Na prijavnici želiš da kažeš: Moje ime je Stefan.",
      "accept": [
        "Mein Name ist Stefan."
      ],
      "explain": [
        "Name je muškog roda, zato Mein Name ist.",
        "Richtige Antwort: Mein Name ist Stefan."
      ],
      "options": [
        "Mein Name ist Stefan.",
        "Meine Name ist Stefan.",
        "Mein Name bin Stefan."
      ]
    },
    {
      "id": "A1.1-M01-L02:q03",
      "kind": "fill",
      "prompt": "Šta znači rečenica „Ich bin neu hier.”?",
      "accept": [
        "Nov/a sam ovde."
      ],
      "explain": [
        "Ich bin = ja sam; neu hier = nov/a ovde.",
        "Richtige Antwort: Nov/a sam ovde."
      ],
      "options": [
        "Nov/a sam ovde.",
        "Zovem se Ana.",
        "Drago mi je."
      ]
    },
    {
      "id": "A1.1-M01-L02:q04",
      "kind": "fill",
      "prompt": "Šta je prikladan odgovor kada ti neko kaže „Freut mich!”?",
      "accept": [
        "Mich auch!"
      ],
      "explain": [
        "Mich auch znači I meni je drago.",
        "Richtige Antwort: Mich auch!"
      ],
      "options": [
        "Mich auch!",
        "Ich heißen.",
        "Wie alt?"
      ]
    },
    {
      "id": "A1.1-M01-L02:q05",
      "kind": "listen",
      "prompt": "Koju rečenicu čuješ na snimku?",
      "accept": [
        "Ich heiße Ana."
      ],
      "explain": [
        "Na snimku se čuje „Ich heiße Ana.”.",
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
      "prompt": "Koju rečenicu čuješ na snimku?",
      "accept": [
        "Mein Name ist Marko Petrović."
      ],
      "explain": [
        "Na snimku se čuje „Mein Name ist Marko Petrović.”.",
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
      "prompt": "Složi reči u rečenicu kojom se predstavljaš kao Dunja.",
      "accept": [
        "Ich heiße Dunja."
      ],
      "explain": [
        "U izjavi glagol heiße stoji na drugom mestu.",
        "Richtige Antwort: Ich heiße Dunja."
      ],
      "tokens": [
        "Dunja.",
        "heiße",
        "Ich"
      ]
    },
    {
      "id": "A1.1-M01-L02:q08",
      "kind": "order",
      "prompt": "Složi formalniji način predstavljanja.",
      "accept": [
        "Mein Name ist Luka."
      ],
      "explain": [
        "Mein Name je subjekat, ist je glagol.",
        "Richtige Antwort: Mein Name ist Luka."
      ],
      "tokens": [
        "Luka.",
        "ist",
        "Name",
        "Mein"
      ]
    },
    {
      "id": "A1.1-M01-L02:q09",
      "kind": "fill",
      "prompt": "Koja rečenica pravilno koristi glagol sein?",
      "accept": [
        "Ich bin Sara."
      ],
      "explain": [
        "Uz ich ide bin.",
        "Richtige Antwort: Ich bin Sara."
      ],
      "options": [
        "Ich bin Sara.",
        "Ich ist Sara.",
        "Ich bist Sara."
      ]
    },
    {
      "id": "A1.1-M01-L02:q10",
      "kind": "fill",
      "prompt": "Neko kaže „Ich heiße Tatjana.” Koje pitanje je najverovatnije dobio?",
      "accept": [
        "Wie heißt du?"
      ],
      "explain": [
        "Wie heißt du? pita za ime.",
        "Richtige Antwort: Wie heißt du?"
      ],
      "options": [
        "Wie heißt du?",
        "Wo wohnst du?",
        "Wie alt bist du?"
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
    "U neformalnom razgovoru pitamo Wie heißt du?, a formalno Wie heißen Sie? Formalno Sie piše se velikim slovom.",
    "Pročitaj objašnjenje, zatim reši zadatke."
  ],
  "example": "Wie heißt du?",
  "items": [
    {
      "id": "A1.1-M01-L03:q01",
      "kind": "fill",
      "prompt": "Pitaš druga iz razreda za ime.",
      "accept": [
        "Wie heißt du?"
      ],
      "explain": [
        "Du je neformalno obraćanje; heißt je oblik uz du.",
        "Richtige Antwort: Wie heißt du?"
      ],
      "options": [
        "Wie heißt du?",
        "Wie heißen Sie?",
        "Woher kommst du?"
      ]
    },
    {
      "id": "A1.1-M01-L03:q02",
      "kind": "fill",
      "prompt": "Pitaš nepoznatu odraslu osobu za ime na recepciji.",
      "accept": [
        "Wie heißen Sie?"
      ],
      "explain": [
        "Formalno Sie zahteva heißen.",
        "Richtige Antwort: Wie heißen Sie?"
      ],
      "options": [
        "Wie heißen Sie?",
        "Wie heißt du?",
        "Wie heißt Sie?"
      ]
    },
    {
      "id": "A1.1-M01-L03:q03",
      "kind": "fill",
      "prompt": "Šta znači „Und wie heißen Sie?”?",
      "accept": [
        "A kako se Vi zovete?"
      ],
      "explain": [
        "Und znači a/i, Sie je formalno Vi.",
        "Richtige Antwort: A kako se Vi zovete?"
      ],
      "options": [
        "A kako se Vi zovete?",
        "Gde Vi živite?",
        "Koliko imate godina?"
      ]
    },
    {
      "id": "A1.1-M01-L03:q04",
      "kind": "fill",
      "prompt": "Sagovornik kaže „Ich heiße Lea.” Kako uzvraćaš pitanje neformalno?",
      "accept": [
        "Und du?"
      ],
      "explain": [
        "Und du? prirodno uzvraća pitanje vršnjaku.",
        "Richtige Antwort: Und du?"
      ],
      "options": [
        "Und du?",
        "Und Sie?",
        "Wie alt?"
      ]
    },
    {
      "id": "A1.1-M01-L03:q05",
      "kind": "listen",
      "prompt": "Koju rečenicu čuješ na snimku?",
      "accept": [
        "Wie heißt du?"
      ],
      "explain": [
        "Na snimku se čuje „Wie heißt du?”.",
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
      "prompt": "Koju rečenicu čuješ na snimku?",
      "accept": [
        "Wie heißen Sie?"
      ],
      "explain": [
        "Na snimku se čuje „Wie heißen Sie?”.",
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
      "prompt": "Složi neformalno pitanje za ime.",
      "accept": [
        "Wie heißt du?"
      ],
      "explain": [
        "U W-pitanju glagol ide odmah iza upitne reči.",
        "Richtige Antwort: Wie heißt du?"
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
      "prompt": "Složi formalno pitanje za ime.",
      "accept": [
        "Wie heißen Sie?"
      ],
      "explain": [
        "Formalno Sie pišemo velikim slovom.",
        "Richtige Antwort: Wie heißen Sie?"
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
      "prompt": "Koji par je gramatički ispravan?",
      "accept": [
        "du heißt / Sie heißen"
      ],
      "explain": [
        "Glagol heißen menja oblik prema licu.",
        "Richtige Antwort: du heißt / Sie heißen"
      ],
      "options": [
        "du heißt / Sie heißen",
        "du heißen / Sie heißt",
        "du heiße / Sie bist"
      ]
    },
    {
      "id": "A1.1-M01-L03:q10",
      "kind": "fill",
      "prompt": "Neko ti kaže „Wie heißt du?” Odaberi odgovor.",
      "accept": [
        "Ich heiße Luka."
      ],
      "explain": [
        "Na pitanje o imenu odgovaramo Ich heiße ... .",
        "Richtige Antwort: Ich heiße Luka."
      ],
      "options": [
        "Ich heiße Luka.",
        "Ich wohne in Berlin.",
        "Ich bin 20 Jahre alt."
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
    "Poreklo pitamo sa Woher kommst du? Odgovor je Ich komme aus ... . Kažemo aus Serbien, ali aus der Schweiz.",
    "Pročitaj objašnjenje, zatim reši zadatke."
  ],
  "example": "Woher kommst du?",
  "items": [
    {
      "id": "A1.1-M01-L04:q01",
      "kind": "fill",
      "prompt": "Kako pitaš prijatelja odakle dolazi?",
      "accept": [
        "Woher kommst du?"
      ],
      "explain": [
        "Woher pita za poreklo.",
        "Richtige Antwort: Woher kommst du?"
      ],
      "options": [
        "Woher kommst du?",
        "Wohin gehst du?",
        "Wo wohnst du?"
      ]
    },
    {
      "id": "A1.1-M01-L04:q02",
      "kind": "fill",
      "prompt": "Dolaziš iz Srbije. Izaberi pravilan odgovor.",
      "accept": [
        "Ich komme aus Serbien."
      ],
      "explain": [
        "Aus označava poreklo.",
        "Richtige Antwort: Ich komme aus Serbien."
      ],
      "options": [
        "Ich komme aus Serbien.",
        "Ich komme nach Serbien.",
        "Ich komme in Serbien."
      ]
    },
    {
      "id": "A1.1-M01-L04:q03",
      "kind": "fill",
      "prompt": "Šta znači „Ich komme aus Österreich.”?",
      "accept": [
        "Dolazim iz Austrije."
      ],
      "explain": [
        "Komme aus znači dolazim iz.",
        "Richtige Antwort: Dolazim iz Austrije."
      ],
      "options": [
        "Dolazim iz Austrije.",
        "Živim u Austriji.",
        "Putujem u Austriju."
      ]
    },
    {
      "id": "A1.1-M01-L04:q04",
      "kind": "fill",
      "prompt": "Koja rečenica je pravilna za Švajcarsku?",
      "accept": [
        "Ich komme aus der Schweiz."
      ],
      "explain": [
        "Schweiz zahteva član: aus der Schweiz.",
        "Richtige Antwort: Ich komme aus der Schweiz."
      ],
      "options": [
        "Ich komme aus der Schweiz.",
        "Ich komme aus Schweiz.",
        "Ich komme nach Schweiz."
      ]
    },
    {
      "id": "A1.1-M01-L04:q05",
      "kind": "listen",
      "prompt": "Koju rečenicu čuješ na snimku?",
      "accept": [
        "Woher kommst du?"
      ],
      "explain": [
        "Na snimku se čuje „Woher kommst du?”.",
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
      "prompt": "Koju rečenicu čuješ na snimku?",
      "accept": [
        "Ich komme aus Serbien."
      ],
      "explain": [
        "Na snimku se čuje „Ich komme aus Serbien.”.",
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
      "prompt": "Složi pitanje o poreklu.",
      "accept": [
        "Woher kommst du?"
      ],
      "explain": [
        "Woher je upitna reč, kommst je glagol.",
        "Richtige Antwort: Woher kommst du?"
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
      "prompt": "Složi odgovor za Nemačku.",
      "accept": [
        "Ich komme aus Deutschland."
      ],
      "explain": [
        "Uz većinu država bez člana koristi se aus.",
        "Richtige Antwort: Ich komme aus Deutschland."
      ],
      "tokens": [
        "Deutschland.",
        "aus",
        "komme",
        "Ich"
      ]
    },
    {
      "id": "A1.1-M01-L04:q09",
      "kind": "fill",
      "prompt": "Koja rečenica govori o stanovanju, a ne poreklu?",
      "accept": [
        "Ich wohne in Wien."
      ],
      "explain": [
        "Wohnen in označava mesto stanovanja.",
        "Richtige Antwort: Ich wohne in Wien."
      ],
      "options": [
        "Ich wohne in Wien.",
        "Ich komme aus Wien.",
        "Woher kommst du?"
      ]
    },
    {
      "id": "A1.1-M01-L04:q10",
      "kind": "fill",
      "prompt": "Kako formalno pitaš osobu za poreklo?",
      "accept": [
        "Woher kommen Sie?"
      ],
      "explain": [
        "Uz formalno Sie ide kommen.",
        "Richtige Antwort: Woher kommen Sie?"
      ],
      "options": [
        "Woher kommen Sie?",
        "Woher kommst Sie?",
        "Woher kommt du?"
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
    "Kažemo Ich spreche Deutsch, ali du sprichst Englisch. Nazivi jezika u nemačkom pišu se velikim slovom.",
    "Pročitaj objašnjenje, zatim reši zadatke."
  ],
  "example": "Ich spreche Deutsch.",
  "items": [
    {
      "id": "A1.1-M01-L05:q01",
      "kind": "fill",
      "prompt": "Kako kažeš da govoriš nemački?",
      "accept": [
        "Ich spreche Deutsch."
      ],
      "explain": [
        "Uz ich ide spreche; Deutsch se piše velikim slovom.",
        "Richtige Antwort: Ich spreche Deutsch."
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
      "prompt": "Kako pitaš prijatelja da li govori engleski?",
      "accept": [
        "Sprichst du Englisch?"
      ],
      "explain": [
        "Uz du glagol sprechen ima oblik sprichst.",
        "Richtige Antwort: Sprichst du Englisch?"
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
      "prompt": "Šta znači „Ich spreche nur ein bisschen Deutsch.”?",
      "accept": [
        "Govorim samo malo nemačkog."
      ],
      "explain": [
        "Nur ein bisschen znači samo malo.",
        "Richtige Antwort: Govorim samo malo nemačkog."
      ],
      "options": [
        "Govorim samo malo nemačkog.",
        "Ne govorim nemački.",
        "Učim engleski."
      ]
    },
    {
      "id": "A1.1-M01-L05:q04",
      "kind": "fill",
      "prompt": "Neko pita „Sprichst du Französisch?” Kako kažeš da ne govoriš?",
      "accept": [
        "Nein, leider nicht."
      ],
      "explain": [
        "Nein, leider nicht znači Ne, nažalost ne.",
        "Richtige Antwort: Nein, leider nicht."
      ],
      "options": [
        "Nein, leider nicht.",
        "Ja, sehr gut.",
        "Ich heiße Paul."
      ]
    },
    {
      "id": "A1.1-M01-L05:q05",
      "kind": "listen",
      "prompt": "Koju rečenicu čuješ na snimku?",
      "accept": [
        "Ich spreche Deutsch."
      ],
      "explain": [
        "Na snimku se čuje „Ich spreche Deutsch.”.",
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
      "prompt": "Koju rečenicu čuješ na snimku?",
      "accept": [
        "Ich spreche Serbisch."
      ],
      "explain": [
        "Na snimku se čuje „Ich spreche Serbisch.”.",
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
      "prompt": "Složi izjavu o jeziku.",
      "accept": [
        "Ich spreche Serbisch."
      ],
      "explain": [
        "Uz ich stoji spreche.",
        "Richtige Antwort: Ich spreche Serbisch."
      ],
      "tokens": [
        "Serbisch.",
        "spreche",
        "Ich"
      ]
    },
    {
      "id": "A1.1-M01-L05:q08",
      "kind": "order",
      "prompt": "Složi pitanje o engleskom jeziku.",
      "accept": [
        "Sprichst du Englisch?"
      ],
      "explain": [
        "Da/ne pitanje počinje glagolom.",
        "Richtige Antwort: Sprichst du Englisch?"
      ],
      "tokens": [
        "Englisch?",
        "du",
        "Sprichst"
      ]
    },
    {
      "id": "A1.1-M01-L05:q09",
      "kind": "fill",
      "prompt": "Izaberi pravilno napisan naziv jezika.",
      "accept": [
        "Deutsch"
      ],
      "explain": [
        "Nazivi jezika u nemačkom pišu se velikim slovom.",
        "Richtige Antwort: Deutsch"
      ],
      "options": [
        "Deutsch",
        "deutsch",
        "Deutsh"
      ]
    },
    {
      "id": "A1.1-M01-L05:q10",
      "kind": "fill",
      "prompt": "Koji odgovor znači „Da, pomalo”?",
      "accept": [
        "Ja, ein bisschen."
      ],
      "explain": [
        "Ein bisschen znači pomalo.",
        "Richtige Antwort: Ja, ein bisschen."
      ],
      "options": [
        "Ja, ein bisschen.",
        "Nein, gar nicht.",
        "Ich komme aus Serbien."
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
    "Vežbamo brojeve od null do zwanzig, naročito elf, zwölf, sechzehn i siebzehn.",
    "Pročitaj objašnjenje, zatim reši zadatke."
  ],
  "example": "eins",
  "items": [
    {
      "id": "A1.1-M01-L06:q01",
      "kind": "fill",
      "prompt": "Na autobusu piše broj 12. Kako se kaže na nemačkom?",
      "accept": [
        "zwölf"
      ],
      "explain": [
        "Zwölf je 12; zwanzig je 20.",
        "Richtige Antwort: zwölf"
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
      "prompt": "Koliko je „siebzehn”?",
      "accept": [
        "sedamnaest"
      ],
      "explain": [
        "Siebzehn je 17; siebzig je 70.",
        "Richtige Antwort: sedamnaest"
      ],
      "options": [
        "sedamnaest",
        "šesnaest",
        "sedam"
      ]
    },
    {
      "id": "A1.1-M01-L06:q03",
      "kind": "fill",
      "prompt": "Koji broj dolazi odmah posle neun?",
      "accept": [
        "zehn"
      ],
      "explain": [
        "Neun je 9, zehn je 10.",
        "Richtige Antwort: zehn"
      ],
      "options": [
        "zehn",
        "elf",
        "acht"
      ]
    },
    {
      "id": "A1.1-M01-L06:q04",
      "kind": "fill",
      "prompt": "Kako se na nemačkom kaže 16?",
      "accept": [
        "sechzehn"
      ],
      "explain": [
        "U sechzehn se izostavlja s iz sechs.",
        "Richtige Antwort: sechzehn"
      ],
      "options": [
        "sechzehn",
        "sechszehn",
        "sechzig"
      ]
    },
    {
      "id": "A1.1-M01-L06:q05",
      "kind": "listen",
      "prompt": "Koju rečenicu čuješ na snimku?",
      "accept": [
        "eins"
      ],
      "explain": [
        "Na snimku se čuje „eins”.",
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
      "prompt": "Koju rečenicu čuješ na snimku?",
      "accept": [
        "zwei"
      ],
      "explain": [
        "Na snimku se čuje „zwei”.",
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
      "prompt": "Kako se piše broj 8?",
      "accept": [
        "acht"
      ],
      "explain": [
        "Acht je osam, achtzehn osamnaest.",
        "Richtige Antwort: acht"
      ],
      "options": [
        "acht",
        "achtzehn",
        "achtzig"
      ]
    },
    {
      "id": "A1.1-M01-L06:q08",
      "kind": "fill",
      "prompt": "Šta znači „fünfzehn Euro”?",
      "accept": [
        "petnaest evra"
      ],
      "explain": [
        "Fünfzehn je 15.",
        "Richtige Antwort: petnaest evra"
      ],
      "options": [
        "petnaest evra",
        "pedeset evra",
        "pet evra"
      ]
    },
    {
      "id": "A1.1-M01-L06:q09",
      "kind": "fill",
      "prompt": "Izaberi nemačku reč za broj 20.",
      "accept": [
        "zwanzig"
      ],
      "explain": [
        "Zwanzig je dvadeset.",
        "Richtige Antwort: zwanzig"
      ],
      "options": [
        "zwanzig",
        "zwölf",
        "zwei"
      ]
    },
    {
      "id": "A1.1-M01-L06:q10",
      "kind": "fill",
      "prompt": "Koji niz je u pravilnom rastućem redosledu?",
      "accept": [
        "elf, zwölf, dreizehn"
      ],
      "explain": [
        "Elf = 11, zwölf = 12, dreizehn = 13.",
        "Richtige Antwort: elf, zwölf, dreizehn"
      ],
      "options": [
        "elf, zwölf, dreizehn",
        "zwölf, elf, dreizehn",
        "dreizehn, zwölf, elf"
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
    "Za pitanje o pisanju kažemo Wie schreibt man das? Za spelovanje: Kannst du das buchstabieren? Obrati pažnju na ä, ö, ü i ß.",
    "Pročitaj objašnjenje, zatim reši zadatke."
  ],
  "example": "Wie schreibt man das?",
  "items": [
    {
      "id": "A1.1-M01-L07:q01",
      "kind": "fill",
      "prompt": "Nisi siguran kako se piše prezime. Šta pitaš?",
      "accept": [
        "Wie schreibt man das?"
      ],
      "explain": [
        "Wie schreibt man das? znači Kako se to piše?",
        "Richtige Antwort: Wie schreibt man das?"
      ],
      "options": [
        "Wie schreibt man das?",
        "Wo wohnt man das?",
        "Was heißt du?"
      ]
    },
    {
      "id": "A1.1-M01-L07:q02",
      "kind": "fill",
      "prompt": "Zamoli prijatelja da speluje reč.",
      "accept": [
        "Kannst du das buchstabieren?"
      ],
      "explain": [
        "Buchstabieren znači spelovati.",
        "Richtige Antwort: Kannst du das buchstabieren?"
      ],
      "options": [
        "Kannst du das buchstabieren?",
        "Kannst du das wohnen?",
        "Kannst du das kommen?"
      ]
    },
    {
      "id": "A1.1-M01-L07:q03",
      "kind": "fill",
      "prompt": "Koje slovo postoji u nemačkom alfabetu?",
      "accept": [
        "ß"
      ],
      "explain": [
        "ß je nemačko slovo koje se zove Eszett.",
        "Richtige Antwort: ß"
      ],
      "options": [
        "ß",
        "ø",
        "ł"
      ]
    },
    {
      "id": "A1.1-M01-L07:q04",
      "kind": "fill",
      "prompt": "Kako se piše nemačka reč za „ulica”?",
      "accept": [
        "Straße"
      ],
      "explain": [
        "U reči Straße koristi se ß.",
        "Richtige Antwort: Straße"
      ],
      "options": [
        "Straße",
        "Strase",
        "Strazze"
      ]
    },
    {
      "id": "A1.1-M01-L07:q05",
      "kind": "listen",
      "prompt": "Koju rečenicu čuješ na snimku?",
      "accept": [
        "Wie schreibt man das?"
      ],
      "explain": [
        "Na snimku se čuje „Wie schreibt man das?”.",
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
      "prompt": "Koju rečenicu čuješ na snimku?",
      "accept": [
        "Kannst du das buchstabieren?"
      ],
      "explain": [
        "Na snimku se čuje „Kannst du das buchstabieren?”.",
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
      "prompt": "Složi pitanje o pisanju reči.",
      "accept": [
        "Wie schreibt man das?"
      ],
      "explain": [
        "U W-pitanju glagol schreibt dolazi na drugo mesto.",
        "Richtige Antwort: Wie schreibt man das?"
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
      "prompt": "Složi molbu za spelovanje.",
      "accept": [
        "Kannst du das buchstabieren?"
      ],
      "explain": [
        "Modalni glagol Kannst stoji na početku pitanja.",
        "Richtige Antwort: Kannst du das buchstabieren?"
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
      "prompt": "Kako kažeš „Možeš li ponoviti?”",
      "accept": [
        "Kannst du das wiederholen?"
      ],
      "explain": [
        "Wiederholen znači ponoviti.",
        "Richtige Antwort: Kannst du das wiederholen?"
      ],
      "options": [
        "Kannst du das wiederholen?",
        "Woher kommst du?",
        "Ich heiße Mira."
      ]
    },
    {
      "id": "A1.1-M01-L07:q10",
      "kind": "fill",
      "prompt": "Koje slovo sa umlautom je u reči „München”?",
      "accept": [
        "ü"
      ],
      "explain": [
        "München se piše sa ü.",
        "Richtige Antwort: ü"
      ],
      "options": [
        "ü",
        "ö",
        "ä"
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
    "Na formularu razlikujemo Vorname (ime), Nachname (prezime), Adresse (adresa) i Wohnort (mesto stanovanja). Koristi izmišljene podatke u vežbama.",
    "Pročitaj objašnjenje, zatim reši zadatke."
  ],
  "example": "Ich wohne in München.",
  "items": [
    {
      "id": "A1.1-M01-L08:q01",
      "kind": "fill",
      "prompt": "Na formularu stoji „Vorname”. Šta se upisuje?",
      "accept": [
        "ime"
      ],
      "explain": [
        "Vorname je lično ime.",
        "Richtige Antwort: ime"
      ],
      "options": [
        "ime",
        "prezime",
        "adresa"
      ]
    },
    {
      "id": "A1.1-M01-L08:q02",
      "kind": "fill",
      "prompt": "Kako kažeš da živiš u Minhenu?",
      "accept": [
        "Ich wohne in München."
      ],
      "explain": [
        "Wohnen in označava mesto stanovanja.",
        "Richtige Antwort: Ich wohne in München."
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
      "prompt": "Šta znači „Nachname”?",
      "accept": [
        "prezime"
      ],
      "explain": [
        "Nachname je prezime.",
        "Richtige Antwort: prezime"
      ],
      "options": [
        "prezime",
        "ime",
        "grad"
      ]
    },
    {
      "id": "A1.1-M01-L08:q04",
      "kind": "fill",
      "prompt": "Koje polje traži grad u kojem živiš?",
      "accept": [
        "Wohnort"
      ],
      "explain": [
        "Wohnort znači mesto stanovanja.",
        "Richtige Antwort: Wohnort"
      ],
      "options": [
        "Wohnort",
        "Vorname",
        "Geburtsdatum"
      ]
    },
    {
      "id": "A1.1-M01-L08:q05",
      "kind": "listen",
      "prompt": "Koju rečenicu čuješ na snimku?",
      "accept": [
        "Ich wohne in München."
      ],
      "explain": [
        "Na snimku se čuje „Ich wohne in München.”.",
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
      "prompt": "Koju rečenicu čuješ na snimku?",
      "accept": [
        "Mein Vorname ist Sara."
      ],
      "explain": [
        "Na snimku se čuje „Mein Vorname ist Sara.”.",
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
      "prompt": "Složi rečenicu o stanovanju.",
      "accept": [
        "Ich wohne in Berlin."
      ],
      "explain": [
        "Uz ich ide wohne; grad dolazi posle in.",
        "Richtige Antwort: Ich wohne in Berlin."
      ],
      "tokens": [
        "Berlin.",
        "in",
        "wohne",
        "Ich"
      ]
    },
    {
      "id": "A1.1-M01-L08:q08",
      "kind": "order",
      "prompt": "Složi rečenicu o prezimenu.",
      "accept": [
        "Mein Nachname ist Novak."
      ],
      "explain": [
        "Mein Nachname je subjekat; ist je glagol.",
        "Richtige Antwort: Mein Nachname ist Novak."
      ],
      "tokens": [
        "Novak.",
        "ist",
        "Nachname",
        "Mein"
      ]
    },
    {
      "id": "A1.1-M01-L08:q09",
      "kind": "fill",
      "prompt": "Šta znači „Geburtsdatum”?",
      "accept": [
        "datum rođenja"
      ],
      "explain": [
        "Geburt znači rođenje, Datum datum.",
        "Richtige Antwort: datum rođenja"
      ],
      "options": [
        "datum rođenja",
        "adresa",
        "broj telefona"
      ]
    },
    {
      "id": "A1.1-M01-L08:q10",
      "kind": "fill",
      "prompt": "Kako pitaš nekoga gde živi?",
      "accept": [
        "Wo wohnst du?"
      ],
      "explain": [
        "Wo wohnst du? pita za mesto stanovanja.",
        "Richtige Antwort: Wo wohnst du?"
      ],
      "options": [
        "Wo wohnst du?",
        "Woher kommst du?",
        "Wie heißt du?"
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
    "Na kursu se možeš predstaviti, reći da si nov i da učiš nemački. Vežbamo kratak prirodan razgovor.",
    "Pročitaj objašnjenje, zatim reši zadatke."
  ],
  "example": "Hallo, ich bin neu hier.",
  "items": [
    {
      "id": "A1.1-M01-L09:q01",
      "kind": "fill",
      "prompt": "Prvi put dolaziš na kurs. Šta kažeš?",
      "accept": [
        "Hallo, ich bin neu hier."
      ],
      "explain": [
        "Uz ich koristimo bin.",
        "Richtige Antwort: Hallo, ich bin neu hier."
      ],
      "options": [
        "Hallo, ich bin neu hier.",
        "Hallo, ich bist neu hier.",
        "Hallo, ich habe neu hier."
      ]
    },
    {
      "id": "A1.1-M01-L09:q02",
      "kind": "fill",
      "prompt": "Kako kažeš da učiš nemački?",
      "accept": [
        "Ich lerne Deutsch."
      ],
      "explain": [
        "Uz ich ide lerne.",
        "Richtige Antwort: Ich lerne Deutsch."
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
      "prompt": "Nastavnik kaže „Willkommen!” Šta znači?",
      "accept": [
        "Dobro došao/la!"
      ],
      "explain": [
        "Willkommen je izraz dobrodošlice.",
        "Richtige Antwort: Dobro došao/la!"
      ],
      "options": [
        "Dobro došao/la!",
        "Doviđenja!",
        "Izvini!"
      ]
    },
    {
      "id": "A1.1-M01-L09:q04",
      "kind": "fill",
      "prompt": "Kako pitaš da li je mesto slobodno?",
      "accept": [
        "Ist hier frei?"
      ],
      "explain": [
        "Ist hier frei? znači Da li je ovde slobodno?",
        "Richtige Antwort: Ist hier frei?"
      ],
      "options": [
        "Ist hier frei?",
        "Wie heißt du?",
        "Woher kommst du?"
      ]
    },
    {
      "id": "A1.1-M01-L09:q05",
      "kind": "listen",
      "prompt": "Koju rečenicu čuješ na snimku?",
      "accept": [
        "Hallo, ich bin neu hier."
      ],
      "explain": [
        "Na snimku se čuje „Hallo, ich bin neu hier.”.",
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
      "prompt": "Koju rečenicu čuješ na snimku?",
      "accept": [
        "Ich lerne Deutsch."
      ],
      "explain": [
        "Na snimku se čuje „Ich lerne Deutsch.”.",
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
      "prompt": "Složi rečenicu da si nov na kursu.",
      "accept": [
        "Ich bin neu hier."
      ],
      "explain": [
        "Uz ich ide bin.",
        "Richtige Antwort: Ich bin neu hier."
      ],
      "tokens": [
        "hier.",
        "neu",
        "bin",
        "Ich"
      ]
    },
    {
      "id": "A1.1-M01-L09:q08",
      "kind": "order",
      "prompt": "Složi izjavu o učenju jezika.",
      "accept": [
        "Ich lerne Deutsch."
      ],
      "explain": [
        "U izjavi glagol lerne stoji na drugom mestu.",
        "Richtige Antwort: Ich lerne Deutsch."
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
      "prompt": "Drug kaže „Freut mich!” Kako uzvraćaš?",
      "accept": [
        "Mich auch!"
      ],
      "explain": [
        "Mich auch znači I meni je drago.",
        "Richtige Antwort: Mich auch!"
      ],
      "options": [
        "Mich auch!",
        "Ich lernt.",
        "Gute Nacht."
      ]
    },
    {
      "id": "A1.1-M01-L09:q10",
      "kind": "fill",
      "prompt": "Kako ljubazno pitaš za pomoć?",
      "accept": [
        "Kannst du mir helfen?"
      ],
      "explain": [
        "Helfen znači pomoći; mir znači meni.",
        "Richtige Antwort: Kannst du mir helfen?"
      ],
      "options": [
        "Kannst du mir helfen?",
        "Wo wohnst du?",
        "Ich bin neu."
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
    "Poveži pozdrav, ime, poreklo, jezik i rastanak u kratkom razgovoru. Und du? vraća pitanje sagovorniku.",
    "Pročitaj objašnjenje, zatim reši zadatke."
  ],
  "example": "Hallo! Wie heißt du?",
  "items": [
    {
      "id": "A1.1-M01-L10:q01",
      "kind": "fill",
      "prompt": "Neko pita „Wie heißt du?” Kako odgovaraš i uzvraćaš pitanje?",
      "accept": [
        "Ich heiße Stefan. Und du?"
      ],
      "explain": [
        "Ich heiße ... predstavlja ime; Und du? vraća pitanje.",
        "Richtige Antwort: Ich heiße Stefan. Und du?"
      ],
      "options": [
        "Ich heiße Stefan. Und du?",
        "Du heiße Stefan.",
        "Ich heißen Stefan."
      ]
    },
    {
      "id": "A1.1-M01-L10:q02",
      "kind": "fill",
      "prompt": "Kako kažeš „Vidimo se sutra”?",
      "accept": [
        "Bis morgen!"
      ],
      "explain": [
        "Bis morgen je izraz za rastanak.",
        "Richtige Antwort: Bis morgen!"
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
      "prompt": "Šta znači „Woher kommst du?”",
      "accept": [
        "Odakle dolaziš?"
      ],
      "explain": [
        "Woher pita za poreklo.",
        "Richtige Antwort: Odakle dolaziš?"
      ],
      "options": [
        "Odakle dolaziš?",
        "Gde stanuješ?",
        "Kako se zoveš?"
      ]
    },
    {
      "id": "A1.1-M01-L10:q04",
      "kind": "fill",
      "prompt": "Sagovornik kaže „Ich komme aus Wien.” Koje pitanje je dobio?",
      "accept": [
        "Woher kommst du?"
      ],
      "explain": [
        "Ich komme aus ... odgovara na pitanje o poreklu.",
        "Richtige Antwort: Woher kommst du?"
      ],
      "options": [
        "Woher kommst du?",
        "Wie alt bist du?",
        "Sprichst du Deutsch?"
      ]
    },
    {
      "id": "A1.1-M01-L10:q05",
      "kind": "listen",
      "prompt": "Koju rečenicu čuješ na snimku?",
      "accept": [
        "Hallo! Wie heißt du?"
      ],
      "explain": [
        "Na snimku se čuje „Hallo! Wie heißt du?”.",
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
      "prompt": "Koju rečenicu čuješ na snimku?",
      "accept": [
        "Ich heiße Tom. Und du?"
      ],
      "explain": [
        "Na snimku se čuje „Ich heiße Tom. Und du?”.",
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
      "prompt": "Složi pozdrav i pitanje za ime.",
      "accept": [
        "Hallo! Wie heißt du?"
      ],
      "explain": [
        "Posle pozdrava ide pitanje Wie heißt du?",
        "Richtige Antwort: Hallo! Wie heißt du?"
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
      "prompt": "Složi odgovor sa uzvraćenim pitanjem.",
      "accept": [
        "Ich heiße Stefan. Und du?"
      ],
      "explain": [
        "Najpre se predstaviš, zatim pitaš Und du?",
        "Richtige Antwort: Ich heiße Stefan. Und du?"
      ],
      "tokens": [
        "du?",
        "Und",
        "Stefan.",
        "heiße",
        "Ich"
      ]
    },
    {
      "id": "A1.1-M01-L10:q09",
      "kind": "fill",
      "prompt": "Kako se na kraju razgovora ljubazno opraštaš?",
      "accept": [
        "Auf Wiedersehen!"
      ],
      "explain": [
        "Auf Wiedersehen je formalniji rastanak.",
        "Richtige Antwort: Auf Wiedersehen!"
      ],
      "options": [
        "Auf Wiedersehen!",
        "Wie heißt du?",
        "Ich bin Stefan."
      ]
    },
    {
      "id": "A1.1-M01-L10:q10",
      "kind": "fill",
      "prompt": "Koji redosled razgovora ima smisla?",
      "accept": [
        "Hallo → Wie heißt du? → Ich heiße Dunja. → Bis bald!"
      ],
      "explain": [
        "Prirodno počinjemo pozdravom, upoznajemo se i završavamo rastankom.",
        "Richtige Antwort: Hallo → Wie heißt du? → Ich heiße Dunja. → Bis bald!"
      ],
      "options": [
        "Hallo → Wie heißt du? → Ich heiße Dunja. → Bis bald!",
        "Bis bald! → Hallo → Ich heiße Dunja.",
        "Ich heiße Dunja. → Bis bald! → Wie heißt du?"
      ]
    }
  ]
};

export const a11Module01: Session[] = [a11M01L01, a11M01L02, a11M01L03, a11M01L04, a11M01L05, a11M01L06, a11M01L07, a11M01L08, a11M01L09, a11M01L10];
