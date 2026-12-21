// ============================================================
//  DETALIILE INVITAȚIEI. Modifică doar acest fișier.
// ============================================================
window.INVITATIE = {
  mireasa: "Minerva",
  mire: "Virgil",

  // Data și ora evenimentului principal (format: AAAA-LL-ZZTHH:MM)
  data: "2027-06-12T16:00",

  // Textul de pe prima pagină
  mesaj:
    "Cu inimile pline de bucurie, vă invităm să fiți alături de noi în ziua în care ne unim destinele.",

  // Nașii și părinții (lasă gol "" dacă nu vrei să apară)
  nasi: "Ana & Mihai Popescu",
  parinti: "Familiile Ionescu & Georgescu",

  // Momentele zilei
  evenimente: [
    {
      titlu: "Cununia religioasă",
      ora: "16:00",
      loc: "Biserica Sfântul Nicolae",
      adresa: "Strada Exemplu 1, București",
      harta: "https://maps.google.com/?q=Biserica+Sfantul+Nicolae+Bucuresti",
    },
    {
      titlu: "Petrecerea",
      ora: "19:00",
      loc: "Restaurant Exemplu",
      adresa: "Bulevardul Exemplu 10, București",
      harta: "https://maps.google.com/?q=Bucuresti",
    },
  ],

  // Până când se pot trimite confirmările (apare în text)
  rsvpPanaLa: "1 mai 2027",

  // Linkul Google Apps Script (vezi README, pasul 2).
  // Cât timp e gol, formularul funcționează în mod demo și nu salvează nimic.
  rsvpUrl: "",
};
