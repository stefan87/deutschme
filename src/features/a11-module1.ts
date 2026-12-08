import type { Session } from "../core/types";

/** Originalna probna lekcija novog A1.1 kurikuluma. Ne zamenjuje stare ID-jeve. */
export const a11M01L01: Session = {
  id: "A1.1-M01-L01",
  title: ["Pozdravi i rastanak", "Begrüßung und Abschied"],
  type: "lesson",
  level: "A1.1",
  intro: [
    "U nemačkom biramo pozdrav prema dobu dana i situaciji. Hallo je neformalan pozdrav; Guten Morgen, Guten Tag i Guten Abend odgovaraju različitim delovima dana. Tschüss je neformalan rastanak, a Auf Wiedersehen formalniji. Gute Nacht se uglavnom govori pred spavanje.",
    "Begrüßungen hängen von Tageszeit und Situation ab. Hallo ist informell; Auf Wiedersehen ist formeller."
  ],
  example: "A: Guten Morgen, Frau Weber! B: Guten Morgen!",
  items: [
    { id:"A1.1-M01-L01:q01",kind:"fill",prompt:"Ujutru pozdravljaš koleginicu. Izaberi odgovarajući pozdrav.",options:["Guten Morgen!","Gute Nacht!","Tschüss!"],accept:["Guten Morgen!"],explain:["Guten Morgen znači dobro jutro.","Guten Morgen ist ein Gruß am Morgen."] },
    { id:"A1.1-M01-L01:q02",kind:"fill",prompt:"Kako se formalno opraštaš od nastavnika?",options:["Auf Wiedersehen!","Hallo!","Guten Tag!"],accept:["Auf Wiedersehen!"],explain:["Auf Wiedersehen je prikladno za formalni rastanak.","Auf Wiedersehen ist eine formelle Verabschiedung."] },
    { id:"A1.1-M01-L01:q03",kind:"fill",prompt:"Dopuni: A: Hallo, Mia! B: ___, Ben!",options:["Hallo","Tschüss","Gute Nacht"],accept:["Hallo"],explain:["Hallo se prirodno uzvraća istim pozdravom.","Hallo kann mit Hallo beantwortet werden."] },
    { id:"A1.1-M01-L01:q04",kind:"order",prompt:"Složi jutarnji pozdrav.",tokens:["Guten","Morgen!"],accept:["Guten Morgen!"],explain:["Guten Morgen znači dobro jutro.","Guten Morgen ist die richtige Reihenfolge."] },
    { id:"A1.1-M01-L01:q05",kind:"fill",prompt:"Kako kažeš 'Dobro veče'?",options:["Guten Abend!","Guten Morgen!","Gute Nacht!"],accept:["Guten Abend!"],explain:["Guten Abend koristimo kao večernji pozdrav.","Guten Abend ist ein Gruß am Abend."] },
    { id:"A1.1-M01-L01:q06",kind:"fill",prompt:"Prijatelj odlazi. Šta kažeš?",options:["Tschüss!","Guten Morgen!","Guten Tag!"],accept:["Tschüss!"],explain:["Tschüss je neformalan pozdrav pri rastanku.","Tschüss ist eine informelle Verabschiedung."] },
    { id:"A1.1-M01-L01:q07",kind:"listen",prompt:"Poslušaj izraz i izaberi šta čuješ.",audio:"a11-m01-l01-audio-03",options:["Guten Tag!","Guten Abend!","Gute Nacht!"],accept:["Guten Tag!"],explain:["Čuo/la si Guten Tag, odnosno dobar dan.","Du hast Guten Tag gehört."] },
    { id:"A1.1-M01-L01:q08",kind:"listen",prompt:"Poslušaj izraz i izaberi tačan prevod.",audio:"a11-m01-l01-audio-07",options:["Vidimo se sutra!","Dobro jutro!","Laku noć!"],accept:["Vidimo se sutra!"],explain:["Bis morgen znači vidimo se sutra.","Bis morgen heißt: Wir sehen uns morgen."] },
    { id:"A1.1-M01-L01:q09",kind:"fill",prompt:"Šta kažeš nekome ko odlazi na spavanje?",options:["Gute Nacht!","Guten Tag!","Hallo!"],accept:["Gute Nacht!"],explain:["Gute Nacht se obično kaže pred spavanje.","Gute Nacht sagt man vor dem Schlafengehen."] },
    { id:"A1.1-M01-L01:q10",kind:"fill",prompt:"A: Tschüss, Mia! B: ___!",options:["Tschüss","Guten Morgen","Guten Tag"],accept:["Tschüss"],explain:["Pri rastanku možeš uzvratiti Tschüss.","Man kann Tschüss mit Tschüss beantworten."] }
  ]
};
