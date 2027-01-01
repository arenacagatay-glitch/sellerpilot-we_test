import { PAZAR, KELIMELER, KAR_ORNEK, SORU, FIYAT, PANEL, WHATSAPP } from '../veri.mjs';
import { sayfa, sayi, tl, kayit, kapanis, esc, SITE } from '../kabuk.mjs';

const topla = KAR_ORNEK.kalemler.reduce((t, [, n]) => t + n, 0);
if (topla + KAR_ORNEK.net !== KAR_ORNEK.satis) throw new Error('KAR_ORNEK toplamı tutmuyor');

const tablo = (a, i) => {
  const dolu = Math.round((a.satan / a.ilan) * 100);
  return `<div role="tabpanel" id="p${i}" aria-labelledby="s${i}"${i ? ' hidden' : ''}>
    <p class="bulgu">İzlediğimiz ${sayi(a.ilan)} ilandan yalnız ${sayi(a.satan)} tanesi son 3 günde satış yaptı.</p>
    <div class="izgara" role="img" aria-label="Her 100 ilandan ${dolu} tanesi satıyor">${'<i class="s"></i>'.repeat(dolu)}${'<i></i>'.repeat(100 - dolu)}</div>
    <p class="aciklama">Her kutu ilanların yüzde 1’i. Turuncu olanlar satıyor.</p>
    <table><thead><tr><th scope="col">Satanlardan örnekler</th><th scope="col" class="f">Fiyat</th><th scope="col">Ayda satış</th><th scope="col">Aylık ciro</th></tr></thead><tbody>${a.urunler.map(([ad, f, n, c]) => `<tr><td>${esc(ad)}</td><td class="f">${tl(f)}</td><td>${sayi(n)}</td><td>${tl(c)}</td></tr>`).join('')}</tbody></table>
  </div>`;
};

const enOran = Math.max(...KELIMELER.map((k) => k.oran));
const kelimeler = KELIMELER.map((k, i) => `<div${i === 0 ? ' class="iyi"' : ''}><b>${k.ad}</b><div class="cubuk-k"><div class="cubuk" style="width:${(k.oran / enOran * 100).toFixed(1)}%"></div></div><span class="oran rakam">${sayi(k.oran, k.oran < 10 ? 1 : 0)}</span><small>Ayda ${k.arama} arama, ${sayi(k.ilan)} ilan</small></div>`).join('');

let kalan = KAR_ORNEK.satis;
const y = (n) => (n / KAR_ORNEK.satis * 100).toFixed(2);
const selale = `<div><span>Satış fiyatı</span><div class="yol"><i style="left:0;width:100%"></i></div><span class="tutar rakam">${tl(KAR_ORNEK.satis)}</span></div>`
  + KAR_ORNEK.kalemler.map(([ad, n]) => { kalan -= n; return `<div class="kesinti"><span>${ad}</span><div class="yol"><i style="left:${y(kalan)}%;width:${y(n)}%"></i></div><span class="tutar rakam">−${tl(n)}</span></div>`; }).join('')
  + `<div class="net"><span>Size kalan</span><div class="yol"><i style="left:0;width:${y(KAR_ORNEK.net)}%"></i></div><span class="tutar rakam">${tl(KAR_ORNEK.net)}</span></div>`;

const paket = (p) => {
  const yil = p.aylik * 12 * (1 - FIYAT.yillikIndirim);
  return `<div><h3>${p.ad}</h3><p class="cevap">Ayda ${sayi(p.cevap)} cevap</p><p class="kime">${p.kime}</p>
  <p class="tutar rakam"><span data-ay="${sayi(p.aylik)}" data-yil="${sayi(yil / 12, Number.isInteger(yil / 12) ? 0 : 2)}">${sayi(p.aylik)}</span> ₺ <small>/ ay + KDV</small></p>
  <p class="pesin" data-ay="Her ay ödersiniz" data-yil="Yıllık peşin ${sayi(yil)} ₺ + KDV">Her ay ödersiniz</p>
  <a class="dugme" data-ay="${kayit('paket-' + p.kod)}" data-yil="${WHATSAPP}?text=${encodeURIComponent(`Merhaba, SellerPilot ${p.ad} paketini yıllık almak istiyorum.`)}" data-ay-yazi="${p.ad} ile başlayın" data-yil-yazi="Yıllık için yazın" href="${kayit('paket-' + p.kod)}">${p.ad} ile başlayın</a></div>`;
};

const SSS = [
  ['Rakamlar nereden geliyor?', 'Satış adedi, Trendyol’un ürün için bildirdiği son 3 günlük satıştan ölçülür ve 30 güne yayılır. Aylık ciro, bu adedin güncel fiyatla çarpımıdır; iade ve kampanya indirimi düşülmez. Ölçülemeyen ürüne sıfır yazmayız, «ölçülemedi» yazarız.'],
  ['Ücretsiz hesapta ne var?', 'Bir kategori seçersiniz, o kategoride satan 3 ürünü aylık adedi ve cirosuyla görürsünüz. Bu bir kez yapılır. Araştırmanın tamamı, X-Ray ve kelime verisi paketle açılır.'],
  ['Henüz mağazam yok, işime yarar mı?', 'Evet. Ürün araştırması için mağaza bağlamanız gerekmez, paket yeterlidir. Kârlılık ve müşteri soruları mağazanızı bağlayınca açılır.'],
  ['Yanlış cevap verirse ne olur?', 'Emin olmadığı soruyu cevaplamaz, size bırakır. İsterseniz onaylı çalıştırırsınız: cevabı o hazırlar, siz onaylarsınız. Yalnız sipariş numarası gibi kesin bilgiler kendiliğinden gider.'],
  ['Cevap hakkım biterse?', 'Sürpriz fatura çıkmaz. Yapay zekâ cevaplamayı durdurur, sorular panelinizde sizi bekler. İsterseniz ek 100 cevap alır ya da üst pakete geçersiniz. Yalnız yapay zekânın yazdığı cevap sayılır, sizin yazdıklarınız sayılmaz.'],
  ['Kurulum ne kadar sürer?', 'Hesap telefondan bir dakikada açılır. Mağazanızı bağlamak bilgisayarda yaklaşık 5 dakika sürer; satıcı panelinizdeki entegrasyon bilgileri gerekir.'],
  ['İstediğim zaman bırakabilir miyim?', 'Evet. Aylık pakette taahhüt yoktur, iptal ettiğinizde sonraki ay ödeme alınmaz.'],
];

const govde = `
<section class="acilis"><div class="en">
  <div>
    <h1>Hangi ürün satıyor?<br>Stok almadan<br>önce bakın.</h1>
    <p class="giris-yazi">SellerPilot, Trendyol’daki ürünlerin ayda kaç adet sattığını ve ne kadar ciro yaptığını gösterir. Satmaya başlayınca gerçek kârınızı hesaplar, müşteri sorularınızı cevaplar.</p>
    <div class="eylem"><a class="dugme" href="${kayit('acilis')}">Ücretsiz hesap aç</a><a class="yazi-bag" href="#fiyat">Fiyatları gör</a></div>
    <p class="kart-yok">Kart gerekmez. Bir kategori seçin, satan 3 ürünü rakamlarıyla görün.</p>
  </div>
  <div class="defter">
    <div class="secim" role="tablist" aria-label="Örnek aramalar">${PAZAR.aramalar.map((a, i) => `<button type="button" role="tab" id="s${i}" aria-controls="p${i}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''}>${a.ad}</button>`).join('')}</div>
    ${PAZAR.aramalar.map(tablo).join('')}
    <p class="aciklama">SellerPilot ölçümü, ${PAZAR.tarih}. İzlediğimiz ilanlar Trendyol’un tamamı değildir. Ciro = fiyat × adet; iade ve kampanya düşülmedi. Marka adlarını gizledik.</p>
  </div>
</div></section>

<section class="bant" id="arastirma"><div class="en iki">
  <div class="yazi">
    <h2>Kalabalığa değil, boşluğa girin.</h2>
    <p>«Termos bardak» yazan satıcı 87 bin ilanla yarışıyor. «Yemek termosu»nda ise ilan başına 35 kat daha çok arama var. Aradaki farkı ürünü almadan önce görürsünüz.</p>
    <ul class="maddeler">
      <li><b>Ürün veritabanı</b><span>Kategori, fiyat, puan ve satış adedine göre süzün.</span></li>
      <li><b>Kelime ve fırsat bulucu</b><span>Çok aranan, az satılan kelimeleri bulun.</span></li>
      <li><b>X-Ray Chrome eklentisi</b><span>Trendyol’da gezerken satış adedi ürünün yanında yazar.</span></li>
      <li><b>Satıcı analizi</b><span>Rakibin hangi ürünü kaça, kaç adet sattığına bakın.</span></li>
    </ul>
  </div>
  <div>
    <h3>İlan başına düşen aylık arama</h3>
    <div class="kelime" style="margin-top:18px">${kelimeler}</div>
    <p class="aciklama" style="margin-top:14px">SellerPilot kelime verisi, ${PAZAR.tarih}. Arama sayısı aralık olarak ölçülür, oran aralığın ortasıyla hesaplanır.</p>
  </div>
</div></section>

<section class="bant acik" id="kar"><div class="en iki ters">
  <div>
    <h3 style="margin-bottom:18px">Örnek: 500 ₺’lik bir satış</h3>
    <div class="sel">${selale}</div>
    <p class="aciklama" style="margin-top:14px">Hesabı göstermek için hazırlanmış örnektir. Kendi rakamlarınız mağazanızın kayıtlarından gelir.</p>
  </div>
  <div class="yazi">
    <h2>500 ₺’ye sattınız. Size kaç lira kaldı?</h2>
    <p>Ürün maliyetinizi bir kez girin. Komisyon, kargo, iade, KDV ve stopaj düşülür; hangi ürünün kazandırdığı, hangisinin zarar yazdığı ürün ürün çıkar.</p>
    <ul class="maddeler">
      <li><b>Ürün ürün net kâr</b><span>Çok satan ama kazandırmayan ürünü ayırın.</span></li>
      <li><b>Hedef fiyat</b><span>«Yüzde 25 kalsın» deyin, kaça satmanız gerektiğini söylesin.</span></li>
      <li><b>Kampanyada kâr kontrolü</b><span>Chrome eklentisi, kampanyaya girmeden önce o fiyatta ne kaldığını yazar.</span></li>
    </ul>
  </div>
</div></section>

<section class="bant koyu" id="sorular"><div class="en iki">
  <div class="yazi">
    <h2>Gece gelen soru sabahı beklemesin.</h2>
    <p>Ürününüzü, beden tablonuzu, stoğunuzu ve mağaza kurallarınızı bilir. Sizin dilinizle cevaplar, emin değilse size bırakır.</p>
    <div class="olcu">
      <div><b class="rakam">${SORU.sureSn} sn</b><span>ortanca cevap süresi</span></div>
    </div>
    <p class="aciklama" style="margin-top:16px">SellerPilot kayıtları, 31 Aralık 2026’da biten 30 gün. Süre, soru bize ulaştıktan sonrasıdır.</p>
  </div>
  <div class="sohbet">
    <article><p class="m">170 boy 107 kg kaç beden olur</p><p class="c">Merhaba! Boy ve kilo ölçülerinize göre hazırladığımız beden tablomuza baktığımızda 60 beden tercih edebilirsiniz 😊</p><small>Mağazanın kendi beden tablosuna baktı.</small></article>
    <article><p class="m">başka siteden aldım ama uçuyor hemen, o kadar da para verdim; bu nasıl acaba, uçuyor mu yoksa kalıcı mı</p><p class="c">Merhaba! Vücut spreylerimiz hafif yapılı esanslardır ancak duş sonrası kullanıp gün içinde tazeleyerek kalıcılığını artırabilirsiniz 🌸</p><small>«Çok kalıcı» deyip iadeye yol açmadı.</small></article>
    <article><p class="m">Lütfen parfüme indirim yapın</p><p class="c">Fiyatlarımız dönemsel kampanyalarımıza göre belirleniyor, maalesef buradan indirim yapamıyoruz. Bu arada sepetinize ekleyeceğiniz yeni kremimizi 599 TL yerine lansmana özel 299 TL’ye alabilirsiniz 😊</p><small>İndirim yapmadı, mağazanın kampanyasını önerdi.</small></article>
    <p class="aciklama" style="padding:0;max-width:none">Üçü de Trendyol’da yayınlanmış gerçek cevaplardır. Ürün adını çıkardık.</p>
  </div>
</div></section>

<section class="bant" id="fark"><div class="en">
  <h2 style="max-width:17em">Trendyol’un kendi yapay zekâsı var. SellerPilot neden gerekli?</h2>
  <div class="fark">
    <div><h3>Trendyol’un araçları bunları yapıyor</h3><ul><li>Kolay ürün sorularına kendisi cevap veriyor</li><li>Satış ve sipariş raporu çıkarıyor</li><li>Fiyat ve stok değiştiriyor</li><li>Kampanyaya ürün ekliyor</li></ul></div>
    <div><h3>SellerPilot bunları ekliyor</h3><ul><li>Rakip ürünün satış adedi ve aylık cirosu</li><li>Hangi kelimede boşluk olduğu</li><li>Ürün maliyetiniz düşülmüş net kâr</li><li>Trendyol’un size bıraktığı soruların, mağazanızın kurallarıyla cevabı</li></ul></div>
  </div>
  <p class="aciklama" style="margin-top:18px">Trendyol satıcı paneli ve bilgi merkezine 30 Aralık 2026’da baktık. Trendyol yeni özellik ekledikçe liste değişebilir.</p>
</div></section>

<section class="bant" style="padding-top:0"><div class="en">
  <h2>Bugün başlayın</h2>
  <ol class="adimlar">
    <li><h3>Hesabınızı açın</h3><p>Google ya da e-posta yeter. Kart bilgisi istemeyiz.</p></li>
    <li><h3>3 ürüne bakın</h3><p>Menüden Ürün Araştırması’nı açın, bir kategori seçin. Satan 3 ürünü adedi ve cirosuyla görün.</p></li>
    <li><h3>Mağazanızı bağlayın</h3><p>Satıyorsanız mağazanızı bağlayın, kârınız ve sorularınız panele gelsin. Yaklaşık 5 dakika.</p></li>
  </ol>
</div></section>

<section class="bant acik" id="fiyat"><div class="en">
  <div class="fiyat-bas">
    <div><h2>Araçlar her pakette aynı.</h2><p>Paketi yalnız bir şey ayırır: yapay zekânın ayda kaç müşteri sorusunu cevaplayacağı.</p></div>
    <div class="donem" role="group" aria-label="Ödeme dönemi"><button type="button" data-d="ay" aria-pressed="true">Aylık</button><button type="button" data-d="yil" aria-pressed="false">Yıllık, %25 indirimli</button></div>
  </div>
  <div class="paketler">${FIYAT.paketler.map(paket).join('')}</div>
  <div class="iceren">
    <div><h3>Her pakette</h3><ul><li>Ürün araştırması ve X-Ray eklentisi</li><li>Kelime, fırsat ve satıcı analizi</li><li>Net kâr ve hedef fiyat</li><li>Kampanya eklentisi</li><li>Müşteri sorularına cevap</li><li>Claude ve ChatGPT bağlantısı</li></ul></div>
    <div><h3>İsterseniz ekleyin</h3><ul>${FIYAT.ekler.map((e) => `<li><span>${e.ad}<small>${e.acik}</small></span><span class="rakam">${tl(e.aylik)}${e.birim ? '' : ' / ay'}</span></li>`).join('')}<li><span>Ayda 2.000 cevaptan fazlası<small>Mağazanıza göre fiyat verelim.</small></span><span><a href="/kurumsal">Görüşelim</a></span></li></ul></div>
  </div>
  <p class="dipnot">Fiyatlara %20 KDV eklenir. Paketler 1 mağaza içindir. Mevcut müşterilerimiz eski fiyatında kalır.</p>
</div></section>

<section class="bant" id="sss"><div class="en iki">
  <div class="yazi"><h2>Sorulanlar</h2><p>Burada yoksa <a href="${WHATSAPP}">WhatsApp’tan yazın</a>.</p><p>SellerPilot’u, 10 yıldan uzun süredir e-ticaret yapan ve dört kategoride kendi markasını satan bir satıcı kurdu.</p></div>
  <div>${SSS.map(([s, c]) => `<details><summary>${s}</summary><p>${c}</p></details>`).join('')}</div>
</div></section>
${kapanis('kapanis')}`;

const betik = `<script>
(function(){
  // Eski bağlantılar: bu bölümler artık ayrı sayfa.
  var t={'#mcp':'/mcp','#ortaklik':'/ortaklik','#kanit':'#sorular'}[location.hash];if(t)location.replace(t);
  var s=[].slice.call(document.querySelectorAll('[role=tab]'));
  function sec(i,odak){s.forEach(function(b,j){var a=i===j;b.setAttribute('aria-selected',a);b.tabIndex=a?0:-1;document.getElementById('p'+j).hidden=!a});if(odak)s[i].focus()}
  s.forEach(function(b,i){b.addEventListener('click',function(){sec(i)});b.addEventListener('keydown',function(e){var y={ArrowRight:1,ArrowLeft:-1}[e.key];if(y){e.preventDefault();sec((i+y+s.length)%s.length,true)}})});
  var d=document.querySelectorAll('.donem button');
  d.forEach(function(b){b.addEventListener('click',function(){var k=b.dataset.d;
    d.forEach(function(x){x.setAttribute('aria-pressed',x===b)});
    document.querySelectorAll('.paketler [data-ay]').forEach(function(e){if(e.tagName==='A'){if(!e.dataset.ilk)e.dataset.ilk=e.href;e.href=k==='yil'?e.dataset.yil:e.dataset.ilk;e.textContent=k==='yil'?e.dataset.yilYazi:e.dataset.ayYazi}else e.textContent=e.dataset[k]})})});
})();
</script>`;

const ld = { '@context': 'https://schema.org', '@graph': [
  { '@type': 'Organization', '@id': `${SITE}/#organization`, name: 'SellerPilot', legalName: 'PurelyPro Badger Kozmetik ve Danışmanlık Hizmetleri Ticaret Limited Şirketi', url: SITE, logo: `${SITE}/favicon.svg`, sameAs: ['https://www.instagram.com/sellerpilot.ai'] },
  { '@type': 'SoftwareApplication', name: 'SellerPilot', applicationCategory: 'BusinessApplication', operatingSystem: 'Web', url: SITE, inLanguage: 'tr-TR', publisher: { '@id': `${SITE}/#organization` },
    offers: FIYAT.paketler.map((p) => ({ '@type': 'Offer', name: p.ad, price: String(p.aylik), priceCurrency: 'TRY', description: `Ayda ${p.cevap} cevap. Aylık, KDV hariç.` })) },
  { '@type': 'FAQPage', mainEntity: SSS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
] };

export default sayfa({
  yol: '/', baslik: 'SellerPilot: Trendyol’da hangi ürün kaç satıyor?',
  aciklama: 'Trendyol’daki ürünlerin aylık satış adedini ve cirosunu görün. Net kârınızı hesaplayın, müşteri sorularınızı cevaplatın. Ücretsiz hesap, kart gerekmez.',
  govde, betik, ekHead: `<script type="application/ld+json">${JSON.stringify(ld)}</script>\n`,
});
