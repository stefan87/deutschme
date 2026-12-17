import type { GrammarExcelLesson } from "./grammar-a11-module1-import";
import { b12Sessions } from "./b12-sessions";
import { contextualizeLessonVocabulary } from "./lesson-vocabulary-prompts";
import { repairB1GrammarModules } from "./grammar-b1-content";

export type GrammarB12Module = {id:string;title:string;lessons:GrammarExcelLesson[]};
const rawGrammarB12Modules: GrammarB12Module[] = [
  {
    "id": "grammar-b12-m01",
    "title": "Život u Nemačkoj i integracija",
    "lessons": [
      {
        "id": "grammar-b12-m01-l01",
        "title": "Svakodnevica u Nemačkoj",
        "description": "Gramatika i jezik u kontekstu teme „Svakodnevica u Nemačkoj“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Svakodnevica u Nemačkoj“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte svakodnevica u nemačkoj genauer verstehen. – Želim bolje da razumem: Svakodnevica u Nemačkoj.",
              "• Weil ich svakodnevica u nemačkoj wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m01-l02",
        "title": "Kulturne razlike",
        "description": "Gramatika i jezik u kontekstu teme „Kulturne razlike“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Kulturne razlike“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte kulturne razlike genauer verstehen. – Želim bolje da razumem: Kulturne razlike.",
              "• Weil ich kulturne razlike wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m01-l03",
        "title": "Pravila i običaji",
        "description": "Gramatika i jezik u kontekstu teme „Pravila i običaji“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Pravila i običaji“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte pravila i običaji genauer verstehen. – Želim bolje da razumem: Pravila i običaji.",
              "• Weil ich pravila i običaji wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m01-l04",
        "title": "Institucije i nadležnosti",
        "description": "Gramatika i jezik u kontekstu teme „Institucije i nadležnosti“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Institucije i nadležnosti“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte institucije i nadležnosti genauer verstehen. – Želim bolje da razumem: Institucije i nadležnosti.",
              "• Weil ich institucije i nadležnosti wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m01-l05",
        "title": "Integracija i učešće",
        "description": "Gramatika i jezik u kontekstu teme „Integracija i učešće“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Integracija i učešće“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte integracija i učešće genauer verstehen. – Želim bolje da razumem: Integracija i učešće.",
              "• Weil ich integracija i učešće wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m01-l06",
        "title": "Priznavanje kvalifikacija",
        "description": "Gramatika i jezik u kontekstu teme „Priznavanje kvalifikacija“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Priznavanje kvalifikacija“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte priznavanje kvalifikacija genauer verstehen. – Želim bolje da razumem: Priznavanje kvalifikacija.",
              "• Weil ich priznavanje kvalifikacija wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m01-l07",
        "title": "Obrazovne i radne mogućnosti",
        "description": "Gramatika i jezik u kontekstu teme „Obrazovne i radne mogućnosti“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Obrazovne i radne mogućnosti“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte obrazovne i radne mogućnosti genauer verstehen. – Želim bolje da razumem: Obrazovne i radne mogućnosti.",
              "• Weil ich obrazovne i radne mogućnosti wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m01-l08",
        "title": "Međukulturni nesporazumi",
        "description": "Gramatika i jezik u kontekstu teme „Međukulturni nesporazumi“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Međukulturni nesporazumi“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte međukulturni nesporazumi genauer verstehen. – Želim bolje da razumem: Međukulturni nesporazumi.",
              "• Weil ich međukulturni nesporazumi wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m01-l09",
        "title": "Traženje informacija od institucija",
        "description": "Gramatika i jezik u kontekstu teme „Traženje informacija od institucija“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Traženje informacija od institucija“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte traženje informacija od institucija genauer verstehen. – Želim bolje da razumem: Traženje informacija od institucija.",
              "• Weil ich traženje informacija od institucija wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m01-l10",
        "title": "Prezentacija iskustva integracije",
        "description": "Gramatika i jezik u kontekstu teme „Prezentacija iskustva integracije“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Prezentacija iskustva integracije“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte prezentacija iskustva integracije genauer verstehen. – Želim bolje da razumem: Prezentacija iskustva integracije.",
              "• Weil ich prezentacija iskustva integracije wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-b12-m02",
    "title": "Profesionalna komunikacija",
    "lessons": [
      {
        "id": "grammar-b12-m02-l01",
        "title": "Formalna poslovna komunikacija",
        "description": "Gramatika i jezik u kontekstu teme „Formalna poslovna komunikacija“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Formalna poslovna komunikacija“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte formalna poslovna komunikacija genauer verstehen. – Želim bolje da razumem: Formalna poslovna komunikacija.",
              "• Weil ich formalna poslovna komunikacija wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m02-l02",
        "title": "Poslovni imejl",
        "description": "Gramatika i jezik u kontekstu teme „Poslovni imejl“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Poslovni imejl“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte poslovni imejl genauer verstehen. – Želim bolje da razumem: Poslovni imejl.",
              "• Weil ich poslovni imejl wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m02-l03",
        "title": "Telefonski razgovor na poslu",
        "description": "Gramatika i jezik u kontekstu teme „Telefonski razgovor na poslu“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Telefonski razgovor na poslu“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte telefonski razgovor na poslu genauer verstehen. – Želim bolje da razumem: Telefonski razgovor na poslu.",
              "• Weil ich telefonski razgovor na poslu wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m02-l04",
        "title": "Organizovanje sastanka",
        "description": "Gramatika i jezik u kontekstu teme „Organizovanje sastanka“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Organizovanje sastanka“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte organizovanje sastanka genauer verstehen. – Želim bolje da razumem: Organizovanje sastanka.",
              "• Weil ich organizovanje sastanka wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m02-l05",
        "title": "Vođenje zapisnika",
        "description": "Gramatika i jezik u kontekstu teme „Vođenje zapisnika“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Vođenje zapisnika“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte vođenje zapisnika genauer verstehen. – Želim bolje da razumem: Vođenje zapisnika.",
              "• Weil ich vođenje zapisnika wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m02-l06",
        "title": "Raspodela zadataka",
        "description": "Gramatika i jezik u kontekstu teme „Raspodela zadataka“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Raspodela zadataka“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte raspodela zadataka genauer verstehen. – Želim bolje da razumem: Raspodela zadataka.",
              "• Weil ich raspodela zadataka wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m02-l07",
        "title": "Davanje povratne informacije",
        "description": "Gramatika i jezik u kontekstu teme „Davanje povratne informacije“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Davanje povratne informacije“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte davanje povratne informacije genauer verstehen. – Želim bolje da razumem: Davanje povratne informacije.",
              "• Weil ich davanje povratne informacije wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m02-l08",
        "title": "Rešavanje konflikta u timu",
        "description": "Gramatika i jezik u kontekstu teme „Rešavanje konflikta u timu“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Rešavanje konflikta u timu“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte rešavanje konflikta u timu genauer verstehen. – Želim bolje da razumem: Rešavanje konflikta u timu.",
              "• Weil ich rešavanje konflikta u timu wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m02-l09",
        "title": "Prezentovanje rezultata",
        "description": "Gramatika i jezik u kontekstu teme „Prezentovanje rezultata“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Prezentovanje rezultata“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte prezentovanje rezultata genauer verstehen. – Želim bolje da razumem: Prezentovanje rezultata.",
              "• Weil ich prezentovanje rezultata wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m02-l10",
        "title": "Pisanje poslovnog izveštaja",
        "description": "Gramatika i jezik u kontekstu teme „Pisanje poslovnog izveštaja“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Pisanje poslovnog izveštaja“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte pisanje poslovnog izveštaja genauer verstehen. – Želim bolje da razumem: Pisanje poslovnog izveštaja.",
              "• Weil ich pisanje poslovnog izveštaja wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-b12-m03",
    "title": "Zdravlje, sistem i osiguranje",
    "lessons": [
      {
        "id": "grammar-b12-m03-l01",
        "title": "Zdravstveni sistem",
        "description": "Gramatika i jezik u kontekstu teme „Zdravstveni sistem“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Zdravstveni sistem“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte zdravstveni sistem genauer verstehen. – Želim bolje da razumem: Zdravstveni sistem.",
              "• Weil ich zdravstveni sistem wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m03-l02",
        "title": "Specijalistički pregled",
        "description": "Gramatika i jezik u kontekstu teme „Specijalistički pregled“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Specijalistički pregled“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte specijalistički pregled genauer verstehen. – Želim bolje da razumem: Specijalistički pregled.",
              "• Weil ich specijalistički pregled wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m03-l03",
        "title": "Opis tegoba i istorije problema",
        "description": "Gramatika i jezik u kontekstu teme „Opis tegoba i istorije problema“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Opis tegoba i istorije problema“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte opis tegoba i istorije problema genauer verstehen. – Želim bolje da razumem: Opis tegoba i istorije problema.",
              "• Weil ich opis tegoba i istorije problema wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m03-l04",
        "title": "Preventivni pregledi",
        "description": "Gramatika i jezik u kontekstu teme „Preventivni pregledi“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Preventivni pregledi“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte preventivni pregledi genauer verstehen. – Želim bolje da razumem: Preventivni pregledi.",
              "• Weil ich preventivni pregledi wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m03-l05",
        "title": "Zdravstveno osiguranje",
        "description": "Gramatika i jezik u kontekstu teme „Zdravstveno osiguranje“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Zdravstveno osiguranje“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte zdravstveno osiguranje genauer verstehen. – Želim bolje da razumem: Zdravstveno osiguranje.",
              "• Weil ich zdravstveno osiguranje wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m03-l06",
        "title": "Prijava nezgode",
        "description": "Gramatika i jezik u kontekstu teme „Prijava nezgode“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Prijava nezgode“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte prijava nezgode genauer verstehen. – Želim bolje da razumem: Prijava nezgode.",
              "• Weil ich prijava nezgode wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m03-l07",
        "title": "Bolovanje i odsustvo",
        "description": "Gramatika i jezik u kontekstu teme „Bolovanje i odsustvo“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Bolovanje i odsustvo“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte bolovanje i odsustvo genauer verstehen. – Želim bolje da razumem: Bolovanje i odsustvo.",
              "• Weil ich bolovanje i odsustvo wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m03-l08",
        "title": "Saveti i preporuke",
        "description": "Gramatika i jezik u kontekstu teme „Saveti i preporuke“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Saveti i preporuke“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte saveti i preporuke genauer verstehen. – Želim bolje da razumem: Saveti i preporuke.",
              "• Weil ich saveti i preporuke wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m03-l09",
        "title": "Razumevanje informativnog teksta",
        "description": "Gramatika i jezik u kontekstu teme „Razumevanje informativnog teksta“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Razumevanje informativnog teksta“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte razumevanje informativnog teksta genauer verstehen. – Želim bolje da razumem: Razumevanje informativnog teksta.",
              "• Weil ich razumevanje informativnog teksta wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m03-l10",
        "title": "Formalni upit zdravstvenoj službi",
        "description": "Gramatika i jezik u kontekstu teme „Formalni upit zdravstvenoj službi“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Formalni upit zdravstvenoj službi“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte formalni upit zdravstvenoj službi genauer verstehen. – Želim bolje da razumem: Formalni upit zdravstvenoj službi.",
              "• Weil ich formalni upit zdravstvenoj službi wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-b12-m04",
    "title": "Nauka, tehnologija i svakodnevica",
    "lessons": [
      {
        "id": "grammar-b12-m04-l01",
        "title": "Digitalne usluge",
        "description": "Gramatika i jezik u kontekstu teme „Digitalne usluge“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Digitalne usluge“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte digitalne usluge genauer verstehen. – Želim bolje da razumem: Digitalne usluge.",
              "• Weil ich digitalne usluge wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m04-l02",
        "title": "Veštačka inteligencija – osnovna diskusija",
        "description": "Gramatika i jezik u kontekstu teme „Veštačka inteligencija – osnovna diskusija“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Veštačka inteligencija – osnovna diskusija“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte veštačka inteligencija – osnovna diskusija genauer verstehen. – Želim bolje da razumem: Veštačka inteligencija – osnovna diskusija.",
              "• Weil ich veštačka inteligencija – osnovna diskusija wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m04-l03",
        "title": "Privatnost podataka",
        "description": "Gramatika i jezik u kontekstu teme „Privatnost podataka“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Privatnost podataka“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte privatnost podataka genauer verstehen. – Želim bolje da razumem: Privatnost podataka.",
              "• Weil ich privatnost podataka wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m04-l04",
        "title": "Bezbednost na internetu",
        "description": "Gramatika i jezik u kontekstu teme „Bezbednost na internetu“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Bezbednost na internetu“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte bezbednost na internetu genauer verstehen. – Želim bolje da razumem: Bezbednost na internetu.",
              "• Weil ich bezbednost na internetu wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m04-l05",
        "title": "Tehnologija na radnom mestu",
        "description": "Gramatika i jezik u kontekstu teme „Tehnologija na radnom mestu“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Tehnologija na radnom mestu“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte tehnologija na radnom mestu genauer verstehen. – Želim bolje da razumem: Tehnologija na radnom mestu.",
              "• Weil ich tehnologija na radnom mestu wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m04-l06",
        "title": "Tehnički problem i podrška",
        "description": "Gramatika i jezik u kontekstu teme „Tehnički problem i podrška“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Tehnički problem i podrška“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte tehnički problem i podrška genauer verstehen. – Želim bolje da razumem: Tehnički problem i podrška.",
              "• Weil ich tehnički problem i podrška wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m04-l07",
        "title": "Prednosti i rizici digitalizacije",
        "description": "Gramatika i jezik u kontekstu teme „Prednosti i rizici digitalizacije“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Prednosti i rizici digitalizacije“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte prednosti i rizici digitalizacije genauer verstehen. – Želim bolje da razumem: Prednosti i rizici digitalizacije.",
              "• Weil ich prednosti i rizici digitalizacije wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m04-l08",
        "title": "Opis procesa",
        "description": "Gramatika i jezik u kontekstu teme „Opis procesa“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Opis procesa“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte opis procesa genauer verstehen. – Želim bolje da razumem: Opis procesa.",
              "• Weil ich opis procesa wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m04-l09",
        "title": "Predviđanje tehnoloških promena",
        "description": "Gramatika i jezik u kontekstu teme „Predviđanje tehnoloških promena“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Predviđanje tehnoloških promena“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte predviđanje tehnoloških promena genauer verstehen. – Želim bolje da razumem: Predviđanje tehnoloških promena.",
              "• Weil ich predviđanje tehnoloških promena wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m04-l10",
        "title": "Argumentovanje o tehnologiji",
        "description": "Gramatika i jezik u kontekstu teme „Argumentovanje o tehnologiji“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Argumentovanje o tehnologiji“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte argumentovanje o tehnologiji genauer verstehen. – Želim bolje da razumem: Argumentovanje o tehnologiji.",
              "• Weil ich argumentovanje o tehnologiji wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-b12-m05",
    "title": "Društvo i međuljudski odnosi",
    "lessons": [
      {
        "id": "grammar-b12-m05-l01",
        "title": "Društvene promene",
        "description": "Gramatika i jezik u kontekstu teme „Društvene promene“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Društvene promene“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte društvene promene genauer verstehen. – Želim bolje da razumem: Društvene promene.",
              "• Weil ich društvene promene wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m05-l02",
        "title": "Generacijske razlike",
        "description": "Gramatika i jezik u kontekstu teme „Generacijske razlike“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Generacijske razlike“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte generacijske razlike genauer verstehen. – Želim bolje da razumem: Generacijske razlike.",
              "• Weil ich generacijske razlike wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m05-l03",
        "title": "Ravnopravnost",
        "description": "Gramatika i jezik u kontekstu teme „Ravnopravnost“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Ravnopravnost“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte ravnopravnost genauer verstehen. – Želim bolje da razumem: Ravnopravnost.",
              "• Weil ich ravnopravnost wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m05-l04",
        "title": "Volontiranje i solidarnost",
        "description": "Gramatika i jezik u kontekstu teme „Volontiranje i solidarnost“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Volontiranje i solidarnost“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte volontiranje i solidarnost genauer verstehen. – Želim bolje da razumem: Volontiranje i solidarnost.",
              "• Weil ich volontiranje i solidarnost wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m05-l05",
        "title": "Socijalni izazovi",
        "description": "Gramatika i jezik u kontekstu teme „Socijalni izazovi“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Socijalni izazovi“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte socijalni izazovi genauer verstehen. – Želim bolje da razumem: Socijalni izazovi.",
              "• Weil ich socijalni izazovi wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m05-l06",
        "title": "Učešće u zajednici",
        "description": "Gramatika i jezik u kontekstu teme „Učešće u zajednici“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Učešće u zajednici“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte učešće u zajednici genauer verstehen. – Želim bolje da razumem: Učešće u zajednici.",
              "• Weil ich učešće u zajednici wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m05-l07",
        "title": "Konflikti i medijacija",
        "description": "Gramatika i jezik u kontekstu teme „Konflikti i medijacija“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Konflikti i medijacija“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte konflikti i medijacija genauer verstehen. – Želim bolje da razumem: Konflikti i medijacija.",
              "• Weil ich konflikti i medijacija wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m05-l08",
        "title": "Stavovi i vrednosti",
        "description": "Gramatika i jezik u kontekstu teme „Stavovi i vrednosti“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Stavovi i vrednosti“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte stavovi i vrednosti genauer verstehen. – Želim bolje da razumem: Stavovi i vrednosti.",
              "• Weil ich stavovi i vrednosti wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m05-l09",
        "title": "Diskusija o društvenom pitanju",
        "description": "Gramatika i jezik u kontekstu teme „Diskusija o društvenom pitanju“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Diskusija o društvenom pitanju“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte diskusija o društvenom pitanju genauer verstehen. – Želim bolje da razumem: Diskusija o društvenom pitanju.",
              "• Weil ich diskusija o društvenom pitanju wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m05-l10",
        "title": "Pisanje komentara",
        "description": "Gramatika i jezik u kontekstu teme „Pisanje komentara“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Pisanje komentara“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte pisanje komentara genauer verstehen. – Želim bolje da razumem: Pisanje komentara.",
              "• Weil ich pisanje komentara wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-b12-m06",
    "title": "Obrazovanje i profesionalno usavršavanje",
    "lessons": [
      {
        "id": "grammar-b12-m06-l01",
        "title": "Doživotno učenje",
        "description": "Gramatika i jezik u kontekstu teme „Doživotno učenje“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Doživotno učenje“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte doživotno učenje genauer verstehen. – Želim bolje da razumem: Doživotno učenje.",
              "• Weil ich doživotno učenje wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m06-l02",
        "title": "Stručno obrazovanje",
        "description": "Gramatika i jezik u kontekstu teme „Stručno obrazovanje“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Stručno obrazovanje“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte stručno obrazovanje genauer verstehen. – Želim bolje da razumem: Stručno obrazovanje.",
              "• Weil ich stručno obrazovanje wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m06-l03",
        "title": "Kvalifikacije i kompetencije",
        "description": "Gramatika i jezik u kontekstu teme „Kvalifikacije i kompetencije“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Kvalifikacije i kompetencije“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte kvalifikacije i kompetencije genauer verstehen. – Želim bolje da razumem: Kvalifikacije i kompetencije.",
              "• Weil ich kvalifikacije i kompetencije wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m06-l04",
        "title": "Online obrazovanje",
        "description": "Gramatika i jezik u kontekstu teme „Online obrazovanje“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Online obrazovanje“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte online obrazovanje genauer verstehen. – Želim bolje da razumem: Online obrazovanje.",
              "• Weil ich online obrazovanje wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m06-l05",
        "title": "Plan razvoja veština",
        "description": "Gramatika i jezik u kontekstu teme „Plan razvoja veština“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Plan razvoja veština“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte plan razvoja veština genauer verstehen. – Želim bolje da razumem: Plan razvoja veština.",
              "• Weil ich plan razvoja veština wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m06-l06",
        "title": "Prijava na program",
        "description": "Gramatika i jezik u kontekstu teme „Prijava na program“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Prijava na program“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte prijava na program genauer verstehen. – Želim bolje da razumem: Prijava na program.",
              "• Weil ich prijava na program wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m06-l07",
        "title": "Evaluacija obuke",
        "description": "Gramatika i jezik u kontekstu teme „Evaluacija obuke“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Evaluacija obuke“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte evaluacija obuke genauer verstehen. – Želim bolje da razumem: Evaluacija obuke.",
              "• Weil ich evaluacija obuke wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m06-l08",
        "title": "Učenje na radnom mestu",
        "description": "Gramatika i jezik u kontekstu teme „Učenje na radnom mestu“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Učenje na radnom mestu“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte učenje na radnom mestu genauer verstehen. – Želim bolje da razumem: Učenje na radnom mestu.",
              "• Weil ich učenje na radnom mestu wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m06-l09",
        "title": "Prezentacija obrazovnog puta",
        "description": "Gramatika i jezik u kontekstu teme „Prezentacija obrazovnog puta“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Prezentacija obrazovnog puta“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte prezentacija obrazovnog puta genauer verstehen. – Želim bolje da razumem: Prezentacija obrazovnog puta.",
              "• Weil ich prezentacija obrazovnog puta wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m06-l10",
        "title": "Argumentovano poređenje programa",
        "description": "Gramatika i jezik u kontekstu teme „Argumentovano poređenje programa“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Argumentovano poređenje programa“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte argumentovano poređenje programa genauer verstehen. – Želim bolje da razumem: Argumentovano poređenje programa.",
              "• Weil ich argumentovano poređenje programa wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-b12-m07",
    "title": "Statistike, grafikoni i informacije",
    "lessons": [
      {
        "id": "grammar-b12-m07-l01",
        "title": "Čitanje tabela",
        "description": "Gramatika i jezik u kontekstu teme „Čitanje tabela“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Čitanje tabela“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte čitanje tabela genauer verstehen. – Želim bolje da razumem: Čitanje tabela.",
              "• Weil ich čitanje tabela wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m07-l02",
        "title": "Opis grafikona",
        "description": "Gramatika i jezik u kontekstu teme „Opis grafikona“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Opis grafikona“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte opis grafikona genauer verstehen. – Želim bolje da razumem: Opis grafikona.",
              "• Weil ich opis grafikona wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m07-l03",
        "title": "Procenti i promene",
        "description": "Gramatika i jezik u kontekstu teme „Procenti i promene“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Procenti i promene“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte procenti i promene genauer verstehen. – Želim bolje da razumem: Procenti i promene.",
              "• Weil ich procenti i promene wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m07-l04",
        "title": "Poređenje podataka",
        "description": "Gramatika i jezik u kontekstu teme „Poređenje podataka“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Poređenje podataka“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte poređenje podataka genauer verstehen. – Želim bolje da razumem: Poređenje podataka.",
              "• Weil ich poređenje podataka wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m07-l05",
        "title": "Trendovi tokom vremena",
        "description": "Gramatika i jezik u kontekstu teme „Trendovi tokom vremena“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Trendovi tokom vremena“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte trendovi tokom vremena genauer verstehen. – Želim bolje da razumem: Trendovi tokom vremena.",
              "• Weil ich trendovi tokom vremena wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m07-l06",
        "title": "Izdvajanje ključnih informacija",
        "description": "Gramatika i jezik u kontekstu teme „Izdvajanje ključnih informacija“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Izdvajanje ključnih informacija“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte izdvajanje ključnih informacija genauer verstehen. – Želim bolje da razumem: Izdvajanje ključnih informacija.",
              "• Weil ich izdvajanje ključnih informacija wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m07-l07",
        "title": "Provera izvora podataka",
        "description": "Gramatika i jezik u kontekstu teme „Provera izvora podataka“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Provera izvora podataka“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte provera izvora podataka genauer verstehen. – Želim bolje da razumem: Provera izvora podataka.",
              "• Weil ich provera izvora podataka wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m07-l08",
        "title": "Usmeno predstavljanje statistike",
        "description": "Gramatika i jezik u kontekstu teme „Usmeno predstavljanje statistike“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Usmeno predstavljanje statistike“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte usmeno predstavljanje statistike genauer verstehen. – Želim bolje da razumem: Usmeno predstavljanje statistike.",
              "• Weil ich usmeno predstavljanje statistike wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m07-l09",
        "title": "Pisanje sažetka podataka",
        "description": "Gramatika i jezik u kontekstu teme „Pisanje sažetka podataka“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Pisanje sažetka podataka“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte pisanje sažetka podataka genauer verstehen. – Želim bolje da razumem: Pisanje sažetka podataka.",
              "• Weil ich pisanje sažetka podataka wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m07-l10",
        "title": "Tumačenje rezultata",
        "description": "Gramatika i jezik u kontekstu teme „Tumačenje rezultata“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Tumačenje rezultata“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte tumačenje rezultata genauer verstehen. – Želim bolje da razumem: Tumačenje rezultata.",
              "• Weil ich tumačenje rezultata wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-b12-m08",
    "title": "Mišljenje, argumentacija i debata",
    "lessons": [
      {
        "id": "grammar-b12-m08-l01",
        "title": "Jasno iznošenje stava",
        "description": "Gramatika i jezik u kontekstu teme „Jasno iznošenje stava“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Jasno iznošenje stava“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte jasno iznošenje stava genauer verstehen. – Želim bolje da razumem: Jasno iznošenje stava.",
              "• Weil ich jasno iznošenje stava wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m08-l02",
        "title": "Obrazlaganje mišljenja",
        "description": "Gramatika i jezik u kontekstu teme „Obrazlaganje mišljenja“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Obrazlaganje mišljenja“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte obrazlaganje mišljenja genauer verstehen. – Želim bolje da razumem: Obrazlaganje mišljenja.",
              "• Weil ich obrazlaganje mišljenja wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m08-l03",
        "title": "Primeri i dokazi",
        "description": "Gramatika i jezik u kontekstu teme „Primeri i dokazi“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Primeri i dokazi“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte primeri i dokazi genauer verstehen. – Želim bolje da razumem: Primeri i dokazi.",
              "• Weil ich primeri i dokazi wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m08-l04",
        "title": "Slaganje i protivljenje",
        "description": "Gramatika i jezik u kontekstu teme „Slaganje i protivljenje“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Slaganje i protivljenje“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte slaganje i protivljenje genauer verstehen. – Želim bolje da razumem: Slaganje i protivljenje.",
              "• Weil ich slaganje i protivljenje wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m08-l05",
        "title": "Uvažavanje suprotnog mišljenja",
        "description": "Gramatika i jezik u kontekstu teme „Uvažavanje suprotnog mišljenja“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Uvažavanje suprotnog mišljenja“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte uvažavanje suprotnog mišljenja genauer verstehen. – Želim bolje da razumem: Uvažavanje suprotnog mišljenja.",
              "• Weil ich uvažavanje suprotnog mišljenja wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m08-l06",
        "title": "Prednosti i nedostaci",
        "description": "Gramatika i jezik u kontekstu teme „Prednosti i nedostaci“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Prednosti i nedostaci“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte prednosti i nedostaci genauer verstehen. – Želim bolje da razumem: Prednosti i nedostaci.",
              "• Weil ich prednosti i nedostaci wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m08-l07",
        "title": "Strukturisanje debate",
        "description": "Gramatika i jezik u kontekstu teme „Strukturisanje debate“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Strukturisanje debate“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte strukturisanje debate genauer verstehen. – Želim bolje da razumem: Strukturisanje debate.",
              "• Weil ich strukturisanje debate wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m08-l08",
        "title": "Odgovor na prigovor",
        "description": "Gramatika i jezik u kontekstu teme „Odgovor na prigovor“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Odgovor na prigovor“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte odgovor na prigovor genauer verstehen. – Želim bolje da razumem: Odgovor na prigovor.",
              "• Weil ich odgovor na prigovor wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m08-l09",
        "title": "Zaključak rasprave",
        "description": "Gramatika i jezik u kontekstu teme „Zaključak rasprave“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Zaključak rasprave“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte zaključak rasprave genauer verstehen. – Želim bolje da razumem: Zaključak rasprave.",
              "• Weil ich zaključak rasprave wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m08-l10",
        "title": "Pisanje argumentovanog teksta",
        "description": "Gramatika i jezik u kontekstu teme „Pisanje argumentovanog teksta“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Pisanje argumentovanog teksta“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte pisanje argumentovanog teksta genauer verstehen. – Želim bolje da razumem: Pisanje argumentovanog teksta.",
              "• Weil ich pisanje argumentovanog teksta wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-b12-m09",
    "title": "Pisanje i razumevanje tekstova",
    "lessons": [
      {
        "id": "grammar-b12-m09-l01",
        "title": "Formalno pismo",
        "description": "Gramatika i jezik u kontekstu teme „Formalno pismo“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Formalno pismo“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte formalno pismo genauer verstehen. – Želim bolje da razumem: Formalno pismo.",
              "• Weil ich formalno pismo wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m09-l02",
        "title": "Neformalno pismo",
        "description": "Gramatika i jezik u kontekstu teme „Neformalno pismo“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Neformalno pismo“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte neformalno pismo genauer verstehen. – Želim bolje da razumem: Neformalno pismo.",
              "• Weil ich neformalno pismo wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m09-l03",
        "title": "Pritužba i zahtev",
        "description": "Gramatika i jezik u kontekstu teme „Pritužba i zahtev“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Pritužba i zahtev“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte pritužba i zahtev genauer verstehen. – Želim bolje da razumem: Pritužba i zahtev.",
              "• Weil ich pritužba i zahtev wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m09-l04",
        "title": "Sažimanje teksta",
        "description": "Gramatika i jezik u kontekstu teme „Sažimanje teksta“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Sažimanje teksta“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte sažimanje teksta genauer verstehen. – Želim bolje da razumem: Sažimanje teksta.",
              "• Weil ich sažimanje teksta wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m09-l05",
        "title": "Prepričavanje informacija",
        "description": "Gramatika i jezik u kontekstu teme „Prepričavanje informacija“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Prepričavanje informacija“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte prepričavanje informacija genauer verstehen. – Želim bolje da razumem: Prepričavanje informacija.",
              "• Weil ich prepričavanje informacija wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m09-l06",
        "title": "Povezivanje pasusa",
        "description": "Gramatika i jezik u kontekstu teme „Povezivanje pasusa“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Povezivanje pasusa“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte povezivanje pasusa genauer verstehen. – Želim bolje da razumem: Povezivanje pasusa.",
              "• Weil ich povezivanje pasusa wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m09-l07",
        "title": "Kohezija i konektori",
        "description": "Gramatika i jezik u kontekstu teme „Kohezija i konektori“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Kohezija i konektori“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte kohezija i konektori genauer verstehen. – Želim bolje da razumem: Kohezija i konektori.",
              "• Weil ich kohezija i konektori wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m09-l08",
        "title": "Razumevanje dužeg članka",
        "description": "Gramatika i jezik u kontekstu teme „Razumevanje dužeg članka“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Razumevanje dužeg članka“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte razumevanje dužeg članka genauer verstehen. – Želim bolje da razumem: Razumevanje dužeg članka.",
              "• Weil ich razumevanje dužeg članka wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m09-l09",
        "title": "Uređivanje sopstvenog teksta",
        "description": "Gramatika i jezik u kontekstu teme „Uređivanje sopstvenog teksta“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Uređivanje sopstvenog teksta“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte uređivanje sopstvenog teksta genauer verstehen. – Želim bolje da razumem: Uređivanje sopstvenog teksta.",
              "• Weil ich uređivanje sopstvenog teksta wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m09-l10",
        "title": "Pisanje B1 sastava",
        "description": "Gramatika i jezik u kontekstu teme „Pisanje B1 sastava“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Pisanje B1 sastava“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte pisanje b1 sastava genauer verstehen. – Želim bolje da razumem: Pisanje B1 sastava.",
              "• Weil ich pisanje b1 sastava wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "grammar-b12-m10",
    "title": "Priprema za B1 ispit",
    "lessons": [
      {
        "id": "grammar-b12-m10-l01",
        "title": "Razumevanje čitanja",
        "description": "Gramatika i jezik u kontekstu teme „Razumevanje čitanja“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Razumevanje čitanja“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte razumevanje čitanja genauer verstehen. – Želim bolje da razumem: Razumevanje čitanja.",
              "• Weil ich razumevanje čitanja wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m10-l02",
        "title": "Razumevanje slušanja",
        "description": "Gramatika i jezik u kontekstu teme „Razumevanje slušanja“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Razumevanje slušanja“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte razumevanje slušanja genauer verstehen. – Želim bolje da razumem: Razumevanje slušanja.",
              "• Weil ich razumevanje slušanja wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m10-l03",
        "title": "Govorni deo: predstavljanje teme",
        "description": "Gramatika i jezik u kontekstu teme „Govorni deo: predstavljanje teme“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Govorni deo: predstavljanje teme“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte govorni deo: predstavljanje teme genauer verstehen. – Želim bolje da razumem: Govorni deo: predstavljanje teme.",
              "• Weil ich govorni deo: predstavljanje teme wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m10-l04",
        "title": "Govorni deo: zajedničko planiranje",
        "description": "Gramatika i jezik u kontekstu teme „Govorni deo: zajedničko planiranje“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Govorni deo: zajedničko planiranje“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte govorni deo: zajedničko planiranje genauer verstehen. – Želim bolje da razumem: Govorni deo: zajedničko planiranje.",
              "• Weil ich govorni deo: zajedničko planiranje wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m10-l05",
        "title": "Pisanje imejla",
        "description": "Gramatika i jezik u kontekstu teme „Pisanje imejla“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Pisanje imejla“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte pisanje imejla genauer verstehen. – Želim bolje da razumem: Pisanje imejla.",
              "• Weil ich pisanje imejla wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m10-l06",
        "title": "Gramatika u kontekstu",
        "description": "Gramatika i jezik u kontekstu teme „Gramatika u kontekstu“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Gramatika u kontekstu“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte gramatika u kontekstu genauer verstehen. – Želim bolje da razumem: Gramatika u kontekstu.",
              "• Weil ich gramatika u kontekstu wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m10-l07",
        "title": "Vokabular po temama",
        "description": "Gramatika i jezik u kontekstu teme „Vokabular po temama“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Vokabular po temama“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte vokabular po temama genauer verstehen. – Želim bolje da razumem: Vokabular po temama.",
              "• Weil ich vokabular po temama wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m10-l08",
        "title": "Upravljanje vremenom na ispitu",
        "description": "Gramatika i jezik u kontekstu teme „Upravljanje vremenom na ispitu“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Upravljanje vremenom na ispitu“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte upravljanje vremenom na ispitu genauer verstehen. – Želim bolje da razumem: Upravljanje vremenom na ispitu.",
              "• Weil ich upravljanje vremenom na ispitu wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m10-l09",
        "title": "Probni ispit",
        "description": "Gramatika i jezik u kontekstu teme „Probni ispit“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Probni ispit“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte probni ispit genauer verstehen. – Želim bolje da razumem: Probni ispit.",
              "• Weil ich probni ispit wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      },
      {
        "id": "grammar-b12-m10-l10",
        "title": "Analiza grešaka i plan ponavljanja",
        "description": "Gramatika i jezik u kontekstu teme „Analiza grešaka i plan ponavljanja“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Analiza grešaka i plan ponavljanja“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte analiza grešaka i plan ponavljanja genauer verstehen. – Želim bolje da razumem: Analiza grešaka i plan ponavljanja.",
              "• Weil ich analiza grešaka i plan ponavljanja wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
              "• Ich hoffe, dass ich meine Argumente klar formuliere. – Nadam se da ću jasno formulisati argumente."
            ]
          },
          {
            "number": 3,
            "lines": [
              "ZAPAMTI",
              "Glagol u zavisnoj rečenici ide na kraj.",
              "Za veznike dass i weil koristiš potpuni zavisni red reči.",
              "Razlikuj nominalno i glagolsko izražavanje."
            ]
          }
        ]
      }
    ]
  }
];

export const grammarB12Modules = repairB1GrammarModules(
  rawGrammarB12Modules,
  contextualizeLessonVocabulary(b12Sessions),
  3,
);
