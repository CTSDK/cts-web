// Fotos af de nye, forseglede sæt (Thomas' egne fotos fra appen → Drive CTS/Lager/Nyt LEGO/<lagernr>/).
// Gjort mindre (1600 px, miniature 240 px) og EXIF/GPS fjernet. 01 = kassens forside, 02 = bagside.
// Tilføjet 30-11-2026: Speed Champions (6 sæt).
const forBag = (w1: number, h1: number, w2: number, h2: number) => [
  { n: '01', w: w1, h: h1, alt: { en: 'The box, front', de: 'Der Karton, Vorderseite' } },
  { n: '02', w: w2, h: h2, alt: { en: 'The box, back', de: 'Der Karton, Rückseite' } },
];
const raa: Record<string, ReturnType<typeof forBag>> = {
  '76924': forBag(1600, 895, 1600, 901),
  '77253': forBag(1600, 948, 1600, 880),
  '77255': forBag(1600, 897, 1600, 918),
  '77256': forBag(1600, 856, 1600, 901),
  '77257': forBag(1600, 901, 1600, 923),
  '77259': forBag(1600, 931, 1600, 925),
};
export const nytFotos = (no: string) =>
  raa[no]?.map((p) => ({ file: `img/lego/${no}/${p.n}.jpg`, thumb: `img/lego/${no}/t-${p.n}.jpg`, w: p.w, h: p.h, alt: p.alt }));
