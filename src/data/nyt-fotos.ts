// Fotos af de nye, forseglede sæt (Thomas' egne fotos fra appen → Drive CTS/Lager/Nyt LEGO/<lagernr>/).
// Gjort mindre (1600 px, miniature 240 px) og EXIF/GPS fjernet. 01 = kassens forside, 02 = bagside.
// Tilføjet 30-11-2026: Speed Champions (6 sæt). 01-12-2026: 16 sæt mere (21348 med 3 fotos; foto 04 meget uskarpt – ikke brugt).
const forBag = (w1: number, h1: number, w2: number, h2: number) => [
  { n: '01', w: w1, h: h1, alt: { en: 'The box, front', de: 'Der Karton, Vorderseite' } },
  { n: '02', w: w2, h: h2, alt: { en: 'The box, back', de: 'Der Karton, Rückseite' } },
];
const skraa = (n: string, w: number, h: number, side: 'front' | 'back') => ({ n, w, h, alt: side === 'front'
  ? { en: 'The box, front (angled)', de: 'Der Karton, Vorderseite (schräg)' }
  : { en: 'The box, back (angled)', de: 'Der Karton, Rückseite (schräg)' } });
const raa: Record<string, { n: string; w: number; h: number; alt: { en: string; de: string } }[]> = {
  '76924': forBag(1600, 895, 1600, 901),
  '77253': forBag(1600, 948, 1600, 880),
  '77255': forBag(1600, 897, 1600, 918),
  '77256': forBag(1600, 856, 1600, 901),
  '77257': forBag(1600, 901, 1600, 923),
  '77259': forBag(1600, 931, 1600, 925),
  '76451': forBag(1600, 1086, 1600, 1085),
  '76424': forBag(1600, 908, 1600, 856),
  '30724': forBag(1408, 1600, 1475, 1600),
  '76934': forBag(1600, 895, 1600, 862),
  '76920': forBag(1600, 925, 1600, 903),
  '76935': forBag(1600, 893, 1600, 869),
  '76917': forBag(1600, 854, 1600, 881),
  '6671142': forBag(1600, 1511, 1522, 1600),
  '6671145': forBag(1600, 1443, 1600, 1583),
  '40918': forBag(1600, 1480, 1600, 1520),
  '40914': forBag(1230, 1600, 1172, 1600),
  '76467': forBag(1130, 1600, 1154, 1600),
  '40789': forBag(1600, 907, 1600, 912),
  '40912': forBag(1600, 1449, 1600, 1457),
  '40916': forBag(1600, 1497, 1600, 1512),
  '21348': [...forBag(1155, 1600, 1120, 1600), { n: '03', w: 939, h: 1600, alt: { en: 'The box, side', de: 'Der Karton, Seite' } }],
  // 02-12-2026: 6 sæt (forside lige på først, så bagside, så skrå fotos)
  '77117': forBag(1600, 1129, 1600, 1175),
  '10351': [...forBag(1600, 1146, 1600, 1120), skraa('03', 1600, 1014, 'front'), skraa('04', 1600, 1003, 'back')],
  '75373': [...forBag(1600, 1466, 1600, 1315), skraa('03', 1600, 1298, 'front')],
  '10367': [...forBag(1600, 1097, 1600, 1112), skraa('03', 1600, 1027, 'front'), skraa('04', 1600, 993, 'back')],
  '75412': [...forBag(1600, 1453, 1600, 1460), skraa('03', 1600, 1260, 'front'), skraa('04', 1600, 1288, 'back')],
  '75400': [...forBag(1600, 1439, 1600, 1418), skraa('03', 1600, 1267, 'front'), skraa('04', 1600, 1222, 'back')],
  // 04-12-2026: point-gaverne Barracuda Seas og Fish Tank (nr. fra kassen).
  '6550800': [...forBag(1589, 1600, 1600, 1401), skraa('03', 1558, 1600, 'front'), skraa('04', 1600, 1408, 'back')],
  '6605178': [...forBag(1600, 1561, 1600, 1345), skraa('03', 1546, 1600, 'front')],
  // 04-12-2026: 15 sæt med fotos fra appen (60445.02 og 76450.04 uskarpe – ikke brugt).
  '60404': [...forBag(1600, 1178, 1600, 1213), skraa('03', 1600, 1060, 'front'), skraa('04', 1600, 1057, 'back')],
  '60407': [...forBag(1600, 1411, 1600, 1427), skraa('03', 1600, 1206, 'front'), skraa('04', 1600, 1144, 'back')],
  '60447': [...forBag(1600, 1547, 1600, 1572), skraa('03', 1600, 1371, 'front'), skraa('04', 1600, 1281, 'back')],
  '60466': [...forBag(1600, 1168, 1600, 1121), skraa('03', 1600, 976, 'front'), skraa('04', 1600, 914, 'back')],
  '60493': [...forBag(1600, 1571, 1600, 1424), skraa('03', 1600, 1281, 'front'), skraa('04', 1600, 1252, 'back')],
  '40902': [...forBag(1600, 1145, 1600, 1239), skraa('03', 1600, 990, 'front'), skraa('04', 1600, 941, 'back')],
  '40911': [...forBag(1600, 1199, 1600, 1172), skraa('03', 1600, 1072, 'front'), skraa('04', 1600, 1033, 'back')],
  '40786': [...forBag(1600, 896, 1600, 920), skraa('03', 1600, 863, 'front'), skraa('04', 1600, 883, 'back')],
  '6607198': [...forBag(1600, 1596, 1592, 1600), skraa('03', 1600, 1301, 'front'), skraa('04', 1600, 1429, 'back')],
  '40795': [...forBag(1384, 1600, 1447, 1600), skraa('03', 1549, 1600, 'front'), skraa('04', 1600, 1556, 'back')],
  '60445': [...forBag(1600, 913, 1600, 874), skraa('03', 1600, 805, 'back')],
  '76450': [...forBag(1600, 1014, 1600, 1048), skraa('03', 1600, 874, 'front')],
  '40910': [...forBag(1600, 1234, 1600, 1262), skraa('03', 1600, 1088, 'front'), skraa('04', 1600, 1156, 'back')],
  '30718': [...forBag(1452, 1600, 1424, 1600)],
  '30719': [...forBag(1415, 1600, 1437, 1600)],
  // 08-12-2026: 5 sæt fra appen (71854.03 uskarp – ikke brugt; 60120.03–.05 er forsiden drejet/oppefra – ikke brugt).
  '71814': [...forBag(1600, 1436, 1600, 1375), skraa('03', 1600, 998, 'front'), skraa('04', 1600, 1090, 'back')],
  '71854': [...forBag(1194, 1600, 1206, 1600), skraa('03', 1521, 1600, 'front')],
  '71856': [...forBag(1600, 1389, 1600, 1361), skraa('03', 1600, 1131, 'front'), skraa('04', 1600, 1065, 'back')],
  '60120': [...forBag(1600, 1486, 1600, 1440), skraa('03', 1600, 1178, 'front')],
  '71013': [ // lukket pose, ikke kasse
    { n: '01', w: 1226, h: 1600, alt: { en: 'The sealed bag, front', de: 'Der versiegelte Beutel, Vorderseite' } },
    { n: '02', w: 1286, h: 1600, alt: { en: 'The sealed bag, back', de: 'Der versiegelte Beutel, Rückseite' } },
  ],
  // 08-12-2026: 7 sæt mere fra appen. Uskarpe – ikke brugt: 43217.02, 77076.04, 77077.04, 42204.01 (forsiden lige på; derfor er 42204's første foto forsiden skråt).
  '76304': [...forBag(1600, 1137, 1600, 1090), skraa('03', 1600, 961, 'front'), skraa('04', 1600, 953, 'back')],
  '43217': [...forBag(1159, 1600, 1107, 1600), skraa('03', 1507, 1600, 'back')],
  '43249': [...forBag(1469, 1600, 1476, 1600), skraa('03', 1600, 1380, 'front'), skraa('04', 1600, 1356, 'back')],
  '77076': [...forBag(1503, 1600, 1478, 1600), skraa('03', 1600, 1434, 'front')],
  '77077': [...forBag(1600, 1039, 1600, 1000), skraa('03', 1600, 915, 'front')],
  '21273': [...forBag(1600, 1154, 1600, 1140), skraa('03', 1600, 1001, 'front'), skraa('04', 1600, 912, 'back')],
  '42204': [skraa('01', 1600, 873, 'front'), { n: '02', w: 1600, h: 1102, alt: { en: 'The box, back', de: 'Der Karton, Rückseite' } }, skraa('03', 1600, 952, 'back')],
  // 15-12-2026: 7 sæt fra appen (75399.02 – forsiden skråt – uskarp, ikke brugt).
  '10326': [...forBag(1600, 1421, 1600, 1447), skraa('03', 1600, 1209, 'front'), skraa('04', 1600, 1172, 'back')],
  '11387': [...forBag(1600, 1208, 1600, 1149), skraa('03', 1600, 1013, 'front'), skraa('04', 1600, 999, 'back')],
  '75328': [...forBag(910, 1600, 904, 1600), skraa('03', 1600, 812, 'front'), skraa('04', 1600, 799, 'back')],
  '75372': [...forBag(1600, 1546, 1600, 1516), skraa('03', 1600, 1226, 'front'), skraa('04', 1600, 1274, 'back')],
  '75399': [...forBag(1600, 886, 1600, 884), skraa('03', 1600, 860, 'back')],
  '75410': [...forBag(1600, 1191, 1600, 1184), skraa('03', 1600, 970, 'front'), skraa('04', 1600, 981, 'back')],
  '75414': [...forBag(1600, 1185, 1600, 1186), skraa('03', 1600, 945, 'front'), skraa('04', 1600, 1022, 'back')],
};
export const nytFotos = (no: string) =>
  raa[no]?.map((p) => ({ file: `img/lego/${no}/${p.n}.jpg`, thumb: `img/lego/${no}/t-${p.n}.jpg`, w: p.w, h: p.h, alt: p.alt }));
