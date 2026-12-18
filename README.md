# Viatge a Disneyland Paris · gener 2027

App del viatge publicada amb GitHub Pages: https://sergicomo.github.io/viatge-disney/

Pestanyes: **Ara** (compte enrere, què toca ara i després, avisos, cues i horaris), **Pla** (dies, reserves, transport, pendents, informació i restaurants), **Parcs** (horaris, espectacles i atraccions amb la cua actual) i **Mapa** (rutes a peu o amb les llançadores dels hotels).

## On són les dades

- `data/viatge.json`: tot el que canvia del viatge (dies, reserves, restaurants, atraccions, pendents, avisos i transport). Per actualitzar una reserva o un pendent, només cal editar aquest fitxer.
- Dades en directe dels parcs: l'acció `.github/workflows/live.yml` llegeix ThemeParks.wiki cada 15 minuts i desa `live.json` a la branca `dades-live`. La pàgina també prova de llegir-les directament per tenir-les més fresques. S'atura sola el 8 de gener de 2027.

## Provar un moment del viatge

Afegiu `?ara=` a l'adreça per veure la pestanya Ara com si fos un altre moment, per exemple
https://sergicomo.github.io/viatge-disney/?ara=2027-01-05T14:00
