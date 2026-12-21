// ============================================================
//  DETALIILE INVITAȚIEI. Modifică doar acest fișier.
// ============================================================
window.INVITATIE = {
  mireasa: "Minerva",
  mire: "Virgil",

  // Data și ora evenimentului principal (format: AAAA-LL-ZZTHH:MM)
  data: "2027-05-22T16:00",

  // Orașul (apare sub dată, pe prima pagină)
  oras: "Întorsura Buzăului",

  // Textul de bun venit („O sărbătoare ne așteaptă…”)
  mesaj:
    "Bine ați venit! Ne bucurăm din suflet că sunteți aici, în timp ce ne pregătim pentru una dintre cele mai frumoase zile din viața noastră. Aici găsiți toate detaliile despre nuntă, iar mai jos ne puteți confirma prezența. Vă mulțumim pentru dragostea și sprijinul vostru și abia așteptăm să sărbătorim împreună această zi de neuitat.",

  // „Povestea noastră”: fiecare element e un paragraf
  poveste: [
    "Ne-am cunoscut într-o seară de vară, prin prieteni comuni, fără să bănuim că o simplă conversație avea să schimbe totul. Ce a început cu râsete și plimbări lungi s-a transformat într-o iubire construită pe prietenie, încredere și nenumărate aventuri.",
    "De-a lungul anilor am sărbătorit împreună momentele importante, am descoperit locuri noi și ne-am sprijinit necondiționat. Fie că explorăm orășele pitorești, fie că ne bucurăm de dimineți liniștite, am găsit mereu acasă unul în celălalt.",
    "Acum, înconjurați de oamenii pe care îi iubim cel mai mult, suntem nerăbdători să începem următorul capitol și să sărbătorim povestea care ne-a adus aici.",
  ],

  // Fotografii (se afișează alb-negru). Pune pozele voastre în folderul
  // images/ și scrie aici căile, de ex. "images/poza1.jpg".
  // galerie = cele 3 poze de sub nume; povesteFoto = poza de lângă poveste.
  galerie: [
    "images/foto1.jpg",
    "images/foto2.jpg",
    "images/foto3.jpg",
  ],
  povesteFoto: "images/foto4.jpg",

  // Nașii și părinții: fiecare familie pe rândul ei (lasă [] dacă nu vrei să apară)
  nasi: ["Diana & Adrian Todor"],
  parinti: ["Adriana & Ștefan Cioiu", "Carmen & Nicu Neagoe"],

  // Momentele zilei
  evenimente: [
    {
      titlu: "Cununia religioasă",
      ora: "16:00",
      loc: "Catedrala Ortodoxă „Sfânta Treime”",
      adresa: "Întorsura Buzăului, jud. Covasna",
      harta: "https://www.google.com/maps/search/?api=1&query=Catedrala+Ortodoxa+Sfanta+Treime+Intorsura+Buzaului",
    },
    {
      titlu: "Petrecerea",
      ora: "19:00",
      loc: "Salon Noblesse",
      adresa: "Barcani, jud. Covasna",
      harta: "https://www.google.com/maps/search/?api=1&query=Salon+Noblesse+Barcani",
    },
  ],

  // Până când se pot trimite confirmările (apare în text)
  rsvpPanaLa: "1 mai 2027",

  // Linkul Google Apps Script (vezi README, pasul 2).
  // Cât timp e gol, formularul funcționează în mod demo și nu salvează nimic.
  rsvpUrl: "https://script.google.com/macros/s/AKfycbz3P_a4MyIEpPThQ5OrQsl0dOzf4i7ECc3FotWgQnGSU1MvfHeWLVA1Ea2UYagnqd4Z5w/exec",
};
