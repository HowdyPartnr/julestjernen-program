#!/usr/bin/env bash
# Gjer alle bilder i bilder/ mobilvennlege (maks 1600 px, JPG-kvalitet 82). PNG beholder gjennomsiktighet.
# Originalane blir lagt i originaler/ først, så ingenting går tapt.
# Mac: brukar sips (innebygd). Linux: treng ImageMagick (sudo apt install imagemagick).
cd "$(dirname "$0")"
find bilder -type f \( -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.png' \) | while read -r f; do
  mkdir -p "originaler/$(dirname "$f")"
  [ -f "originaler/$f" ] || cp "$f" "originaler/$f"
  if command -v sips >/dev/null; then
    sips -Z 1600 -s formatOptions 82 "$f" >/dev/null
  else
    mogrify -resize '1600x1600>' -quality 82 -strip "$f"
  fi
  echo "ok  $f"
done
