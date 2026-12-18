// =====================================================================
//  REISEN TIL JULESTJERNEN 2026: ALT INNHOLD I PROGRAMMET
//  Rett tekst her. index.html treng du ikkje røre.
//  Bilder: legg fila i rett mappe under bilder/ og skriv filnavnet her.
//  Manglar eit bilde, står det "Bilde kommer". Ingenting krasjer.
//  Rekkjefølgja følgjer lista til Lene (des. 2026).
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

  // ---------- 1. Kjære publikum (Lene skriv) ----------
  // Blir ikkje vist før det står tekst her.
  kjaerePublikum: {
    tittel: "Kjære publikum",
    tekst: [
      "Velkommen til vår versjon av den kjente og kjære juleklassikeren Reisen til julestjernen.",
      "Små og store har jobbet nærmest døgnet rundt for å bli klare til premiere, og vi er utrolig stolte av at vi for første gang i vår historie har samlet nesten alle våre skuespillere fra Det Grenseløse Teateret, Teatersmia barne- og ungdomsteater, Voksensmia og Nittedal Teater i én og samme forestilling.",
      "Vår yngste skuespiller er fem år og går i barnehagen, mens vår eldste har passert 60. Profesjonelle og amatører, erfarne skuespillere og ferske scenetalenter står side om side, forent av skaperglede, spilleglede og kjærligheten til teateret. For nettopp dette er teaterets magi: evnen til å bringe mennesker sammen på tvers av alder, erfaring og bakgrunn.",
      "Det har gått hele åtte år siden sist vi spilte forestillinger her på Kulturverket Flammen. I disse årene har vi satset stort utendørs med de lokalhistoriske spelene Du skal få en dag i mårå (2024), ECHO: Nitedal Krudtværkspel (2024, 2025) og Da krigen kom til Hakadal (2025, 2026), samt juleforestillingen Jul i Lønneberget på Skyset gård (2023, 2024, 2025). Det føles derfor ekstra spesielt å endelig være tilbake på denne scenen.",
      "Bak forestillingen ligger utallige timer med arbeid, et enormt engasjement og en fantastisk dugnadsånd. Jeg vil rette en stor og hjertelig takk til alle som, både på og bak scenen, har bidratt til å gjøre denne julefortellingen levende. Både våre faste dedikerte medarbeidere og alle de engasjerte, kreative og dyktige foresatte og frivillige som har lagt ned utallige timer på kulisseverkstedet, bak symaskinen, på handletur, med sminkekoster, på kjøkkenet, backstage, med scenerigging osv. Vi er superheldige som har med oss så mange flinke folk. Dere er 100 % gull.",
      "Reisen til julestjernen er en fortelling om håp, mot, godhet og kjærlighet. Om å våge å tro på det som synes umulig, og om å finne lyset selv når mørket er som størst.",
      "Vi håper dere vil la dere fascinere, begeistre og berøre. At dere for en liten stund kan legge hverdagens travelhet til side, senke skuldrene og la dere rive med inn i eventyrets magiske univers.",
      "For kanskje trenger vi alle, både små og store, å bli minnet på at det finnes litt magi i verden, og at selv den minste stjerne kan lyse opp det største mørket.",
      "«Alle er en liten stjerne på den store himmelen»",
      "Velkommen inn i eventyret, og riktig god jul!",
    ],
    signatur: ["Varme julehilsener", "Lene Hagen", "Regissør og teatersjef"],
  },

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

  // ---------- 2. Rolleoversikt ----------
  rolleoversikt: `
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
    Herolden: Stefan Kennholt
    Barnepiken: Silje Unhjem Fagerholt-Gunnarsen
    Snødronningen: Maiken Storvik
    Voksne nisser (instruktører): Elyzabeth Wild, Trine Terese Børresen og Mali Hagen Martinsen
    Nordavinden (stemme): Trygve Ramnefjell
  `,
  ensembleRoller: `
    Hoffet: Voksensmia, Prosjektsmia og Det Grenseløse Teateret
    Skogsnisser: Barnesmia 1 og Juniorsmia
    Verkstedsnisser: Prosjektsmia
    Levende leker: Ungdomssmia
    Snøfnugg: Barnesmia 2
  `,

  // ---------- 3. Medvirkende: gruppebilder ----------
  // Etter "Cast og ensemble RTJ" frå Lene.
  // navn: "Rolle: Navn" per linje gir prikkliste med roller.
  // bildetekst: éi linje per rad på bildet, t.d. "Bak f.v.: A, B og C."
  medvirkende: [
    {
      del: "Skuespillerne",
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
          ` },
        { gruppe: "Greven & co", bilder: ["greven-og-co.jpg"],
          navn: `
            Dattera til Heksa: Sophia Kennholt
            Heksa: Johanne Setså
            Greven: Håvard Hestetun
          ` },
        { gruppe: "Ole og Petrine", bilder: ["ole-og-petrine.jpg"],
          navn: `
            Ole: Bendik Simensen
            Petrine: Marit Næss Westerberg
          ` },
        { gruppe: "Stjernetyderen og Magisteren", bilder: ["stjernetyderen-og-magisteren.jpg"],
          navn: `
            Stjernetyderen: Sondre Wingar-Elnes
            Magisteren: Lasse Friborg
          ` },
        { gruppe: "Julefolk", bilder: ["julefolk.jpg"],
          navn: `
            Julemannen: Simen Thoresen
            Nissemor: Tara Færø Johnsen
            Nissefar: Emil Bræin Furuli
          ` },
      ],
    },
    {
      del: "Det Grenseløse Teateret",
      meny: "DGT",
      grupper: [
        { gruppe: "Det Grenseløse Teateret", spiller: "Hoffet", bilder: ["dgt.jpg"],
          bildetekst: [
            "Bak f.v.: Camilla Qualben Aukan, Eirik Teien Lindseth, David Sørli, Ingrid Moen Utheim, Marie Melby Grimsbo, Elida Throndsen, Carlos August Trælvik og Malen Robøle.",
            "Foran f.v.: Patrick Sanden Asmyhr, Helene Hatlelid Lind og Egil Laake.",
          ] },
      ],
    },
    {
      del: "Teatersmia",
      grupper: [
        { gruppe: "Prosjektsmia", spiller: "Hoffet og verkstedsnisser", bilder: ["prosjektsmia.jpg"],
          bildetekst: [
            "Bak f.v.: Marie Aurmo Ødegaard, Kathrine Smedshaug, Otilie Gjefsen, Marius Teien Lindseth, Trine Terese Børresen, Anna Ellisif Kittelsen, Thea Celine Skaug og Aurora Nyhuus.",
            "Foran f.v.: Julia Kennholt og Emil Haugmark Bjørklund.",
          ] },
        { gruppe: "Voksensmia", spiller: "Hoffet", bilder: ["voksensmia.jpg"],
          bildetekst: [
            "Fra venstre: Camilla Kennholt, Stefan Kennholt, Silje Unhjem Fagerholt-Gunnarsen og Marianne Qualben Aukan.",
            "Ikke til stede: Sylvia Møller og Ulla Britt Zimmerman.",
          ] },
        { gruppe: "Barnesmia 1", spiller: "Skogsnisser", bilder: ["barnesmia1.jpg"],
          bildetekst: [
            "Rad 4 f.v. (bakerst): Leo Gustavsson-Nyrén, Roland Cobos-Blix, Eline Øvreås Mortensen, Klara Sønsteby Røste og Alma Aukland Grimsæth.",
            "Rad 3 f.v.: Mari Engh, Ada Josefsson-Tvedt og Lilli Idehen-Ohrvik.",
            "Rad 2 f.v.: Bernhard Bergseth, Alexander Grøvslien, Tale Schanche-Maarud og Oliver Bøen Jerijærvi.",
            "Rad 1 f.v. (fremst): Ellinor Jevnehagen Sander og Vilmer Haugmark Ruus.",
          ] },
        { gruppe: "Barnesmia 2", spiller: "Snøfnugg", bilder: ["barnesmia2.jpg"],
          bildetekst: [
            "Fra venstre: Frida Dunderovic Dybvig, Sofie Engh Lønøy, Maja Slinning, Anna Berly Skøien, Casper Solli Skaarud, Hedda Kumlin-Fallang og Tirill Ullimoen.",
            "Ikke til stede: Sigrid Sande.",
          ] },
        { gruppe: "Juniorsmia", spiller: "Skogsnisser", bilder: ["juniorsmia.jpg"],
          bildetekst: [
            "Bak f.v.: Ingrid Laupsa, Eline Slinning, Lotta Sørensen, Embla Jacobsen og Linde Marie Myhre Svensson.",
            "Midten f.v.: Dina Marie Brunvoll Hestdahl, Elise Dale Avlesen, Henrikke Markhus, Ragnhild Darell Nymoen, Solveig Aukland Grimsæth, Rigvi Katta og Ingrid Nygaard.",
            "Foran f.v.: Pernille Sienna Olsen, Lily-Josefine Roe og Marie Olivia Skøien.",
            "Ikke til stede: Lykke Emmeline Bentestuen, Mathilde Reinertsen og Yoqri Kifah Fanni.",
          ] },
        { gruppe: "Ungdomssmia", spiller: "Levende leker: klovner og bamser", bilder: ["ungdomssmia-klovner.jpg"],
          bildetekst: [
            "Bak f.v.: Miriam Torgersbråten Gundersen, Alina Marie Sofie Ljungqvist, Celine Linea Pedersen Gjerald og Mina Flydal.",
            "Foran f.v.: Elyzabeth Wild, Hedda Hovde Sønsteby og Martine Buhaug.",
            "Ikke til stede: Selma Eriksen Kristiansen, Tiril Frank, Mathilde Bystøl og Nora Kentar.",
          ] },
        { gruppe: "Ungdomssmia", spiller: "Levende leker: dukker, ballerinaer og tinnsoldater", bilder: ["ungdomssmia-dukker.jpg"],
          bildetekst: [
            "Fra venstre: Nova Olivia Haugen Matvik, Rosalina Breidvik, Louise Weiss, Mathias Bakkeeiet, Eline Raustøl Knutsen, Elise Hazini og Vilde Hov Gjørven.",
            "Bak: Sigurd Jøssund Karlsen.",
            "Ikke til stede: Silje Martine Svensbraaten, Lumi Puwit Eriksen, Greta Kancieriute og Hedda Hay.",
          ] },
      ],
    },
  ],

  // ---------- Praktisk ----------
  praktisk: [
    ["Forestillinger", "Lørdag 19. og søndag 20. desember, kl. 13:00 og 17:00 begge dager"],
    ["De minste", "Barn under 3 år på fanget kommer gratis inn"],
    ["Rullestol", "Fire plasser på første rad"],
    ["Ledsager", "Ledsagerbevis godtas, ledsagerbilletten er gratis"],
    // ["Pause", ""],
    // ["Kiosk", ""],
  ],

  // ---------- Bak scenen ----------
  // Sjekk at alt stemmer før premiere. Fjern // foran linjene du fyller ut.
  crew: [
    ["Produsent og arrangør", "Nittedal Teater v/styret"],
    ["Kunstnerisk leder og regi", "Lene Hagen"],
    ["Produksjonsleder", "Aleksandra Ingebretsen"],
    ["Inspisient", "Johanne Setså"],
    ["Markedsføringsansvarlig og digitale kulisser", "Håvard Hestetun"],
    ["Spons", "Sylvia Møller"],
    ["PR og foto (program)", "Morten Hansen"],
    ["Scenemester", "Andreas Dahle"],
    ["Prosjektkoordinator", "Lasse Friborg"],
    ["Scenograf og kunstnerisk assistent", "Bendik Simensen"],
    ["Kostymeansvarlig", "Helene Myhre"],
    ["Rekvisitør", "Silje Unhjem Fagerholt-Gunnarsen"],
    ["Sminkeansvarlig", "Tuva Hagen Martinsen"],
    ["Hår og skjegg", "Mina Kraft"],
    ["Koreograf og danseinstruktør", "Maiken Storvik"],
    ["Lydtekniker", "Svein Friborg"],
    ["Lystekniker", "Robin Fergusson Sørlien"],
    ["Frivillig- og velferdskoordinator", "Monica Vabe"],
    ["Vaktmester og lageransvarlig", "Joakim Haave"],
    ["Produksjonsassistenter", "Emil B. Haugmark, Trine Terese Børresen, Mali Hagen Martinsen, Camilla Aukan, Julia Kennholt, Andreas Mølnvik, Otilie Gjefsen, Kathrine Smedshaug, Emma B. Hansen og Alida Kathrine Nilsen"],
  ],

  // ---------- Frivillige ----------
  // Frå «Foreldregrupper RTJ 2026». Namn skilde med komma.
  frivilligeTekst: "Engasjerte, kreative og dyktige foresatte og frivillige har lagt ned utallige timer på kulisseverkstedet, bak symaskinen, på handletur, med sminkekoster, på kjøkkenet, backstage, med scenerigging og mye mer. Vi er superheldige som har med oss så mange flinke folk. Dere er 100 % gull.",
  frivillige: [
    { gruppe: "Kostyme", navn: "Ines Blix, Karoline Granheim Olausson, Silje Urdal Slinning, Stine Fallang, Marie Laupsa, Kathrine Smedshaug, Otilie Norderhaug Gjefsen, Anette Torgersbråten, Kethy Catrine Breidvik, Stine Eriksen, Svanhild Hay, Wahida Khodadady, Ulla Britt Zimmermann, Brita Øvreås, Camilla Kennholt" },
    { gruppe: "Kulisser og scenografi", navn: "Fredrik Bergseth, Lars Christian Jerijærvi, Linda Edvardsen, Tor Erik Gustavsson, Ingrid Olsen Skøien, Terje Engh Lønøy, Stine Engh Lønøy, Børge Hestdahl, Christopher Nygaard, Ane Sigrid Nygaard, Rolf Syversen, Stefan Kennholt, Torstein Tauno Svendsen, Angela Haug, Ville Katharina Strandbakke, Julie Jacobsen, Stian Sande, Eirik Teien Lindseth, Elin Dybvig" },
    { gruppe: "Rekvisitter", navn: "Mari Martens Kristoffersen, Carl Patrick Seem, Lotte Horslund Eriksen, Geir Ivar Svensbraaten, Ville Katharina Strandbakke, Cicci Jøssund Karlsen" },
    { gruppe: "Kafé og velferd", navn: "Kine Lauritzen Maarud, Tonje Haugmark, Kenneth Roger Olsen, Kathinka Madelen Olsen, Lise Grønnerud, Pernille Gunnerud, Kai Lindseth, Camilla Børresen, Marthe Aurmo, Marianne Aukan, Stine Skaug Raastad, Kaja Hov Selseng, Laura Kancieriene, Line Book, Linn Eriksen, Magne Gustavsen, Mona Hanssen, Kine Solli Skaarud, Morten Solli Skaarud, Christian Matvik, Maren Pedersen, Marit Hovde Sønsteby, Monica Flydal" },
    { gruppe: "Markedsføring", navn: "Lene Matland Tvedt, Ina T. Pettersen, Sylvia Blomberg Møller, Marius Teien Lindseth, Morten Hansen" },
    { gruppe: "Barnekoordinatorer", navn: "Hege Linn Aukland, Sigbjørn Grimsæth, Karin Jevnehagen Sander, Maren Ødegaard Røste, Gro Reinertsen, John Christian Reinertsen, Linn Dale Avlesen, Amanda Elmine Nilsen, Bård Sigurd Ulimoen" },
  ],

  // ---------- Galleri (valgfritt) ----------
  galleri: [
    // "prove1.jpg",
  ],

  // ---------- 4 til 6. Støtte, sponsorer og samarbeidspartnere ----------
  // logo: filnavn i bilder/partnere/. Tom logo = namnet står som tekst nedst i nivået.
  // str = logostorleik etter kor mykje dei har gitt: xl, l, m, s, xs
  sponsorer: [
    { niva: "Hovedsamarbeidspartner", str: "xl", liste: [
      { navn: "SpareBank 1 Ringerike Hadeland", logo: "sparebank1-rh.png" },
    ]},
    { niva: "Forestillingen er støttet av", str: "l", liste: [
      { navn: "SpareBankstiftelsen Jevnaker Lunner Nittedal", logo: "sparebankstiftelsen.jpg" },
      { navn: "Studieforbundet Kultur og Tradisjon", logo: "kultur-og-tradisjon.png" },
      { navn: "Frifond", logo: "frifond.png" },
      { navn: "Stiftelsen Dam", logo: "stiftelsen-dam.png" },
      { navn: "Akershus Teaterråd", logo: "" },
      { navn: "Nittedal kommune", logo: "nittedal-kommune.png" },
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
      { navn: "Myrens", logo: "myrens.png" },
      { navn: "Kiwi Tøyenhaugen", logo: "kiwi.png" },
      { navn: "Babis Pizza", logo: "babis.png" },
      { navn: "Meny Åneby", logo: "meny.png" },
      { navn: "Sport 1", logo: "sport1.png" },
      { navn: "Normal", logo: "" },
      { navn: "Lille Pernille", logo: "" },
      { navn: "Interflora", logo: "interflora.png" },
    ]},
  ],

  fasteSponsorer: "Nokab AS · SpareBank 1 Ringerike Hadeland · Mediehuset Andvord · Solregn AS · Askepott Catering AS · Ni Hao · Gnisten · Nittedal Indoor Golf AS · Nittedal Renseri AS",
  medlemAv: "Norske Kulturarrangører · Fundraising Norge · Akershus Teaterråd · Nittedal Kulturråd · Norske Historiske Spel · Nittedal Næringsforening · Historielaget · Kruttverkets venner · Nittedal Bygdetun · NATF · Dissimilis",

  takk: "",

  // ---------- 7 til 11. Tekstsider etter takk ----------
  // Kvar seksjon: meny, tittel, tekst [], liste [[venstre, høgre]], kort [], lenker [[tekst, url]], kjelde
  seksjoner: [
    {
      id: "historien", meny: "Historien", tittel: "Historien om Reisen til Julestjernen",
      tekst: [
        "Reisen til Julestjernen er en eventyrkomedie av Sverre Brandt, med musikk av Johan Halvorsen. Stykket hadde urpremiere på Nationaltheatret i 1924, og er et av de mest populære norske barneteaterstykkene.",
        "Brandt leverte manuset anonymt til teatersjef Bjørn Bjørnson, under navnet Brynjulf J. Bjørnson fant snart ut hvem som sto bak, ba om forbedringer og satte hele teatermaskineriet i sving for å lage en festforestilling for hele familien. Suksessen reddet Nationaltheatrets økonomi.",
        "Stykket er bygget rundt julesangen «Glade jul», og henter elementer fra norske folkeeventyr og juletradisjoner. Det er satt opp 25 ganger ved Nationaltheatret, og bare Ibsens Peer Gynt er spilt flere ganger der. Siden 2019 har det gått på Folketeateret.",
        "Mange kjenner historien fra filmen fra 1976, med Hanne Krogh som Sonja, som NRK har sendt hver julaften siden 1997. I 2012 kom en ny film i regi av Nils Gaup.",
      ],
      kjelde: "Kilde: Store norske leksikon",
    },
    {
      id: "smia", meny: "Smia", tittel: "Bli med i Smia",
      logoer: [["teatersmia.png", "Teatersmia"], ["dgt.png", "Det Grenseløse Teateret"], ["voksensmia.png", "Voksensmia"]],
      tekst: [
        "Smia er teaterskolen til Nittedal Teater, med Teatersmia barne- og ungdomsteater, Det Grenseløse Teateret og Voksensmia. Vi tilbyr teater- og skuespillerundervisning til alle aldre og funksjonsnivåer, uansett tidligere erfaring.",
        "Vi har ingen ventelister eller opptaksprøve. Hos oss er alle velkommen.",
        "Vårt motto er: Alle er en liten stjerne på den store himmelen.",
      ],
      undertittel: "Grupper 2026/2027",
      liste: [
        ["Minismia", "3 til 5 år"],
        ["Barnesmia 1 og 2", "1. til 3. trinn"],
        ["Juniorsmia", "4. til 6. trinn"],
        ["Ungdomssmia", "7. til 10. trinn"],
        ["Prosjektsmia", "Fordypningsgruppe for vgs"],
        ["Voksensmia", "For alle over 18 år"],
        ["Det Grenseløse Teateret", "For voksne med ulike funksjonsvariasjoner"],
      ],
      undertittel2: "Timeplan",
      liste2: [
        ["Mandag", "Barnesmia 1 kl. 18.00 til 19.30, Aulaen på Nittedal ungdomsskole"],
        ["Mandag", "Prosjektsmia kl. 19.00 til 21.00, Mølla Scene"],
        ["Tirsdag", "Barnesmia 2 kl. 17.30 til 19.00, Musikkrommet på Nittedal ungdomsskole"],
        ["Tirsdag", "Juniorsmia kl. 17.30 til 19.00, Aulaen på Nittedal ungdomsskole"],
        ["Torsdag", "Det Grenseløse Teateret kl. 18.00 til 20.00, Blackbox på Slattum skole"],
        ["Torsdag", "Voksensmia kl. 18.00 til 21.00, Aulaen på Nittedal ungdomsskole"],
        ["Torsdag", "Ungdomssmia kl. 19.00 til 21.00, Aulaen på Nittedal ungdomsskole"],
      ],
      tekstEtter: [
        "Lurer du på noe? Ta kontakt med Johanne Setså, daglig leder i Smia, på johanne@nittedalteater.no.",
      ],
      lenker: [["Meld deg på", "https://www.teatersmia.no/p%C3%A5melding"], ["teatersmia.no", "https://www.teatersmia.no"]],
    },
    {
      id: "kommende", meny: "Neste gang", tittel: "Se oss igjen",
      kort: [
        { tittel: "Da krigen kom til Hakadal", tid: "6. til 9. mai 2027 kl. 18:30", sted: "Nittedal Bygdetun",
          tekst: "I 2025 var det 80 år siden frigjøringen, og vi markerte jubileet med et helt nyskrevet lokalhistorisk spel. Fullsatte tribuner og enormt positiv respons fra publikum. Nå spiller vi igjen. Manus og regi: Lene Hagen.",
          bilde: "bilder/krigen-plakat.jpg", stortBilde: true,
          lenke: "https://www.nittedalteater.no/da-krigen-kom-til-hakadal/", lenketekst: "Les mer og kjøp billetter" },
        { tittel: "#hengdeg", tid: "Over 900 forestillinger. Mer enn 350 000 publikummere.", sted: "På Norgesturné siden 2013",
          tekst: [
            "#hengdeg har rystet ungdom over hele landet, og ingen går uberørt ut av salen.",
            "Vi følger fire ungdommer i en hverdag full av ufiltrert kommunikasjon og krav om å alltid være tilgjengelig på sosiale medier. Forestillingen tar opp mobbing på nett, selvskading og spiseforstyrrelser, ærlig og rett på sak. Den åpner for samtalene som er vanskelige å ta, og viser at det finnes håp.",
            "Laget for ungdomstrinnet og videregående, foreldre og alle som jobber med barn og unge. Vinner av Nittedal kommunes kulturpris 2016.",
          ],
          bilde: "bilder/hengdeg.jpg", stortBilde: true,
          lenke: "https://www.hengdeg.no", lenketekst: "Book #hengdeg på hengdeg.no" },
        { tittel: "ECHO", tid: "Høsten 2027", sted: "Nitedal Krudtværkspel",
          bilde: "bilder/echo-2027.jpg", stortBilde: true },
        { tittel: "Hakkebakkeskogen", tid: "Sankthansuken 2027", sted: "Skyset Gård",
          bilde: "bilder/hakkebakke-2027.jpg", stortBilde: true },
      ],
    },
    {
      id: "om-nt", meny: "Om NT", tittel: "Nittedal Teater",
      slagord: "Kortreist kultur og gode opplevelser",
      logoer: [["nittedal-teater.png", "Nittedal Teater"]],
      tekst: [
        "NT er et lokalt teater, kulturarrangør og produsent som jobber med kulturelle, historiske og humanitære prosjekter.",
        "NT er en stor aktiv og solid kulturarrangør og teaterprodusent som jobber med kulturelle- og humanitære prosjekter lokalt, regionalt og nasjonalt. Vi ble etablert i 1994. Vi har ingen fast ansatte, men opererer som en næringsklynge av konsulenter, frilansere og selvstendig næringsdrivende som sammen jobber med kulturprosjekter som har fokus på en meningsfylt fritid, forebyggende arbeid, psykisk helse, tilhørighet, kortreist kultur og gode opplevelser. Det er stor grad risikovillighet, frivillighet og idealisme og vi jobber med hjertet i hånden i alt vi gjør.",
      ],
      liste: [
        ["Smia", "Teatersmia barne- og ungdomsteater, Det Grenseløse Teateret, SMIAcrew og Voksensmia"],
        ["NT produksjoner", "ECHO: Nitedal Krudtværkspel, Da krigen kom til Hakadal, Mølla Scene, Skyset Kulturtun, #hengdeg og NTvent"],
        ["WonderLAN", "WonderZone, Dungeons & Dragons, WonderLeir / Hackadal, Magic: The Gathering, WonderSquad og Warhammer"],
      ],
      tekstEtter: [
        "Våre drifts- og avdelingskontorer samt Mølla scene (black box) og kostymeutleie ligger på Mølleparken, Hadelandveien 835.",
      ],
      lenker: [["nittedalteater.no", "https://www.nittedalteater.no"]],
    },
    {
      id: "wonderlan", meny: "WonderLAN", tittel: "WonderLAN",
      logoer: [["wonderlan.png", "WonderLAN"]],
      tekst: [
        "Et lavterskeltilbud for gamere. En trygg og inkluderende møteplass etter skoletid og i helgene. Kom og gå som du vil. Her er det plass til alle.",
        "Konsoll, PC, brettspill eller D&D? Du velger. Første besøk er gratis, og medlemskap koster 750 kr i året med forsikring. Ingen aldersgrense, og gratis i alle skoleferier.",
      ],
      undertittel: "Åpningstider",
      liste: [
        ["Mandag", "14:00 til 20:30"],
        ["Tirsdag", "14:00 til 20:30"],
        ["Torsdag", "14:00 til 20:30"],
        ["Lørdag", "12:00 til 18:30"],
      ],
      tekstEtter: [
        "JuleLAN 26. desember: romjuls-LAN med turneringer og kos. Gratis for alle.",
        "Stasjonsveien 69, Nittedal.",
      ],
      lenker: [["wonderlan.no", "https://www.wonderlan.no"], ["Discord", "https://discord.com/invite/GSHuzRg38z"]],
    },
  ],

  // ---------- 12. Følg oss ----------
  folgOss: [
    ["Nittedal Teater på Facebook", "https://www.facebook.com/nittedalteater"],
    ["Nittedal Teater på Instagram", "https://www.instagram.com/nittedalteater/"],
    ["Teatersmia på Facebook", "https://www.facebook.com/teatersmia"],
    ["Teatersmia på Instagram", "https://www.instagram.com/teatersmia/"],
    ["Teatersmia på TikTok", "https://www.tiktok.com/@teatersmia"],
    ["#hengdeg på Instagram", "https://www.instagram.com/hengdeg_turne"],
  ],

  om: {
    tittel: "Nittedal Teater",
    slagord: "Kortreist kultur og gode opplevelser",
    tekst: "",
    lenke: "https://www.nittedalteater.no",
    lenketekst: "nittedalteater.no",
  },
};
