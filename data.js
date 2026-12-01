// =====================================================================
//  REISEN TIL JULESTJERNEN 2026 – ALT INNHOLD I PROGRAMMET
//  Rett tekst her. index.html treng du ikkje røre.
//  Bilder: legg fila i rett mappe under bilder/ og skriv filnavnet her.
//  Manglar eit bilde, viser sida ei stjerne i staden. Ingenting krasjer.
// =====================================================================

const PROGRAM = {

  tittel: "Reisen til Julestjernen",
  aar: "2026",
  undertittel: "Nittedal Teater og Teatersmia",
  plakat: "bilder/plakat.jpg",            // forsidebilde (plakaten), valgfritt

  forestillinger: [
    "Lørdag 19. desember kl. 13:00",
    "Lørdag 19. desember kl. 17:00",
    "Søndag 20. desember kl. 13:00",
    "Søndag 20. desember kl. 17:00",
  ],
  sted: "Kulturverket Flammen, Nittedal",
  varighet: "",                           // t.d. "Ca. 1 t 45 min med pause"

  opphav: [
    ["Tekst", "Sverre Brandt"],
    ["Musikk", "Johan Halvorsen"],
    ["Bearbeidet av", "Per Christian Revholt"],
  ],

  // ---------- Velkommen ----------
  velkommen: {
    tittel: "Velkommen inn i eventyret",
    tekst: [
      "Reisen til Julestjernen har vært julestemning i Norge i over hundre år, og i år er det vår tur igjen. Over hundre aktører fra Nittedal Teater og alle gruppene i Teatersmia står på scenen, fra de minste snøfnuggene til hele hoffet på slottet.",
      "De fleste har øvd siden i høst, og mange står på en stor scene for første gang. Det er noe eget med det.",
      "Len deg tilbake, syng gjerne med på de kjente sangene, og ta med deg litt julestjerne hjem.",
    ],
    signatur: "",                         // t.d. "Lene Hagen, regissør"
  },

  // ---------- Handlingen ----------
  handling: [
    "En julekveld for mange år siden forsvant prinsesse Gulltopp fra slottet. Hun ville gå ut i skogen og gi gullhjertet sitt til julestjernen, og kom aldri tilbake. Siden har kongen vært hard og bitter, og det har ikke vært ekte jul på slottet.",
    "Den lille jenta Sonja lover kongen å hente julestjernen til ham. Hun går til venstre, for det er hjertesiden. På veien møter hun nisser, Bamse Brakar, Nordavinden, snøfnugg og selveste Julemannen.",
    "Men Greven og Heksa har sine egne planer, og det har de hatt helt siden den julekvelden for mange år siden.",
  ],

  // ---------- Rolleliste ----------
  // bilde: filnavn i bilder/portretter/
  roller: [
    { rolle: "Sonja",                                       navn: "Alma Stein Dahle",                 bilde: "alma.jpg" },
    { rolle: "Kongen",                                      navn: "Morten Hansen",                    bilde: "morten.jpg" },
    { rolle: "Greven",                                      navn: "Håvard Hestetun",                  bilde: "havard.jpg" },
    { rolle: "Heksa",                                       navn: "Johanne Setså",                    bilde: "johanne.jpg" },
    { rolle: "Ole",                                         navn: "Bendik Simensen",                  bilde: "bendik.jpg" },
    { rolle: "Petrine",                                     navn: "Marit Næss Westerberg",            bilde: "marit.jpg" },
    { rolle: "Magisteren",                                  navn: "Lasse Friborg",                    bilde: "lasse.jpg" },
    { rolle: "Stjernetyderen, Hoffnarren og Bamse Brakar",  navn: "Sondre Wingar-Elnes",              bilde: "sondre.jpg" },
    { rolle: "Kvinnen, Dronningen og Sangfuglen",           navn: "Aleksandra Ingebretsen",           bilde: "aleksandra.jpg" },
    { rolle: "Nissefar",                                    navn: "Emil Bræin Furuli",                bilde: "emil-bf.jpg" },
    { rolle: "Nissemor",                                    navn: "Tara Færø Johnsen",                bilde: "tara.jpg" },
    { rolle: "Julemannen",                                  navn: "Simen Thoresen",                   bilde: "simen.jpg" },
    { rolle: "Dattera til Heksa",                           navn: "Sophia Kennholt",                  bilde: "sophia.jpg" },
    { rolle: "Gulltopp",                                    navn: "Aurora Stein Dahle",               bilde: "aurora.jpg" },
    { rolle: "Røver 1",                                     navn: "Julia Kennholt",                   bilde: "julia.jpg" },
    { rolle: "Røver 2",                                     navn: "Emil Haugmark Bjørklund",          bilde: "emil-hb.jpg" },
    { rolle: "Herolden",                                    navn: "Fredrik Schatvedt Pedersen",       bilde: "fredrik.jpg" },
    { rolle: "Barnepiken",                                  navn: "Silje Unhjem Fagerholt-Gunnarsen", bilde: "silje.jpg" },
    { rolle: "Nordavinden (stemme)",                        navn: "Trygve",                           bilde: "" },
  ],

  // ---------- Ensemble / gruppebilder ----------
  // bilder: filnavn i bilder/grupper/  Fleire bilder per gruppe går fint.
  // navn: lim inn lista mellom ` `, éin person per linje.
  // spiller: kva gruppa er med på i stykket
  grupper: [
    { gruppe: "Barnesmia 1",  spiller: "Nisser og snøfnugg",                        bilder: ["barnesmia1.jpg"],
      navn: `
      ` },
    { gruppe: "Barnesmia 2",  spiller: "Nisser og snøfnugg",                        bilder: ["barnesmia2.jpg"],
      navn: `
      ` },
    { gruppe: "Juniorsmia",   spiller: "Nisser, levende leker og julegaver",        bilder: ["juniorsmia.jpg"],
      navn: `
      ` },
    { gruppe: "Prosjektsmia", spiller: "Hoffet, nisser, levende leker og julegaver", bilder: ["prosjektsmia.jpg"],
      navn: `
      ` },
    { gruppe: "Ungdomssmia",  spiller: "Hoffet, nisser, levende leker og julegaver", bilder: ["ungdomssmia.jpg"],
      navn: `
      ` },
    { gruppe: "Voksensmia",   spiller: "Hoffet og nisser",                          bilder: ["voksensmia.jpg"],
      navn: `
      ` },
    { gruppe: "DGT",          spiller: "Hoffet",                                    bilder: ["dgt.jpg"],
      navn: `
      ` },
  ],

  // ---------- Bak scenen ----------
  // Sjekk at alt stemmer før premiere. Fjern // foran linjene du fyller ut.
  crew: [
    ["Kunstnerisk og daglig leder", "Lene Hagen"],
    ["Prosjektkoordinator", "Lasse Friborg"],
    ["Assisterende produksjonsleder", "Aleksandra Ingebretsen"],
    ["Koordinator Teatersmia", "Johanne Setså"],
    ["Markedsføring, plakat og program", "Håvard Hestetun"],
    ["PR og portrettfoto", "Morten Hansen"],
    // ["Regi", ""],
    // ["Musikalsk ansvarlig", ""],
    // ["Koreografi", ""],
    // ["Lys", ""],
    // ["Lyd", ""],
    // ["Scenografi", ""],
    // ["Kostyme", ""],
    // ["Sminke og hår", ""],
    // ["Inspisient", ""],
  ],

  // ---------- Galleri (valgfritt) ----------
  // Prøvebilder og stemningsbilder i bilder/galleri/
  galleri: [
    // "prove1.jpg",
  ],

  // ---------- Sponsorer ----------
  // logo: filnavn i bilder/sponsorer/ (PNG med gjennomsiktig bakgrunn).
  // Tom logo eller manglande fil = navnet kjem som tekst.
  sponsorer: [
    { niva: "Sølvsponsor", stor: true, liste: [
      { navn: "SpareBank 1 Ringerike Hadeland", logo: "sparebank1.png" },
    ]},
    { niva: "Hovedsponsorer", liste: [
      { navn: "Brannsystemer", logo: "Brannsystemer_logo.png" },
      { navn: "Alpha Elektro", logo: "AE-BIL.png" },
    ]},
    { niva: "Julevenner", liste: [
      { navn: "Varingen", logo: "Varingen_logo.png" },
      { navn: "Wright Trafikkskole", logo: "" },
      { navn: "Nittedal Begravelsesbyrå", logo: "" },
      { navn: "Hagan Tannhelse", logo: "" },
    ]},
    { niva: "Takk for varer og premier", liste: [
      { navn: "Myrens", logo: "" },
      { navn: "Kiwi Tøyenhaugen", logo: "" },
      { navn: "Babis", logo: "" },
      { navn: "Meny Åneby", logo: "" },
      { navn: "Sport 1", logo: "" },
      { navn: "Normal", logo: "" },
      { navn: "Lille Pernille", logo: "" },
      { navn: "Interflora", logo: "" },
    ]},
  ],

  takk: "Takk til Kulturverket Flammen og til alle foreldre og frivillige som har sydd, bygd, kjørt, bakt og heiet. Uten dere blir det ingen jul på scenen.",

  om: {
    tittel: "Om Nittedal Teater og Teatersmia",
    tekst: "Nittedal Teater lager teater for og med folk i Nittedal. Teatersmia er teaterskolen vår, med grupper for barn, ungdom og voksne. Har du lyst til å være med neste gang?",
    lenke: "https://www.nittedalteater.no",
    lenketekst: "nittedalteater.no",
  },
};
