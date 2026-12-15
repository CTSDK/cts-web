# CTS Web – status og næste skridt

Sidst opdateret: 15-12-2026. Live: https://ctsdk.github.io/cts-web/ (seneste udgivelse `24888c9`, grøn). **79 nye sæt** (arket og web ens), **64 med fotos**.
**15-12 lagt ud:** fotos af 10326, 11387, 75328, 75372, 75399 (3), 75410, 75414; 10367 lager 2; 10326 dele → 4014 (kassen). Næste: fotos af de øvrige 15 nye sæt.
**08-12 lagt ud:** 60120 + 71013 (nyt tema Collectible Minifigures; 71013 dele = null, lukket pose), fotos på 12 sæt (60120, 71013, 71814, 71854, 71856, 76304, 43217, 43249, 77076, 77077, 21273, 42204).
Uskarpe sprunget over: 43217.02, 77076.04, 77077.04, 42204.01 (første foto er derfor forsiden skråt), 71854.03, 60120.03–.05. 71854: navnet i arket beholdes (Thomas 08-12); kassen og Brickset skriver kun "Cole's Mission Mech".
**04-12 lagt ud:** 11 nye sæt, temaer Creator + Pokémon, tema-fotos HP/BrickHeadz/Icons, fotos på 17 sæt mere (6550800, 6605178 + 15 fra appen). `scripts/tjek-nyt.mjs` tjekker nu også fotos (input "N-xxx antal fotos", arkets kolonne R). Næste: fotos af de øvrige 32 nye sæt. Den fulde, opdaterede note: `CTSDK/cts-app` → `docs/noter/web.md`.

**27-11:** 54 nye, forseglede sæt (lagernumre N-sætnr, data `src/data/nyt.ts`, sider `src/pages/lego/[no].astro`) uden pris/fotos;
stand-mærke New, sealed / Used på alle sider; 25 tema-cirkler; temaside `/lego/theme/<slug>/` ved flere sæt. Thomas har set det live.
**29-11:** 5 nye sæt (i alt 59), søgefelt på LEGO-siden, `scripts/tjek-nyt.mjs`.
**30-11:** fotos (kassens forside først, så bagside) på de 6 Speed Champions-sæt – data `src/data/nyt-fotos.ts`, billeder `public/img/lego/<sætnr>/`.
Swipe på det store billede skifter foto (alle sæt) – testet af Thomas på iPhone. 77257 dele rettet til 287 (kassen).
**01-12:** 7 nye sæt (i alt **66**, arket og web ens). Fotos på 16 sæt mere (i alt **22** med galleri; 21348 har 3 fotos). Dele rettet efter kassen:
76451 → 639, 21348 → 3745, 6671142 → 150, 6671145 → 135. Næste: fotos af de øvrige 22 nye sæt.
**04-12 (app v35):** Thomas kan selv slette, flytte, beskære og dreje fotos i CTS-appen (numrene .01/.02 skifter). Siden opdateres IKKE af sig selv –
spørg Thomas, om fotos af sæt, der allerede er på siden, er ændret, og hent dem igen fra Drive. Fuld note: `CTSDK/cts-app` → `docs/noter/web.md`.
**02-12:** fotos af 6 sæt mere (i alt **28**; 77117, 10351, 75373, 10367, 75412, 75400 – 01 forside, 02 bagside, 03/04 skrå); 10367 dele → 1201 (kassen).
Pile ‹ › på galleriet (kun pc) + piletaster; forrige/næste sæt i temaet på sætsiden; søgefelt + kassebillede (t-01) i kortene på temasiderne;
LEGO-siden: undertitel "Sealed, retired & complete sets" + ny tekst (EN+DE); temaer alfabetisk; Ninja slettet; tema-fotos Sonic + Icons (Balrog).
Alt lagt ud efter Thomas' "læg det ud"; Thomas har set det live.
Den fulde note (regler, teknik, fast måde for nyt sæt og fotos) ligger i `CTSDK/cts-app` → `docs/noter/web.md`.

## Sådan er siden NU (bygget, testet og lagt ud)

**Stil:** hvid/creme baggrund, marineblå menubjælke og bund med farvestriber (blå, sennep, rød, orange).
Skrift: Anton (overskrifter), Oswald (etiketter), Courier Prime (brødtekst), Playfair Display (magasin-overskrift).
Inspiration: Stone Groove (stil), rejsemagasin (cover-linjer), LEGO.com (runde ikoner, produktside).
Farver/skrift: `src/styles/global.css`. Tekster EN+DE: `src/i18n/ui.ts`.

**Forside** (`src/components/views/Home.astro`, `src/components/Doors.astro`):
- Magasinlinje øverst: "Copenhagen · Denmark ——— Issue No. 01 · 2026".
- Seglet (400 px) i midten med to tekstfelter på hver side (stor, fed tekst):
  venstre "About CTS · N°01 – A small Danish business…", højre "Found · Restored · Passed on – We find them…".
- Rombe, symmetrisk (370 px fra midten alle veje): LEGO venstre, Retro højre, "Welcome to C T S." + farvestriber i midten, Copenhagen Services nederst.
- Runde billedvinduer med "+"-knap: LEGO = foto af borg 375 (Thomas' foto), Retro = Thomas' teak-lampe (vindue retoucheret til tapet), Services = marineblå med by-ikon.
- Retro-tekst: "Lamps, furniture and other Scandinavian classics." (brødskærere fjernet).
- Ingen "Choose a department"-overskrift (fjernet efter ønske).

**LEGO-siden** (`src/components/views/Lego.astro`, data i `src/data/lego.ts`): undertitel "Sealed, retired & complete sets", søgefelt,
grå boks "Themes" med 28 runde tema-cirkler i **alfabetisk rækkefølge** (sorteres i Lego.astro efter navnet på sidens sprog).
Foto-cirkler: Castle (375), Star Wars (Obi-Wan), Games (3845), Bionicle (70783), Sonic, Icons (Balrog) – Thomas' egne fotos, 480 px i `public/img/lego/themes/`.
Øvrige: farvecirkel med forbogstaver; tomme temaer nedtonet "Coming soon". Temaside `LegoTheme.astro`: søgefelt + kort med kassens forside.
Sætside `LegoSet.astro`: forrige/næste sæt i temaet; galleri med pile (pc) og swipe (telefon).

**Salgsside 75135 Obi-Wan's Jedi Interceptor** (`src/components/views/LegoSet.astro`, `/lego/75135/`):
- Pris **€60** (sat af Thomas). Stand 9/10, 215 dele, 2016, minifigurer Obi-Wan Kenobi + R4-P17.
- Galleri med 9 fotos fra Drive (261118-75135.01–.09), æskens forside først. Klik på små billeder skifter.
- Salgstekst EN+DE, "What's included", specifikationer, SKU 261118-75135.
- Købsknap er grå: "Buying here – coming soon".
- Kilder: cts-app → Lager/Indkøb (stand, note om æske), "261118 Sortering" (alle dele fundet).

**Salgsside 3845 Wild Wool / Shave a Sheep** (`/lego/3845/`, lagt ud 20-11): pris **€15** (Thomas), stand 9/10, 118 dele, 2010, ingen minifigurer ("–").
Galleri 4 fotos (Thomas' forside-foto + Drive 261118-3845.01–.03). Tekst EN+DE (brætspil 2–4 spillere, 5+, 10–15 min. fra æsken). Købsknap grå.
Ikke set live (Claudes miljø kan ikke åbne github.io) – Thomas tjekker.

**Salgsside 70783 Protector of Fire** (`/lego/70783/`, lagt ud 22-11): pris **€30** (Thomas), stand 7/10 (kun pga. kassen: revnet, hul, repareret), 63 dele, 2015, ingen minifigurer.
Poser nye og uåbnede, vejledning som ny, Skull Spider med. Galleri 3 fotos fra Drive (261118-70783.01–.03, kassens forside først). Tekst EN+DE. Købsknap grå.
"Checked piece by piece" står fast på alle salgssider – Thomas har sagt, det er fint (også for 70783).

**Andet:** Retro-, Services- og Privatlivssiderne har endnu den simple "coming soon"-opbygning i ny stil.
Kontakt: "CTS mail – coming soon".

## NÆSTE (forslag – kræver Thomas' ja)
1. Fotos af kasserne til de øvrige 38 nye sæt (Thomas tager dem i appen) → galleri, fast måde i cts-app → web.md. Priser først når sættene er udgået (mål ≥ vejl. +30 %).
2. Flere tema-fotos (Thomas' egne fotos af kasser) – prøver først. Købsknapper (eBay-links eller webshop).
3. Antal på lager og nye sæt: rutine fra 29-11 – `scripts/tjek-nyt.mjs` ved hver samtale (se cts-app → docs/noter/web.md → "Rutine").
4. Retro Design-siden, CTS-mail, Copenhagen Services, eget domæne, webshop.
