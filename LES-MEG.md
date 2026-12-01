# Program, Reisen til Julestjernen 2026

Digitalt program som publikum åpner på mobilen via QR-kode. Hostes på Vercel.

## Filene

```
09 Program/
├── index.html        Selve sida. Trenger du ikkje røre.
├── data.js           ALT innhold: tekst, roller, grupper, navn, crew, sponsorer
├── bilder/
│   ├── plakat.jpg    Forsidebildet
│   ├── portretter/   Ett bilde per rolle (alma.jpg, morten.jpg osv.)
│   ├── grupper/      Gruppebildene (barnesmia1.jpg, juniorsmia.jpg osv.)
│   ├── sponsorer/    Logoer, PNG med gjennomsiktig bakgrunn
│   └── galleri/      Prøvebilder, valgfritt
├── qr/               QR-koden havner her
├── krymp-bilder.sh   Gjør bildene små nok for mobil
└── lag-qr.sh         Lager QR-koden
```

Filnavnene som står i data.js må matche filene i bilder/. Små bokstaver, ingen æ, ø, å eller mellomrom.
Mangler et bilde, viser sida ei stjerne. Mangler en logo, står sponsornavnet som tekst. Ingenting går i stykker.

## Slik jobber du

1. Åpne mappa i VS Code (eller TextEdit/gedit, alt går).
2. Rett i `data.js`. Navn i gruppene limes inn mellom ``` ` ` ```, én person per linje.
3. Dobbeltklikk `index.html` for å se resultatet i nettleseren. Oppdater sida etter hver endring.
4. Legg bilder rett i riktig mappe under `bilder/`. Kjør `./krymp-bilder.sh` etterpå, så laster sida raskt på mobil. Originalene havner i `originaler/` og blir ikkje lastet opp.

Ikkje ha `data.js` åpen på to maskiner samtidig, da lager Dropbox conflicted copy.

## Stiene

```
Linux:  ~/Dropbox/Nittedal Teater/NT Produksjoner/Reisen til Julestjernen/09 Program
Mac:    ~/Library/CloudStorage/Dropbox/Nittedal Teater/NT Produksjoner/Reisen til Julestjernen/09 Program
PC:     C:\Users\<bruker>\Dropbox\Nittedal Teater\NT Produksjoner\Reisen til Julestjernen\09 Program
```

## Legge ut på Vercel

Trenger Node installert (nodejs.org). Første gang på hver maskin:

```bash
npx vercel login
```

Publisere (kjøres inne i 09 Program-mappa):

```bash
npx vercel --prod
```

Første gang spør den om prosjektnavn. Velg `julestjernen` om det er ledig, da blir adressa `julestjernen.vercel.app`. Etter det kan du publisere fra kva maskin som helst, mappa `.vercel` husker prosjektet og synker via Dropbox.

## QR-koden

Lag den først når adressa er bestemt, og ikkje bytt adresse etter at QR-en er trykt.

```bash
./lag-qr.sh https://julestjernen.vercel.app
```

Bruk `qr/qr-program.svg` til trykk og `qr/qr-program.png` til skjerm og SoMe.

## Sjekkliste før premiere

- Navnelister for alle sju gruppene limt inn
- Gruppebilder og portretter lagt inn og krympet
- Crew-lista fylt ut (regi, musikk, koreografi, lys, lyd, scenografi, kostyme, sminke, inspisient)
- Velkomsttekst godkjent av Lene, signatur fylt inn
- Varighet fylt inn
- Sponsorlogoer, særlig SpareBank 1 (kontraktsfestet). Siste frist 15.12, etter det står navnet som tekst
- Testet på egen mobil via QR-koden
