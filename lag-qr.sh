#!/usr/bin/env bash
# Lagar QR-kode til programmet. Bruk:  bash lag-qr.sh https://adressa-til-programmet
# Treng Node (nodejs.org). Lagar qr/qr-program.svg (til trykk) og qr/qr-program.png
cd "$(dirname "$0")"
URL="${1:?Skriv adressa etter kommandoen, t.d. bash lag-qr.sh https://julestjernen.vercel.app}"
mkdir -p qr
npx --yes qrcode -t svg -e H -o qr/qr-program.svg "$URL"
npx --yes qrcode -t png -e H -w 1200 -o qr/qr-program.png "$URL"
echo "Ferdig: qr/qr-program.svg og qr/qr-program.png peikar til $URL"
