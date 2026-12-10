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

  // ---------- Om forestillingen ----------
  // Teksten er promoteksten til Morten Hansen (29.09.2026).
  velkommen: {
    meny: "Om forestillingen",
    tittel: "Om forestillingen",
    tekst: [
      "Når vintermørket har senket seg over Nittedal og snøen knitrer når du går, åpner vi dørene til varme, lys og julemagi i Kulturverket Flammen. «Reisen til Julestjernen» er årets juleforestilling, til hele familien, fra Nittedal Teater.",
      "Bli med lille Sonja på hennes magiske reise på jakt etter den forsvunnede julestjernen. En reise hvor hun må overvinne den onde greven og den fæle heksa, og får hjelp av skogsnisser, småfugler, nordavinden og selveste julenissen.",
      "Dette er historien om håp og savn, sorg og glede, og om at julen er en tid for å ta vare på hverandre. Om julestjernen til slutt vil skinne, får dere se i Nittedals storstue siste helg før julaften.",
      "Et stort ensemble av profesjonelle skuespillere og amatører fra hele Teatersmia i Nittedal Teater vil gjøre sitt til at julestemningen blir tent i Flammen. Dette blir en juleopplevelse du ikke vil gå glipp av.",
      "Du får blant annet se Alma Stein Dahle i rollen som Sonja, Håvard Hestetun i rollen som Greven og Johanne Setså i rollen som Heksa. Og ikke minst vår alles kjære Morten Hansen som Kongen.",
    ],
    signatur: "Tekst: Morten Hansen",
  },

  handling: [],

  // ---------- Medvirkende: gruppebilder etter scenegrupper ----------
  // Ett bilde per gruppe i bilder/grupper/ (fleire går fint).
  // spiller = kven som er med, t.d. Smia-gruppene.
  // navn: éin per linje mellom ` `.
  //   "Rolle: Navn" gir rolle til venstre og navn til høgre.
  //   Linjer utan kolon blir lista under som ensemble.
  medvirkende: [
    {
      del: "Rollene",
      grupper: [
        { gruppe: "Sonja", bilder: ["sonja.jpg"],
          navn: `
            Sonja: Alma Stein Dahle
          ` },
        { gruppe: "Kongefamilien", bilder: ["kongefamilien.jpg"],
          navn: `
            Kongen: Morten Hansen
            Dronningen: Aleksandra Ingebretsen
            Gulltopp: Aurora Stein Dahle
            Barnepiken: Silje Unhjem Fagerholt-Gunnarsen
          ` },
        { gruppe: "Ole og Petrine", bilder: ["ole-og-petrine.jpg"],
          navn: `
            Ole: Bendik Simensen
            Petrine: Marit Næss Westerberg
          ` },
        { gruppe: "Greven, Heksa og Dattera til Heksa", bilder: ["greven-og-heksa.jpg"],
          navn: `
            Greven: Håvard Hestetun
            Heksa: Johanne Setså
            Dattera til Heksa: Sophia Kennholt
          ` },
        { gruppe: "Røverne", bilder: ["roverne.jpg"],
          navn: `
            Røver 1: Julia Kennholt
            Røver 2: Emil Haugmark Bjørklund
          ` },
        { gruppe: "I skogen", bilder: ["skogen.jpg"],
          navn: `
            Kvinnen og Sangfuglen: Aleksandra Ingebretsen
            Bamse Brakar: Sondre Wingar-Elnes
            Nordavinden (stemme): Trygve
          ` },
        { gruppe: "Nissefar og Nissemor", bilder: ["nissefar-og-nissemor.jpg"],
          navn: `
            Nissefar: Emil Bræin Furuli
            Nissemor: Tara Færø Johnsen
          ` },
        { gruppe: "Julemannen", bilder: ["julemannen.jpg"],
          navn: `
            Julemannen: Simen Thoresen
          ` },
      ],
    },
    {
      del: "Ensemble",
      grupper: [
        { gruppe: "Hoffet", spiller: "Voksensmia, Prosjektsmia, Ungdomssmia og DGT", bilder: ["hoffet.jpg"],
          navn: `
            Magisteren: Lasse Friborg
            Herolden: Fredrik Schatvedt Pedersen
            Stjernetyderen og Hoffnarren: Sondre Wingar-Elnes
          ` },
        { gruppe: "Snøfnugg", spiller: "Barnesmia 1 og Barnesmia 2", bilder: ["snofnugg.jpg"],
          navn: `
          ` },
        // Nisser og levende leker kjem her om dei ikkje overlappar med gruppene over.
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
    ["Markedsføring, plakat, program og digitale kulisser", "Håvard Hestetun"],
    ["PR", "Morten Hansen"],
    ["Sponsorer", "Sylvia Møller"],
    // ["Musikalsk ansvarlig", ""],
    // ["Koreografi", ""],
    // ["Lys", ""],
    // ["Lyd", ""],
    // ["Scenografi", ""],
    // ["Kostyme", ""],
    // ["Sminke og hår", ""],
    // ["Inspisient", ""],
  ],

  // ---------- Frivillige ----------
  // Alle frivillige, éin per linje. "Oppgave: Navn" gir oppgåva til venstre.
  frivillige: `
    Markedsføringsteam: Marius Teien Lindseth
    Markedsføringsteam: Lene Tvedt
  `,

  // ---------- Galleri (valgfritt) ----------
  // Prøvebilder og stemningsbilder i bilder/galleri/
  galleri: [
    // "prove1.jpg",
  ],

  // ---------- Sponsorer ----------
  // logo: filnavn i bilder/partnere/ (PNG med gjennomsiktig bakgrunn).
  // Tom logo eller manglande fil = navnet kjem som tekst.
  sponsorer: [
    // str = logostorleik etter kor mykje dei har gitt: xl, l, m, s, xs
    { niva: "Hovedsamarbeidspartner", str: "xl", liste: [
      { navn: "SpareBank 1 Ringerike Hadeland", logo: "sparebank1-rh.png" },
    ]},
    { niva: "Med støtte fra", str: "l", liste: [
      { navn: "SpareBankstiftelsen Jevnaker Lunner Nittedal", logo: "sparebankstiftelsen.jpg" },
    ]},
    { niva: "Sponsorer", str: "m", liste: [
      { navn: "Brannsystemer", logo: "brannsystemer.png" },
      { navn: "Alpha Elektro", logo: "AE-BIL.png" },
    ]},
    { niva: "Julevenner", str: "s", liste: [
      { navn: "Varingen", logo: "Varingen_logo.png" },
      { navn: "Wright Trafikkskole", logo: "wright.png" },
      { navn: "Nittedal Begravelsesbyrå", logo: "" },
      { navn: "Hagan Tannhelse", logo: "" },
    ]},
    { niva: "Takk for varer og premier", str: "xs", liste: [
      { navn: "Baker Nordby", logo: "baker-nordby.png" },
      { navn: "Myrens", logo: "" },
      { navn: "Kiwi Tøyenhaugen", logo: "kiwi.png" },
      { navn: "Babis", logo: "" },
      { navn: "Meny Åneby", logo: "meny.png" },
      { navn: "Sport 1", logo: "sport1.png" },
      { navn: "Normal", logo: "" },
      { navn: "Lille Pernille", logo: "" },
      { navn: "Interflora", logo: "interflora.png" },
    ]},
  ],

  fasteSponsorer: "Nokab AS · SpareBank 1 Ringerike Hadeland · Mediehuset Andvord · Solregn AS · Askepott Catering AS · Ni Hao · Gnisten · Nittedal Indoor Golf AS · Nittedal Renseri AS",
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
