export type TeacherEntry = { category: string; question: string; explanation: string; examples: string[]; practice: string };

export const teacherEntries: TeacherEntry[] = [
  {
    "category": "Gramatika",
    "question": "Zašto der, die i das?",
    "explanation": "Imenice u nemačkom imaju gramatički rod. Član uči zajedno sa imenicom.",
    "examples": [
      "der Tisch (sto)",
      "die Lampe (lampa)",
      "das Buch (knjiga)."
    ],
    "practice": "Zapamti tri imenice zajedno sa članovima."
  },
  {
    "category": "Gramatika",
    "question": "Kada koristim ein i eine?",
    "explanation": "Ein ide uz muški i srednji rod u nominativu, a eine uz ženski.",
    "examples": [
      "ein Mann",
      "eine Frau",
      "ein Kind."
    ],
    "practice": "Pokušaj: ___ Katze."
  },
  {
    "category": "Gramatika",
    "question": "Koja je razlika između nicht i kein?",
    "explanation": "Kein negira imenicu sa neodređenim članom ili bez člana, a nicht negira glagol, osobinu ili ostatak iskaza.",
    "examples": [
      "Ich habe kein Auto. Ich komme heute nicht."
    ],
    "practice": "Uporedi: Ich habe ___ Zeit."
  },
  {
    "category": "Gramatika",
    "question": "Kako se gradi Perfekt?",
    "explanation": "Perfekt se najčešće gradi pomoću haben ili sein i participa II. Kretanje i promena stanja često koriste sein.",
    "examples": [
      "Ich habe gelernt. Ich bin nach Hause gegangen."
    ],
    "practice": "Pronađi pomoćni glagol u oba primera."
  },
  {
    "category": "Gramatika",
    "question": "Šta je Akkusativ?",
    "explanation": "Akkusativ često označava direktni objekat. Kod muškog roda der prelazi u den.",
    "examples": [
      "Ich sehe den Hund. Ich kaufe einen Apfel."
    ],
    "practice": "Koji član ima Hund?"
  },
  {
    "category": "Gramatika",
    "question": "Šta je Dativ?",
    "explanation": "Dativ često označava primaoca radnje i koristi se posle određenih predloga.",
    "examples": [
      "Ich helfe dem Mann. Ich fahre mit dem Bus."
    ],
    "practice": "Zapamti predlog mit uz dativ."
  },
  {
    "category": "Gramatika",
    "question": "Kako postavljam pitanja?",
    "explanation": "U pitanjima sa da/ne glagol je obično na prvom mestu, a kod W-pitanja posle upitne reči.",
    "examples": [
      "Kommst du morgen? Wo wohnst du?"
    ],
    "practice": "Pretvori: Du lernst Deutsch."
  },
  {
    "category": "Gramatika",
    "question": "Kako ide red reči u rečenici?",
    "explanation": "U običnoj glavnoj rečenici promenjeni glagol je na drugoj poziciji.",
    "examples": [
      "Heute lerne ich Deutsch. Ich lerne heute Deutsch."
    ],
    "practice": "Probaj da rečenicu započneš sa Morgen."
  },
  {
    "category": "Gramatika",
    "question": "Kada koristim weil?",
    "explanation": "Weil uvodi zavisnu rečenicu u kojoj promenjeni glagol obično ide na kraj.",
    "examples": [
      "Ich lerne Deutsch, weil ich in Deutschland lebe."
    ],
    "practice": "Pronađi glagol u zavisnoj rečenici."
  },
  {
    "category": "Gramatika",
    "question": "Koja je razlika između sein i haben?",
    "explanation": "Sein znači biti, a haben znači imati. Oba su i pomoćni glagoli.",
    "examples": [
      "Ich bin müde. Ich habe Zeit."
    ],
    "practice": "Prevedi: Imam pitanje."
  },
  {
    "category": "Vokabular",
    "question": "Kako da naučim član uz imenicu?",
    "explanation": "Pamti imenicu kao celinu sa članom i množinom, ne samo prevod.",
    "examples": [
      "der Tisch, die Tische",
      "das Kind, die Kinder."
    ],
    "practice": "Ponovi tri reči naglas."
  },
  {
    "category": "Vokabular",
    "question": "Kako se kaže molim i hvala?",
    "explanation": "Bitte može značiti molim ili izvoli, a danke znači hvala.",
    "examples": [
      "Danke schön! Bitte schön!"
    ],
    "practice": "Napravi kratak dijalog."
  },
  {
    "category": "Vokabular",
    "question": "Kako se predstavljam?",
    "explanation": "Počni pozdravom, imenom i mestom stanovanja.",
    "examples": [
      "Hallo! Ich heiße Stefan. Ich wohne in München."
    ],
    "practice": "Zameni ime i grad svojim podacima."
  },
  {
    "category": "Vokabular",
    "question": "Kako kažem koliko imam godina?",
    "explanation": "Na nemačkom se uz godine koristi sein, a ne haben.",
    "examples": [
      "Ich bin 25 Jahre alt."
    ],
    "practice": "Reci svoju starost na nemačkom."
  },
  {
    "category": "Izgovor",
    "question": "Kako se izgovara ie?",
    "explanation": "Kombinacija ie se najčešće izgovara kao dugo i.",
    "examples": [
      "Liebe, sieben, Bier."
    ],
    "practice": "Poslušaj i ponovi tri reči."
  },
  {
    "category": "Izgovor",
    "question": "Kako se izgovara ei?",
    "explanation": "Kombinacija ei se najčešće izgovara približno kao aj.",
    "examples": [
      "mein, zwei, heißen."
    ],
    "practice": "Uporedi mein i Miene."
  },
  {
    "category": "Izgovor",
    "question": "Kako se izgovara ch?",
    "explanation": "Izgovor zavisi od prethodnog glasa: u ich je mekši, a u Bach grleniji.",
    "examples": [
      "ich, Milch, Bach, Buch."
    ],
    "practice": "Vežbaj prvo ich, zatim Buch."
  },
  {
    "category": "Svakodnevica",
    "question": "Kako naručujem u kafiću?",
    "explanation": "Koristi ljubazno ich hätte gern ili ich möchte.",
    "examples": [
      "Ich hätte gern einen Kaffee, bitte. Die Rechnung, bitte."
    ],
    "practice": "Naruči čaj umesto kafe."
  },
  {
    "category": "Svakodnevica",
    "question": "Kako pitam za put?",
    "explanation": "Počni sa Entschuldigung i postavi kratko pitanje.",
    "examples": [
      "Entschuldigung, wo ist der Bahnhof? Gehen Sie geradeaus."
    ],
    "practice": "Pitaj gde je apoteka."
  },
  {
    "category": "Svakodnevica",
    "question": "Kako zakazujem termin?",
    "explanation": "Predstavi se, reci da želiš termin i pitaj kada je slobodno.",
    "examples": [
      "Ich möchte einen Termin vereinbaren. Haben Sie morgen Zeit?"
    ],
    "practice": "Zatraži termin za petak."
  },
  {
    "category": "Česte greške",
    "question": "Ich bin ili ich habe Hunger?",
    "explanation": "Za glad se koristi haben, a za umor sein.",
    "examples": [
      "Ich habe Hunger. Ich bin müde."
    ],
    "practice": "Prevedi: Žedan sam."
  },
  {
    "category": "Česte greške",
    "question": "Nach ili zu?",
    "explanation": "Nach se koristi za većinu gradova i zemalja bez člana; zu za osobe i mnoge ustanove.",
    "examples": [
      "Ich fahre nach Berlin. Ich gehe zum Arzt."
    ],
    "practice": "Kuda ideš: Berlin ili lekar?"
  },
  {
    "category": "Česte greške",
    "question": "Wo ili wohin?",
    "explanation": "Wo pita gde se nešto nalazi, a wohin kuda se kreće.",
    "examples": [
      "Wo bist du? Wohin gehst du?"
    ],
    "practice": "Postavi pitanje za odlazak u školu."
  },
  {
    "category": "Česte greške",
    "question": "Als ili wenn?",
    "explanation": "Als se tipično koristi za jednokratnu situaciju u prošlosti, wenn za ponavljanja ili uslove.",
    "examples": [
      "Als ich klein war, spielte ich viel. Wenn ich Zeit habe, lerne ich."
    ],
    "practice": "Prepoznaj koji primer opisuje uslov."
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Mutter“?",
    "explanation": "„die Mutter“ na srpskom znači „majka“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Mutter"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „majka“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Mutter“?",
    "explanation": "Množina imenice „die Mutter“ je „die Mütter“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Mutter",
      "die Mütter"
    ],
    "practice": "Izgovori jedninu i množinu: die Mutter → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Vater“?",
    "explanation": "„der Vater“ na srpskom znači „otac“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Vater"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „otac“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Vater“?",
    "explanation": "Množina imenice „der Vater“ je „die Väter“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Vater",
      "die Väter"
    ],
    "practice": "Izgovori jedninu i množinu: der Vater → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Schwester“?",
    "explanation": "„die Schwester“ na srpskom znači „sestra“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Schwester"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „sestra“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Schwester“?",
    "explanation": "Množina imenice „die Schwester“ je „die Schwestern“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Schwester",
      "die Schwestern"
    ],
    "practice": "Izgovori jedninu i množinu: die Schwester → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Bruder“?",
    "explanation": "„der Bruder“ na srpskom znači „brat“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Bruder"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „brat“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Bruder“?",
    "explanation": "Množina imenice „der Bruder“ je „die Brüder“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Bruder",
      "die Brüder"
    ],
    "practice": "Izgovori jedninu i množinu: der Bruder → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Tochter“?",
    "explanation": "„die Tochter“ na srpskom znači „ćerka“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Tochter"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „ćerka“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Tochter“?",
    "explanation": "Množina imenice „die Tochter“ je „die Töchter“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Tochter",
      "die Töchter"
    ],
    "practice": "Izgovori jedninu i množinu: die Tochter → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Sohn“?",
    "explanation": "„der Sohn“ na srpskom znači „sin“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Sohn"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „sin“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Sohn“?",
    "explanation": "Množina imenice „der Sohn“ je „die Söhne“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Sohn",
      "die Söhne"
    ],
    "practice": "Izgovori jedninu i množinu: der Sohn → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Eltern“?",
    "explanation": "„die Eltern“ na srpskom znači „roditelji“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Eltern"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „roditelji“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koji član ide uz „Eltern“?",
    "explanation": "U ovom vokabularu koristi se oblik „die Eltern“. Ova reč se ovde uči bez redovne množine; nemoj izmišljati oblik množine.",
    "examples": [
      "die Eltern"
    ],
    "practice": "Popuni član: ___ Eltern."
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Kind“?",
    "explanation": "„das Kind“ na srpskom znači „dete“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Kind"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „dete“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „das Kind“?",
    "explanation": "Množina imenice „das Kind“ je „die Kinder“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "das Kind",
      "die Kinder"
    ],
    "practice": "Izgovori jedninu i množinu: das Kind → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Großmutter“?",
    "explanation": "„die Großmutter“ na srpskom znači „baka“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Großmutter"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „baka“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Großmutter“?",
    "explanation": "Množina imenice „die Großmutter“ je „die Großmütter“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Großmutter",
      "die Großmütter"
    ],
    "practice": "Izgovori jedninu i množinu: die Großmutter → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Großvater“?",
    "explanation": "„der Großvater“ na srpskom znači „deda“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Großvater"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „deda“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Großvater“?",
    "explanation": "Množina imenice „der Großvater“ je „die Großväter“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Großvater",
      "die Großväter"
    ],
    "practice": "Izgovori jedninu i množinu: der Großvater → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Wohnung“?",
    "explanation": "„die Wohnung“ na srpskom znači „stan“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Wohnung"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „stan“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Wohnung“?",
    "explanation": "Množina imenice „die Wohnung“ je „die Wohnungen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Wohnung",
      "die Wohnungen"
    ],
    "practice": "Izgovori jedninu i množinu: die Wohnung → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Tür“?",
    "explanation": "„die Tür“ na srpskom znači „vrata“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Tür"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „vrata“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Tür“?",
    "explanation": "Množina imenice „die Tür“ je „die Türen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Tür",
      "die Türen"
    ],
    "practice": "Izgovori jedninu i množinu: die Tür → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Fenster“?",
    "explanation": "„das Fenster“ na srpskom znači „prozor“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Fenster"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „prozor“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „das Fenster“?",
    "explanation": "Množina imenice „das Fenster“ je „die Fenster“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "das Fenster",
      "die Fenster"
    ],
    "practice": "Izgovori jedninu i množinu: das Fenster → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Küche“?",
    "explanation": "„die Küche“ na srpskom znači „kuhinja“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Küche"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „kuhinja“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Küche“?",
    "explanation": "Množina imenice „die Küche“ je „die Küchen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Küche",
      "die Küchen"
    ],
    "practice": "Izgovori jedninu i množinu: die Küche → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Badezimmer“?",
    "explanation": "„das Badezimmer“ na srpskom znači „kupatilo“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Badezimmer"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „kupatilo“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „das Badezimmer“?",
    "explanation": "Množina imenice „das Badezimmer“ je „die Badezimmer“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "das Badezimmer",
      "die Badezimmer"
    ],
    "practice": "Izgovori jedninu i množinu: das Badezimmer → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Schlafzimmer“?",
    "explanation": "„das Schlafzimmer“ na srpskom znači „spavaća soba“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Schlafzimmer"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „spavaća soba“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „das Schlafzimmer“?",
    "explanation": "Množina imenice „das Schlafzimmer“ je „die Schlafzimmer“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "das Schlafzimmer",
      "die Schlafzimmer"
    ],
    "practice": "Izgovori jedninu i množinu: das Schlafzimmer → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Balkon“?",
    "explanation": "„der Balkon“ na srpskom znači „balkon“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Balkon"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „balkon“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Balkon“?",
    "explanation": "Množina imenice „der Balkon“ je „die Balkone“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Balkon",
      "die Balkone"
    ],
    "practice": "Izgovori jedninu i množinu: der Balkon → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Schlüssel“?",
    "explanation": "„der Schlüssel“ na srpskom znači „ključ“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Schlüssel"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „ključ“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Schlüssel“?",
    "explanation": "Množina imenice „der Schlüssel“ je „die Schlüssel“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Schlüssel",
      "die Schlüssel"
    ],
    "practice": "Izgovori jedninu i množinu: der Schlüssel → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Treppe“?",
    "explanation": "„die Treppe“ na srpskom znači „stepenice“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Treppe"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „stepenice“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Treppe“?",
    "explanation": "Množina imenice „die Treppe“ je „die Treppen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Treppe",
      "die Treppen"
    ],
    "practice": "Izgovori jedninu i množinu: die Treppe → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Aufzug“?",
    "explanation": "„der Aufzug“ na srpskom znači „lift“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Aufzug"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „lift“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Aufzug“?",
    "explanation": "Množina imenice „der Aufzug“ je „die Aufzüge“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Aufzug",
      "die Aufzüge"
    ],
    "practice": "Izgovori jedninu i množinu: der Aufzug → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Tisch“?",
    "explanation": "„der Tisch“ na srpskom znači „sto“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Tisch"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „sto“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Tisch“?",
    "explanation": "Množina imenice „der Tisch“ je „die Tische“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Tisch",
      "die Tische"
    ],
    "practice": "Izgovori jedninu i množinu: der Tisch → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Stuhl“?",
    "explanation": "„der Stuhl“ na srpskom znači „stolica“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Stuhl"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „stolica“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Stuhl“?",
    "explanation": "Množina imenice „der Stuhl“ je „die Stühle“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Stuhl",
      "die Stühle"
    ],
    "practice": "Izgovori jedninu i množinu: der Stuhl → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Bett“?",
    "explanation": "„das Bett“ na srpskom znači „krevet“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Bett"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „krevet“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „das Bett“?",
    "explanation": "Množina imenice „das Bett“ je „die Betten“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "das Bett",
      "die Betten"
    ],
    "practice": "Izgovori jedninu i množinu: das Bett → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Sofa“?",
    "explanation": "„das Sofa“ na srpskom znači „kauč“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Sofa"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „kauč“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „das Sofa“?",
    "explanation": "Množina imenice „das Sofa“ je „die Sofas“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "das Sofa",
      "die Sofas"
    ],
    "practice": "Izgovori jedninu i množinu: das Sofa → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Schrank“?",
    "explanation": "„der Schrank“ na srpskom znači „ormar“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Schrank"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „ormar“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Schrank“?",
    "explanation": "Množina imenice „der Schrank“ je „die Schränke“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Schrank",
      "die Schränke"
    ],
    "practice": "Izgovori jedninu i množinu: der Schrank → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Lampe“?",
    "explanation": "„die Lampe“ na srpskom znači „lampa“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Lampe"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „lampa“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Lampe“?",
    "explanation": "Množina imenice „die Lampe“ je „die Lampen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Lampe",
      "die Lampen"
    ],
    "practice": "Izgovori jedninu i množinu: die Lampe → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Regal“?",
    "explanation": "„das Regal“ na srpskom znači „polica“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Regal"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „polica“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „das Regal“?",
    "explanation": "Množina imenice „das Regal“ je „die Regale“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "das Regal",
      "die Regale"
    ],
    "practice": "Izgovori jedninu i množinu: das Regal → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Spiegel“?",
    "explanation": "„der Spiegel“ na srpskom znači „ogledalo“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Spiegel"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „ogledalo“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Spiegel“?",
    "explanation": "Množina imenice „der Spiegel“ je „die Spiegel“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Spiegel",
      "die Spiegel"
    ],
    "practice": "Izgovori jedninu i množinu: der Spiegel → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Teppich“?",
    "explanation": "„der Teppich“ na srpskom znači „tepih“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Teppich"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „tepih“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Teppich“?",
    "explanation": "Množina imenice „der Teppich“ je „die Teppiche“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Teppich",
      "die Teppiche"
    ],
    "practice": "Izgovori jedninu i množinu: der Teppich → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Kühlschrank“?",
    "explanation": "„der Kühlschrank“ na srpskom znači „frižider“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Kühlschrank"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „frižider“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Kühlschrank“?",
    "explanation": "Množina imenice „der Kühlschrank“ je „die Kühlschränke“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Kühlschrank",
      "die Kühlschränke"
    ],
    "practice": "Izgovori jedninu i množinu: der Kühlschrank → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Käse“?",
    "explanation": "„der Käse“ na srpskom znači „sir“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Käse"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „sir“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koji član ide uz „Käse“?",
    "explanation": "U ovom vokabularu koristi se oblik „der Käse“. Ova reč se ovde uči bez redovne množine; nemoj izmišljati oblik množine.",
    "examples": [
      "der Käse"
    ],
    "practice": "Popuni član: ___ Käse."
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Ei“?",
    "explanation": "„das Ei“ na srpskom znači „jaje“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Ei"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „jaje“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „das Ei“?",
    "explanation": "Množina imenice „das Ei“ je „die Eier“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "das Ei",
      "die Eier"
    ],
    "practice": "Izgovori jedninu i množinu: das Ei → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Fleisch“?",
    "explanation": "„das Fleisch“ na srpskom znači „meso“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Fleisch"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „meso“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koji član ide uz „Fleisch“?",
    "explanation": "U ovom vokabularu koristi se oblik „das Fleisch“. Ova reč se ovde uči bez redovne množine; nemoj izmišljati oblik množine.",
    "examples": [
      "das Fleisch"
    ],
    "practice": "Popuni član: ___ Fleisch."
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Fisch“?",
    "explanation": "„der Fisch“ na srpskom znači „riba“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Fisch"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „riba“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Fisch“?",
    "explanation": "Množina imenice „der Fisch“ je „die Fische“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Fisch",
      "die Fische"
    ],
    "practice": "Izgovori jedninu i množinu: der Fisch → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Kartoffel“?",
    "explanation": "„die Kartoffel“ na srpskom znači „krompir“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Kartoffel"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „krompir“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Kartoffel“?",
    "explanation": "Množina imenice „die Kartoffel“ je „die Kartoffeln“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Kartoffel",
      "die Kartoffeln"
    ],
    "practice": "Izgovori jedninu i množinu: die Kartoffel → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Tomate“?",
    "explanation": "„die Tomate“ na srpskom znači „paradajz“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Tomate"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „paradajz“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Tomate“?",
    "explanation": "Množina imenice „die Tomate“ je „die Tomaten“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Tomate",
      "die Tomaten"
    ],
    "practice": "Izgovori jedninu i množinu: die Tomate → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Gurke“?",
    "explanation": "„die Gurke“ na srpskom znači „krastavac“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Gurke"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „krastavac“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Gurke“?",
    "explanation": "Množina imenice „die Gurke“ je „die Gurken“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Gurke",
      "die Gurken"
    ],
    "practice": "Izgovori jedninu i množinu: die Gurke → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Zwiebel“?",
    "explanation": "„die Zwiebel“ na srpskom znači „luk“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Zwiebel"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „luk“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Zwiebel“?",
    "explanation": "Množina imenice „die Zwiebel“ je „die Zwiebeln“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Zwiebel",
      "die Zwiebeln"
    ],
    "practice": "Izgovori jedninu i množinu: die Zwiebel → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Salat“?",
    "explanation": "„der Salat“ na srpskom znači „salata“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Salat"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „salata“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Salat“?",
    "explanation": "Množina imenice „der Salat“ je „die Salate“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Salat",
      "die Salate"
    ],
    "practice": "Izgovori jedninu i množinu: der Salat → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Suppe“?",
    "explanation": "„die Suppe“ na srpskom znači „supa“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Suppe"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „supa“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Suppe“?",
    "explanation": "Množina imenice „die Suppe“ je „die Suppen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Suppe",
      "die Suppen"
    ],
    "practice": "Izgovori jedninu i množinu: die Suppe → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Kaffee“?",
    "explanation": "„der Kaffee“ na srpskom znači „kafa“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Kaffee"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „kafa“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koji član ide uz „Kaffee“?",
    "explanation": "U ovom vokabularu koristi se oblik „der Kaffee“. Ova reč se ovde uči bez redovne množine; nemoj izmišljati oblik množine.",
    "examples": [
      "der Kaffee"
    ],
    "practice": "Popuni član: ___ Kaffee."
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Tee“?",
    "explanation": "„der Tee“ na srpskom znači „čaj“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Tee"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „čaj“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Tee“?",
    "explanation": "Množina imenice „der Tee“ je „die Tees“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Tee",
      "die Tees"
    ],
    "practice": "Izgovori jedninu i množinu: der Tee → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Saft“?",
    "explanation": "„der Saft“ na srpskom znači „sok“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Saft"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „sok“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Saft“?",
    "explanation": "Množina imenice „der Saft“ je „die Säfte“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Saft",
      "die Säfte"
    ],
    "practice": "Izgovori jedninu i množinu: der Saft → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Limonade“?",
    "explanation": "„die Limonade“ na srpskom znači „limunada“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Limonade"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „limunada“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Limonade“?",
    "explanation": "Množina imenice „die Limonade“ je „die Limonaden“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Limonade",
      "die Limonaden"
    ],
    "practice": "Izgovori jedninu i množinu: die Limonade → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Mineralwasser“?",
    "explanation": "„das Mineralwasser“ na srpskom znači „mineralna voda“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Mineralwasser"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „mineralna voda“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koji član ide uz „Mineralwasser“?",
    "explanation": "U ovom vokabularu koristi se oblik „das Mineralwasser“. Ova reč se ovde uči bez redovne množine; nemoj izmišljati oblik množine.",
    "examples": [
      "das Mineralwasser"
    ],
    "practice": "Popuni član: ___ Mineralwasser."
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Milch“?",
    "explanation": "„die Milch“ na srpskom znači „mleko“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Milch"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „mleko“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koji član ide uz „Milch“?",
    "explanation": "U ovom vokabularu koristi se oblik „die Milch“. Ova reč se ovde uči bez redovne množine; nemoj izmišljati oblik množine.",
    "examples": [
      "die Milch"
    ],
    "practice": "Popuni član: ___ Milch."
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Kakao“?",
    "explanation": "„der Kakao“ na srpskom znači „kakao“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Kakao"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „kakao“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koji član ide uz „Kakao“?",
    "explanation": "U ovom vokabularu koristi se oblik „der Kakao“. Ova reč se ovde uči bez redovne množine; nemoj izmišljati oblik množine.",
    "examples": [
      "der Kakao"
    ],
    "practice": "Popuni član: ___ Kakao."
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Bier“?",
    "explanation": "„das Bier“ na srpskom znači „pivo“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Bier"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „pivo“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „das Bier“?",
    "explanation": "Množina imenice „das Bier“ je „die Biere“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "das Bier",
      "die Biere"
    ],
    "practice": "Izgovori jedninu i množinu: das Bier → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Wein“?",
    "explanation": "„der Wein“ na srpskom znači „vino“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Wein"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „vino“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Wein“?",
    "explanation": "Množina imenice „der Wein“ je „die Weine“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Wein",
      "die Weine"
    ],
    "practice": "Izgovori jedninu i množinu: der Wein → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Getränk“?",
    "explanation": "„das Getränk“ na srpskom znači „piće“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Getränk"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „piće“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „das Getränk“?",
    "explanation": "Množina imenice „das Getränk“ je „die Getränke“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "das Getränk",
      "die Getränke"
    ],
    "practice": "Izgovori jedninu i množinu: das Getränk → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Jacke“?",
    "explanation": "„die Jacke“ na srpskom znači „jakna“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Jacke"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „jakna“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Jacke“?",
    "explanation": "Množina imenice „die Jacke“ je „die Jacken“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Jacke",
      "die Jacken"
    ],
    "practice": "Izgovori jedninu i množinu: die Jacke → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Hose“?",
    "explanation": "„die Hose“ na srpskom znači „pantalone“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Hose"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „pantalone“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Hose“?",
    "explanation": "Množina imenice „die Hose“ je „die Hosen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Hose",
      "die Hosen"
    ],
    "practice": "Izgovori jedninu i množinu: die Hose → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Hemd“?",
    "explanation": "„das Hemd“ na srpskom znači „košulja“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Hemd"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „košulja“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „das Hemd“?",
    "explanation": "Množina imenice „das Hemd“ je „die Hemden“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "das Hemd",
      "die Hemden"
    ],
    "practice": "Izgovori jedninu i množinu: das Hemd → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Kleid“?",
    "explanation": "„das Kleid“ na srpskom znači „haljina“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Kleid"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „haljina“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „das Kleid“?",
    "explanation": "Množina imenice „das Kleid“ je „die Kleider“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "das Kleid",
      "die Kleider"
    ],
    "practice": "Izgovori jedninu i množinu: das Kleid → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Rock“?",
    "explanation": "„der Rock“ na srpskom znači „suknja“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Rock"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „suknja“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Rock“?",
    "explanation": "Množina imenice „der Rock“ je „die Röcke“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Rock",
      "die Röcke"
    ],
    "practice": "Izgovori jedninu i množinu: der Rock → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Pullover“?",
    "explanation": "„der Pullover“ na srpskom znači „džemper“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Pullover"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „džemper“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Pullover“?",
    "explanation": "Množina imenice „der Pullover“ je „die Pullover“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Pullover",
      "die Pullover"
    ],
    "practice": "Izgovori jedninu i množinu: der Pullover → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Schuh“?",
    "explanation": "„der Schuh“ na srpskom znači „cipela“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Schuh"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „cipela“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Schuh“?",
    "explanation": "Množina imenice „der Schuh“ je „die Schuhe“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Schuh",
      "die Schuhe"
    ],
    "practice": "Izgovori jedninu i množinu: der Schuh → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Socke“?",
    "explanation": "„die Socke“ na srpskom znači „čarapa“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Socke"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „čarapa“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Socke“?",
    "explanation": "Množina imenice „die Socke“ je „die Socken“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Socke",
      "die Socken"
    ],
    "practice": "Izgovori jedninu i množinu: die Socke → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Mütze“?",
    "explanation": "„die Mütze“ na srpskom znači „kapa“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Mütze"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „kapa“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Mütze“?",
    "explanation": "Množina imenice „die Mütze“ je „die Mützen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Mütze",
      "die Mützen"
    ],
    "practice": "Izgovori jedninu i množinu: die Mütze → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Gürtel“?",
    "explanation": "„der Gürtel“ na srpskom znači „kaiš“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Gürtel"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „kaiš“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Gürtel“?",
    "explanation": "Množina imenice „der Gürtel“ je „die Gürtel“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Gürtel",
      "die Gürtel"
    ],
    "practice": "Izgovori jedninu i množinu: der Gürtel → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Kopf“?",
    "explanation": "„der Kopf“ na srpskom znači „glava“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Kopf"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „glava“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Kopf“?",
    "explanation": "Množina imenice „der Kopf“ je „die Köpfe“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Kopf",
      "die Köpfe"
    ],
    "practice": "Izgovori jedninu i množinu: der Kopf → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Auge“?",
    "explanation": "„das Auge“ na srpskom znači „oko“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Auge"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „oko“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „das Auge“?",
    "explanation": "Množina imenice „das Auge“ je „die Augen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "das Auge",
      "die Augen"
    ],
    "practice": "Izgovori jedninu i množinu: das Auge → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Ohr“?",
    "explanation": "„das Ohr“ na srpskom znači „uvo“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Ohr"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „uvo“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „das Ohr“?",
    "explanation": "Množina imenice „das Ohr“ je „die Ohren“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "das Ohr",
      "die Ohren"
    ],
    "practice": "Izgovori jedninu i množinu: das Ohr → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Nase“?",
    "explanation": "„die Nase“ na srpskom znači „nos“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Nase"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „nos“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Nase“?",
    "explanation": "Množina imenice „die Nase“ je „die Nasen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Nase",
      "die Nasen"
    ],
    "practice": "Izgovori jedninu i množinu: die Nase → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Mund“?",
    "explanation": "„der Mund“ na srpskom znači „usta“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Mund"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „usta“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Mund“?",
    "explanation": "Množina imenice „der Mund“ je „die Münder“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Mund",
      "die Münder"
    ],
    "practice": "Izgovori jedninu i množinu: der Mund → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Arm“?",
    "explanation": "„der Arm“ na srpskom znači „ruka“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Arm"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „ruka“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Arm“?",
    "explanation": "Množina imenice „der Arm“ je „die Arme“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Arm",
      "die Arme"
    ],
    "practice": "Izgovori jedninu i množinu: der Arm → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Hand“?",
    "explanation": "„die Hand“ na srpskom znači „šaka“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Hand"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „šaka“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Hand“?",
    "explanation": "Množina imenice „die Hand“ je „die Hände“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Hand",
      "die Hände"
    ],
    "practice": "Izgovori jedninu i množinu: die Hand → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Bein“?",
    "explanation": "„das Bein“ na srpskom znači „noga“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Bein"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „noga“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „das Bein“?",
    "explanation": "Množina imenice „das Bein“ je „die Beine“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "das Bein",
      "die Beine"
    ],
    "practice": "Izgovori jedninu i množinu: das Bein → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Fuß“?",
    "explanation": "„der Fuß“ na srpskom znači „stopalo“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Fuß"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „stopalo“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Fuß“?",
    "explanation": "Množina imenice „der Fuß“ je „die Füße“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Fuß",
      "die Füße"
    ],
    "practice": "Izgovori jedninu i množinu: der Fuß → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Rücken“?",
    "explanation": "„der Rücken“ na srpskom znači „leđa“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Rücken"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „leđa“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Rücken“?",
    "explanation": "Množina imenice „der Rücken“ je „die Rücken“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Rücken",
      "die Rücken"
    ],
    "practice": "Izgovori jedninu i množinu: der Rücken → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Arzt“?",
    "explanation": "„der Arzt“ na srpskom znači „lekar“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Arzt"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „lekar“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Arzt“?",
    "explanation": "Množina imenice „der Arzt“ je „die Ärzte“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Arzt",
      "die Ärzte"
    ],
    "practice": "Izgovori jedninu i množinu: der Arzt → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Ärztin“?",
    "explanation": "„die Ärztin“ na srpskom znači „lekarka“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Ärztin"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „lekarka“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Ärztin“?",
    "explanation": "Množina imenice „die Ärztin“ je „die Ärztinnen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Ärztin",
      "die Ärztinnen"
    ],
    "practice": "Izgovori jedninu i množinu: die Ärztin → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Krankenhaus“?",
    "explanation": "„das Krankenhaus“ na srpskom znači „bolnica“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Krankenhaus"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „bolnica“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „das Krankenhaus“?",
    "explanation": "Množina imenice „das Krankenhaus“ je „die Krankenhäuser“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "das Krankenhaus",
      "die Krankenhäuser"
    ],
    "practice": "Izgovori jedninu i množinu: das Krankenhaus → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Apotheke“?",
    "explanation": "„die Apotheke“ na srpskom znači „apoteka“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Apotheke"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „apoteka“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Apotheke“?",
    "explanation": "Množina imenice „die Apotheke“ je „die Apotheken“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Apotheke",
      "die Apotheken"
    ],
    "practice": "Izgovori jedninu i množinu: die Apotheke → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Rezept“?",
    "explanation": "„das Rezept“ na srpskom znači „recept“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Rezept"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „recept“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „das Rezept“?",
    "explanation": "Množina imenice „das Rezept“ je „die Rezepte“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "das Rezept",
      "die Rezepte"
    ],
    "practice": "Izgovori jedninu i množinu: das Rezept → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Tablette“?",
    "explanation": "„die Tablette“ na srpskom znači „tableta“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Tablette"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „tableta“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Tablette“?",
    "explanation": "Množina imenice „die Tablette“ je „die Tabletten“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Tablette",
      "die Tabletten"
    ],
    "practice": "Izgovori jedninu i množinu: die Tablette → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Fieber“?",
    "explanation": "„das Fieber“ na srpskom znači „temperatura“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Fieber"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „temperatura“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koji član ide uz „Fieber“?",
    "explanation": "U ovom vokabularu koristi se oblik „das Fieber“. Ova reč se ovde uči bez redovne množine; nemoj izmišljati oblik množine.",
    "examples": [
      "das Fieber"
    ],
    "practice": "Popuni član: ___ Fieber."
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Schmerz“?",
    "explanation": "„der Schmerz“ na srpskom znači „bol“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Schmerz"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „bol“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Schmerz“?",
    "explanation": "Množina imenice „der Schmerz“ je „die Schmerzen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Schmerz",
      "die Schmerzen"
    ],
    "practice": "Izgovori jedninu i množinu: der Schmerz → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Husten“?",
    "explanation": "„der Husten“ na srpskom znači „kašalj“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Husten"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „kašalj“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koji član ide uz „Husten“?",
    "explanation": "U ovom vokabularu koristi se oblik „der Husten“. Ova reč se ovde uči bez redovne množine; nemoj izmišljati oblik množine.",
    "examples": [
      "der Husten"
    ],
    "practice": "Popuni član: ___ Husten."
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Termin“?",
    "explanation": "„der Termin“ na srpskom znači „termin“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Termin"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „termin“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Termin“?",
    "explanation": "Množina imenice „der Termin“ je „die Termine“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Termin",
      "die Termine"
    ],
    "practice": "Izgovori jedninu i množinu: der Termin → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Straße“?",
    "explanation": "„die Straße“ na srpskom znači „ulica“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Straße"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „ulica“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Straße“?",
    "explanation": "Množina imenice „die Straße“ je „die Straßen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Straße",
      "die Straßen"
    ],
    "practice": "Izgovori jedninu i množinu: die Straße → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Platz“?",
    "explanation": "„der Platz“ na srpskom znači „trg“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Platz"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „trg“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Platz“?",
    "explanation": "Množina imenice „der Platz“ je „die Plätze“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Platz",
      "die Plätze"
    ],
    "practice": "Izgovori jedninu i množinu: der Platz → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Brücke“?",
    "explanation": "„die Brücke“ na srpskom znači „most“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Brücke"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „most“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Brücke“?",
    "explanation": "Množina imenice „die Brücke“ je „die Brücken“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Brücke",
      "die Brücken"
    ],
    "practice": "Izgovori jedninu i množinu: die Brücke → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Park“?",
    "explanation": "„der Park“ na srpskom znači „park“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Park"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „park“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Park“?",
    "explanation": "Množina imenice „der Park“ je „die Parks“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Park",
      "die Parks"
    ],
    "practice": "Izgovori jedninu i množinu: der Park → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Rathaus“?",
    "explanation": "„das Rathaus“ na srpskom znači „gradska kuća“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Rathaus"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „gradska kuća“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „das Rathaus“?",
    "explanation": "Množina imenice „das Rathaus“ je „die Rathäuser“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "das Rathaus",
      "die Rathäuser"
    ],
    "practice": "Izgovori jedninu i množinu: das Rathaus → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Bibliothek“?",
    "explanation": "„die Bibliothek“ na srpskom znači „biblioteka“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Bibliothek"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „biblioteka“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Bibliothek“?",
    "explanation": "Množina imenice „die Bibliothek“ je „die Bibliotheken“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Bibliothek",
      "die Bibliotheken"
    ],
    "practice": "Izgovori jedninu i množinu: die Bibliothek → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Museum“?",
    "explanation": "„das Museum“ na srpskom znači „muzej“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Museum"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „muzej“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „das Museum“?",
    "explanation": "Množina imenice „das Museum“ je „die Museen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "das Museum",
      "die Museen"
    ],
    "practice": "Izgovori jedninu i množinu: das Museum → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Kirche“?",
    "explanation": "„die Kirche“ na srpskom znači „crkva“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Kirche"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „crkva“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Kirche“?",
    "explanation": "Množina imenice „die Kirche“ je „die Kirchen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Kirche",
      "die Kirchen"
    ],
    "practice": "Izgovori jedninu i množinu: die Kirche → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Kino“?",
    "explanation": "„das Kino“ na srpskom znači „bioskop“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Kino"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „bioskop“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „das Kino“?",
    "explanation": "Množina imenice „das Kino“ je „die Kinos“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "das Kino",
      "die Kinos"
    ],
    "practice": "Izgovori jedninu i množinu: das Kino → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Restaurant“?",
    "explanation": "„das Restaurant“ na srpskom znači „restoran“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Restaurant"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „restoran“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „das Restaurant“?",
    "explanation": "Množina imenice „das Restaurant“ je „die Restaurants“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "das Restaurant",
      "die Restaurants"
    ],
    "practice": "Izgovori jedninu i množinu: das Restaurant → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Bus“?",
    "explanation": "„der Bus“ na srpskom znači „autobus“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Bus"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „autobus“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Bus“?",
    "explanation": "Množina imenice „der Bus“ je „die Busse“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Bus",
      "die Busse"
    ],
    "practice": "Izgovori jedninu i množinu: der Bus → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Bahn“?",
    "explanation": "„die Bahn“ na srpskom znači „voz / železnica“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Bahn"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „voz / železnica“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Bahn“?",
    "explanation": "Množina imenice „die Bahn“ je „die Bahnen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Bahn",
      "die Bahnen"
    ],
    "practice": "Izgovori jedninu i množinu: die Bahn → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Zug“?",
    "explanation": "„der Zug“ na srpskom znači „voz“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Zug"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „voz“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Zug“?",
    "explanation": "Množina imenice „der Zug“ je „die Züge“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Zug",
      "die Züge"
    ],
    "practice": "Izgovori jedninu i množinu: der Zug → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die U-Bahn“?",
    "explanation": "„die U-Bahn“ na srpskom znači „metro“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die U-Bahn"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „metro“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die U-Bahn“?",
    "explanation": "Množina imenice „die U-Bahn“ je „die U-Bahnen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die U-Bahn",
      "die U-Bahnen"
    ],
    "practice": "Izgovori jedninu i množinu: die U-Bahn → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Straßenbahn“?",
    "explanation": "„die Straßenbahn“ na srpskom znači „tramvaj“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Straßenbahn"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „tramvaj“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Straßenbahn“?",
    "explanation": "Množina imenice „die Straßenbahn“ je „die Straßenbahnen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Straßenbahn",
      "die Straßenbahnen"
    ],
    "practice": "Izgovori jedninu i množinu: die Straßenbahn → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Fahrrad“?",
    "explanation": "„das Fahrrad“ na srpskom znači „bicikl“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Fahrrad"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „bicikl“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „das Fahrrad“?",
    "explanation": "Množina imenice „das Fahrrad“ je „die Fahrräder“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "das Fahrrad",
      "die Fahrräder"
    ],
    "practice": "Izgovori jedninu i množinu: das Fahrrad → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Taxi“?",
    "explanation": "„das Taxi“ na srpskom znači „taksi“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Taxi"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „taksi“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „das Taxi“?",
    "explanation": "Množina imenice „das Taxi“ je „die Taxis“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "das Taxi",
      "die Taxis"
    ],
    "practice": "Izgovori jedninu i množinu: das Taxi → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Haltestelle“?",
    "explanation": "„die Haltestelle“ na srpskom znači „stanica“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Haltestelle"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „stanica“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Haltestelle“?",
    "explanation": "Množina imenice „die Haltestelle“ je „die Haltestellen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Haltestelle",
      "die Haltestellen"
    ],
    "practice": "Izgovori jedninu i množinu: die Haltestelle → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Fahrkarte“?",
    "explanation": "„die Fahrkarte“ na srpskom znači „karta za prevoz“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Fahrkarte"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „karta za prevoz“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Fahrkarte“?",
    "explanation": "Množina imenice „die Fahrkarte“ je „die Fahrkarten“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Fahrkarte",
      "die Fahrkarten"
    ],
    "practice": "Izgovori jedninu i množinu: die Fahrkarte → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Fahrplan“?",
    "explanation": "„der Fahrplan“ na srpskom znači „red vožnje“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Fahrplan"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „red vožnje“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Fahrplan“?",
    "explanation": "Množina imenice „der Fahrplan“ je „die Fahrpläne“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Fahrplan",
      "die Fahrpläne"
    ],
    "practice": "Izgovori jedninu i množinu: der Fahrplan → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Beruf“?",
    "explanation": "„der Beruf“ na srpskom znači „zanimanje“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Beruf"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „zanimanje“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Beruf“?",
    "explanation": "Množina imenice „der Beruf“ je „die Berufe“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Beruf",
      "die Berufe"
    ],
    "practice": "Izgovori jedninu i množinu: der Beruf → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Arbeit“?",
    "explanation": "„die Arbeit“ na srpskom znači „posao“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Arbeit"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „posao“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Arbeit“?",
    "explanation": "Množina imenice „die Arbeit“ je „die Arbeiten“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Arbeit",
      "die Arbeiten"
    ],
    "practice": "Izgovori jedninu i množinu: die Arbeit → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Büro“?",
    "explanation": "„das Büro“ na srpskom znači „kancelarija“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Büro"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „kancelarija“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „das Büro“?",
    "explanation": "Množina imenice „das Büro“ je „die Büros“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "das Büro",
      "die Büros"
    ],
    "practice": "Izgovori jedninu i množinu: das Büro → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Kollege“?",
    "explanation": "„der Kollege“ na srpskom znači „kolega“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Kollege"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „kolega“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Kollege“?",
    "explanation": "Množina imenice „der Kollege“ je „die Kollegen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Kollege",
      "die Kollegen"
    ],
    "practice": "Izgovori jedninu i množinu: der Kollege → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Kollegin“?",
    "explanation": "„die Kollegin“ na srpskom znači „koleginica“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Kollegin"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „koleginica“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Kollegin“?",
    "explanation": "Množina imenice „die Kollegin“ je „die Kolleginnen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Kollegin",
      "die Kolleginnen"
    ],
    "practice": "Izgovori jedninu i množinu: die Kollegin → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Chef“?",
    "explanation": "„der Chef“ na srpskom znači „šef“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Chef"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „šef“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Chef“?",
    "explanation": "Množina imenice „der Chef“ je „die Chefs“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Chef",
      "die Chefs"
    ],
    "practice": "Izgovori jedninu i množinu: der Chef → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Chefin“?",
    "explanation": "„die Chefin“ na srpskom znači „šefica“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Chefin"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „šefica“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Chefin“?",
    "explanation": "Množina imenice „die Chefin“ je „die Chefinnen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Chefin",
      "die Chefinnen"
    ],
    "practice": "Izgovori jedninu i množinu: die Chefin → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Besprechung“?",
    "explanation": "„die Besprechung“ na srpskom znači „sastanak“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Besprechung"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „sastanak“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Besprechung“?",
    "explanation": "Množina imenice „die Besprechung“ je „die Besprechungen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Besprechung",
      "die Besprechungen"
    ],
    "practice": "Izgovori jedninu i množinu: die Besprechung → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Aufgabe“?",
    "explanation": "„die Aufgabe“ na srpskom znači „zadatak“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Aufgabe"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „zadatak“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Aufgabe“?",
    "explanation": "Množina imenice „die Aufgabe“ je „die Aufgaben“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Aufgabe",
      "die Aufgaben"
    ],
    "practice": "Izgovori jedninu i množinu: die Aufgabe → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Pause“?",
    "explanation": "„die Pause“ na srpskom znači „pauza“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Pause"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „pauza“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Pause“?",
    "explanation": "Množina imenice „die Pause“ je „die Pausen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Pause",
      "die Pausen"
    ],
    "practice": "Izgovori jedninu i množinu: die Pause → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Schule“?",
    "explanation": "„die Schule“ na srpskom znači „škola“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Schule"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „škola“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Schule“?",
    "explanation": "Množina imenice „die Schule“ je „die Schulen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Schule",
      "die Schulen"
    ],
    "practice": "Izgovori jedninu i množinu: die Schule → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Lehrer“?",
    "explanation": "„der Lehrer“ na srpskom znači „nastavnik“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Lehrer"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „nastavnik“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Lehrer“?",
    "explanation": "Množina imenice „der Lehrer“ je „die Lehrer“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Lehrer",
      "die Lehrer"
    ],
    "practice": "Izgovori jedninu i množinu: der Lehrer → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Lehrerin“?",
    "explanation": "„die Lehrerin“ na srpskom znači „nastavnica“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Lehrerin"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „nastavnica“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Lehrerin“?",
    "explanation": "Množina imenice „die Lehrerin“ je „die Lehrerinnen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Lehrerin",
      "die Lehrerinnen"
    ],
    "practice": "Izgovori jedninu i množinu: die Lehrerin → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Schüler“?",
    "explanation": "„der Schüler“ na srpskom znači „učenik“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Schüler"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „učenik“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Schüler“?",
    "explanation": "Množina imenice „der Schüler“ je „die Schüler“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Schüler",
      "die Schüler"
    ],
    "practice": "Izgovori jedninu i množinu: der Schüler → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Schülerin“?",
    "explanation": "„die Schülerin“ na srpskom znači „učenica“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Schülerin"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „učenica“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Schülerin“?",
    "explanation": "Množina imenice „die Schülerin“ je „die Schülerinnen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Schülerin",
      "die Schülerinnen"
    ],
    "practice": "Izgovori jedninu i množinu: die Schülerin → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Heft“?",
    "explanation": "„das Heft“ na srpskom znači „sveska“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Heft"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „sveska“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „das Heft“?",
    "explanation": "Množina imenice „das Heft“ je „die Hefte“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "das Heft",
      "die Hefte"
    ],
    "practice": "Izgovori jedninu i množinu: das Heft → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Stift“?",
    "explanation": "„der Stift“ na srpskom znači „olovka“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Stift"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „olovka“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Stift“?",
    "explanation": "Množina imenice „der Stift“ je „die Stifte“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Stift",
      "die Stifte"
    ],
    "practice": "Izgovori jedninu i množinu: der Stift → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Prüfung“?",
    "explanation": "„die Prüfung“ na srpskom znači „ispit“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Prüfung"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „ispit“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Prüfung“?",
    "explanation": "Množina imenice „die Prüfung“ je „die Prüfungen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Prüfung",
      "die Prüfungen"
    ],
    "practice": "Izgovori jedninu i množinu: die Prüfung → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Frage“?",
    "explanation": "„die Frage“ na srpskom znači „pitanje“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Frage"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „pitanje“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Frage“?",
    "explanation": "Množina imenice „die Frage“ je „die Fragen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Frage",
      "die Fragen"
    ],
    "practice": "Izgovori jedninu i množinu: die Frage → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Antwort“?",
    "explanation": "„die Antwort“ na srpskom znači „odgovor“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Antwort"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „odgovor“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Antwort“?",
    "explanation": "Množina imenice „die Antwort“ je „die Antworten“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Antwort",
      "die Antworten"
    ],
    "practice": "Izgovori jedninu i množinu: die Antwort → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Baum“?",
    "explanation": "„der Baum“ na srpskom znači „drvo“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Baum"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „drvo“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Baum“?",
    "explanation": "Množina imenice „der Baum“ je „die Bäume“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Baum",
      "die Bäume"
    ],
    "practice": "Izgovori jedninu i množinu: der Baum → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Wald“?",
    "explanation": "„der Wald“ na srpskom znači „šuma“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Wald"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „šuma“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Wald“?",
    "explanation": "Množina imenice „der Wald“ je „die Wälder“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Wald",
      "die Wälder"
    ],
    "practice": "Izgovori jedninu i množinu: der Wald → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Berg“?",
    "explanation": "„der Berg“ na srpskom znači „planina“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Berg"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „planina“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Berg“?",
    "explanation": "Množina imenice „der Berg“ je „die Berge“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Berg",
      "die Berge"
    ],
    "practice": "Izgovori jedninu i množinu: der Berg → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Fluss“?",
    "explanation": "„der Fluss“ na srpskom znači „reka“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Fluss"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „reka“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Fluss“?",
    "explanation": "Množina imenice „der Fluss“ je „die Flüsse“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Fluss",
      "die Flüsse"
    ],
    "practice": "Izgovori jedninu i množinu: der Fluss → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der See“?",
    "explanation": "„der See“ na srpskom znači „jezero“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der See"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „jezero“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der See“?",
    "explanation": "Množina imenice „der See“ je „die Seen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der See",
      "die Seen"
    ],
    "practice": "Izgovori jedninu i množinu: der See → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Meer“?",
    "explanation": "„das Meer“ na srpskom znači „more“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Meer"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „more“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „das Meer“?",
    "explanation": "Množina imenice „das Meer“ je „die Meere“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "das Meer",
      "die Meere"
    ],
    "practice": "Izgovori jedninu i množinu: das Meer → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Blume“?",
    "explanation": "„die Blume“ na srpskom znači „cvet“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Blume"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „cvet“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Blume“?",
    "explanation": "Množina imenice „die Blume“ je „die Blumen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Blume",
      "die Blumen"
    ],
    "practice": "Izgovori jedninu i množinu: die Blume → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Gras“?",
    "explanation": "„das Gras“ na srpskom znači „trava“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Gras"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „trava“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koji član ide uz „Gras“?",
    "explanation": "U ovom vokabularu koristi se oblik „das Gras“. Ova reč se ovde uči bez redovne množine; nemoj izmišljati oblik množine.",
    "examples": [
      "das Gras"
    ],
    "practice": "Popuni član: ___ Gras."
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Sonne“?",
    "explanation": "„die Sonne“ na srpskom znači „sunce“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Sonne"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „sunce“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Sonne“?",
    "explanation": "Množina imenice „die Sonne“ je „die Sonnen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Sonne",
      "die Sonnen"
    ],
    "practice": "Izgovori jedninu i množinu: die Sonne → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Mond“?",
    "explanation": "„der Mond“ na srpskom znači „mesec“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Mond"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „mesec“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Mond“?",
    "explanation": "Množina imenice „der Mond“ je „die Monde“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Mond",
      "die Monde"
    ],
    "practice": "Izgovori jedninu i množinu: der Mond → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Montag“?",
    "explanation": "„der Montag“ na srpskom znači „ponedeljak“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Montag"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „ponedeljak“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Montag“?",
    "explanation": "Množina imenice „der Montag“ je „die Montage“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Montag",
      "die Montage"
    ],
    "practice": "Izgovori jedninu i množinu: der Montag → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Dienstag“?",
    "explanation": "„der Dienstag“ na srpskom znači „utorak“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Dienstag"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „utorak“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Dienstag“?",
    "explanation": "Množina imenice „der Dienstag“ je „die Dienstage“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Dienstag",
      "die Dienstage"
    ],
    "practice": "Izgovori jedninu i množinu: der Dienstag → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Mittwoch“?",
    "explanation": "„der Mittwoch“ na srpskom znači „sreda“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Mittwoch"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „sreda“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Mittwoch“?",
    "explanation": "Množina imenice „der Mittwoch“ je „die Mittwoche“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Mittwoch",
      "die Mittwoche"
    ],
    "practice": "Izgovori jedninu i množinu: der Mittwoch → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Donnerstag“?",
    "explanation": "„der Donnerstag“ na srpskom znači „četvrtak“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Donnerstag"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „četvrtak“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Donnerstag“?",
    "explanation": "Množina imenice „der Donnerstag“ je „die Donnerstage“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Donnerstag",
      "die Donnerstage"
    ],
    "practice": "Izgovori jedninu i množinu: der Donnerstag → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Freitag“?",
    "explanation": "„der Freitag“ na srpskom znači „petak“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Freitag"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „petak“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Freitag“?",
    "explanation": "Množina imenice „der Freitag“ je „die Freitage“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Freitag",
      "die Freitage"
    ],
    "practice": "Izgovori jedninu i množinu: der Freitag → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Samstag“?",
    "explanation": "„der Samstag“ na srpskom znači „subota“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Samstag"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „subota“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Samstag“?",
    "explanation": "Množina imenice „der Samstag“ je „die Samstage“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Samstag",
      "die Samstage"
    ],
    "practice": "Izgovori jedninu i množinu: der Samstag → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Sonntag“?",
    "explanation": "„der Sonntag“ na srpskom znači „nedelja“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Sonntag"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „nedelja“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Sonntag“?",
    "explanation": "Množina imenice „der Sonntag“ je „die Sonntage“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Sonntag",
      "die Sonntage"
    ],
    "practice": "Izgovori jedninu i množinu: der Sonntag → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Woche“?",
    "explanation": "„die Woche“ na srpskom znači „sedmica“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Woche"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „sedmica“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Woche“?",
    "explanation": "Množina imenice „die Woche“ je „die Wochen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Woche",
      "die Wochen"
    ],
    "practice": "Izgovori jedninu i množinu: die Woche → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Monat“?",
    "explanation": "„der Monat“ na srpskom znači „mesec“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Monat"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „mesec“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Monat“?",
    "explanation": "Množina imenice „der Monat“ je „die Monate“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Monat",
      "die Monate"
    ],
    "practice": "Izgovori jedninu i množinu: der Monat → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Jahr“?",
    "explanation": "„das Jahr“ na srpskom znači „godina“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Jahr"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „godina“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „das Jahr“?",
    "explanation": "Množina imenice „das Jahr“ je „die Jahre“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "das Jahr",
      "die Jahre"
    ],
    "practice": "Izgovori jedninu i množinu: das Jahr → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Regen“?",
    "explanation": "„der Regen“ na srpskom znači „kiša“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Regen"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „kiša“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koji član ide uz „Regen“?",
    "explanation": "U ovom vokabularu koristi se oblik „der Regen“. Ova reč se ovde uči bez redovne množine; nemoj izmišljati oblik množine.",
    "examples": [
      "der Regen"
    ],
    "practice": "Popuni član: ___ Regen."
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Schnee“?",
    "explanation": "„der Schnee“ na srpskom znači „sneg“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Schnee"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „sneg“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koji član ide uz „Schnee“?",
    "explanation": "U ovom vokabularu koristi se oblik „der Schnee“. Ova reč se ovde uči bez redovne množine; nemoj izmišljati oblik množine.",
    "examples": [
      "der Schnee"
    ],
    "practice": "Popuni član: ___ Schnee."
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Wind“?",
    "explanation": "„der Wind“ na srpskom znači „vetar“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Wind"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „vetar“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Wind“?",
    "explanation": "Množina imenice „der Wind“ je „die Winde“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Wind",
      "die Winde"
    ],
    "practice": "Izgovori jedninu i množinu: der Wind → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Wolke“?",
    "explanation": "„die Wolke“ na srpskom znači „oblak“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Wolke"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „oblak“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Wolke“?",
    "explanation": "Množina imenice „die Wolke“ je „die Wolken“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Wolke",
      "die Wolken"
    ],
    "practice": "Izgovori jedninu i množinu: die Wolke → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Gewitter“?",
    "explanation": "„das Gewitter“ na srpskom znači „oluja“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Gewitter"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „oluja“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „das Gewitter“?",
    "explanation": "Množina imenice „das Gewitter“ je „die Gewitter“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "das Gewitter",
      "die Gewitter"
    ],
    "practice": "Izgovori jedninu i množinu: das Gewitter → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Temperatur“?",
    "explanation": "„die Temperatur“ na srpskom znači „temperatura“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Temperatur"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „temperatura“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Temperatur“?",
    "explanation": "Množina imenice „die Temperatur“ je „die Temperaturen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Temperatur",
      "die Temperaturen"
    ],
    "practice": "Izgovori jedninu i množinu: die Temperatur → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Frühling“?",
    "explanation": "„der Frühling“ na srpskom znači „proleće“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Frühling"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „proleće“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Frühling“?",
    "explanation": "Množina imenice „der Frühling“ je „die Frühlinge“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Frühling",
      "die Frühlinge"
    ],
    "practice": "Izgovori jedninu i množinu: der Frühling → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Sommer“?",
    "explanation": "„der Sommer“ na srpskom znači „leto“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Sommer"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „leto“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Sommer“?",
    "explanation": "Množina imenice „der Sommer“ je „die Sommer“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Sommer",
      "die Sommer"
    ],
    "practice": "Izgovori jedninu i množinu: der Sommer → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Herbst“?",
    "explanation": "„der Herbst“ na srpskom znači „jesen“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Herbst"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „jesen“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Herbst“?",
    "explanation": "Množina imenice „der Herbst“ je „die Herbste“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Herbst",
      "die Herbste"
    ],
    "practice": "Izgovori jedninu i množinu: der Herbst → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Winter“?",
    "explanation": "„der Winter“ na srpskom znači „zima“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Winter"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „zima“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Winter“?",
    "explanation": "Množina imenice „der Winter“ je „die Winter“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Winter",
      "die Winter"
    ],
    "practice": "Izgovori jedninu i množinu: der Winter → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Laden“?",
    "explanation": "„der Laden“ na srpskom znači „radnja“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Laden"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „radnja“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Laden“?",
    "explanation": "Množina imenice „der Laden“ je „die Läden“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Laden",
      "die Läden"
    ],
    "practice": "Izgovori jedninu i množinu: der Laden → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Supermarkt“?",
    "explanation": "„der Supermarkt“ na srpskom znači „supermarket“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Supermarkt"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „supermarket“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Supermarkt“?",
    "explanation": "Množina imenice „der Supermarkt“ je „die Supermärkte“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Supermarkt",
      "die Supermärkte"
    ],
    "practice": "Izgovori jedninu i množinu: der Supermarkt → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Kasse“?",
    "explanation": "„die Kasse“ na srpskom znači „kasa“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Kasse"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „kasa“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Kasse“?",
    "explanation": "Množina imenice „die Kasse“ je „die Kassen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Kasse",
      "die Kassen"
    ],
    "practice": "Izgovori jedninu i množinu: die Kasse → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Preis“?",
    "explanation": "„der Preis“ na srpskom znači „cena“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Preis"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „cena“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Preis“?",
    "explanation": "Množina imenice „der Preis“ je „die Preise“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Preis",
      "die Preise"
    ],
    "practice": "Izgovori jedninu i množinu: der Preis → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Angebot“?",
    "explanation": "„das Angebot“ na srpskom znači „ponuda“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Angebot"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „ponuda“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „das Angebot“?",
    "explanation": "Množina imenice „das Angebot“ je „die Angebote“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "das Angebot",
      "die Angebote"
    ],
    "practice": "Izgovori jedninu i množinu: das Angebot → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Rabatt“?",
    "explanation": "„der Rabatt“ na srpskom znači „popust“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Rabatt"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „popust“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Rabatt“?",
    "explanation": "Množina imenice „der Rabatt“ je „die Rabatte“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Rabatt",
      "die Rabatte"
    ],
    "practice": "Izgovori jedninu i množinu: der Rabatt → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Größe“?",
    "explanation": "„die Größe“ na srpskom znači „veličina“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Größe"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „veličina“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Größe“?",
    "explanation": "Množina imenice „die Größe“ je „die Größen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Größe",
      "die Größen"
    ],
    "practice": "Izgovori jedninu i množinu: die Größe → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Rechnung“?",
    "explanation": "„die Rechnung“ na srpskom znači „račun“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Rechnung"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „račun“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Rechnung“?",
    "explanation": "Množina imenice „die Rechnung“ je „die Rechnungen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Rechnung",
      "die Rechnungen"
    ],
    "practice": "Izgovori jedninu i množinu: die Rechnung → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Kassenbon“?",
    "explanation": "„der Kassenbon“ na srpskom znači „fiskalni račun“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Kassenbon"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „fiskalni račun“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Kassenbon“?",
    "explanation": "Množina imenice „der Kassenbon“ je „die Kassenbons“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Kassenbon",
      "die Kassenbons"
    ],
    "practice": "Izgovori jedninu i množinu: der Kassenbon → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Tüte“?",
    "explanation": "„die Tüte“ na srpskom znači „kesa“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Tüte"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „kesa“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Tüte“?",
    "explanation": "Množina imenice „die Tüte“ je „die Tüten“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Tüte",
      "die Tüten"
    ],
    "practice": "Izgovori jedninu i množinu: die Tüte → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Computer“?",
    "explanation": "„der Computer“ na srpskom znači „računar“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Computer"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „računar“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Computer“?",
    "explanation": "Množina imenice „der Computer“ je „die Computer“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Computer",
      "die Computer"
    ],
    "practice": "Izgovori jedninu i množinu: der Computer → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Handy“?",
    "explanation": "„das Handy“ na srpskom znači „mobilni telefon“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Handy"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „mobilni telefon“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „das Handy“?",
    "explanation": "Množina imenice „das Handy“ je „die Handys“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "das Handy",
      "die Handys"
    ],
    "practice": "Izgovori jedninu i množinu: das Handy → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Tastatur“?",
    "explanation": "„die Tastatur“ na srpskom znači „tastatura“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Tastatur"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „tastatura“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Tastatur“?",
    "explanation": "Množina imenice „die Tastatur“ je „die Tastaturen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Tastatur",
      "die Tastaturen"
    ],
    "practice": "Izgovori jedninu i množinu: die Tastatur → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Maus“?",
    "explanation": "„die Maus“ na srpskom znači „miš“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Maus"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „miš“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Maus“?",
    "explanation": "Množina imenice „die Maus“ je „die Mäuse“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Maus",
      "die Mäuse"
    ],
    "practice": "Izgovori jedninu i množinu: die Maus → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Bildschirm“?",
    "explanation": "„der Bildschirm“ na srpskom znači „ekran“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Bildschirm"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „ekran“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Bildschirm“?",
    "explanation": "Množina imenice „der Bildschirm“ je „die Bildschirme“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Bildschirm",
      "die Bildschirme"
    ],
    "practice": "Izgovori jedninu i množinu: der Bildschirm → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Passwort“?",
    "explanation": "„das Passwort“ na srpskom znači „lozinka“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Passwort"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „lozinka“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „das Passwort“?",
    "explanation": "Množina imenice „das Passwort“ je „die Passwörter“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "das Passwort",
      "die Passwörter"
    ],
    "practice": "Izgovori jedninu i množinu: das Passwort → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Nachricht“?",
    "explanation": "„die Nachricht“ na srpskom znači „poruka“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Nachricht"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „poruka“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Nachricht“?",
    "explanation": "Množina imenice „die Nachricht“ je „die Nachrichten“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Nachricht",
      "die Nachrichten"
    ],
    "practice": "Izgovori jedninu i množinu: die Nachricht → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die E-Mail“?",
    "explanation": "„die E-Mail“ na srpskom znači „imejl“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die E-Mail"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „imejl“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die E-Mail“?",
    "explanation": "Množina imenice „die E-Mail“ je „die E-Mails“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die E-Mail",
      "die E-Mails"
    ],
    "practice": "Izgovori jedninu i množinu: die E-Mail → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Datei“?",
    "explanation": "„die Datei“ na srpskom znači „fajl“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Datei"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „fajl“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Datei“?",
    "explanation": "Množina imenice „die Datei“ je „die Dateien“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Datei",
      "die Dateien"
    ],
    "practice": "Izgovori jedninu i množinu: die Datei → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Webseite“?",
    "explanation": "„die Webseite“ na srpskom znači „veb-stranica“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Webseite"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „veb-stranica“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Webseite“?",
    "explanation": "Množina imenice „die Webseite“ je „die Webseiten“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Webseite",
      "die Webseiten"
    ],
    "practice": "Izgovori jedninu i množinu: die Webseite → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Reise“?",
    "explanation": "„die Reise“ na srpskom znači „putovanje“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Reise"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „putovanje“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Reise“?",
    "explanation": "Množina imenice „die Reise“ je „die Reisen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Reise",
      "die Reisen"
    ],
    "practice": "Izgovori jedninu i množinu: die Reise → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Urlaub“?",
    "explanation": "„der Urlaub“ na srpskom znači „odmor“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Urlaub"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „odmor“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Urlaub“?",
    "explanation": "Množina imenice „der Urlaub“ je „die Urlaube“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Urlaub",
      "die Urlaube"
    ],
    "practice": "Izgovori jedninu i množinu: der Urlaub → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Hotel“?",
    "explanation": "„das Hotel“ na srpskom znači „hotel“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Hotel"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „hotel“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „das Hotel“?",
    "explanation": "Množina imenice „das Hotel“ je „die Hotels“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "das Hotel",
      "die Hotels"
    ],
    "practice": "Izgovori jedninu i množinu: das Hotel → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Reservierung“?",
    "explanation": "„die Reservierung“ na srpskom znači „rezervacija“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Reservierung"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „rezervacija“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Reservierung“?",
    "explanation": "Množina imenice „die Reservierung“ je „die Reservierungen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Reservierung",
      "die Reservierungen"
    ],
    "practice": "Izgovori jedninu i množinu: die Reservierung → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Reisepass“?",
    "explanation": "„der Reisepass“ na srpskom znači „pasoš“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Reisepass"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „pasoš“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Reisepass“?",
    "explanation": "Množina imenice „der Reisepass“ je „die Reisepässe“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Reisepass",
      "die Reisepässe"
    ],
    "practice": "Izgovori jedninu i množinu: der Reisepass → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Flughafen“?",
    "explanation": "„der Flughafen“ na srpskom znači „aerodrom“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Flughafen"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „aerodrom“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Flughafen“?",
    "explanation": "Množina imenice „der Flughafen“ je „die Flughäfen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Flughafen",
      "die Flughäfen"
    ],
    "practice": "Izgovori jedninu i množinu: der Flughafen → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Koffer“?",
    "explanation": "„der Koffer“ na srpskom znači „kofer“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Koffer"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „kofer“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Koffer“?",
    "explanation": "Množina imenice „der Koffer“ je „die Koffer“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Koffer",
      "die Koffer"
    ],
    "practice": "Izgovori jedninu i množinu: der Koffer → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Gepäck“?",
    "explanation": "„das Gepäck“ na srpskom znači „prtljag“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Gepäck"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „prtljag“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koji član ide uz „Gepäck“?",
    "explanation": "U ovom vokabularu koristi se oblik „das Gepäck“. Ova reč se ovde uči bez redovne množine; nemoj izmišljati oblik množine.",
    "examples": [
      "das Gepäck"
    ],
    "practice": "Popuni član: ___ Gepäck."
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Ticket“?",
    "explanation": "„das Ticket“ na srpskom znači „karta“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Ticket"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „karta“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „das Ticket“?",
    "explanation": "Množina imenice „das Ticket“ je „die Tickets“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "das Ticket",
      "die Tickets"
    ],
    "practice": "Izgovori jedninu i množinu: das Ticket → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Abfahrt“?",
    "explanation": "„die Abfahrt“ na srpskom znači „polazak“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Abfahrt"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „polazak“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Abfahrt“?",
    "explanation": "Množina imenice „die Abfahrt“ je „die Abfahrten“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Abfahrt",
      "die Abfahrten"
    ],
    "practice": "Izgovori jedninu i množinu: die Abfahrt → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Hund“?",
    "explanation": "„der Hund“ na srpskom znači „pas“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Hund"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „pas“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Hund“?",
    "explanation": "Množina imenice „der Hund“ je „die Hunde“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Hund",
      "die Hunde"
    ],
    "practice": "Izgovori jedninu i množinu: der Hund → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Katze“?",
    "explanation": "„die Katze“ na srpskom znači „mačka“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Katze"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „mačka“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Katze“?",
    "explanation": "Množina imenice „die Katze“ je „die Katzen“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Katze",
      "die Katzen"
    ],
    "practice": "Izgovori jedninu i množinu: die Katze → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „der Vogel“?",
    "explanation": "„der Vogel“ na srpskom znači „ptica“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "der Vogel"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „ptica“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „der Vogel“?",
    "explanation": "Množina imenice „der Vogel“ je „die Vögel“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "der Vogel",
      "die Vögel"
    ],
    "practice": "Izgovori jedninu i množinu: der Vogel → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Pferd“?",
    "explanation": "„das Pferd“ na srpskom znači „konj“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Pferd"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „konj“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „das Pferd“?",
    "explanation": "Množina imenice „das Pferd“ je „die Pferde“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "das Pferd",
      "die Pferde"
    ],
    "practice": "Izgovori jedninu i množinu: das Pferd → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Kuh“?",
    "explanation": "„die Kuh“ na srpskom znači „krava“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Kuh"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „krava“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Kuh“?",
    "explanation": "Množina imenice „die Kuh“ je „die Kühe“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Kuh",
      "die Kühe"
    ],
    "practice": "Izgovori jedninu i množinu: die Kuh → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Schwein“?",
    "explanation": "„das Schwein“ na srpskom znači „svinja“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Schwein"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „svinja“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „das Schwein“?",
    "explanation": "Množina imenice „das Schwein“ je „die Schweine“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "das Schwein",
      "die Schweine"
    ],
    "practice": "Izgovori jedninu i množinu: das Schwein → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „das Schaf“?",
    "explanation": "„das Schaf“ na srpskom znači „ovca“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "das Schaf"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „ovca“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „das Schaf“?",
    "explanation": "Množina imenice „das Schaf“ je „die Schafe“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "das Schaf",
      "die Schafe"
    ],
    "practice": "Izgovori jedninu i množinu: das Schaf → ?"
  },
  {
    "category": "Reči i značenja",
    "question": "Šta znači „die Ente“?",
    "explanation": "„die Ente“ na srpskom znači „patka“. Uči ovu reč zajedno sa članom i njenim značenjem.",
    "examples": [
      "die Ente"
    ],
    "practice": "Pokušaj da bez gledanja kažeš nemačku reč za „patka“."
  },
  {
    "category": "Članovi i množina",
    "question": "Koja je množina od „die Ente“?",
    "explanation": "Množina imenice „die Ente“ je „die Enten“. Član u množini je die. Zapamti oba oblika zajedno.",
    "examples": [
      "die Ente",
      "die Enten"
    ],
    "practice": "Izgovori jedninu i množinu: die Ente → ?"
  }
];
