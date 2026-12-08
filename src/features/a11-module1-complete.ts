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
    "Za predstavljanje koristi Ich heiße ... ili Mein Name ist ... . Ich bin ... je takođe prirodno u razgovoru.",
    "Sich mit Namen vorstellen: Za predstavljanje koristi Ich heiße ... ili Mein Name ist ... . Ich bin ... je takođe prirodno u razgovoru."
  ],
  "example": "Ich heiße Ana.",
  "items": [
    {
      "id": "A1.1-M01-L02:q01",
      "kind": "fill",
      "prompt": "Šta znači „Ich heiße Ana.”?",
      "accept": [
        "Zovem se Ana."
      ],
      "explain": [
        "Tačno: Zovem se Ana.",
        "Richtige Antwort: Zovem se Ana."
      ],
      "options": [
        "Zovem se Ana.",
        "Moje ime je Marko.",
        "Ja sam Lena."
      ]
    },
    {
      "id": "A1.1-M01-L02:q02",
      "kind": "fill",
      "prompt": "Šta znači „Mein Name ist Marko Petrović.”?",
      "accept": [
        "Moje ime je Marko."
      ],
      "explain": [
        "Tačno: Moje ime je Marko.",
        "Richtige Antwort: Moje ime je Marko."
      ],
      "options": [
        "Moje ime je Marko.",
        "Ja sam Lena.",
        "Drago mi je."
      ]
    },
    {
      "id": "A1.1-M01-L02:q03",
      "kind": "fill",
      "prompt": "Šta znači „Ich bin Lena.”?",
      "accept": [
        "Ja sam Lena."
      ],
      "explain": [
        "Tačno: Ja sam Lena.",
        "Richtige Antwort: Ja sam Lena."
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
      "prompt": "Šta znači „Freut mich!”?",
      "accept": [
        "Drago mi je."
      ],
      "explain": [
        "Tačno: Drago mi je.",
        "Richtige Antwort: Drago mi je."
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
      "prompt": "Poslušaj i izaberi izraz koji čuješ.",
      "accept": [
        "Ich heiße Ana."
      ],
      "explain": [
        "Tačno: Ich heiße Ana.",
        "Richtige Antwort: Ich heiße Ana."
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
      "prompt": "Poslušaj i izaberi izraz koji čuješ.",
      "accept": [
        "Mein Name ist Marko Petrović."
      ],
      "explain": [
        "Tačno: Mein Name ist Marko Petrović.",
        "Richtige Antwort: Mein Name ist Marko Petrović."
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
      "prompt": "Složi nemački izraz za: Zovem se Ana.",
      "accept": [
        "Ich heiße Ana."
      ],
      "explain": [
        "Tačno: Ich heiße Ana.",
        "Richtige Antwort: Ich heiße Ana."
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
      "prompt": "Složi nemački izraz za: Moje ime je Marko.",
      "accept": [
        "Mein Name ist Marko Petrović."
      ],
      "explain": [
        "Tačno: Mein Name ist Marko Petrović.",
        "Richtige Antwort: Mein Name ist Marko Petrović."
      ],
      "tokens": [
        "Marko.",
        "ist",
        "Name",
        "Mein"
      ]
    },
    {
      "id": "A1.1-M01-L02:q09",
      "kind": "fill",
      "prompt": "Izaberi ispravan nemački izraz za „Ja sam Lena.”.",
      "accept": [
        "Ich bin Lena."
      ],
      "explain": [
        "Tačno: Ich bin Lena.",
        "Richtige Antwort: Ich bin Lena."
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
      "prompt": "Izaberi ispravan nemački izraz za „Drago mi je.”.",
      "accept": [
        "Freut mich!"
      ],
      "explain": [
        "Tačno: Freut mich!",
        "Richtige Antwort: Freut mich!"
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
    "Wie heißt du? koristi se neformalno. Wie heißen Sie? koristi se formalno; Sie se piše velikim slovom.",
    "Nach dem Namen fragen: Wie heißt du? koristi se neformalno. Wie heißen Sie? koristi se formalno; Sie se piše velikim slovom."
  ],
  "example": "Wie heißt du?",
  "items": [
    {
      "id": "A1.1-M01-L03:q01",
      "kind": "fill",
      "prompt": "Šta znači „Wie heißt du?”?",
      "accept": [
        "Kako se zoveš?"
      ],
      "explain": [
        "Tačno: Kako se zoveš?",
        "Richtige Antwort: Kako se zoveš?"
      ],
      "options": [
        "Kako se zoveš?",
        "Kako se zovete?",
        "Zovem se Lea."
      ]
    },
    {
      "id": "A1.1-M01-L03:q02",
      "kind": "fill",
      "prompt": "Šta znači „Wie heißen Sie?”?",
      "accept": [
        "Kako se zovete?"
      ],
      "explain": [
        "Tačno: Kako se zovete?",
        "Richtige Antwort: Kako se zovete?"
      ],
      "options": [
        "Kako se zovete?",
        "Zovem se Lea.",
        "A ti?"
      ]
    },
    {
      "id": "A1.1-M01-L03:q03",
      "kind": "fill",
      "prompt": "Šta znači „Ich heiße Lea.”?",
      "accept": [
        "Zovem se Lea."
      ],
      "explain": [
        "Tačno: Zovem se Lea.",
        "Richtige Antwort: Zovem se Lea."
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
      "prompt": "Šta znači „Und du?”?",
      "accept": [
        "A ti?"
      ],
      "explain": [
        "Tačno: A ti?",
        "Richtige Antwort: A ti?"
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
      "prompt": "Poslušaj i izaberi izraz koji čuješ.",
      "accept": [
        "Wie heißt du?"
      ],
      "explain": [
        "Tačno: Wie heißt du?",
        "Richtige Antwort: Wie heißt du?"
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
      "prompt": "Poslušaj i izaberi izraz koji čuješ.",
      "accept": [
        "Wie heißen Sie?"
      ],
      "explain": [
        "Tačno: Wie heißen Sie?",
        "Richtige Antwort: Wie heißen Sie?"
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
      "prompt": "Složi nemački izraz za: Kako se zoveš?",
      "accept": [
        "Wie heißt du?"
      ],
      "explain": [
        "Tačno: Wie heißt du?",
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
      "prompt": "Složi nemački izraz za: Kako se zovete?",
      "accept": [
        "Wie heißen Sie?"
      ],
      "explain": [
        "Tačno: Wie heißen Sie?",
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
      "prompt": "Izaberi ispravan nemački izraz za „Zovem se Lea.”.",
      "accept": [
        "Ich heiße Lea."
      ],
      "explain": [
        "Tačno: Ich heiße Lea.",
        "Richtige Antwort: Ich heiße Lea."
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
      "prompt": "Izaberi ispravan nemački izraz za „A ti?”.",
      "accept": [
        "Und du?"
      ],
      "explain": [
        "Tačno: Und du?",
        "Richtige Antwort: Und du?"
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
    "Za poreklo kažemo Ich komme aus ... . Većina država nema član, ali Švajcarska ga ima: aus der Schweiz.",
    "Herkunft: Za poreklo kažemo Ich komme aus ... . Većina država nema član, ali Švajcarska ga ima: aus der Schweiz."
  ],
  "example": "Woher kommst du?",
  "items": [
    {
      "id": "A1.1-M01-L04:q01",
      "kind": "fill",
      "prompt": "Šta znači „Woher kommst du?”?",
      "accept": [
        "Odakle dolaziš?"
      ],
      "explain": [
        "Tačno: Odakle dolaziš?",
        "Richtige Antwort: Odakle dolaziš?"
      ],
      "options": [
        "Odakle dolaziš?",
        "Dolazim iz Srbije.",
        "Dolazim iz Nemačke."
      ]
    },
    {
      "id": "A1.1-M01-L04:q02",
      "kind": "fill",
      "prompt": "Šta znači „Ich komme aus Serbien.”?",
      "accept": [
        "Dolazim iz Srbije."
      ],
      "explain": [
        "Tačno: Dolazim iz Srbije.",
        "Richtige Antwort: Dolazim iz Srbije."
      ],
      "options": [
        "Dolazim iz Srbije.",
        "Dolazim iz Nemačke.",
        "Dolazim iz Švajcarske."
      ]
    },
    {
      "id": "A1.1-M01-L04:q03",
      "kind": "fill",
      "prompt": "Šta znači „Ich komme aus Deutschland.”?",
      "accept": [
        "Dolazim iz Nemačke."
      ],
      "explain": [
        "Tačno: Dolazim iz Nemačke.",
        "Richtige Antwort: Dolazim iz Nemačke."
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
      "prompt": "Šta znači „Ich komme aus der Schweiz.”?",
      "accept": [
        "Dolazim iz Švajcarske."
      ],
      "explain": [
        "Tačno: Dolazim iz Švajcarske.",
        "Richtige Antwort: Dolazim iz Švajcarske."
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
      "prompt": "Poslušaj i izaberi izraz koji čuješ.",
      "accept": [
        "Woher kommst du?"
      ],
      "explain": [
        "Tačno: Woher kommst du?",
        "Richtige Antwort: Woher kommst du?"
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
      "prompt": "Poslušaj i izaberi izraz koji čuješ.",
      "accept": [
        "Ich komme aus Serbien."
      ],
      "explain": [
        "Tačno: Ich komme aus Serbien.",
        "Richtige Antwort: Ich komme aus Serbien."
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
      "prompt": "Složi nemački izraz za: Odakle dolaziš?",
      "accept": [
        "Woher kommst du?"
      ],
      "explain": [
        "Tačno: Woher kommst du?",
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
      "prompt": "Složi nemački izraz za: Dolazim iz Srbije.",
      "accept": [
        "Ich komme aus Serbien."
      ],
      "explain": [
        "Tačno: Ich komme aus Serbien.",
        "Richtige Antwort: Ich komme aus Serbien."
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
      "prompt": "Izaberi ispravan nemački izraz za „Dolazim iz Nemačke.”.",
      "accept": [
        "Ich komme aus Deutschland."
      ],
      "explain": [
        "Tačno: Ich komme aus Deutschland.",
        "Richtige Antwort: Ich komme aus Deutschland."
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
      "prompt": "Izaberi ispravan nemački izraz za „Dolazim iz Švajcarske.”.",
      "accept": [
        "Ich komme aus der Schweiz."
      ],
      "explain": [
        "Tačno: Ich komme aus der Schweiz.",
        "Richtige Antwort: Ich komme aus der Schweiz."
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
    "Ich spreche Deutsch znači Govorim nemački. Nazivi jezika pišu se velikim slovom; sprichst du je oblik za ti.",
    "Sprachen: Ich spreche Deutsch znači Govorim nemački. Nazivi jezika pišu se velikim slovom; sprichst du je oblik za ti."
  ],
  "example": "Ich spreche Deutsch.",
  "items": [
    {
      "id": "A1.1-M01-L05:q01",
      "kind": "fill",
      "prompt": "Šta znači „Ich spreche Deutsch.”?",
      "accept": [
        "Govorim nemački."
      ],
      "explain": [
        "Tačno: Govorim nemački.",
        "Richtige Antwort: Govorim nemački."
      ],
      "options": [
        "Govorim nemački.",
        "Govorim srpski.",
        "Govoriš li engleski?"
      ]
    },
    {
      "id": "A1.1-M01-L05:q02",
      "kind": "fill",
      "prompt": "Šta znači „Ich spreche Serbisch.”?",
      "accept": [
        "Govorim srpski."
      ],
      "explain": [
        "Tačno: Govorim srpski.",
        "Richtige Antwort: Govorim srpski."
      ],
      "options": [
        "Govorim srpski.",
        "Govoriš li engleski?",
        "Da, pomalo."
      ]
    },
    {
      "id": "A1.1-M01-L05:q03",
      "kind": "fill",
      "prompt": "Šta znači „Sprichst du Englisch?”?",
      "accept": [
        "Govoriš li engleski?"
      ],
      "explain": [
        "Tačno: Govoriš li engleski?",
        "Richtige Antwort: Govoriš li engleski?"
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
      "prompt": "Šta znači „Ja, ein bisschen.”?",
      "accept": [
        "Da, pomalo."
      ],
      "explain": [
        "Tačno: Da, pomalo.",
        "Richtige Antwort: Da, pomalo."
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
      "prompt": "Poslušaj i izaberi izraz koji čuješ.",
      "accept": [
        "Ich spreche Deutsch."
      ],
      "explain": [
        "Tačno: Ich spreche Deutsch.",
        "Richtige Antwort: Ich spreche Deutsch."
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
      "prompt": "Poslušaj i izaberi izraz koji čuješ.",
      "accept": [
        "Ich spreche Serbisch."
      ],
      "explain": [
        "Tačno: Ich spreche Serbisch.",
        "Richtige Antwort: Ich spreche Serbisch."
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
      "prompt": "Složi nemački izraz za: Govorim nemački.",
      "accept": [
        "Ich spreche Deutsch."
      ],
      "explain": [
        "Tačno: Ich spreche Deutsch.",
        "Richtige Antwort: Ich spreche Deutsch."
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
      "prompt": "Složi nemački izraz za: Govorim srpski.",
      "accept": [
        "Ich spreche Serbisch."
      ],
      "explain": [
        "Tačno: Ich spreche Serbisch.",
        "Richtige Antwort: Ich spreche Serbisch."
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
      "prompt": "Izaberi ispravan nemački izraz za „Govoriš li engleski?”.",
      "accept": [
        "Sprichst du Englisch?"
      ],
      "explain": [
        "Tačno: Sprichst du Englisch?",
        "Richtige Antwort: Sprichst du Englisch?"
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
      "prompt": "Izaberi ispravan nemački izraz za „Da, pomalo.”.",
      "accept": [
        "Ja, ein bisschen."
      ],
      "explain": [
        "Tačno: Ja, ein bisschen.",
        "Richtige Antwort: Ja, ein bisschen."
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
    "Brojeve od nula do dvanaest učimo posebno. Od trinaest do devetnaest uglavnom se dodaje -zehn, uz izuzetke sechzehn i siebzehn.",
    "Zahlen von null bis zwanzig: Brojeve od nula do dvanaest učimo posebno. Od trinaest do devetnaest uglavnom se dodaje -zehn, uz izuzetke sechzehn i siebzehn."
  ],
  "example": "eins",
  "items": [
    {
      "id": "A1.1-M01-L06:q01",
      "kind": "fill",
      "prompt": "Šta znači „eins”?",
      "accept": [
        "jedan"
      ],
      "explain": [
        "Tačno: jedan",
        "Richtige Antwort: jedan"
      ],
      "options": [
        "jedan",
        "dva",
        "dvanaest"
      ]
    },
    {
      "id": "A1.1-M01-L06:q02",
      "kind": "fill",
      "prompt": "Šta znači „zwei”?",
      "accept": [
        "dva"
      ],
      "explain": [
        "Tačno: dva",
        "Richtige Antwort: dva"
      ],
      "options": [
        "dva",
        "dvanaest",
        "dvadeset"
      ]
    },
    {
      "id": "A1.1-M01-L06:q03",
      "kind": "fill",
      "prompt": "Šta znači „zwölf”?",
      "accept": [
        "dvanaest"
      ],
      "explain": [
        "Tačno: dvanaest",
        "Richtige Antwort: dvanaest"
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
      "prompt": "Šta znači „zwanzig”?",
      "accept": [
        "dvadeset"
      ],
      "explain": [
        "Tačno: dvadeset",
        "Richtige Antwort: dvadeset"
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
      "prompt": "Poslušaj i izaberi izraz koji čuješ.",
      "accept": [
        "eins"
      ],
      "explain": [
        "Tačno: eins",
        "Richtige Antwort: eins"
      ],
      "options": [
        "eins",
        "zwei",
        "zwölf"
      ],
      "audio": "a11-m01-l06-audio-01"
    },
    {
      "id": "A1.1-M01-L06:q06",
      "kind": "listen",
      "prompt": "Poslušaj i izaberi izraz koji čuješ.",
      "accept": [
        "zwei"
      ],
      "explain": [
        "Tačno: zwei",
        "Richtige Antwort: zwei"
      ],
      "options": [
        "zwei",
        "zwölf",
        "zwanzig"
      ],
      "audio": "a11-m01-l06-audio-02"
    },
    {
      "id": "A1.1-M01-L06:q07",
      "kind": "fill",
      "prompt": "Koja nemačka reč znači „jedan”?",
      "accept": [
        "eins"
      ],
      "explain": [
        "Tačno: eins",
        "Richtige Antwort: eins"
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
      "prompt": "Koja nemačka reč znači „dva”?",
      "accept": [
        "zwei"
      ],
      "explain": [
        "Tačno: zwei",
        "Richtige Antwort: zwei"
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
      "prompt": "Izaberi ispravan nemački izraz za „dvanaest”.",
      "accept": [
        "zwölf"
      ],
      "explain": [
        "Tačno: zwölf",
        "Richtige Antwort: zwölf"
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
      "prompt": "Izaberi ispravan nemački izraz za „dvadeset”.",
      "accept": [
        "zwanzig"
      ],
      "explain": [
        "Tačno: zwanzig",
        "Richtige Antwort: zwanzig"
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
    "Za pitanje kako se nešto piše kažemo Wie schreibt man das? Za spelovanje kažemo Kannst du das buchstabieren?",
    "Alphabet und Buchstabieren: Za pitanje kako se nešto piše kažemo Wie schreibt man das? Za spelovanje kažemo Kannst du das buchstabieren?"
  ],
  "example": "Wie schreibt man das?",
  "items": [
    {
      "id": "A1.1-M01-L07:q01",
      "kind": "fill",
      "prompt": "Šta znači „Wie schreibt man das?”?",
      "accept": [
        "Kako se to piše?"
      ],
      "explain": [
        "Tačno: Kako se to piše?",
        "Richtige Antwort: Kako se to piše?"
      ],
      "options": [
        "Kako se to piše?",
        "Možeš li to da speluješ?",
        "Moje ime je Mia."
      ]
    },
    {
      "id": "A1.1-M01-L07:q02",
      "kind": "fill",
      "prompt": "Šta znači „Kannst du das buchstabieren?”?",
      "accept": [
        "Možeš li to da speluješ?"
      ],
      "explain": [
        "Tačno: Možeš li to da speluješ?",
        "Richtige Antwort: Možeš li to da speluješ?"
      ],
      "options": [
        "Možeš li to da speluješ?",
        "Moje ime je Mia.",
        "Hvala!"
      ]
    },
    {
      "id": "A1.1-M01-L07:q03",
      "kind": "fill",
      "prompt": "Šta znači „Mein Name ist Mia.”?",
      "accept": [
        "Moje ime je Mia."
      ],
      "explain": [
        "Tačno: Moje ime je Mia.",
        "Richtige Antwort: Moje ime je Mia."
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
      "prompt": "Šta znači „Danke!”?",
      "accept": [
        "Hvala!"
      ],
      "explain": [
        "Tačno: Hvala!",
        "Richtige Antwort: Hvala!"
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
      "prompt": "Poslušaj i izaberi izraz koji čuješ.",
      "accept": [
        "Wie schreibt man das?"
      ],
      "explain": [
        "Tačno: Wie schreibt man das?",
        "Richtige Antwort: Wie schreibt man das?"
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
      "prompt": "Poslušaj i izaberi izraz koji čuješ.",
      "accept": [
        "Kannst du das buchstabieren?"
      ],
      "explain": [
        "Tačno: Kannst du das buchstabieren?",
        "Richtige Antwort: Kannst du das buchstabieren?"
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
      "prompt": "Složi nemački izraz za: Kako se to piše?",
      "accept": [
        "Wie schreibt man das?"
      ],
      "explain": [
        "Tačno: Wie schreibt man das?",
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
      "prompt": "Složi nemački izraz za: Možeš li to da speluješ?",
      "accept": [
        "Kannst du das buchstabieren?"
      ],
      "explain": [
        "Tačno: Kannst du das buchstabieren?",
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
      "prompt": "Izaberi ispravan nemački izraz za „Moje ime je Mia.”.",
      "accept": [
        "Mein Name ist Mia."
      ],
      "explain": [
        "Tačno: Mein Name ist Mia.",
        "Richtige Antwort: Mein Name ist Mia."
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
      "prompt": "Izaberi ispravan nemački izraz za „Hvala!”.",
      "accept": [
        "Danke!"
      ],
      "explain": [
        "Tačno: Danke!",
        "Richtige Antwort: Danke!"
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
    "Vorname je ime, Nachname prezime, Adresse adresa. Za mesto stanovanja kažemo Ich wohne in ... .",
    "Persönliche Angaben: Vorname je ime, Nachname prezime, Adresse adresa. Za mesto stanovanja kažemo Ich wohne in ... ."
  ],
  "example": "Ich wohne in München.",
  "items": [
    {
      "id": "A1.1-M01-L08:q01",
      "kind": "fill",
      "prompt": "Šta znači „Ich wohne in München.”?",
      "accept": [
        "Živim u Minhenu."
      ],
      "explain": [
        "Tačno: Živim u Minhenu.",
        "Richtige Antwort: Živim u Minhenu."
      ],
      "options": [
        "Živim u Minhenu.",
        "Moje ime je Sara.",
        "Moje prezime je Novak."
      ]
    },
    {
      "id": "A1.1-M01-L08:q02",
      "kind": "fill",
      "prompt": "Šta znači „Mein Vorname ist Sara.”?",
      "accept": [
        "Moje ime je Sara."
      ],
      "explain": [
        "Tačno: Moje ime je Sara.",
        "Richtige Antwort: Moje ime je Sara."
      ],
      "options": [
        "Moje ime je Sara.",
        "Moje prezime je Novak.",
        "Kako se zoveš?"
      ]
    },
    {
      "id": "A1.1-M01-L08:q03",
      "kind": "fill",
      "prompt": "Šta znači „Mein Nachname ist Novak.”?",
      "accept": [
        "Moje prezime je Novak."
      ],
      "explain": [
        "Tačno: Moje prezime je Novak.",
        "Richtige Antwort: Moje prezime je Novak."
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
      "prompt": "Šta znači „Wie heißt du?”?",
      "accept": [
        "Kako se zoveš?"
      ],
      "explain": [
        "Tačno: Kako se zoveš?",
        "Richtige Antwort: Kako se zoveš?"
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
      "prompt": "Poslušaj i izaberi izraz koji čuješ.",
      "accept": [
        "Ich wohne in München."
      ],
      "explain": [
        "Tačno: Ich wohne in München.",
        "Richtige Antwort: Ich wohne in München."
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
      "prompt": "Poslušaj i izaberi izraz koji čuješ.",
      "accept": [
        "Mein Vorname ist Sara."
      ],
      "explain": [
        "Tačno: Mein Vorname ist Sara.",
        "Richtige Antwort: Mein Vorname ist Sara."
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
      "prompt": "Složi nemački izraz za: Živim u Minhenu.",
      "accept": [
        "Ich wohne in München."
      ],
      "explain": [
        "Tačno: Ich wohne in München.",
        "Richtige Antwort: Ich wohne in München."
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
      "prompt": "Složi nemački izraz za: Moje ime je Sara.",
      "accept": [
        "Mein Vorname ist Sara."
      ],
      "explain": [
        "Tačno: Mein Vorname ist Sara.",
        "Richtige Antwort: Mein Vorname ist Sara."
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
      "prompt": "Izaberi ispravan nemački izraz za „Moje prezime je Novak.”.",
      "accept": [
        "Mein Nachname ist Novak."
      ],
      "explain": [
        "Tačno: Mein Nachname ist Novak.",
        "Richtige Antwort: Mein Nachname ist Novak."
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
      "prompt": "Izaberi ispravan nemački izraz za „Kako se zoveš?”.",
      "accept": [
        "Wie heißt du?"
      ],
      "explain": [
        "Tačno: Wie heißt du?",
        "Richtige Antwort: Wie heißt du?"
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
    "Na kursu možemo reći Ich bin neu hier i Ich lerne Deutsch. Posle predstavljanja prirodno je Freut mich!",
    "Kennenlernen im Kurs: Na kursu možemo reći Ich bin neu hier i Ich lerne Deutsch. Posle predstavljanja prirodno je Freut mich!"
  ],
  "example": "Hallo, ich bin neu hier.",
  "items": [
    {
      "id": "A1.1-M01-L09:q01",
      "kind": "fill",
      "prompt": "Šta znači „Hallo, ich bin neu hier.”?",
      "accept": [
        "Zdravo, nov/a sam ovde."
      ],
      "explain": [
        "Tačno: Zdravo, nov/a sam ovde.",
        "Richtige Antwort: Zdravo, nov/a sam ovde."
      ],
      "options": [
        "Zdravo, nov/a sam ovde.",
        "Učim nemački.",
        "Zovem se Lina."
      ]
    },
    {
      "id": "A1.1-M01-L09:q02",
      "kind": "fill",
      "prompt": "Šta znači „Ich lerne Deutsch.”?",
      "accept": [
        "Učim nemački."
      ],
      "explain": [
        "Tačno: Učim nemački.",
        "Richtige Antwort: Učim nemački."
      ],
      "options": [
        "Učim nemački.",
        "Zovem se Lina.",
        "Drago mi je!"
      ]
    },
    {
      "id": "A1.1-M01-L09:q03",
      "kind": "fill",
      "prompt": "Šta znači „Ich heiße Lina.”?",
      "accept": [
        "Zovem se Lina."
      ],
      "explain": [
        "Tačno: Zovem se Lina.",
        "Richtige Antwort: Zovem se Lina."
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
      "prompt": "Šta znači „Freut mich!”?",
      "accept": [
        "Drago mi je!"
      ],
      "explain": [
        "Tačno: Drago mi je!",
        "Richtige Antwort: Drago mi je!"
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
      "prompt": "Poslušaj i izaberi izraz koji čuješ.",
      "accept": [
        "Hallo, ich bin neu hier."
      ],
      "explain": [
        "Tačno: Hallo, ich bin neu hier.",
        "Richtige Antwort: Hallo, ich bin neu hier."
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
      "prompt": "Poslušaj i izaberi izraz koji čuješ.",
      "accept": [
        "Ich lerne Deutsch."
      ],
      "explain": [
        "Tačno: Ich lerne Deutsch.",
        "Richtige Antwort: Ich lerne Deutsch."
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
      "prompt": "Složi nemački izraz za: Zdravo, nov/a sam ovde.",
      "accept": [
        "Hallo, ich bin neu hier."
      ],
      "explain": [
        "Tačno: Hallo, ich bin neu hier.",
        "Richtige Antwort: Hallo, ich bin neu hier."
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
      "prompt": "Složi nemački izraz za: Učim nemački.",
      "accept": [
        "Ich lerne Deutsch."
      ],
      "explain": [
        "Tačno: Ich lerne Deutsch.",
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
      "prompt": "Izaberi ispravan nemački izraz za „Zovem se Lina.”.",
      "accept": [
        "Ich heiße Lina."
      ],
      "explain": [
        "Tačno: Ich heiße Lina.",
        "Richtige Antwort: Ich heiße Lina."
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
      "prompt": "Izaberi ispravan nemački izraz za „Drago mi je!”.",
      "accept": [
        "Freut mich!"
      ],
      "explain": [
        "Tačno: Freut mich!",
        "Richtige Antwort: Freut mich!"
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
    "Kratak razgovor spaja pozdrav, ime, poreklo i rastanak. Und du? omogućava da uzvratiš pitanje.",
    "Ein kurzes Kennenlerngespräch: Kratak razgovor spaja pozdrav, ime, poreklo i rastanak. Und du? omogućava da uzvratiš pitanje."
  ],
  "example": "Hallo! Wie heißt du?",
  "items": [
    {
      "id": "A1.1-M01-L10:q01",
      "kind": "fill",
      "prompt": "Šta znači „Hallo! Wie heißt du?”?",
      "accept": [
        "Zdravo! Kako se zoveš?"
      ],
      "explain": [
        "Tačno: Zdravo! Kako se zoveš?",
        "Richtige Antwort: Zdravo! Kako se zoveš?"
      ],
      "options": [
        "Zdravo! Kako se zoveš?",
        "Zovem se Tom. A ti?",
        "Odakle dolaziš?"
      ]
    },
    {
      "id": "A1.1-M01-L10:q02",
      "kind": "fill",
      "prompt": "Šta znači „Ich heiße Tom. Und du?”?",
      "accept": [
        "Zovem se Tom. A ti?"
      ],
      "explain": [
        "Tačno: Zovem se Tom. A ti?",
        "Richtige Antwort: Zovem se Tom. A ti?"
      ],
      "options": [
        "Zovem se Tom. A ti?",
        "Odakle dolaziš?",
        "Vidimo se sutra!"
      ]
    },
    {
      "id": "A1.1-M01-L10:q03",
      "kind": "fill",
      "prompt": "Šta znači „Woher kommst du?”?",
      "accept": [
        "Odakle dolaziš?"
      ],
      "explain": [
        "Tačno: Odakle dolaziš?",
        "Richtige Antwort: Odakle dolaziš?"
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
      "prompt": "Šta znači „Bis morgen!”?",
      "accept": [
        "Vidimo se sutra!"
      ],
      "explain": [
        "Tačno: Vidimo se sutra!",
        "Richtige Antwort: Vidimo se sutra!"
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
      "prompt": "Poslušaj i izaberi izraz koji čuješ.",
      "accept": [
        "Hallo! Wie heißt du?"
      ],
      "explain": [
        "Tačno: Hallo! Wie heißt du?",
        "Richtige Antwort: Hallo! Wie heißt du?"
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
      "prompt": "Poslušaj i izaberi izraz koji čuješ.",
      "accept": [
        "Ich heiße Tom. Und du?"
      ],
      "explain": [
        "Tačno: Ich heiße Tom. Und du?",
        "Richtige Antwort: Ich heiße Tom. Und du?"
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
      "prompt": "Složi nemački izraz za: Zdravo! Kako se zoveš?",
      "accept": [
        "Hallo! Wie heißt du?"
      ],
      "explain": [
        "Tačno: Hallo! Wie heißt du?",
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
      "prompt": "Složi nemački izraz za: Zovem se Tom. A ti?",
      "accept": [
        "Ich heiße Tom. Und du?"
      ],
      "explain": [
        "Tačno: Ich heiße Tom. Und du?",
        "Richtige Antwort: Ich heiße Tom. Und du?"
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
      "prompt": "Izaberi ispravan nemački izraz za „Odakle dolaziš?”.",
      "accept": [
        "Woher kommst du?"
      ],
      "explain": [
        "Tačno: Woher kommst du?",
        "Richtige Antwort: Woher kommst du?"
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
      "prompt": "Izaberi ispravan nemački izraz za „Vidimo se sutra!”.",
      "accept": [
        "Bis morgen!"
      ],
      "explain": [
        "Tačno: Bis morgen!",
        "Richtige Antwort: Bis morgen!"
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
