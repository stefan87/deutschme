import type { GrammarExcelLesson } from "./grammar-a11-module1-import";
import { b11Sessions } from "./b11-sessions";
import { contextualizeLessonVocabulary } from "./lesson-vocabulary-prompts";
import { repairB1GrammarModules } from "./grammar-b1-content";

export type GrammarB11Module = {id:string;title:string;lessons:GrammarExcelLesson[]};
const rawGrammarB11Modules: GrammarB11Module[] = [
  {
    "id": "grammar-b11-m01",
    "title": "Putovanja i iskustva",
    "lessons": [
      {
        "id": "grammar-b11-m01-l01",
        "title": "Neobična putovanja",
        "description": "Gramatika i jezik u kontekstu teme „Neobična putovanja“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Neobična putovanja“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte neobična putovanja genauer verstehen. – Želim bolje da razumem: Neobična putovanja.",
              "• Weil ich neobična putovanja wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m01-l02",
        "title": "Planiranje samostalnog puta",
        "description": "Gramatika i jezik u kontekstu teme „Planiranje samostalnog puta“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Planiranje samostalnog puta“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte planiranje samostalnog puta genauer verstehen. – Želim bolje da razumem: Planiranje samostalnog puta.",
              "• Weil ich planiranje samostalnog puta wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m01-l03",
        "title": "Problemi tokom putovanja",
        "description": "Gramatika i jezik u kontekstu teme „Problemi tokom putovanja“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Problemi tokom putovanja“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte problemi tokom putovanja genauer verstehen. – Želim bolje da razumem: Problemi tokom putovanja.",
              "• Weil ich problemi tokom putovanja wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m01-l04",
        "title": "Promena plana",
        "description": "Gramatika i jezik u kontekstu teme „Promena plana“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Promena plana“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte promena plana genauer verstehen. – Želim bolje da razumem: Promena plana.",
              "• Weil ich promena plana wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m01-l05",
        "title": "Putovanja vozom i avionom",
        "description": "Gramatika i jezik u kontekstu teme „Putovanja vozom i avionom“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Putovanja vozom i avionom“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte putovanja vozom i avionom genauer verstehen. – Želim bolje da razumem: Putovanja vozom i avionom.",
              "• Weil ich putovanja vozom i avionom wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m01-l06",
        "title": "Smeštaj i pritužbe",
        "description": "Gramatika i jezik u kontekstu teme „Smeštaj i pritužbe“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Smeštaj i pritužbe“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte smeštaj i pritužbe genauer verstehen. – Želim bolje da razumem: Smeštaj i pritužbe.",
              "• Weil ich smeštaj i pritužbe wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m01-l07",
        "title": "Kulturni običaji",
        "description": "Gramatika i jezik u kontekstu teme „Kulturni običaji“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Kulturni običaji“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte kulturni običaji genauer verstehen. – Želim bolje da razumem: Kulturni običaji.",
              "• Weil ich kulturni običaji wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m01-l08",
        "title": "Opis nezaboravnog iskustva",
        "description": "Gramatika i jezik u kontekstu teme „Opis nezaboravnog iskustva“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Opis nezaboravnog iskustva“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte opis nezaboravnog iskustva genauer verstehen. – Želim bolje da razumem: Opis nezaboravnog iskustva.",
              "• Weil ich opis nezaboravnog iskustva wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m01-l09",
        "title": "Preporuka destinacije",
        "description": "Gramatika i jezik u kontekstu teme „Preporuka destinacije“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Preporuka destinacije“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte preporuka destinacije genauer verstehen. – Želim bolje da razumem: Preporuka destinacije.",
              "• Weil ich preporuka destinacije wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m01-l10",
        "title": "Prepričavanje putovanja",
        "description": "Gramatika i jezik u kontekstu teme „Prepričavanje putovanja“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Prepričavanje putovanja“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte prepričavanje putovanja genauer verstehen. – Želim bolje da razumem: Prepričavanje putovanja.",
              "• Weil ich prepričavanje putovanja wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
    "id": "grammar-b11-m02",
    "title": "Porodica, odnosi i zajednica",
    "lessons": [
      {
        "id": "grammar-b11-m02-l01",
        "title": "Porodične uloge",
        "description": "Gramatika i jezik u kontekstu teme „Porodične uloge“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Porodične uloge“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte porodične uloge genauer verstehen. – Želim bolje da razumem: Porodične uloge.",
              "• Weil ich porodične uloge wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m02-l02",
        "title": "Međugeneracijski odnosi",
        "description": "Gramatika i jezik u kontekstu teme „Međugeneracijski odnosi“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Međugeneracijski odnosi“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte međugeneracijski odnosi genauer verstehen. – Želim bolje da razumem: Međugeneracijski odnosi.",
              "• Weil ich međugeneracijski odnosi wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m02-l03",
        "title": "Vaspitanje i pravila",
        "description": "Gramatika i jezik u kontekstu teme „Vaspitanje i pravila“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Vaspitanje i pravila“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte vaspitanje i pravila genauer verstehen. – Želim bolje da razumem: Vaspitanje i pravila.",
              "• Weil ich vaspitanje i pravila wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m02-l04",
        "title": "Prijateljstvo i poverenje",
        "description": "Gramatika i jezik u kontekstu teme „Prijateljstvo i poverenje“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Prijateljstvo i poverenje“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte prijateljstvo i poverenje genauer verstehen. – Želim bolje da razumem: Prijateljstvo i poverenje.",
              "• Weil ich prijateljstvo i poverenje wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m02-l05",
        "title": "Komšijska zajednica",
        "description": "Gramatika i jezik u kontekstu teme „Komšijska zajednica“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Komšijska zajednica“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte komšijska zajednica genauer verstehen. – Želim bolje da razumem: Komšijska zajednica.",
              "• Weil ich komšijska zajednica wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m02-l06",
        "title": "Život u gradu i selu",
        "description": "Gramatika i jezik u kontekstu teme „Život u gradu i selu“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Život u gradu i selu“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte život u gradu i selu genauer verstehen. – Želim bolje da razumem: Život u gradu i selu.",
              "• Weil ich život u gradu i selu wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m02-l07",
        "title": "Sukobi i nesporazumi",
        "description": "Gramatika i jezik u kontekstu teme „Sukobi i nesporazumi“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Sukobi i nesporazumi“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte sukobi i nesporazumi genauer verstehen. – Želim bolje da razumem: Sukobi i nesporazumi.",
              "• Weil ich sukobi i nesporazumi wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m02-l08",
        "title": "Traženje i pružanje podrške",
        "description": "Gramatika i jezik u kontekstu teme „Traženje i pružanje podrške“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Traženje i pružanje podrške“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte traženje i pružanje podrške genauer verstehen. – Želim bolje da razumem: Traženje i pružanje podrške.",
              "• Weil ich traženje i pružanje podrške wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m02-l09",
        "title": "Dogovor u porodici",
        "description": "Gramatika i jezik u kontekstu teme „Dogovor u porodici“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Dogovor u porodici“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte dogovor u porodici genauer verstehen. – Želim bolje da razumem: Dogovor u porodici.",
              "• Weil ich dogovor u porodici wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m02-l10",
        "title": "Iznošenje stava o odnosima",
        "description": "Gramatika i jezik u kontekstu teme „Iznošenje stava o odnosima“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Iznošenje stava o odnosima“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte iznošenje stava o odnosima genauer verstehen. – Želim bolje da razumem: Iznošenje stava o odnosima.",
              "• Weil ich iznošenje stava o odnosima wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
    "id": "grammar-b11-m03",
    "title": "Stanovanje i društveni život",
    "lessons": [
      {
        "id": "grammar-b11-m03-l01",
        "title": "Traženje odgovarajućeg stana",
        "description": "Gramatika i jezik u kontekstu teme „Traženje odgovarajućeg stana“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Traženje odgovarajućeg stana“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte traženje odgovarajućeg stana genauer verstehen. – Želim bolje da razumem: Traženje odgovarajućeg stana.",
              "• Weil ich traženje odgovarajućeg stana wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m03-l02",
        "title": "Život u zajedničkom prostoru",
        "description": "Gramatika i jezik u kontekstu teme „Život u zajedničkom prostoru“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Život u zajedničkom prostoru“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte život u zajedničkom prostoru genauer verstehen. – Želim bolje da razumem: Život u zajedničkom prostoru.",
              "• Weil ich život u zajedničkom prostoru wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m03-l03",
        "title": "Kućni red",
        "description": "Gramatika i jezik u kontekstu teme „Kućni red“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Kućni red“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte kućni red genauer verstehen. – Želim bolje da razumem: Kućni red.",
              "• Weil ich kućni red wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m03-l04",
        "title": "Stanarska prava – vokabular",
        "description": "Gramatika i jezik u kontekstu teme „Stanarska prava – vokabular“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Stanarska prava – vokabular“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte stanarska prava – vokabular genauer verstehen. – Želim bolje da razumem: Stanarska prava – vokabular.",
              "• Weil ich stanarska prava – vokabular wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m03-l05",
        "title": "Buka i komšijski problemi",
        "description": "Gramatika i jezik u kontekstu teme „Buka i komšijski problemi“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Buka i komšijski problemi“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte buka i komšijski problemi genauer verstehen. – Želim bolje da razumem: Buka i komšijski problemi.",
              "• Weil ich buka i komšijski problemi wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m03-l06",
        "title": "Popravke i odgovornost",
        "description": "Gramatika i jezik u kontekstu teme „Popravke i odgovornost“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Popravke i odgovornost“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte popravke i odgovornost genauer verstehen. – Želim bolje da razumem: Popravke i odgovornost.",
              "• Weil ich popravke i odgovornost wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m03-l07",
        "title": "Urbanizam i infrastruktura",
        "description": "Gramatika i jezik u kontekstu teme „Urbanizam i infrastruktura“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Urbanizam i infrastruktura“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte urbanizam i infrastruktura genauer verstehen. – Želim bolje da razumem: Urbanizam i infrastruktura.",
              "• Weil ich urbanizam i infrastruktura wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m03-l08",
        "title": "Prednosti različitih tipova stanovanja",
        "description": "Gramatika i jezik u kontekstu teme „Prednosti različitih tipova stanovanja“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Prednosti različitih tipova stanovanja“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte prednosti različitih tipova stanovanja genauer verstehen. – Želim bolje da razumem: Prednosti različitih tipova stanovanja.",
              "• Weil ich prednosti različitih tipova stanovanja wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m03-l09",
        "title": "Pritužba i predlog rešenja",
        "description": "Gramatika i jezik u kontekstu teme „Pritužba i predlog rešenja“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Pritužba i predlog rešenja“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte pritužba i predlog rešenja genauer verstehen. – Želim bolje da razumem: Pritužba i predlog rešenja.",
              "• Weil ich pritužba i predlog rešenja wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m03-l10",
        "title": "Pisanje formalne žalbe",
        "description": "Gramatika i jezik u kontekstu teme „Pisanje formalne žalbe“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Pisanje formalne žalbe“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte pisanje formalne žalbe genauer verstehen. – Želim bolje da razumem: Pisanje formalne žalbe.",
              "• Weil ich pisanje formalne žalbe wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
    "id": "grammar-b11-m04",
    "title": "Rad i karijera",
    "lessons": [
      {
        "id": "grammar-b11-m04-l01",
        "title": "Profesionalni životopis",
        "description": "Gramatika i jezik u kontekstu teme „Profesionalni životopis“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Profesionalni životopis“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte profesionalni životopis genauer verstehen. – Želim bolje da razumem: Profesionalni životopis.",
              "• Weil ich profesionalni životopis wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m04-l02",
        "title": "Prijava za posao",
        "description": "Gramatika i jezik u kontekstu teme „Prijava za posao“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Prijava za posao“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte prijava za posao genauer verstehen. – Želim bolje da razumem: Prijava za posao.",
              "• Weil ich prijava za posao wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m04-l03",
        "title": "Motivaciono pismo",
        "description": "Gramatika i jezik u kontekstu teme „Motivaciono pismo“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Motivaciono pismo“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte motivaciono pismo genauer verstehen. – Želim bolje da razumem: Motivaciono pismo.",
              "• Weil ich motivaciono pismo wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m04-l04",
        "title": "Intervju za posao",
        "description": "Gramatika i jezik u kontekstu teme „Intervju za posao“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Intervju za posao“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte intervju za posao genauer verstehen. – Želim bolje da razumem: Intervju za posao.",
              "• Weil ich intervju za posao wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m04-l05",
        "title": "Radno iskustvo i veštine",
        "description": "Gramatika i jezik u kontekstu teme „Radno iskustvo i veštine“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Radno iskustvo i veštine“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte radno iskustvo i veštine genauer verstehen. – Želim bolje da razumem: Radno iskustvo i veštine.",
              "• Weil ich radno iskustvo i veštine wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m04-l06",
        "title": "Rad u timu",
        "description": "Gramatika i jezik u kontekstu teme „Rad u timu“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Rad u timu“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte rad u timu genauer verstehen. – Želim bolje da razumem: Rad u timu.",
              "• Weil ich rad u timu wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m04-l07",
        "title": "Rad od kuće",
        "description": "Gramatika i jezik u kontekstu teme „Rad od kuće“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Rad od kuće“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte rad od kuće genauer verstehen. – Želim bolje da razumem: Rad od kuće.",
              "• Weil ich rad od kuće wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m04-l08",
        "title": "Radno-pravni pojmovi",
        "description": "Gramatika i jezik u kontekstu teme „Radno-pravni pojmovi“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Radno-pravni pojmovi“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte radno-pravni pojmovi genauer verstehen. – Želim bolje da razumem: Radno-pravni pojmovi.",
              "• Weil ich radno-pravni pojmovi wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m04-l09",
        "title": "Stres na poslu",
        "description": "Gramatika i jezik u kontekstu teme „Stres na poslu“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Stres na poslu“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte stres na poslu genauer verstehen. – Želim bolje da razumem: Stres na poslu.",
              "• Weil ich stres na poslu wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m04-l10",
        "title": "Planiranje karijere",
        "description": "Gramatika i jezik u kontekstu teme „Planiranje karijere“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Planiranje karijere“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte planiranje karijere genauer verstehen. – Želim bolje da razumem: Planiranje karijere.",
              "• Weil ich planiranje karijere wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
    "id": "grammar-b11-m05",
    "title": "Potrošači i usluge",
    "lessons": [
      {
        "id": "grammar-b11-m05-l01",
        "title": "Prava potrošača",
        "description": "Gramatika i jezik u kontekstu teme „Prava potrošača“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Prava potrošača“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte prava potrošača genauer verstehen. – Želim bolje da razumem: Prava potrošača.",
              "• Weil ich prava potrošača wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m05-l02",
        "title": "Reklamacije i povraćaj",
        "description": "Gramatika i jezik u kontekstu teme „Reklamacije i povraćaj“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Reklamacije i povraćaj“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte reklamacije i povraćaj genauer verstehen. – Želim bolje da razumem: Reklamacije i povraćaj.",
              "• Weil ich reklamacije i povraćaj wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m05-l03",
        "title": "Poređenje usluga",
        "description": "Gramatika i jezik u kontekstu teme „Poređenje usluga“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Poređenje usluga“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte poređenje usluga genauer verstehen. – Želim bolje da razumem: Poređenje usluga.",
              "• Weil ich poređenje usluga wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m05-l04",
        "title": "Ugovori i uslovi",
        "description": "Gramatika i jezik u kontekstu teme „Ugovori i uslovi“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Ugovori i uslovi“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte ugovori i uslovi genauer verstehen. – Želim bolje da razumem: Ugovori i uslovi.",
              "• Weil ich ugovori i uslovi wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m05-l05",
        "title": "Online recenzije",
        "description": "Gramatika i jezik u kontekstu teme „Online recenzije“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Online recenzije“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte online recenzije genauer verstehen. – Želim bolje da razumem: Online recenzije.",
              "• Weil ich online recenzije wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m05-l06",
        "title": "Prevara i bezbedna kupovina",
        "description": "Gramatika i jezik u kontekstu teme „Prevara i bezbedna kupovina“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Prevara i bezbedna kupovina“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte prevara i bezbedna kupovina genauer verstehen. – Želim bolje da razumem: Prevara i bezbedna kupovina.",
              "• Weil ich prevara i bezbedna kupovina wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m05-l07",
        "title": "Korisnička podrška",
        "description": "Gramatika i jezik u kontekstu teme „Korisnička podrška“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Korisnička podrška“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte korisnička podrška genauer verstehen. – Želim bolje da razumem: Korisnička podrška.",
              "• Weil ich korisnička podrška wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m05-l08",
        "title": "Pregovaranje o ceni",
        "description": "Gramatika i jezik u kontekstu teme „Pregovaranje o ceni“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Pregovaranje o ceni“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte pregovaranje o ceni genauer verstehen. – Želim bolje da razumem: Pregovaranje o ceni.",
              "• Weil ich pregovaranje o ceni wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m05-l09",
        "title": "Opis lošeg iskustva",
        "description": "Gramatika i jezik u kontekstu teme „Opis lošeg iskustva“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Opis lošeg iskustva“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte opis lošeg iskustva genauer verstehen. – Želim bolje da razumem: Opis lošeg iskustva.",
              "• Weil ich opis lošeg iskustva wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m05-l10",
        "title": "Pisanje argumentovane reklamacije",
        "description": "Gramatika i jezik u kontekstu teme „Pisanje argumentovane reklamacije“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Pisanje argumentovane reklamacije“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte pisanje argumentovane reklamacije genauer verstehen. – Želim bolje da razumem: Pisanje argumentovane reklamacije.",
              "• Weil ich pisanje argumentovane reklamacije wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
    "id": "grammar-b11-m06",
    "title": "Mediji i informacije",
    "lessons": [
      {
        "id": "grammar-b11-m06-l01",
        "title": "Razumevanje vesti",
        "description": "Gramatika i jezik u kontekstu teme „Razumevanje vesti“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Razumevanje vesti“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte razumevanje vesti genauer verstehen. – Želim bolje da razumem: Razumevanje vesti.",
              "• Weil ich razumevanje vesti wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m06-l02",
        "title": "Naslovi i ključne informacije",
        "description": "Gramatika i jezik u kontekstu teme „Naslovi i ključne informacije“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Naslovi i ključne informacije“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte naslovi i ključne informacije genauer verstehen. – Želim bolje da razumem: Naslovi i ključne informacije.",
              "• Weil ich naslovi i ključne informacije wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m06-l03",
        "title": "Televizija i streaming",
        "description": "Gramatika i jezik u kontekstu teme „Televizija i streaming“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Televizija i streaming“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte televizija i streaming genauer verstehen. – Želim bolje da razumem: Televizija i streaming.",
              "• Weil ich televizija i streaming wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m06-l04",
        "title": "Društvene mreže",
        "description": "Gramatika i jezik u kontekstu teme „Društvene mreže“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Društvene mreže“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte društvene mreže genauer verstehen. – Želim bolje da razumem: Društvene mreže.",
              "• Weil ich društvene mreže wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m06-l05",
        "title": "Uticaj medija",
        "description": "Gramatika i jezik u kontekstu teme „Uticaj medija“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Uticaj medija“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte uticaj medija genauer verstehen. – Želim bolje da razumem: Uticaj medija.",
              "• Weil ich uticaj medija wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m06-l06",
        "title": "Pouzdanost izvora",
        "description": "Gramatika i jezik u kontekstu teme „Pouzdanost izvora“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Pouzdanost izvora“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte pouzdanost izvora genauer verstehen. – Želim bolje da razumem: Pouzdanost izvora.",
              "• Weil ich pouzdanost izvora wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m06-l07",
        "title": "Komentarisanje objava",
        "description": "Gramatika i jezik u kontekstu teme „Komentarisanje objava“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Komentarisanje objava“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte komentarisanje objava genauer verstehen. – Želim bolje da razumem: Komentarisanje objava.",
              "• Weil ich komentarisanje objava wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m06-l08",
        "title": "Mediji i privatnost",
        "description": "Gramatika i jezik u kontekstu teme „Mediji i privatnost“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Mediji i privatnost“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte mediji i privatnost genauer verstehen. – Želim bolje da razumem: Mediji i privatnost.",
              "• Weil ich mediji i privatnost wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m06-l09",
        "title": "Sažimanje članka",
        "description": "Gramatika i jezik u kontekstu teme „Sažimanje članka“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Sažimanje članka“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte sažimanje članka genauer verstehen. – Želim bolje da razumem: Sažimanje članka.",
              "• Weil ich sažimanje članka wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m06-l10",
        "title": "Iznošenje mišljenja o medijima",
        "description": "Gramatika i jezik u kontekstu teme „Iznošenje mišljenja o medijima“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Iznošenje mišljenja o medijima“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte iznošenje mišljenja o medijima genauer verstehen. – Želim bolje da razumem: Iznošenje mišljenja o medijima.",
              "• Weil ich iznošenje mišljenja o medijima wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
    "id": "grammar-b11-m07",
    "title": "Životna sredina i održivost",
    "lessons": [
      {
        "id": "grammar-b11-m07-l01",
        "title": "Klimatske promene",
        "description": "Gramatika i jezik u kontekstu teme „Klimatske promene“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Klimatske promene“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte klimatske promene genauer verstehen. – Želim bolje da razumem: Klimatske promene.",
              "• Weil ich klimatske promene wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m07-l02",
        "title": "Lična odgovornost",
        "description": "Gramatika i jezik u kontekstu teme „Lična odgovornost“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Lična odgovornost“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte lična odgovornost genauer verstehen. – Želim bolje da razumem: Lična odgovornost.",
              "• Weil ich lična odgovornost wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m07-l03",
        "title": "Reciklaža i otpad",
        "description": "Gramatika i jezik u kontekstu teme „Reciklaža i otpad“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Reciklaža i otpad“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte reciklaža i otpad genauer verstehen. – Želim bolje da razumem: Reciklaža i otpad.",
              "• Weil ich reciklaža i otpad wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m07-l04",
        "title": "Potrošnja energije",
        "description": "Gramatika i jezik u kontekstu teme „Potrošnja energije“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Potrošnja energije“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte potrošnja energije genauer verstehen. – Želim bolje da razumem: Potrošnja energije.",
              "• Weil ich potrošnja energije wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m07-l05",
        "title": "Održiva mobilnost",
        "description": "Gramatika i jezik u kontekstu teme „Održiva mobilnost“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Održiva mobilnost“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte održiva mobilnost genauer verstehen. – Želim bolje da razumem: Održiva mobilnost.",
              "• Weil ich održiva mobilnost wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m07-l06",
        "title": "Zaštita životinjskog sveta",
        "description": "Gramatika i jezik u kontekstu teme „Zaštita životinjskog sveta“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Zaštita životinjskog sveta“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte zaštita životinjskog sveta genauer verstehen. – Želim bolje da razumem: Zaštita životinjskog sveta.",
              "• Weil ich zaštita životinjskog sveta wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m07-l07",
        "title": "Ekološke inicijative",
        "description": "Gramatika i jezik u kontekstu teme „Ekološke inicijative“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Ekološke inicijative“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte ekološke inicijative genauer verstehen. – Želim bolje da razumem: Ekološke inicijative.",
              "• Weil ich ekološke inicijative wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m07-l08",
        "title": "Ekološka politika – osnovni pojmovi",
        "description": "Gramatika i jezik u kontekstu teme „Ekološka politika – osnovni pojmovi“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Ekološka politika – osnovni pojmovi“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte ekološka politika – osnovni pojmovi genauer verstehen. – Želim bolje da razumem: Ekološka politika – osnovni pojmovi.",
              "• Weil ich ekološka politika – osnovni pojmovi wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m07-l09",
        "title": "Predlaganje održivih rešenja",
        "description": "Gramatika i jezik u kontekstu teme „Predlaganje održivih rešenja“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Predlaganje održivih rešenja“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte predlaganje održivih rešenja genauer verstehen. – Želim bolje da razumem: Predlaganje održivih rešenja.",
              "• Weil ich predlaganje održivih rešenja wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m07-l10",
        "title": "Prezentacija malog projekta",
        "description": "Gramatika i jezik u kontekstu teme „Prezentacija malog projekta“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Prezentacija malog projekta“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte prezentacija malog projekta genauer verstehen. – Želim bolje da razumem: Prezentacija malog projekta.",
              "• Weil ich prezentacija malog projekta wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
    "id": "grammar-b11-m08",
    "title": "Prošlost, biografije i priče",
    "lessons": [
      {
        "id": "grammar-b11-m08-l01",
        "title": "Detinjstvo i odrastanje",
        "description": "Gramatika i jezik u kontekstu teme „Detinjstvo i odrastanje“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Detinjstvo i odrastanje“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte detinjstvo i odrastanje genauer verstehen. – Želim bolje da razumem: Detinjstvo i odrastanje.",
              "• Weil ich detinjstvo i odrastanje wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m08-l02",
        "title": "Važni životni događaji",
        "description": "Gramatika i jezik u kontekstu teme „Važni životni događaji“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Važni životni događaji“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte važni životni događaji genauer verstehen. – Želim bolje da razumem: Važni životni događaji.",
              "• Weil ich važni životni događaji wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m08-l03",
        "title": "Biografije poznatih ljudi",
        "description": "Gramatika i jezik u kontekstu teme „Biografije poznatih ljudi“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Biografije poznatih ljudi“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte biografije poznatih ljudi genauer verstehen. – Želim bolje da razumem: Biografije poznatih ljudi.",
              "• Weil ich biografije poznatih ljudi wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m08-l04",
        "title": "Sećanja i uspomene",
        "description": "Gramatika i jezik u kontekstu teme „Sećanja i uspomene“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Sećanja i uspomene“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte sećanja i uspomene genauer verstehen. – Želim bolje da razumem: Sećanja i uspomene.",
              "• Weil ich sećanja i uspomene wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m08-l05",
        "title": "Život nekada i danas",
        "description": "Gramatika i jezik u kontekstu teme „Život nekada i danas“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Život nekada i danas“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte život nekada i danas genauer verstehen. – Želim bolje da razumem: Život nekada i danas.",
              "• Weil ich život nekada i danas wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m08-l06",
        "title": "Hronološko pripovedanje",
        "description": "Gramatika i jezik u kontekstu teme „Hronološko pripovedanje“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Hronološko pripovedanje“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte hronološko pripovedanje genauer verstehen. – Želim bolje da razumem: Hronološko pripovedanje.",
              "• Weil ich hronološko pripovedanje wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m08-l07",
        "title": "Opis osobe iz prošlosti",
        "description": "Gramatika i jezik u kontekstu teme „Opis osobe iz prošlosti“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Opis osobe iz prošlosti“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte opis osobe iz prošlosti genauer verstehen. – Želim bolje da razumem: Opis osobe iz prošlosti.",
              "• Weil ich opis osobe iz prošlosti wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m08-l08",
        "title": "Neočekivani događaji",
        "description": "Gramatika i jezik u kontekstu teme „Neočekivani događaji“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Neočekivani događaji“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte neočekivani događaji genauer verstehen. – Želim bolje da razumem: Neočekivani događaji.",
              "• Weil ich neočekivani događaji wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m08-l09",
        "title": "Pripovedanje uz detalje",
        "description": "Gramatika i jezik u kontekstu teme „Pripovedanje uz detalje“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Pripovedanje uz detalje“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte pripovedanje uz detalje genauer verstehen. – Želim bolje da razumem: Pripovedanje uz detalje.",
              "• Weil ich pripovedanje uz detalje wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m08-l10",
        "title": "Pisanje lične priče",
        "description": "Gramatika i jezik u kontekstu teme „Pisanje lične priče“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Pisanje lične priče“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte pisanje lične priče genauer verstehen. – Želim bolje da razumem: Pisanje lične priče.",
              "• Weil ich pisanje lične priče wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
    "id": "grammar-b11-m09",
    "title": "Kultura, slobodno vreme i put razvoja",
    "lessons": [
      {
        "id": "grammar-b11-m09-l01",
        "title": "Kulturne manifestacije",
        "description": "Gramatika i jezik u kontekstu teme „Kulturne manifestacije“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Kulturne manifestacije“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte kulturne manifestacije genauer verstehen. – Želim bolje da razumem: Kulturne manifestacije.",
              "• Weil ich kulturne manifestacije wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m09-l02",
        "title": "Umetnost i društvo",
        "description": "Gramatika i jezik u kontekstu teme „Umetnost i društvo“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Umetnost i društvo“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte umetnost i društvo genauer verstehen. – Želim bolje da razumem: Umetnost i društvo.",
              "• Weil ich umetnost i društvo wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m09-l03",
        "title": "Sport i zajedništvo",
        "description": "Gramatika i jezik u kontekstu teme „Sport i zajedništvo“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Sport i zajedništvo“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte sport i zajedništvo genauer verstehen. – Želim bolje da razumem: Sport i zajedništvo.",
              "• Weil ich sport i zajedništvo wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m09-l04",
        "title": "Volontiranje",
        "description": "Gramatika i jezik u kontekstu teme „Volontiranje“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Volontiranje“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte volontiranje genauer verstehen. – Želim bolje da razumem: Volontiranje.",
              "• Weil ich volontiranje wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m09-l05",
        "title": "Hobiji i identitet",
        "description": "Gramatika i jezik u kontekstu teme „Hobiji i identitet“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Hobiji i identitet“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte hobiji i identitet genauer verstehen. – Želim bolje da razumem: Hobiji i identitet.",
              "• Weil ich hobiji i identitet wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m09-l06",
        "title": "Lični ciljevi",
        "description": "Gramatika i jezik u kontekstu teme „Lični ciljevi“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Lični ciljevi“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte lični ciljevi genauer verstehen. – Želim bolje da razumem: Lični ciljevi.",
              "• Weil ich lični ciljevi wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m09-l07",
        "title": "Učenje tokom života",
        "description": "Gramatika i jezik u kontekstu teme „Učenje tokom života“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Učenje tokom života“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte učenje tokom života genauer verstehen. – Želim bolje da razumem: Učenje tokom života.",
              "• Weil ich učenje tokom života wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m09-l08",
        "title": "Preporučivanje aktivnosti",
        "description": "Gramatika i jezik u kontekstu teme „Preporučivanje aktivnosti“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Preporučivanje aktivnosti“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte preporučivanje aktivnosti genauer verstehen. – Želim bolje da razumem: Preporučivanje aktivnosti.",
              "• Weil ich preporučivanje aktivnosti wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m09-l09",
        "title": "Diskusija o slobodnom vremenu",
        "description": "Gramatika i jezik u kontekstu teme „Diskusija o slobodnom vremenu“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Diskusija o slobodnom vremenu“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte diskusija o slobodnom vremenu genauer verstehen. – Želim bolje da razumem: Diskusija o slobodnom vremenu.",
              "• Weil ich diskusija o slobodnom vremenu wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m09-l10",
        "title": "Pisanje preporuke",
        "description": "Gramatika i jezik u kontekstu teme „Pisanje preporuke“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Pisanje preporuke“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte pisanje preporuke genauer verstehen. – Želim bolje da razumem: Pisanje preporuke.",
              "• Weil ich pisanje preporuke wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
    "id": "grammar-b11-m10",
    "title": "Gramatika i komunikacija B1.1",
    "lessons": [
      {
        "id": "grammar-b11-m10-l01",
        "title": "Perfekt i Präteritum u naraciji",
        "description": "Gramatika i jezik u kontekstu teme „Perfekt i Präteritum u naraciji“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Perfekt i Präteritum u naraciji“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte perfekt i präteritum u naraciji genauer verstehen. – Želim bolje da razumem: Perfekt i Präteritum u naraciji.",
              "• Weil ich perfekt i präteritum u naraciji wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m10-l02",
        "title": "Plusquamperfekt – uvod",
        "description": "Gramatika i jezik u kontekstu teme „Plusquamperfekt – uvod“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Plusquamperfekt – uvod“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte plusquamperfekt – uvod genauer verstehen. – Želim bolje da razumem: Plusquamperfekt – uvod.",
              "• Weil ich plusquamperfekt – uvod wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m10-l03",
        "title": "Pasiv – uvod",
        "description": "Gramatika i jezik u kontekstu teme „Pasiv – uvod“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Pasiv – uvod“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte pasiv – uvod genauer verstehen. – Želim bolje da razumem: Pasiv – uvod.",
              "• Weil ich pasiv – uvod wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m10-l04",
        "title": "Relativne rečenice",
        "description": "Gramatika i jezik u kontekstu teme „Relativne rečenice“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Relativne rečenice“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte relativne rečenice genauer verstehen. – Želim bolje da razumem: Relativne rečenice.",
              "• Weil ich relativne rečenice wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m10-l05",
        "title": "Konjunktiv II za želje",
        "description": "Gramatika i jezik u kontekstu teme „Konjunktiv II za želje“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Konjunktiv II za želje“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte konjunktiv ii za želje genauer verstehen. – Želim bolje da razumem: Konjunktiv II za želje.",
              "• Weil ich konjunktiv ii za želje wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m10-l06",
        "title": "Infinitiv sa zu",
        "description": "Gramatika i jezik u kontekstu teme „Infinitiv sa zu“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Infinitiv sa zu“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte infinitiv sa zu genauer verstehen. – Želim bolje da razumem: Infinitiv sa zu.",
              "• Weil ich infinitiv sa zu wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m10-l07",
        "title": "Zavisne rečenice i red reči",
        "description": "Gramatika i jezik u kontekstu teme „Zavisne rečenice i red reči“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Zavisne rečenice i red reči“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte zavisne rečenice i red reči genauer verstehen. – Želim bolje da razumem: Zavisne rečenice i red reči.",
              "• Weil ich zavisne rečenice i red reči wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m10-l08",
        "title": "Poveznici za argumentaciju",
        "description": "Gramatika i jezik u kontekstu teme „Poveznici za argumentaciju“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Poveznici za argumentaciju“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte poveznici za argumentaciju genauer verstehen. – Želim bolje da razumem: Poveznici za argumentaciju.",
              "• Weil ich poveznici za argumentaciju wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m10-l09",
        "title": "Prilozi i pridevi u opisu",
        "description": "Gramatika i jezik u kontekstu teme „Prilozi i pridevi u opisu“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Prilozi i pridevi u opisu“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte prilozi i pridevi u opisu genauer verstehen. – Želim bolje da razumem: Prilozi i pridevi u opisu.",
              "• Weil ich prilozi i pridevi u opisu wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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
        "id": "grammar-b11-m10-l10",
        "title": "Integrisani B1.1 zadatak",
        "description": "Gramatika i jezik u kontekstu teme „Integrisani B1.1 zadatak“.",
        "pages": [
          {
            "number": 1,
            "lines": [
              "OBJAŠNJENJE",
              "U lekciji „Integrisani B1.1 zadatak“ obavezno proveri značenje rečenice, glagolski oblik i red reči.",
              "Cilj je da možeš jasno objasniti situaciju i argumentovati svoj odgovor."
            ]
          },
          {
            "number": 2,
            "lines": [
              "PRIMERI",
              "• Ich möchte integrisani b1.1 zadatak genauer verstehen. – Želim bolje da razumem: Integrisani B1.1 zadatak.",
              "• Weil ich integrisani b1.1 zadatak wichtig finde, erkläre ich meine Meinung. – Pošto smatram da je tema važna, objašnjavam svoje mišljenje.",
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

export const grammarB11Modules = repairB1GrammarModules(
  rawGrammarB11Modules,
  contextualizeLessonVocabulary(b11Sessions),
);
