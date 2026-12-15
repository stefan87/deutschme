// DeutschMe A2.1 | Modul 1 | 100 audited tasks across 10 lessons.
// Listening questions currently include transcripts, not playable audio.
export type A21Task = {
  id: string;
  type: 'vocabulary' | 'fill' | 'choice' | 'reorder' | 'grammar' | 'reading' | 'listening' | 'translation' | 'reply' | 'correction';
  question: string;
  options?: string[];
  answer: string;
  accept?: string[];
  explanationSr: string;
  transcriptDe?: string;
};
export const a21Module1: A21Task[] = [
  {
    "id": "a21-m01-l01-q01",
    "type": "vocabulary",
    "question": "Šta u telefonskom razgovoru znači „die Durchwahl“?",
    "options": [
      "Broj lokala",
      "Govorna pošta",
      "Pozivni broj države",
      "Jačina signala"
    ],
    "answer": "Broj lokala",
    "explanationSr": "Die Durchwahl je direktni broj ili lokal određene osobe u firmi."
  },
  {
    "id": "a21-m01-l01-q02",
    "type": "fill",
    "question": "Die Verbindung ist schlecht. Könnten Sie bitte etwas ___ sprechen?",
    "answer": "lauter",
    "explanationSr": "Lauter znači glasnije. Uz ljubazno Könnten Sie koristimo infinitiv sprechen na kraju.",
    "options": [
      "lauter",
      "leise",
      "schneller",
      "undeutlich"
    ]
  },
  {
    "id": "a21-m01-l01-q03",
    "type": "choice",
    "question": "Zoveš ordinaciju i želiš da razgovaraš sa gospođom Berger. Šta kažeš?",
    "options": [
      "Könnte ich bitte Frau Berger sprechen?",
      "Ich habe Frau Berger gesprochen?",
      "Ich spreche Frau Berger gestern.",
      "Frau Berger kann ich telefoniert."
    ],
    "answer": "Könnte ich bitte Frau Berger sprechen?",
    "explanationSr": "Könnte ich bitte ...? je ljubazan način da zamoliš da razgovaraš sa određenom osobom."
  },
  {
    "id": "a21-m01-l01-q04",
    "type": "reorder",
    "question": "Složi reči u pravilno pitanje: Sie / mich / später / zurückrufen / können / ?",
    "answer": "Können Sie mich später zurückrufen?",
    "explanationSr": "U da/ne pitanju promenjeni glagol Können stoji prvi, a infinitiv zurückrufen na kraju."
  },
  {
    "id": "a21-m01-l01-q05",
    "type": "grammar",
    "question": "Ich habe gestern dreimal ___, aber niemand hat geantwortet. Dopuni Partizip II glagola anrufen.",
    "answer": "angerufen",
    "explanationSr": "Perfekt glagola anrufen gradi se sa haben i participom angerufen.",
    "options": [
      "angerufen",
      "angeruft",
      "anrufen",
      "gerufen"
    ]
  },
  {
    "id": "a21-m01-l01-q06",
    "type": "reading",
    "question": "Pročitaj: „Hier ist die Praxis Weber. Ihr Termin am Donnerstag muss leider verschoben werden.“ Šta saopštavaju?",
    "options": [
      "Termin u četvrtak mora da se pomeri.",
      "Ordinacija radi samo četvrtkom.",
      "Termin je potvrđen bez promene.",
      "Potrebno je platiti račun."
    ],
    "answer": "Termin u četvrtak mora da se pomeri.",
    "explanationSr": "Verschoben werden znači biti pomeren ili odložen; muss izražava neophodnost."
  },
  {
    "id": "a21-m01-l01-q07",
    "type": "listening",
    "question": "Poslušaj telefonsku poruku: Kada će se gospodin Klein ponovo javiti?",
    "transcriptDe": "Guten Morgen. Herr Klein ist gerade in einer Besprechung. Er ruft Sie gegen halb drei zurück.",
    "options": [
      "Oko 14:30",
      "U 13:30",
      "Oko 15:30",
      "Sutra ujutru"
    ],
    "answer": "Oko 14:30",
    "explanationSr": "Halb drei na nemačkom znači pola tri, odnosno 14:30. Audio treba snimiti prema priloženom transkriptu."
  },
  {
    "id": "a21-m01-l01-q08",
    "type": "translation",
    "question": "Prevedi na nemački: „Izvinite, pogrešio sam broj.“",
    "answer": "Entschuldigung, ich habe mich verwählt.",
    "explanationSr": "Sich verwählen znači pogrešno birati telefonski broj; u perfektu: ich habe mich verwählt."
  },
  {
    "id": "a21-m01-l01-q09",
    "type": "reply",
    "question": "Sagovornik pita: „Könnten Sie Herrn Weber etwas ausrichten?“ Potvrdi da ćeš preneti poruku.",
    "answer": "Ja, gern. Ich gebe die Nachricht weiter.",
    "explanationSr": "Etwas ausrichten znači preneti poruku. Ja, gern je prirodna potvrda."
  },
  {
    "id": "a21-m01-l01-q10",
    "type": "correction",
    "question": "Ispravi red reči: „Ich möchte sprechen mit dem Kundenservice.“",
    "answer": "Ich möchte mit dem Kundenservice sprechen.",
    "explanationSr": "Posle modalnog möchte drugi glagol sprechen stoji u infinitivu na kraju rečenice."
  },
  {
    "id": "a21-m01-l02-q01",
    "type": "vocabulary",
    "question": "Šta znači „der Anrufbeantworter“?",
    "options": [
      "Telefonska sekretarica",
      "Telefonski imenik",
      "Punjač telefona",
      "Broj centrale"
    ],
    "answer": "Telefonska sekretarica",
    "explanationSr": "Der Anrufbeantworter je uređaj ili funkcija koja snima poruke kada se niko ne javlja."
  },
  {
    "id": "a21-m01-l02-q02",
    "type": "fill",
    "question": "Guten Tag, hier spricht Ana Petrović. Ich möchte eine Nachricht ___.",
    "answer": "hinterlassen",
    "explanationSr": "Eine Nachricht hinterlassen znači ostaviti poruku. Uz möchte glagol hinterlassen ide na kraj u infinitivu.",
    "options": [
      "hinterlassen",
      "bekommen",
      "vergessen",
      "verschicken"
    ]
  },
  {
    "id": "a21-m01-l02-q03",
    "type": "choice",
    "question": "Sekretarica kaže da je kolega odsutan. Kako ljubazno pitaš da li možeš da ostaviš poruku?",
    "options": [
      "Darf ich eine Nachricht hinterlassen?",
      "Ich muss Nachricht sein.",
      "Kann die Nachricht mich?",
      "Ich bin eine Nachricht geblieben."
    ],
    "answer": "Darf ich eine Nachricht hinterlassen?",
    "explanationSr": "Darf ich ...? je ljubazan zahtev za dozvolu. Imenica Nachricht zahteva član eine."
  },
  {
    "id": "a21-m01-l02-q04",
    "type": "reorder",
    "question": "Složi poruku: morgen / mich / bitte / Sie / kontaktieren / Können / ?",
    "answer": "Können Sie mich bitte morgen kontaktieren?",
    "explanationSr": "U pitanju sa können promenjeni glagol stoji na početku, a infinitiv kontaktieren na kraju."
  },
  {
    "id": "a21-m01-l02-q05",
    "type": "grammar",
    "question": "Herr Sommer ist nicht da. Ich ___ ihm eine Nachricht hinterlassen. Dopuni odgovarajući modalni glagol za ljubaznu želju.",
    "answer": "möchte",
    "explanationSr": "Ich möchte izražava ljubaznu želju. Dativ ihm označava primaoca poruke.",
    "options": [
      "möchte",
      "muss",
      "bin",
      "habe"
    ]
  },
  {
    "id": "a21-m01-l02-q06",
    "type": "reading",
    "question": "Pročitaj: „Hallo Mira, die Lieferung kommt nicht am Freitag, sondern erst am Montag. Bitte informiere auch Tobias.“ Šta Mira treba da uradi?",
    "options": [
      "Da obavesti Tobiasa o promeni isporuke",
      "Da preuzme paket u petak",
      "Da otkaže sve porudžbine",
      "Da pozove kurira u nedelju"
    ],
    "answer": "Da obavesti Tobiasa o promeni isporuke",
    "explanationSr": "Bitte informiere auch Tobias znači „Molim te, obavesti i Tobiasa“. Isporuka je pomerena na ponedeljak."
  },
  {
    "id": "a21-m01-l02-q07",
    "type": "listening",
    "question": "Poslušaj snimljenu poruku: Koji podatak treba poslati gospođi Neumann?",
    "transcriptDe": "Guten Abend, Frau Neumann hier. Für Ihre Reservierung brauche ich noch Ihre E-Mail-Adresse. Bitte schicken Sie sie mir bis morgen Mittag.",
    "options": [
      "Imejl adresu",
      "Broj pasoša",
      "Adresu hotela",
      "Broj bankovnog računa"
    ],
    "answer": "Imejl adresu",
    "explanationSr": "Snimak traži E-Mail-Adresse, i to do sutra u podne. Audio se mora snimiti prema transkriptu."
  },
  {
    "id": "a21-m01-l02-q08",
    "type": "translation",
    "question": "Prevedi na nemački: „Molim vas, ostavite svoje ime i broj telefona.“",
    "answer": "Bitte hinterlassen Sie Ihren Namen und Ihre Telefonnummer.",
    "explanationSr": "U formalnom imperativu glagol stoji na prvom mestu: Hinterlassen Sie ...; Ihren Namen je akuzativ."
  },
  {
    "id": "a21-m01-l02-q09",
    "type": "reply",
    "question": "Na sekretarici čuješ: „Bitte sprechen Sie nach dem Signalton.“ Započni kratku poruku u kojoj se predstavljaš i kažeš zašto zoveš.",
    "answer": "Guten Tag, hier ist Marko Jovanović. Ich rufe wegen meines Termins an.",
    "explanationSr": "Hier ist ... predstavlja govornika, a wegen meines Termins znači „zbog mog termina“. Prihvatljive su i druge prirodne poruke sa imenom i razlogom poziva."
  },
  {
    "id": "a21-m01-l02-q10",
    "type": "correction",
    "question": "Ispravi rečenicu iz poruke: „Bitte rufen mich Sie am Nachmittag zurück.“",
    "answer": "Bitte rufen Sie mich am Nachmittag zurück.",
    "explanationSr": "U formalnom imperativu stoji glagol rufen, zatim Sie, pa objekat mich. Odvojivi prefiks zurück ide na kraj."
  },
  {
    "id": "a21-m01-l03-q01",
    "type": "vocabulary",
    "question": "Koji nemački izraz je prikladan formalni pozdrav na početku imejla?",
    "answer": "Sehr geehrte Frau Hoffmann,",
    "explanationSr": "Formalni pozdrav koristi Sehr geehrte uz prezime primaoca.",
    "options": [
      "Sehr geehrte Frau Hoffmann,",
      "Hallo, du!",
      "Bis bald!",
      "Liebe Grüße"
    ]
  },
  {
    "id": "a21-m01-l03-q02",
    "type": "fill",
    "question": "Dopuni: Vielen Dank ___ Ihre schnelle Antwort.",
    "answer": "für",
    "explanationSr": "Danken za nešto izražava se konstrukcijom Vielen Dank für + akuzativ.",
    "options": [
      "für",
      "an",
      "mit",
      "von"
    ]
  },
  {
    "id": "a21-m01-l03-q03",
    "type": "choice",
    "question": "Šalješ prilog. Koja je ispravna rečenica?",
    "answer": "Im Anhang finden Sie die Rechnung.",
    "explanationSr": "Im Anhang označava dokument priložen uz imejl.",
    "options": [
      "Im Anhang finden Sie die Rechnung.",
      "Ich bin im Anhang Rechnung.",
      "Der Rechnung hängt mich.",
      "Sie finden Rechnung gestern."
    ]
  },
  {
    "id": "a21-m01-l03-q04",
    "type": "reorder",
    "question": "Složi: Ihnen / ich / morgen / antworte / .",
    "answer": "Ich antworte Ihnen morgen.",
    "explanationSr": "Antworten zahteva dativ, zato koristimo Ihnen."
  },
  {
    "id": "a21-m01-l03-q05",
    "type": "grammar",
    "question": "Dopuni: Ich freue mich ___ Ihre Rückmeldung.",
    "answer": "auf",
    "explanationSr": "Sich freuen auf + akuzativ koristi se za očekivani odgovor.",
    "options": [
      "auf",
      "für",
      "an",
      "nach"
    ]
  },
  {
    "id": "a21-m01-l03-q06",
    "type": "reading",
    "question": "Pročitaj: „Ihre Bestellung wurde versendet. Die Sendungsnummer erhalten Sie separat.“ Šta stiže odvojeno?",
    "answer": "Broj za praćenje pošiljke",
    "explanationSr": "Sendungsnummer znači broj za praćenje paketa.",
    "options": [
      "Broj za praćenje pošiljke",
      "Nova faktura",
      "Uputstvo za vraćanje",
      "Potvrda o plaćanju"
    ]
  },
  {
    "id": "a21-m01-l03-q07",
    "type": "listening",
    "question": "Poslušaj: Šta je potrebno poslati pre sastanka?",
    "answer": "Aktuelni dnevni red",
    "explanationSr": "U poruci se traži aktuelle Tagesordnung.",
    "options": [
      "Aktuelni dnevni red",
      "Kopija pasoša",
      "Fotografija kancelarije",
      "Novi ugovor"
    ],
    "transcriptDe": "Bitte schicken Sie mir vor der Besprechung die aktuelle Tagesordnung per E-Mail."
  },
  {
    "id": "a21-m01-l03-q08",
    "type": "translation",
    "question": "Prevedi: „Želeo bih da pomerim naš sastanak.“",
    "answer": "Ich würde unseren Termin gern verschieben.",
    "explanationSr": "Würde gern + infinitiv je učtiv način izražavanja želje."
  },
  {
    "id": "a21-m01-l03-q09",
    "type": "reply",
    "question": "Odgovori na: „Könnten Sie mir die Unterlagen heute schicken?“ Potvrdi da ćeš poslati sutra ujutru.",
    "answer": "Gern, ich schicke Ihnen die Unterlagen morgen früh.",
    "explanationSr": "Jasno navedi novi rok i koristi dativ Ihnen."
  },
  {
    "id": "a21-m01-l03-q10",
    "type": "correction",
    "question": "Ispravi: „Ich warte Ihre Antwort.“",
    "answer": "Ich warte auf Ihre Antwort.",
    "explanationSr": "Warten auf zahteva predlog auf i akuzativ."
  },
  {
    "id": "a21-m01-l04-q01",
    "type": "vocabulary",
    "question": "Šta znači „die Schicht tauschen“?",
    "answer": "Zameniti smenu",
    "explanationSr": "Schicht je radna smena, a tauschen znači zameniti.",
    "options": [
      "Zameniti smenu",
      "Produžiti pauzu",
      "Otkazati godišnji odmor",
      "Potpisati ugovor"
    ]
  },
  {
    "id": "a21-m01-l04-q02",
    "type": "fill",
    "question": "Dopuni: Ich verspäte mich heute um zehn Minuten. Ich komme zehn Minuten ___.",
    "answer": "später",
    "explanationSr": "Sich verspäten znači kasniti; zato je kasniji dolazak später.",
    "options": [
      "später",
      "gestern",
      "selten",
      "niemals"
    ]
  },
  {
    "id": "a21-m01-l04-q03",
    "type": "choice",
    "question": "Kako kolegi kratko i ljubazno javljaš da radiš od kuće?",
    "answer": "Ich arbeite heute im Homeoffice.",
    "explanationSr": "Im Homeoffice arbeiten je uobičajen izraz za rad od kuće.",
    "options": [
      "Ich arbeite heute im Homeoffice.",
      "Ich bin heute auf der Arbeit zuhause gehen.",
      "Ich arbeite gestern Büro.",
      "Ich habe heute Haus gearbeitet."
    ]
  },
  {
    "id": "a21-m01-l04-q04",
    "type": "reorder",
    "question": "Složi: bitte / den / Besprechungsraum / reserviere / .",
    "answer": "Reserviere bitte den Besprechungsraum.",
    "explanationSr": "Neformalni imperativ za du od reservieren je reserviere."
  },
  {
    "id": "a21-m01-l04-q05",
    "type": "grammar",
    "question": "Dopuni: Wir müssen den Bericht bis Freitag ___.",
    "answer": "fertigstellen",
    "explanationSr": "Fertigstellen znači završiti; posle müssen infinitiv stoji na kraju.",
    "options": [
      "fertigstellen",
      "fertiggestellt",
      "fertig",
      "fertiggemacht"
    ]
  },
  {
    "id": "a21-m01-l04-q06",
    "type": "reading",
    "question": "Pročitaj: „Das Teammeeting beginnt ausnahmsweise um 9:15 statt um 9:00.“ Koliko je pomeren početak?",
    "answer": "Za 15 minuta kasnije",
    "explanationSr": "Statt znači umesto, a ausnahmsweise izuzetno.",
    "options": [
      "Za 15 minuta kasnije",
      "Za sat ranije",
      "Za 30 minuta kasnije",
      "Termin nije promenjen"
    ]
  },
  {
    "id": "a21-m01-l04-q07",
    "type": "listening",
    "question": "Poslušaj: Ko treba da preuzme ključ od sale?",
    "answer": "Nina",
    "explanationSr": "U poruci se direktno navodi Nina kao osoba za ključ.",
    "options": [
      "Nina",
      "Lukas",
      "Recepcionar",
      "Svi zaposleni"
    ],
    "transcriptDe": "Nina, bitte hol den Schlüssel für Raum vier an der Rezeption ab."
  },
  {
    "id": "a21-m01-l04-q08",
    "type": "translation",
    "question": "Prevedi: „Poslaću ti beleške posle pauze.“",
    "answer": "Ich schicke dir die Notizen nach der Pause.",
    "explanationSr": "Dir je dativ za neformalno ti, a nach der Pause znači posle pauze."
  },
  {
    "id": "a21-m01-l04-q09",
    "type": "reply",
    "question": "Odgovori kolegi koji piše: „Kannst du meine Frühschicht übernehmen?“ Ljubazno odbij zbog termina kod lekara.",
    "answer": "Leider kann ich nicht, weil ich einen Arzttermin habe.",
    "explanationSr": "Uz weil promenjeni glagol habe ide na kraj zavisne rečenice."
  },
  {
    "id": "a21-m01-l04-q10",
    "type": "correction",
    "question": "Ispravi: „Wir treffen uns in Montag.“",
    "answer": "Wir treffen uns am Montag.",
    "explanationSr": "Za dane u nedelji koristi se am."
  },
  {
    "id": "a21-m01-l05-q01",
    "type": "vocabulary",
    "question": "Šta znači „die Suchmaschine“?",
    "answer": "Pretraživač",
    "explanationSr": "Suchmaschine je internet pretraživač.",
    "options": [
      "Pretraživač",
      "Lozinka",
      "Prijemno sanduče",
      "Ekran telefona"
    ]
  },
  {
    "id": "a21-m01-l05-q02",
    "type": "fill",
    "question": "Dopuni: Ich suche im Internet ___ günstigen Zugverbindungen.",
    "answer": "nach",
    "explanationSr": "Suchen nach + dativ koristi se kada tražimo informacije ili ponude. Nach günstigen Zugverbindungen je dativ množine.",
    "options": [
      "nach",
      "für",
      "über",
      "mit"
    ]
  },
  {
    "id": "a21-m01-l05-q03",
    "type": "choice",
    "question": "Koja rečenica znači „Otvorite ovu vezu“?",
    "answer": "Öffnen Sie diesen Link.",
    "explanationSr": "Formalni imperativ je Öffnen Sie.",
    "options": [
      "Öffnen Sie diesen Link.",
      "Schließen Sie die Seite.",
      "Löschen Sie die Datei.",
      "Drucken Sie die Nachricht."
    ]
  },
  {
    "id": "a21-m01-l05-q04",
    "type": "reorder",
    "question": "Složi: Website / ist / diese / zuverlässig / ?",
    "answer": "Ist diese Website zuverlässig?",
    "explanationSr": "U da/ne pitanju glagol ist dolazi prvi."
  },
  {
    "id": "a21-m01-l05-q05",
    "type": "grammar",
    "question": "Dopuni: Ich habe den Artikel online ___.",
    "answer": "gefunden",
    "explanationSr": "Perfekt glagola finden glasi haben + gefunden.",
    "options": [
      "gefunden",
      "gefundenen",
      "finden",
      "gefindet"
    ]
  },
  {
    "id": "a21-m01-l05-q06",
    "type": "reading",
    "question": "Pročitaj: „Die Öffnungszeiten wurden zuletzt im Januar aktualisiert.“ Šta treba proveriti pre odlaska?",
    "answer": "Da li su radna vremena još aktuelna",
    "explanationSr": "Zuletzt aktualisiert govori kada su podaci poslednji put ažurirani.",
    "options": [
      "Da li su radna vremena još aktuelna",
      "Da li postoji popust",
      "Ko je napisao članak",
      "Da li stranica ima reklame"
    ]
  },
  {
    "id": "a21-m01-l05-q07",
    "type": "listening",
    "question": "Poslušaj: Koji filter treba uključiti?",
    "answer": "Samo direktne vozove",
    "explanationSr": "Direktverbindungen označava direktne veze bez presedanja.",
    "options": [
      "Samo direktne vozove",
      "Samo noćne vozove",
      "Samo prvu klasu",
      "Samo autobuske linije"
    ],
    "transcriptDe": "Wählen Sie bei der Suche den Filter für Direktverbindungen aus."
  },
  {
    "id": "a21-m01-l05-q08",
    "type": "translation",
    "question": "Prevedi: „Nisam pronašao pouzdan izvor.“",
    "answer": "Ich habe keine zuverlässige Quelle gefunden.",
    "explanationSr": "Keine negira imenicu ženskog roda Quelle u akuzativu."
  },
  {
    "id": "a21-m01-l05-q09",
    "type": "reply",
    "question": "Odgovori prijatelju: „Wo finde ich den Fahrplan?“ Uputi ga na zvaničnu stranicu prevoznika.",
    "answer": "Schau auf der offiziellen Website des Verkehrsunternehmens nach.",
    "explanationSr": "Nachschauen znači proveriti ili pogledati informacije."
  },
  {
    "id": "a21-m01-l05-q10",
    "type": "correction",
    "question": "Ispravi: „Ich habe auf Google gesucht die Adresse.“",
    "answer": "Ich habe die Adresse bei Google gesucht.",
    "explanationSr": "U perfektu particip gesucht stoji na kraju rečenice."
  },
  {
    "id": "a21-m01-l06-q01",
    "type": "vocabulary",
    "question": "Šta znači „das Pflichtfeld“?",
    "answer": "Obavezno polje",
    "explanationSr": "Pflichtfeld je polje koje mora biti popunjeno.",
    "options": [
      "Obavezno polje",
      "Polje za komentar",
      "Potvrda prijema",
      "Datum isteka"
    ]
  },
  {
    "id": "a21-m01-l06-q02",
    "type": "fill",
    "question": "Dopuni: Bitte geben Sie Ihre Postleitzahl ___.",
    "answer": "ein",
    "explanationSr": "Eingeben je odvojivi glagol; u imperativu se prefiks ein nalazi na kraju.",
    "options": [
      "ein",
      "aus",
      "ab",
      "zu"
    ]
  },
  {
    "id": "a21-m01-l06-q03",
    "type": "choice",
    "question": "Koje polje traži „Geburtsdatum“?",
    "answer": "Datum rođenja",
    "explanationSr": "Geburtsdatum doslovno označava datum rođenja.",
    "options": [
      "Datum rođenja",
      "Mesto zaposlenja",
      "Broj stana",
      "Državljanstvo"
    ]
  },
  {
    "id": "a21-m01-l06-q04",
    "type": "reorder",
    "question": "Složi: die / bestätigen / Angaben / Sie / bitte / .",
    "answer": "Bestätigen Sie bitte die Angaben.",
    "explanationSr": "Formalni imperativ: glagol + Sie + ostatak rečenice."
  },
  {
    "id": "a21-m01-l06-q05",
    "type": "grammar",
    "question": "Dopuni: Ich habe das Formular bereits ___.",
    "answer": "ausgefüllt",
    "explanationSr": "Ausfüllen u perfektu ima particip ausgefüllt.",
    "options": [
      "ausgefüllt",
      "ausfüllen",
      "gefüllt",
      "füllen"
    ]
  },
  {
    "id": "a21-m01-l06-q06",
    "type": "reading",
    "question": "Pročitaj: „Bitte laden Sie eine Datei im PDF-Format hoch. Maximal 5 MB.“ Koje ograničenje važi?",
    "answer": "PDF dokument do 5 MB",
    "explanationSr": "Hochladen znači otpremiti, a maksimalna veličina je 5 MB.",
    "options": [
      "PDF dokument do 5 MB",
      "Samo JPG od 10 MB",
      "Najviše pet datoteka",
      "Obavezno štampanje"
    ]
  },
  {
    "id": "a21-m01-l06-q07",
    "type": "listening",
    "question": "Poslušaj: Šta korisnik mora da uradi posle unosa podataka?",
    "answer": "Da klikne na dugme Sačuvaj",
    "explanationSr": "Speichern znači sačuvati.",
    "options": [
      "Da klikne na dugme Sačuvaj",
      "Da pozove podršku",
      "Da promeni lozinku",
      "Da odštampa ekran"
    ],
    "transcriptDe": "Nachdem Sie alle Felder ausgefüllt haben, klicken Sie bitte auf Speichern."
  },
  {
    "id": "a21-m01-l06-q08",
    "type": "translation",
    "question": "Prevedi: „Moja adresa se promenila.“",
    "answer": "Meine Adresse hat sich geändert.",
    "explanationSr": "Sich ändern u perfektu koristi haben i particip geändert."
  },
  {
    "id": "a21-m01-l06-q09",
    "type": "reply",
    "question": "Odgovori podršci: „Welche Fehlermeldung sehen Sie?“ Napiši da sistem ne prihvata tvoj broj telefona.",
    "answer": "Das System akzeptiert meine Telefonnummer nicht.",
    "explanationSr": "Nicht negira glagolsku radnju akzeptiert."
  },
  {
    "id": "a21-m01-l06-q10",
    "type": "correction",
    "question": "Ispravi: „Ich habe vergessen mein Passwort.“",
    "answer": "Ich habe mein Passwort vergessen.",
    "explanationSr": "U perfektu particip vergessen ide na kraj."
  },
  {
    "id": "a21-m01-l07-q01",
    "type": "vocabulary",
    "question": "Šta znači „einen Termin vereinbaren“?",
    "answer": "Dogovoriti termin",
    "explanationSr": "Vereinbaren znači dogovoriti ili zakazati.",
    "options": [
      "Dogovoriti termin",
      "Proveriti račun",
      "Poslati fotografiju",
      "Otkazati pretplatu"
    ]
  },
  {
    "id": "a21-m01-l07-q02",
    "type": "fill",
    "question": "Dopuni: Passt es dir ___ Dienstag um sechs?",
    "answer": "am",
    "explanationSr": "Za dan u nedelji koristi se am Dienstag.",
    "options": [
      "am",
      "im",
      "um",
      "bei"
    ]
  },
  {
    "id": "a21-m01-l07-q03",
    "type": "choice",
    "question": "Koji odgovor znači da ti predloženo vreme odgovara?",
    "answer": "Ja, das passt mir gut.",
    "explanationSr": "Das passt mir znači „to mi odgovara“.",
    "options": [
      "Ja, das passt mir gut.",
      "Ich habe keine Uhr.",
      "Ich bin gestern gekommen.",
      "Das ist mir verloren."
    ]
  },
  {
    "id": "a21-m01-l07-q04",
    "type": "reorder",
    "question": "Složi: treffen / uns / wir / wo / ?",
    "answer": "Wo treffen wir uns?",
    "explanationSr": "U W-pitanju redosled je upitna reč, glagol, subjekat."
  },
  {
    "id": "a21-m01-l07-q05",
    "type": "grammar",
    "question": "Dopuni: Könnten wir das Treffen auf Mittwoch ___?",
    "answer": "verschieben",
    "explanationSr": "Verschieben znači pomeriti sastanak na drugi dan.",
    "options": [
      "verschieben",
      "verändert",
      "verschoben",
      "verschiebt"
    ]
  },
  {
    "id": "a21-m01-l07-q06",
    "type": "reading",
    "question": "Pročitaj: „Ich kann erst ab 18:30. Vorher muss ich mein Kind abholen.“ Koji termin je moguć?",
    "answer": "19:00",
    "explanationSr": "Ab 18:30 znači od pola sedam uveče nadalje.",
    "options": [
      "19:00",
      "17:30",
      "18:00",
      "16:45"
    ]
  },
  {
    "id": "a21-m01-l07-q07",
    "type": "listening",
    "question": "Poslušaj: Gde je dogovoreno okupljanje?",
    "answer": "Ispred glavnog ulaza",
    "explanationSr": "Vor dem Haupteingang znači ispred glavnog ulaza.",
    "options": [
      "Ispred glavnog ulaza",
      "Na peronu tri",
      "Iza bioskopa",
      "U biblioteci"
    ],
    "transcriptDe": "Wir treffen uns um Viertel vor acht vor dem Haupteingang."
  },
  {
    "id": "a21-m01-l07-q08",
    "type": "translation",
    "question": "Prevedi: „Javi mi ako budeš kasnio.“",
    "answer": "Sag mir Bescheid, wenn du dich verspätest.",
    "explanationSr": "Bescheid sagen znači javiti, a wenn uvodi zavisnu rečenicu."
  },
  {
    "id": "a21-m01-l07-q09",
    "type": "reply",
    "question": "Odgovori: „Hast du am Samstag Zeit?“ Predloži nedelju popodne umesto subote.",
    "answer": "Am Samstag leider nicht, aber am Sonntagnachmittag hätte ich Zeit.",
    "explanationSr": "Hätte ich Zeit je učtiv način da predložiš drugi termin."
  },
  {
    "id": "a21-m01-l07-q10",
    "type": "correction",
    "question": "Ispravi: „Wir sehen uns bei 20 Uhr.“",
    "answer": "Wir sehen uns um 20 Uhr.",
    "explanationSr": "Za precizno vreme koristi se um."
  },
  {
    "id": "a21-m01-l08-q01",
    "type": "vocabulary",
    "question": "Šta znači „Wären Sie so freundlich ...?“",
    "answer": "Da li biste bili tako ljubazni ...?",
    "explanationSr": "Wären Sie je učtiva forma u Konjunktivu II.",
    "options": [
      "Da li biste bili tako ljubazni ...?",
      "Da li ste već završili?",
      "Da li ste sigurni?",
      "Da li ste slobodni?"
    ]
  },
  {
    "id": "a21-m01-l08-q02",
    "type": "fill",
    "question": "Dopuni: ___ Sie mir bitte helfen?",
    "answer": "Könnten",
    "explanationSr": "Könnten Sie ...? je učtiva molba.",
    "options": [
      "Könnten",
      "Dürfen",
      "Müssen",
      "Wollen"
    ]
  },
  {
    "id": "a21-m01-l08-q03",
    "type": "choice",
    "question": "Kako ljubazno zamoliš da se prozor zatvori?",
    "answer": "Würden Sie bitte das Fenster schließen?",
    "explanationSr": "Würden Sie + infinitiv ublažava zahtev.",
    "options": [
      "Würden Sie bitte das Fenster schließen?",
      "Sie müssen Fenster geschlossen.",
      "Fenster ist schließen Sie.",
      "Sie haben Fenster zu schließen gestern."
    ]
  },
  {
    "id": "a21-m01-l08-q04",
    "type": "reorder",
    "question": "Složi: kurz / mir / erklären / könnten / Sie / das / ?",
    "answer": "Könnten Sie mir das kurz erklären?",
    "explanationSr": "Mir je dativ, das akuzativ; infinitiv erklären stoji na kraju."
  },
  {
    "id": "a21-m01-l08-q05",
    "type": "grammar",
    "question": "Dopuni: Ich ___ gern einen Tisch für zwei Personen reservieren.",
    "answer": "würde",
    "explanationSr": "Würde gern + infinitiv izražava učtivu želju.",
    "options": [
      "würde",
      "wäre",
      "hätte",
      "bin"
    ]
  },
  {
    "id": "a21-m01-l08-q06",
    "type": "reading",
    "question": "Pročitaj: „Bitte nehmen Sie kurz im Wartebereich Platz. Wir rufen Sie gleich auf.“ Šta se očekuje?",
    "answer": "Da sačeka u čekaonici",
    "explanationSr": "Platz nehmen znači sesti, a gleich znači uskoro.",
    "options": [
      "Da sačeka u čekaonici",
      "Da odmah napusti zgradu",
      "Da uplati depozit",
      "Da se vrati sutra"
    ]
  },
  {
    "id": "a21-m01-l08-q07",
    "type": "listening",
    "question": "Poslušaj: Šta zaposleni ljubazno traži?",
    "answer": "Da se popuni kratka anketa",
    "explanationSr": "Einen Fragebogen ausfüllen znači popuniti upitnik.",
    "options": [
      "Da se popuni kratka anketa",
      "Da se pošalje fotografija",
      "Da se otvori prozor",
      "Da se rezerviše sto"
    ],
    "transcriptDe": "Wären Sie so nett und würden diesen kurzen Fragebogen ausfüllen?"
  },
  {
    "id": "a21-m01-l08-q08",
    "type": "translation",
    "question": "Prevedi: „Da li biste mogli da mi pokažete put?“",
    "answer": "Könnten Sie mir den Weg zeigen?",
    "explanationSr": "Könnten Sie je formalna ljubazna molba."
  },
  {
    "id": "a21-m01-l08-q09",
    "type": "reply",
    "question": "Odgovori na: „Dürfte ich mich hier setzen?“ Dozvoli i ponudi mesto.",
    "answer": "Ja, natürlich. Der Platz ist frei.",
    "explanationSr": "Der Platz ist frei znači da je mesto slobodno."
  },
  {
    "id": "a21-m01-l08-q10",
    "type": "correction",
    "question": "Ispravi rečenicu u kojoj nedostaje interpunkcija: „Könnten Sie mir bitte helfen“",
    "answer": "Könnten Sie mir bitte helfen?",
    "explanationSr": "Ljubazno pitanje sa Könnten Sie završava se upitnikom. Rečenica bez upitnika nije potpuno zapisana."
  },
  {
    "id": "a21-m01-l09-q01",
    "type": "vocabulary",
    "question": "Šta povezuje veznik „oder“?",
    "answer": "Dve alternative",
    "explanationSr": "Oder znači ili i povezuje alternative.",
    "options": [
      "Dve alternative",
      "Uzrok i posledicu",
      "Uslov i posledicu",
      "Vremenski redosled"
    ]
  },
  {
    "id": "a21-m01-l09-q02",
    "type": "fill",
    "question": "Dopuni: Ich möchte kommen, ___ ich muss heute länger arbeiten.",
    "answer": "aber",
    "explanationSr": "Aber izražava suprotnost između želje i obaveze.",
    "options": [
      "aber",
      "und",
      "oder",
      "weil"
    ]
  },
  {
    "id": "a21-m01-l09-q03",
    "type": "choice",
    "question": "Koja rečenica nudi izbor između čaja i kafe?",
    "answer": "Möchtest du Tee oder Kaffee?",
    "explanationSr": "Oder spaja dve ponuđene mogućnosti.",
    "options": [
      "Möchtest du Tee oder Kaffee?",
      "Ich trinke Tee, aber Kaffee.",
      "Tee und Kaffee ist keine Frage.",
      "Ich habe Tee weil Kaffee."
    ]
  },
  {
    "id": "a21-m01-l09-q04",
    "type": "reorder",
    "question": "Složi: Anna / kocht / und / Paul / deckt / den Tisch / .",
    "answer": "Anna kocht und Paul deckt den Tisch.",
    "explanationSr": "Und povezuje dve glavne rečenice sa pravilnim redom reči."
  },
  {
    "id": "a21-m01-l09-q05",
    "type": "grammar",
    "question": "Dopuni: Wir fahren mit dem Zug, ___ das Auto ist kaputt.",
    "answer": "denn",
    "explanationSr": "Denn uvodi objašnjenje i ne menja red reči u glavnoj rečenici.",
    "options": [
      "denn",
      "weil",
      "aber",
      "oder"
    ]
  },
  {
    "id": "a21-m01-l09-q06",
    "type": "reading",
    "question": "Pročitaj: „Wir können das Formular online ausfüllen oder morgen persönlich vorbeikommen.“ Koje dve mogućnosti postoje?",
    "answer": "Onlajn popunjavanje ili lični dolazak sutra",
    "explanationSr": "Oder povezuje dve alternative u poruci.",
    "options": [
      "Onlajn popunjavanje ili lični dolazak sutra",
      "Samo dolazak danas",
      "Samo slanje poštom",
      "Obavezno oba postupka"
    ]
  },
  {
    "id": "a21-m01-l09-q07",
    "type": "listening",
    "question": "Poslušaj: Šta govornik želi, ali ne može danas?",
    "answer": "Da ode u bioskop",
    "explanationSr": "Aber uvodi suprotnost: želi bioskop, ali nema vremena.",
    "options": [
      "Da ode u bioskop",
      "Da kupi kartu za voz",
      "Da pošalje imejl",
      "Da naruči večeru"
    ],
    "transcriptDe": "Ich würde gern ins Kino gehen, aber heute habe ich leider keine Zeit."
  },
  {
    "id": "a21-m01-l09-q08",
    "type": "translation",
    "question": "Prevedi: „Možemo da pozovemo ili da pošaljemo poruku.“",
    "answer": "Wir können anrufen oder eine Nachricht schicken.",
    "explanationSr": "Uz können oba infinitiva povezana sa oder stoje na kraju konstrukcije."
  },
  {
    "id": "a21-m01-l09-q09",
    "type": "reply",
    "question": "Odgovori na: „Nimmst du den Bus oder die U-Bahn?“ Izaberi metro i obrazloži kratko.",
    "answer": "Ich nehme die U-Bahn, denn sie ist schneller.",
    "explanationSr": "Denn uvodi razlog, a glagol ist ostaje na drugom mestu."
  },
  {
    "id": "a21-m01-l09-q10",
    "type": "correction",
    "question": "Ispravi: „Ich lerne Deutsch, aber ich habe Zeit nicht.“",
    "answer": "Ich lerne Deutsch, aber ich habe keine Zeit.",
    "explanationSr": "Za negaciju imenice Zeit koristi se keine."
  },
  {
    "id": "a21-m01-l10-q01",
    "type": "vocabulary",
    "question": "Šta znači „die Rückmeldung“ u poslovnoj poruci?",
    "answer": "Povratna informacija ili odgovor",
    "explanationSr": "Rückmeldung označava odgovor ili povratnu informaciju.",
    "options": [
      "Povratna informacija ili odgovor",
      "Poštanska marka",
      "Korisničko ime",
      "Prijavni formular"
    ]
  },
  {
    "id": "a21-m01-l10-q02",
    "type": "fill",
    "question": "Dopuni: Bitte geben Sie mir bis Freitag ___.",
    "answer": "Bescheid",
    "explanationSr": "Bescheid geben znači javiti ili obavestiti.",
    "options": [
      "Bescheid",
      "Zeit",
      "Geld",
      "Ruhe"
    ]
  },
  {
    "id": "a21-m01-l10-q03",
    "type": "choice",
    "question": "Koja rečenica je prikladna za ljubazno otkazivanje rezervacije?",
    "answer": "Leider muss ich meine Reservierung stornieren.",
    "explanationSr": "Stornieren znači otkazati rezervaciju.",
    "options": [
      "Leider muss ich meine Reservierung stornieren.",
      "Ich storniert gestern morgen.",
      "Reservierung muss ich gewesen.",
      "Ich kann Reservierung ist."
    ]
  },
  {
    "id": "a21-m01-l10-q04",
    "type": "reorder",
    "question": "Složi: Ihnen / für / Ihre / danke / Unterstützung / ich / .",
    "answer": "Ich danke Ihnen für Ihre Unterstützung.",
    "explanationSr": "Danken zahteva dativ Ihnen, a für akuzativ Ihre Unterstützung."
  },
  {
    "id": "a21-m01-l10-q05",
    "type": "grammar",
    "question": "Dopuni: Im Anhang sende ich Ihnen die ___ Unterlagen.",
    "answer": "angeforderten",
    "explanationSr": "Posle određenog člana die u akuzativu množine pridev ima nastavak -en: die angeforderten Unterlagen.",
    "options": [
      "angeforderten",
      "angeforderte",
      "angefordert",
      "angefordertes"
    ]
  },
  {
    "id": "a21-m01-l10-q06",
    "type": "reading",
    "question": "Pročitaj: „Bitte bestätigen Sie den Eingang meiner Bewerbung bis zum 12. Mai.“ Šta pošiljalac traži?",
    "answer": "Potvrdu prijema prijave do 12. maja",
    "explanationSr": "Eingang bestätigen znači potvrditi prijem.",
    "options": [
      "Potvrdu prijema prijave do 12. maja",
      "Poziv na intervju 12. maja",
      "Novi formular za prijavu",
      "Potvrdu isplate"
    ]
  },
  {
    "id": "a21-m01-l10-q07",
    "type": "listening",
    "question": "Poslušaj: Zbog čega se pošiljalac izvinjava?",
    "answer": "Zbog kasnog odgovora",
    "explanationSr": "Verspätete Antwort znači zakasneli odgovor.",
    "options": [
      "Zbog kasnog odgovora",
      "Zbog pogrešne adrese",
      "Zbog otkazanog putovanja",
      "Zbog izgubljenog paketa"
    ],
    "transcriptDe": "Entschuldigen Sie bitte meine verspätete Antwort. Ich war die letzten Tage unterwegs."
  },
  {
    "id": "a21-m01-l10-q08",
    "type": "translation",
    "question": "Prevedi: „Molim vas, potvrdite da ste dobili dokument.“",
    "answer": "Bitte bestätigen Sie, dass Sie das Dokument erhalten haben.",
    "explanationSr": "Dass uvodi zavisnu rečenicu; haben stoji na kraju."
  },
  {
    "id": "a21-m01-l10-q09",
    "type": "reply",
    "question": "Odgovori na: „Könnten Sie uns Ihre neue Adresse mitteilen?“ Napiši da ćeš je poslati danas.",
    "answer": "Ja, ich teile Ihnen meine neue Adresse noch heute mit.",
    "explanationSr": "Mitteilen je odvojivi glagol: ich teile ... mit."
  },
  {
    "id": "a21-m01-l10-q10",
    "type": "correction",
    "question": "Ispravi: „Ich freue mich von Ihnen zu hören.“",
    "answer": "Ich freue mich darauf, von Ihnen zu hören.",
    "explanationSr": "Sich darauf freuen, etwas zu tun je prirodna konstrukcija za očekivani odgovor."
  }
];
