// =====================================================================
//  REISEN TIL JULESTJERNEN 2026: ALT INNHOLD I PROGRAMMET
//  Rett tekst her. index.html treng du ikkje røre.
//  Bilder: legg fila i rett mappe under bilder/ og skriv filnavnet her.
//  Manglar eit bilde, står det "Bilde kommer". Ingenting krasjer.
// =====================================================================

const PROGRAM = {

  tittel: "Reisen til Julestjernen",
  aar: "2026",
  avsender: "Nittedal Teater",
  slagord: "Julens vakreste eventyr",
  plakat: "bilder/plakat.jpg",            // toppbildet
  logoKvit: "bilder/logo-kvit.png",       // hvit logo i menyen
  ntLogo: "bilder/nt-logo.png",           // narren nederst

  forestillinger: [
    "Lørdag 19. desember kl. 13:00",
    "Lørdag 19. desember kl. 17:00",
    "Søndag 20. desember kl. 13:00",
    "Søndag 20. desember kl. 17:00",
  ],
  sted: "Kulturverket Flammen, Nittedal",
  varighet: "",                           // t.d. "Ca. 1 t 45 min med pause"

  opphav: [
    ["Av", "Sverre Brandt"],
    ["Musikk", "Johan Halvorsen"],
    ["Bearbeidet av", "Per Christian Revholt"],
    ["Regi", "Lene Hagen"],
  ],

  // ---------- Velkommen ----------
  velkommen: {
    tittel: "Velkommen inn i eventyret",
    tekst: [
      "Reisen til Julestjernen har vært julestemning i Norge i over hundre år, og i år er det vår tur igjen. Over hundre aktører står på scenen, fra de minste snøfnuggene til hele hoffet på slottet.",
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

  // ---------- Medvirkende: alt vises som gruppebilder ----------
  // Hver del får egen knapp i menyen øverst.
  // grupper:  gruppe = navn på gruppa, spiller = kva de er i stykket,
  //           bilder = filnavn i bilder/grupper/ (fleire går fint),
  //           navn   = lim inn mellom ` `, éin per linje.
  //           Skriv "Rolle: Navn" på linja, så står rollen til venstre og navnet til høgre.
  medvirkende: [
    {
      del: "Skuespillerne",
      grupper: [
        { gruppe: "Skuespillerne", spiller: "", bilder: ["skuespillerne.jpg"],
          navn: `
            Sonja: Alma Stein Dahle
            Kongen: Morten Hansen
            Greven: Håvard Hestetun
            Heksa: Johanne Setså
            Ole: Bendik Simensen
            Petrine: Marit Næss Westerberg
            Magisteren: Lasse Friborg
            Stjernetyderen, Hoffnarren og Bamse Brakar: Sondre Wingar-Elnes
            Kvinnen, Dronningen og Sangfuglen: Aleksandra Ingebretsen
            Nissefar: Emil Bræin Furuli
            Nissemor: Tara Færø Johnsen
            Julemannen: Simen Thoresen
            Dattera til Heksa: Sophia Kennholt
            Gulltopp: Aurora Stein Dahle
            Røver 1: Julia Kennholt
            Røver 2: Emil Haugmark Bjørklund
            Herolden: Fredrik Schatvedt Pedersen
            Barnepiken: Silje Unhjem Fagerholt-Gunnarsen
            Nordavinden (stemme): Trygve
          ` },
      ],
    },
    {
      del: "Teatersmia",
      intro: "Teatersmia er teaterskolen til Nittedal Teater.",
      grupper: [
        { gruppe: "Barnesmia 1",  spiller: "Nisser og snøfnugg",                         bilder: ["barnesmia1.jpg"],
          navn: `
          ` },
        { gruppe: "Barnesmia 2",  spiller: "Nisser og snøfnugg",                         bilder: ["barnesmia2.jpg"],
          navn: `
          ` },
        { gruppe: "Juniorsmia",   spiller: "Nisser, levende leker og julegaver",         bilder: ["juniorsmia.jpg"],
          navn: `
          ` },
        { gruppe: "Prosjektsmia", spiller: "Hoffet, nisser, levende leker og julegaver", bilder: ["prosjektsmia.jpg"],
          navn: `
          ` },
        { gruppe: "Ungdomssmia",  spiller: "Hoffet, nisser, levende leker og julegaver", bilder: ["ungdomssmia.jpg"],
          navn: `
          ` },
        { gruppe: "Voksensmia",   spiller: "Hoffet og nisser",                           bilder: ["voksensmia.jpg"],
          navn: `
          ` },
      ],
    },
    {
      del: "DGT",
      intro: "",
      grupper: [
        { gruppe: "DGT", spiller: "Hoffet", bilder: ["dgt.jpg"],
          navn: `
          ` },
      ],
    },
  ],

  // ---------- Praktisk ----------
  praktisk: [
    ["Forestillinger", "Lørdag 19. og søndag 20. desember, kl. 13:00 og 17:00 begge dager"],
    ["De minste", "Barn under 3 år på fanget kommer gratis inn"],
    ["Teleslynge", "Sterkest på rad 3 til 6, sete 4 til 22"],
    ["Rullestol", "Fire plasser på første rad og to på galleriet"],
    ["Ledsager", "Ledsagerbevis godtas, ledsagerbilletten er gratis"],
    // ["Pause", ""],
    // ["Kiosk", ""],
  ],

  // ---------- Bak scenen ----------
  // Sjekk at alt stemmer før premiere. Fjern // foran linjene du fyller ut.
  crew: [
    ["Regi", "Lene Hagen"],
    ["Prosjektkoordinator", "Lasse Friborg"],
    ["Assisterende produksjonsleder", "Aleksandra Ingebretsen"],
    ["Koordinator Teatersmia", "Johanne Setså"],
    ["Markedsføring, plakat og program", "Håvard Hestetun"],
    ["PR", "Morten Hansen"],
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
    { niva: "Hovedsamarbeidspartner", stor: true, liste: [
      { navn: "SpareBank 1 Ringerike Hadeland", logo: "sparebank1-rh.png" },
    ]},
    { niva: "Med støtte fra", liste: [
      { navn: "SpareBankstiftelsen Jevnaker Lunner Nittedal", logo: "sparebankstiftelsen.png" },
    ]},
    { niva: "Sponsorer", liste: [
      { navn: "Brannsystemer", logo: "brannsystemer.png" },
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

  fasteSponsorer: "Nokab AS · SpareBank 1 Ringerike Hadeland · Copycat Lillestrøm AS · Andvord AS · Solregn AS · Askepott Catering AS · Ni Hao · Gnisten · Nittedal Indoor Golf AS · Nittedal Renseri AS",
  medlemAv: "Norske Kulturarrangører · Fundraising Norge · Akershus Teaterråd · Nittedal Kulturråd · Norske Historiske Spel · Nittedal Næringsforening · Historielaget · Kruttverkets venner · Nittedal Bygdetun · NATF · Dissimilis",

  takk: "Takk til Kulturverket Flammen og til alle foreldre og frivillige som har sydd, bygd, kjørt, bakt og heiet. Uten dere blir det ingen jul på scenen.",

  om: {
    tittel: "Nittedal Teater",
    slagord: "Kortreist kultur og gode opplevelser",
    tekst: "Nittedal Teater lager teater for og med folk i Nittedal, med egen teaterskole for barn, ungdom og voksne. Har du lyst til å være med neste gang?",
    lenke: "https://www.nittedalteater.no",
    lenketekst: "nittedalteater.no",
  },
};
