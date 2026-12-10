# Program, Reisen til Julestjernen 2026

Digitalt program som publikum åpner på mobilen via QR-kode. Hostes på Vercel.

## Filene

```
09 Program/
├── index.html        Selve sida. Trenger du ikkje røre.
├── data.js           ALT innhold: tekst, grupper, navn og roller, crew, sponsorer
├── bilder/
│   ├── plakat.jpg    Toppbildet (kopi av RTJ_plakat_1_minst.jpg)
│   ├── logo-kvit.png Hvit logo i menyen
│   ├── logo.png      Hovedlogoen (ikkje i bruk på sida enno)
│   ├── nt-logo.png   Narren nederst på sida
│   ├── grupper/      Gruppebildene etter scenegrupper (kongefamilien.jpg, hoffet.jpg, nissene.jpg osv.)
│   ├── partnere/     Sponsorlogoer (mappa heiter ikkje «sponsorer», for det blokkerer annonseblokkarar)
│   └── galleri/      Prøvebilder, valgfritt
├── qr/               QR-koden havner her
├── krymp-bilder.sh   Gjør bildene små nok for mobil
└── lag-qr.sh         Lager QR-koden
```

Filnavnene som står i data.js må matche filene i bilder/. Små bokstaver, ingen æ, ø, å eller mellomrom.
Mangler et bilde, står det "Bilde kommer". Mangler en logo, står sponsornavnet som tekst. Ingenting går i stykker.

## Slik jobber du

1. Åpne mappa i VS Code (eller TextEdit/gedit, alt går).
2. Rett i `data.js`. Medvirkende er delt i Rollene (scenegrupper som kongefamilien, Ole og Petrine) og Ensemble (Hoffet og Snøfnugg). Navn limes inn mellom ``` ` ` ```, én person per linje. Skriv `Rolle: Navn` om rollen skal stå foran navnet.
3. Dobbeltklikk `index.html` for å se resultatet i nettleseren. Oppdater sida etter hver endring.
4. Legg bilder rett i riktig mappe under `bilder/`. Kjør `bash krymp-bilder.sh` før du publiserer første gang (plakaten er 7 MB og hovedlogoen 11 MB nå), så laster sida raskt på mobil. Originalene havner i `originaler/` og blir ikkje lastet opp.

Ikkje ha `data.js` åpen på to maskiner samtidig, da lager Dropbox conflicted copy.

## Stiene

```
Linux:  ~/Dropbox/Nittedal Teater/NT Produksjoner/Reisen til Julestjernen/09 Program
Mac:    ~/Library/CloudStorage/Dropbox/Nittedal Teater/NT Produksjoner/Reisen til Julestjernen/09 Program
PC:     C:\Users\<bruker>\Dropbox\Nittedal Teater\NT Produksjoner\Reisen til Julestjernen\09 Program
```

## Publisering

Sida ligg på https://julestjernen.vercel.app

Repoet er HowdyPartnr/julestjernen-program på GitHub, kopla til Vercel-prosjektet `julestjernen`. Alt som blir pusha til `main` går ut automatisk. QR-koden ligg i `qr/` og peikar til adressa over, så den kan trykkast no.

## Sjekkliste før premiere

- Navn på ensemblet limt inn under Hoffet og Snøfnugg
- Gruppebilder for alle scenegruppene lagt i Drive, så legg Claude dei inn
- Crew-lista fylt ut (regi, musikk, koreografi, lys, lyd, scenografi, kostyme, sminke, inspisient)
- Velkomsttekst godkjent av Lene, signatur fylt inn
- Varighet fylt inn
- Sponsorlogoer, særlig SpareBank 1 (kontraktsfestet). Siste frist 15.12, etter det står navnet som tekst
- Testet på egen mobil via QR-koden
