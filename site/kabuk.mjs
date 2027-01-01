import { KAYIT, PANEL, WHATSAPP } from './veri.mjs';

export const SITE = 'https://sellerpilot.cloud';
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const sayi = (n, k = 0) => Number(n).toLocaleString('tr-TR', { minimumFractionDigits: k, maximumFractionDigits: k });
export const tl = (n) => `${sayi(n, Number.isInteger(n) ? 0 : 2)}&nbsp;₺`;
/** Kayıt bağlantısı: hangi düğmeden gelindiği panelde ?k / ?v etiketiyle görünür. */
export const kayit = (yer) => `${KAYIT}?k=site&amp;v=${yer}`;

const LOGO = `<svg class="logo-im" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF6B35"/><stop offset="1" stop-color="#FFBE5C"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="url(#lg)"/><g transform="translate(12 12) scale(1.6667)"><path fill="#fff" d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></g></svg>`;

const PIXEL = `<script>
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','2410373979397389');fbq('track','PageView');
</script>
<noscript><img height="1" width="1" style="display:none" alt="" src="https://www.facebook.com/tr?id=2410373979397389&amp;ev=PageView&amp;noscript=1"></noscript>`;

const MENU = [['/#arastirma', 'Ürün araştırması'], ['/#kar', 'Kârlılık'], ['/#sorular', 'Müşteri soruları'], ['/#fiyat', 'Fiyatlar'], ['/blog', 'Blog']];
const MENU_YENI = [['/#arastirma', 'Ürün araştırması'], ['/#kar', 'Kârlılık'], ['/#sorular', 'Müşteri soruları'], ['/#yapay-zeka', 'MCP'], ['/#fiyat', 'Fiyatlar'], ['/kurumsal', 'Kurumsal'], ['/blog', 'Blog']];

const ALT = [
  ['Ürün', [['/#arastirma', 'Ürün araştırması'], ['/#kar', 'Kârlılık'], ['/#sorular', 'Müşteri soruları'], ['/mcp', 'Yapay zekâ bağlantısı'], ['/gorsel-studyo', 'Görsel Stüdyo'], ['/#fiyat', 'Fiyatlar']]],
  ['Şirket', [['/kurumsal', 'Büyük mağazalar'], ['/danismanlik', 'Danışmanlık'], ['/ortaklik', 'İş ortaklığı'], ['/blog', 'Blog'], [WHATSAPP, 'WhatsApp'], ['mailto:info@sellerpilot.cloud', 'E-posta']]],
  ['Yasal', [['/mesafeli-satis-sozlesmesi.html', 'Mesafeli satış'], ['/on-bilgilendirme-formu.html', 'Ön bilgilendirme'], ['/iptal-iade-kosullari.html', 'İptal ve iade'], ['/teslimat-ve-ifa.html', 'Teslimat ve ifa'], ['/kullanim-sartlari.html', 'Kullanım şartları'], ['/gizlilik-politikasi.html', 'Gizlilik'], ['/cerez-politikasi.html', 'Çerezler']]],
];

const BETIK = `<script>
(function(){
  var m=document.getElementById('menu-ac'),n=document.getElementById('menu');
  function kapat(){n.removeAttribute('data-acik');m.setAttribute('aria-expanded','false')}
  m.addEventListener('click',function(){var a=n.hasAttribute('data-acik');if(a)kapat();else{n.setAttribute('data-acik','');m.setAttribute('aria-expanded','true')}});
  n.addEventListener('click',function(e){if(e.target.closest('a'))kapat()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')kapat()});
  // Reklamdan gelen kaynak etiketi (?k=ig&v=...) kayıt bağlantısına taşınır.
  var q=new URLSearchParams(location.search),k=q.get('k');
  document.addEventListener('click',function(e){if(window.fbq&&e.target.closest&&e.target.closest('a[href*="wa.me"]'))fbq('track','Contact')});
  document.querySelectorAll('a[href*="/kayit?"]').forEach(function(a){
    var u=new URL(a.href),yer=u.searchParams.get('v');
    if(k){u.searchParams.set('k',k);if(q.get('v'))u.searchParams.set('v',q.get('v'));a.href=u.toString()}
    a.addEventListener('click',function(){if(window.fbq)fbq('trackCustom','KayitTikla',{yer:yer})});
  });
})();
</script>`;

export function sayfa({ yol, baslik, aciklama, govde, ekHead = '', betik = '', index = true, tur = 'website', mobilCta = true, yeni = false }) {
  const url = SITE + yol;
  return `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(baslik)}</title>
<meta name="description" content="${esc(aciklama)}">
${index ? `<link rel="canonical" href="${url}">` : '<meta name="robots" content="noindex">'}
<meta name="google-site-verification" content="-kSrKtRlA3LnfrTFRnRAZFAWOPSh0EmoW4xKSmxkj3U">
<meta name="theme-color" content="${yeni ? '#0A0807' : '#FF6B35'}">
<meta property="og:type" content="${tur}"><meta property="og:site_name" content="SellerPilot"><meta property="og:locale" content="tr_TR">
<meta property="og:title" content="${esc(baslik)}"><meta property="og:description" content="${esc(aciklama)}"><meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/paylasim.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
${yeni ? '<link rel="preload" href="/ana/inter.woff2" as="font" type="font/woff2" crossorigin>\n<link rel="stylesheet" href="/ana.css">' : `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;500;600;700;800&display=swap">
<link rel="stylesheet" href="/site.css">`}
${ekHead}${PIXEL}
</head>
<body${mobilCta ? ' class="mcta"' : ''}>
<a class="atla" href="#icerik">İçeriğe geç</a>
<header class="ust"><div class="en">
  <a class="logo" href="/" aria-label="SellerPilot ana sayfa">${LOGO}SellerPilot</a>
  <button id="menu-ac" type="button" aria-expanded="false" aria-controls="menu">Menü</button>
  <nav id="menu" aria-label="Ana menü">${(yeni ? MENU_YENI : MENU).map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}<a class="giris" href="${PANEL}">Giriş yap</a></nav>
  <a class="dugme kucuk" href="${kayit('ust')}">Ücretsiz hesap aç</a>
</div></header>
<main id="icerik">
${govde}
</main>
<footer class="alt"><div class="en">
  <div class="alt-iz">${ALT.map(([b, l]) => `<div><h2>${b}</h2><ul>${l.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul></div>`).join('')}</div>
  <p class="kunye"><b>PURELYPRO BADGER KOZMETİK VE DANIŞMANLIK HİZMETLERİ TİCARET LİMİTED ŞİRKETİ</b><br>Bahçelievler Mah. Talatpaşa Cad. Saray Apt. No: 43 İç Kapı No: 34, Bahçelievler / İstanbul<br>Vergi Kimlik No: 7331258700 · MERSİS: 0733125870000001 · info@sellerpilot.cloud<br>SellerPilot bağımsız bir yazılımdır, Trendyol’a ait değildir.</p>
</div></footer>
${mobilCta ? `<div class="alt-cta"><a class="dugme" href="${kayit('telefon-alt')}">Ücretsiz hesap aç</a></div>` : ''}
${BETIK}${betik}
</body>
</html>
`;
}

export const kapanis = (yer) => `<section class="bant tur"><div class="en kapanis">
  <h2>Satacağınız ürünü rakama bakarak seçin.</h2>
  <div><a class="dugme" href="${kayit(yer)}">Ücretsiz hesap aç</a><a class="yazi-bag" href="${WHATSAPP}">Önce soru sorayım</a><p>Kart gerekmez. Google ya da e-posta ile açılır.</p></div>
</div></section>`;
