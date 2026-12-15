# CTS Web – hovednote

Hjemmeside for **Copenhagen Treasures & Services (CTS)**. Astro, udgives via GitHub Pages:
https://ctsdk.github.io/cts-web/ (EN på `/`, DE på `/de/`).

**Læs først:** `docs/noter/web.md` – hvordan siden ER nu, og hvad der er NÆSTE.
**Rutine (29-11):** ved start tjekkes cts-app → "Nyt LEGO lager" mod `src/data/nyt.ts` med `node scripts/tjek-nyt.mjs <fil>` (linjer "N-xxx antal fotos"; tjekker også fotos fra 04-12).
Fuld beskrivelse: `docs/noter/web.md` → "Rutine" (den eneste web-note; cts-app har kun en henvisning).

## Faste regler
- **Byg aldrig før Thomas har sagt ja.** Foreslå, vis skærmbilleder, vent på ja.
- **Læg aldrig ud (push til `main`) uden at Thomas har sagt "læg det ud"/"ja".** Arbejd på arbejdsgrenen indtil da.
- Gør præcis det, der bliver bedt om – ikke mere. ("Fjern X" betyder kun X.)
- Når Thomas viser eksempler: brug **stil** fra dem, ikke deres indhold (fx ingen "plade" fordi et eksempel var et pladecover).
- Brug **ikke** LEGO.com's billeder/ikoner. Kun Thomas' egne fotos. Ingen LEGO-logo som designelement.
- **eBay-fotos må ikke bruges som designbilleder** (forside/ikoner). De må gerne bruges i galleriet for det sæt, de viser.
- Fotos: gør dem mindre og fjern EXIF/GPS før de lægges i `public/img/`.
- Svar Thomas på kort, klart dansk.

## Afslutning ("afslut")
Opdater denne fil + `docs/noter/web.md` (hvordan det ER, og NÆSTE), commit og push. Mind Thomas om ny samtale.
Hovednoten i `CTSDK/cts-app` (`CLAUDE.md`, linjen om CTS Web) opdateres også. Web-noten findes kun her.
