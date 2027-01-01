// dist/ denetimi: kırık iç bağlantı, eksik çapa, eksik görsel, yasak söz, kaybolmuş eski adres.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
const D = 'dist', hata = [];
const gez = (d) => readdirSync(d).flatMap((f) => { const y = path.join(d, f); return statSync(y).isDirectory() ? gez(y) : [y]; });
const html = gez(D).filter((f) => f.endsWith('.html') && !f.includes('google0f'));
const coz = (u) => { const p = u === '/' ? '/index.html' : u; return [p, `${p}.html`, `${p}/index.html`].map((x) => path.join(D, x)).find((x) => existsSync(x) && statSync(x).isFile()); };
const oku = new Map(html.map((f) => [f, readFileSync(f, 'utf8')]));
for (const [f, h] of oku) {
  const kimlik = [...h.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  kimlik.filter((x, i) => kimlik.indexOf(x) !== i).forEach((x) => hata.push(`${f}: çift id ${x}`));
  if ((h.match(/<h1[\s>]/g) ?? []).length !== 1) hata.push(`${f}: h1 sayısı 1 değil`);
  for (const [, u] of h.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:)/.test(u)) continue;
    const [yol, capa] = u.split('#');
    const hedef = yol ? coz(yol.startsWith('/') ? yol : `/${yol}`) : f;
    if (!hedef) { hata.push(`${f}: kırık ${u}`); continue; }
    if (capa && !(oku.get(hedef) ?? '').includes(`id="${capa}"`)) hata.push(`${f}: çapa yok ${u}`);
  }
  // Yasal metin ve blog dışında satış sayfası kuralları
  if (!f.includes('/blog/') && !/\.html$/.test(f.replace(/index\.html$|mcp\.html$|kurumsal\.html$/, ''))) {
    const m = h.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ');
    for (const y of [/—/, /gün ücretsiz/i, /ücretsiz dene/i, /7\/24/]) if (y.test(m)) hata.push(`${f}: yasak söz ${y}`);
  }
}
for (const u of ['/mcp', '/kurumsal', '/blog', '/gorsel-studyo', '/danismanlik', '/ortaklik', '/veri-silme.html', '/gizlilik-eklenti.html', '/influencer-veri.html', '/google0f41fb65bd214bda.html', '/instagram/diana-sellerpilot.png', '/robots.txt', '/sitemap.xml', '/paylasim.png']) if (!coz(u)) hata.push(`eksik adres ${u}`);
for (const f of gez(D).filter((x) => x.endsWith('.css'))) for (const [, u] of readFileSync(f, 'utf8').matchAll(/url\(["']?(\/[^)"']+)/g)) if (!coz(u)) hata.push(`${f}: kırık ${u}`);
for (const [f, h] of oku) for (const [, u] of h.matchAll(/srcset="([^"\s]+)"/g)) if (!coz(u)) hata.push(`${f}: kırık ${u}`);
if (hata.length) { console.error(hata.join('\n')); process.exit(1); }
console.log(`✓ ${html.length} sayfa temiz`);
