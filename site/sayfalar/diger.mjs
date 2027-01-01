// Blog, yasal metinler ve 404: aynı çerçeve, farklı içerik.
import { sayfa, esc, kayit, kapanis, SITE } from '../kabuk.mjs';

const tarih = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
const kalin = (s) => esc(s).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

/** Yazılardaki işaretler: ##, ###, «- » liste, **kalın**; gerisi paragraf. */
export const metin = (md) => md.split(/\n\n+/).map((b) => b.trim()).filter(Boolean).map((t) => {
  if (t.startsWith('### ')) return `<h3>${kalin(t.slice(4))}</h3>`;
  if (t.startsWith('## ')) return `<h2>${kalin(t.slice(3))}</h2>`;
  const s = t.split('\n');
  if (s.every((l) => l.trim().startsWith('- '))) return `<ul>${s.map((l) => `<li>${kalin(l.trim().slice(2))}</li>`).join('')}</ul>`;
  return `<p>${kalin(t.replace(/\n/g, ' '))}</p>`;
}).join('\n');

export function blogListe(posts) {
  const gruplar = new Map();
  for (const p of posts) gruplar.set(p.category, [...(gruplar.get(p.category) ?? []), p]);
  return sayfa({
    yol: '/blog', baslik: 'Trendyol satıcıları için rehberler | SellerPilot Blog',
    aciklama: 'Ürün seçimi, kârlılık, müşteri soruları, iade ve mağaza puanı üzerine Trendyol satıcıları için yazılar.',
    govde: `<section class="ic-bas"><div class="en"><h1>Trendyol satıcıları için rehberler</h1><p>Kendi mağazalarımızı işletirken öğrendiklerimiz: ürün, kâr, müşteri soruları ve iade.</p></div></section>
<section class="metin-liste"><div class="en">${[...gruplar].map(([ad, l]) => `<h2 class="bolum-bas">${esc(ad)}</h2><ul class="yazilar">${l.map((p) => `<li><a href="/blog/${p.slug}"><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p><span>${p.minutes} dakika</span></a></li>`).join('')}</ul>`).join('')}</div></section>
<div style="height:80px"></div>${kapanis('blog')}`,
  });
}

export function blogYazi(p, posts) {
  const url = `${SITE}/blog/${p.slug}`;
  const digerleri = [...posts.filter((x) => x.slug !== p.slug && x.category === p.category), ...posts.filter((x) => x.category !== p.category)].slice(0, 3);
  const ld = { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.description, datePublished: p.date, dateModified: p.date, inLanguage: 'tr-TR', mainEntityOfPage: url, articleSection: p.category, author: { '@type': 'Organization', name: 'SellerPilot', url: SITE }, publisher: { '@type': 'Organization', name: 'SellerPilot', url: SITE, logo: { '@type': 'ImageObject', url: `${SITE}/favicon.svg` } } };
  return sayfa({
    yol: `/blog/${p.slug}`, baslik: `${p.title} | SellerPilot Blog`, aciklama: p.description, tur: 'article',
    ekHead: `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>\n`,
    govde: `<article class="metin"><div class="dar"><p class="upd"><a href="/blog">Tüm yazılar</a></p><h1>${esc(p.title)}</h1><p class="upd">${tarih(p.date)}, ${p.minutes} dakikalık okuma</p>
${metin(p.content)}
<p style="margin-top:44px"><a class="dugme" href="${kayit('blog-' + p.slug)}">Ücretsiz hesap aç</a></p>
<h2>Sıradaki yazılar</h2><ul>${digerleri.map((x) => `<li><a href="/blog/${x.slug}">${esc(x.title)}</a></li>`).join('')}</ul></div></article>`,
  });
}

/** Yasal sayfanın sözüne dokunmaz: eski dosyanın gövdesini alır, yeni çerçeveye koyar. */
export function yasal(dosya, html) {
  const al = (re, ne) => { const m = html.match(re); if (!m) throw new Error(`${dosya}: ${ne} bulunamadı`); return m[1]; };
  const baslik = al(/<title>([\s\S]*?)<\/title>/, 'başlık').trim();
  const ozet = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? baslik;
  const govde = /<div class="wrap">/.test(html)
    ? al(/<div class="wrap">([\s\S]*?)<footer class="leg">/, 'gövde').replace(/<\/div>\s*$/, '')
    : al(/<main>([\s\S]*?)(?:<footer|<\/main>)/, 'gövde');
  const coz = (s) => s.replace(/&amp;/g, '&').replace(/&#39;/g, '’');
  return sayfa({
    yol: `/${dosya}`, baslik: coz(baslik), aciklama: coz(ozet), index: !/name="robots" content="[^"]*noindex/.test(html), mobilCta: false,
    govde: `<div class="metin"><div class="dar">${govde}</div></div>`,
  });
}

export const bulunamadi = sayfa({
  yol: '/404', baslik: 'Sayfa bulunamadı | SellerPilot', aciklama: 'Aradığınız sayfa taşınmış ya da kaldırılmış olabilir.', index: false,
  govde: '<section class="bant"><div class="en"><h1>Bu sayfa yok.</h1><p style="margin:20px 0 28px">Bağlantı eski olabilir. Ana sayfadan devam edebilirsiniz.</p><a class="dugme" href="/">Ana sayfaya dön</a></div></section>',
});
