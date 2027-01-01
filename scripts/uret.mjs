// Siteyi üretir: public/ + site/ + blogContent*.ts → dist/ (düz HTML, çatı yok).
import { build } from 'esbuild';
import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { SITE } from '../site/kabuk.mjs';
import { blogListe, blogYazi, yasal, bulunamadi } from '../site/sayfalar/diger.mjs';

const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(KOK, 'dist');
const yaz = async (ad, icerik) => { const y = path.join(DIST, ad); await mkdir(path.dirname(y), { recursive: true }); await writeFile(y, icerik); };

async function yazilar() {
  const dosyalar = (await readdir(KOK)).filter((f) => /^blogContent\d+\.ts$/.test(f));
  if (!dosyalar.length) throw new Error('blogContent*.ts bulunamadı');
  const gecici = path.join(KOK, '.yazilar.mjs');
  await build({ stdin: { contents: dosyalar.map((f, i) => `import * as P${i} from './${f.slice(0, -3)}';`).join('\n') + `\nexport const HEPSI=[${dosyalar.map((_, i) => `P${i}`).join(',')}].flatMap(m=>Object.values(m).find(Array.isArray)??[]);`, resolveDir: KOK, loader: 'ts' }, bundle: true, format: 'esm', outfile: gecici, logLevel: 'silent' });
  try {
    const { HEPSI } = await import(pathToFileURL(gecici).href);
    const tekrar = HEPSI.map((p) => p.slug).filter((s, i, a) => a.indexOf(s) !== i);
    if (tekrar.length) throw new Error(`Aynı adres iki yazıda: ${tekrar.join(', ')}`);
    return HEPSI.sort((a, b) => (a.date < b.date ? 1 : -1));
  } finally { await rm(gecici, { force: true }); }
}

await rm(DIST, { recursive: true, force: true });
await cp(path.join(KOK, 'public'), DIST, { recursive: true });

const SAYFALAR = { anasayfa: 'index.html', mcp: 'mcp.html', kurumsal: 'kurumsal.html', studyo: 'gorsel-studyo/index.html', danismanlik: 'danismanlik/index.html', ortaklik: 'ortaklik/index.html' };
for (const [ad, hedef] of Object.entries(SAYFALAR)) await yaz(hedef, (await import(`../site/sayfalar/${ad}.mjs`)).default);

// Yasal metinler: sözleri site/yasal/ altında aynen durur, yalnız çerçevesi buradan gelir.
const yasalDir = path.join(KOK, 'site', 'yasal');
const yasallar = await readdir(yasalDir);
for (const f of yasallar) await yaz(f, yasal(f, await readFile(path.join(yasalDir, f), 'utf8')));

const posts = await yazilar();
for (const p of posts) await yaz(`blog/${p.slug}/index.html`, blogYazi(p, posts));
await yaz('blog/index.html', blogListe(posts));
await yaz('404.html', bulunamadi);

const bugun = '2026-12-31'; // sayfaların son elden geçtiği gün
const url = [['/', '1.0'], ['/blog', '0.9'], ['/mcp', '0.8'], ['/gorsel-studyo', '0.8'], ['/kurumsal', '0.8'], ['/danismanlik', '0.6'], ['/ortaklik', '0.5']].map(([y, o]) => [y, bugun, o]).concat(posts.map((p) => [`/blog/${p.slug}`, p.date, '0.7']));
await yaz('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${url.map(([y, d, o]) => `  <url><loc>${SITE}${y}</loc><lastmod>${d}</lastmod><priority>${o}</priority></url>`).join('\n')}\n</urlset>\n`);
console.log(`✓ ${Object.keys(SAYFALAR).length} sayfa, ${yasallar.length} yasal metin, ${posts.length} yazı`);
