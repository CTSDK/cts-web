// Tjek: hjemmesidens nye sæt (src/data/nyt.ts) mod arket cts-app → "Nyt LEGO lager".
// Brug: node scripts/tjek-nyt.mjs <fil>
//   <fil> = én linje pr. lagernummer fra arket: "Lagernr. På-lager Fotos", fx "N-40916 1 2"
//   (kolonne A, I og R i "Nyt LEGO lager", fra række 3). Fotos (R) kan udelades. Linjer der ikke starter med "N-" ignoreres.
//   Fra 04-12-2026 tjekkes også fotos: sæt med fotos i appen (R > 0), men ingen på web (public/img/lego/<sætnr>/NN.jpg).
// Skriver hvad der mangler på web, hvad der er på web men ikke i arket, og hvor antal på lager er forskelligt.
// Ændrer intet – rettelser laves bagefter i nyt.ts (og evt. temaer i lego.ts) efter fast fremgangsmåde i docs/noter/web.md.
import { readFileSync, existsSync, readdirSync } from 'node:fs';

const fil = process.argv[2];
if (!fil) { console.error('Brug: node scripts/tjek-nyt.mjs <fil med "N-xxxx antal" pr. linje>'); process.exit(2); }

const ts = readFileSync(new URL('../src/data/nyt.ts', import.meta.url), 'utf8');
const start = ts.indexOf('= [') + 2;
const web = new Map(JSON.parse(ts.slice(start).trim().replace(/;$/, '')).map((s) => [s.sku, s]));

const ark = new Map(), fotos = new Map();
for (const linje of readFileSync(fil, 'utf8').split('\n')) {
  const [sku, antal, foto] = linje.trim().split(/\s+/);
  if (!sku?.startsWith('N-')) continue;
  const n = Number(String(antal ?? '').replace(/\./g, '').replace(',', '.'));
  if (!Number.isFinite(n)) { console.error(`Kan ikke læse antal: "${linje}"`); process.exit(2); }
  ark.set(sku, n);
  if (foto !== undefined && Number.isFinite(Number(foto))) fotos.set(sku, Number(foto));
}

const mangler = [...ark].filter(([sku, n]) => !web.has(sku) && n > 0).map(([sku, n]) => `${sku} (${n} på lager)`);
const ekstra = [...web.keys()].filter((sku) => !ark.has(sku));
const lager = [...ark].filter(([sku, n]) => web.has(sku) && web.get(sku).stock !== n)
  .map(([sku, n]) => `${sku}: web ${web.get(sku).stock} → ark ${n}${n === 0 ? ' (UDSOLGT)' : ''}`);

const webFotos = (no) => {
  const d = new URL(`../public/img/lego/${no}/`, import.meta.url);
  return existsSync(d) ? readdirSync(d).filter((f) => /^\d\d\.jpg$/.test(f)).length : 0;
};
const udenFotos = [...fotos].filter(([sku, n]) => n > 0 && web.has(sku) && webFotos(web.get(sku).no) === 0)
  .map(([sku, n]) => `${sku} (${n} fotos i appen)`);
const flereFotos = [...fotos].filter(([sku, n]) => web.has(sku) && webFotos(web.get(sku).no) > 0 && n > webFotos(web.get(sku).no))
  .map(([sku, n]) => `${sku}: app ${n} → web ${webFotos(web.get(sku).no)}`);

console.log(`Ark: ${ark.size} lagernumre · Web: ${web.size} sæt`);
console.log(`Mangler på web: ${mangler.length ? '\n  ' + mangler.join('\n  ') : 'ingen'}`);
console.log(`På web, men ikke i arket: ${ekstra.length ? '\n  ' + ekstra.join('\n  ') : 'ingen'}`);
console.log(`Antal på lager forskelligt: ${lager.length ? '\n  ' + lager.join('\n  ') : 'ingen'}`);
if (fotos.size) {
  console.log(`Fotos i appen, men ikke på web: ${udenFotos.length ? '\n  ' + udenFotos.join('\n  ') : 'ingen'}`);
  console.log(`Flere fotos i appen end på web (kan være med vilje – uskarpe fotos springes over): ${flereFotos.length ? '\n  ' + flereFotos.join('\n  ') : 'ingen'}`);
}
if (mangler.length || ekstra.length || lager.length || udenFotos.length) process.exitCode = 1;
