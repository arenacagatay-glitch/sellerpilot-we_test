import { PAZAR, KELIMELER, KAR_ORNEK, SORU, FIYAT, PANEL, WHATSAPP } from '../veri.mjs';
import { sayfa, sayi, tl, kayit, esc, SITE } from '../kabuk.mjs';

const topla = KAR_ORNEK.kalemler.reduce((t, [, n]) => t + n, 0);
if (topla + KAR_ORNEK.net !== KAR_ORNEK.satis) throw new Error('KAR_ORNEK toplamı tutmuyor');

const tablo = (a, i) => {
  const dolu = Math.round((a.satan / a.ilan) * 100), en = Math.max(...a.urunler.map((u) => u[3]));
  return `<div class="pencere-ic" role="tabpanel" id="p${i}" aria-labelledby="s${i}"${i ? ' hidden' : ''}>
    <div class="ozet"><p class="dev rakam" data-n="${a.satan}">${sayi(a.satan)}</p><p class="bulgu">İzlediğimiz ${sayi(a.ilan)} ilandan yalnız ${sayi(a.satan)} tanesi son 3 günde satış yaptı.</p>
      <div class="izgara" role="img" aria-label="Her 100 ilandan ${dolu} tanesi satıyor">${'<i class="s"></i>'.repeat(dolu)}${'<i></i>'.repeat(100 - dolu)}</div>
      <p class="not">Her kutu ilanların yüzde 1’i. Turuncu olanlar satıyor.</p></div>
    <table><thead><tr><th scope="col">Satanlardan örnekler</th><th scope="col" class="f">Fiyat</th><th scope="col">Ayda satış</th><th scope="col">Aylık ciro</th></tr></thead><tbody>${a.urunler.map(([ad, f, n, c]) => `<tr><td>${esc(ad)}<i style="width:${(c / en * 100).toFixed(1)}%"></i></td><td class="f">${tl(f)}</td><td>${sayi(n)}</td><td>${tl(c)}</td></tr>`).join('')}</tbody></table>
  </div>`;
};

// Açılış görselindeki üç taşın yeri (yüzde). Görsel Blender ile çizildi: 728 taş, 88'i yanık (7.280 ilan, 880 satan).
const TAS = [[71.87, 55.88], [83.1, 41.56], [69.98, 33.01]];
const etiketler = PAZAR.aramalar[0].urunler.slice(0, 3).map(([ad, , n, c], i) => `<li style="left:${TAS[i][0]}%;top:${TAS[i][1]}%"><span>${esc(ad.split(',')[0])}<b class="rakam">${tl(c)}</b><small>ayda ${sayi(n)} satış</small></span></li>`).join('');

const enOran = Math.max(...KELIMELER.map((k) => k.oran));
const kelimeler = KELIMELER.map((k, i) => `<div${i === 0 ? ' class="iyi"' : ''}><b>${k.ad}</b><small>Ayda ${k.arama} arama, ${sayi(k.ilan)} ilan</small><div class="yol"><i style="width:${(k.oran / enOran * 100).toFixed(1)}%"></i></div><span class="rakam">${sayi(k.oran, k.oran < 10 ? 1 : 0)}</span></div>`).join('');

let kalan = KAR_ORNEK.satis;
const y = (n) => (n / KAR_ORNEK.satis * 100).toFixed(2);
const sutun = (ad, tutar, bas, boy, sinif = '') => `<div class="${sinif}" style="--a:${bas}%;--b:${boy}%"><span>${ad}</span><div class="yol"><i></i></div><b class="rakam">${tutar}</b></div>`;
const selale = sutun('Satış fiyatı', tl(KAR_ORNEK.satis), 0, 100, 'satis')
  + KAR_ORNEK.kalemler.map(([ad, n]) => { kalan -= n; return sutun(ad, `−${tl(n)}`, y(kalan), y(n)); }).join('')
  + sutun('Size kalan', tl(KAR_ORNEK.net), 0, y(KAR_ORNEK.net), 'net');

const paket = (p) => {
  const yil = p.aylik * 12 * (1 - FIYAT.yillikIndirim);
  return `<div><h3>${p.ad}</h3>
  <p class="tutar rakam"><span data-ay="${sayi(p.aylik)}" data-yil="${sayi(yil / 12, Number.isInteger(yil / 12) ? 0 : 2)}">${sayi(p.aylik)}</span> ₺ <small>/ ay + KDV</small></p>
  <p class="pesin" data-ay="Her ay ödersiniz" data-yil="Yıllık peşin ${sayi(yil)} ₺ + KDV">Her ay ödersiniz</p>
  <p class="cevap">Ayda ${sayi(p.cevap)} cevap</p><p class="kime">${p.kime}</p>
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

const termos = PAZAR.aramalar[0].urunler[0];
const govde = `
<section class="acilis">
  <div class="sahne" aria-hidden="true"><picture><source media="(max-width:860px)" srcset="/ana/alan-dik.webp"><img src="/ana/alan.webp" width="2600" height="1430" alt="" fetchpriority="high"></picture><picture class="kapali"><source media="(max-width:860px)" srcset="/ana/alan-kapali-dik.webp"><img src="/ana/alan-kapali.webp" width="2600" height="1430" alt=""></picture><ul>${etiketler}</ul></div>
  <div class="en">
    <h1>Hangi ürün satıyor? Stok almadan önce bakın.</h1>
    <p class="giris-yazi">SellerPilot, Trendyol’daki ürünlerin ayda kaç adet sattığını ve ne kadar ciro yaptığını gösterir. Satmaya başlayınca gerçek kârınızı hesaplar, müşteri sorularınızı cevaplar.</p>
    <div class="eylem"><a class="dugme" href="${kayit('acilis')}">Ücretsiz hesap aç</a><a class="dugme cam" href="#fiyat">Fiyatları gör</a></div>
    <p class="kart-yok">Kart gerekmez. Bir kategori seçin, satan 3 ürünü rakamlarıyla görün.</p>
    <p class="sahne-not">«Çelik termos» araması: her taş 10 ilan, yananlar son 3 günde satış yapanlar. Taşların yeri temsilidir.</p>
  </div>
</section>

<section class="vitrin"><div class="en"><div class="pencere">
  <div class="cubuk"><b>Ürün araştırması</b><div class="secim" role="tablist" aria-label="Örnek aramalar">${PAZAR.aramalar.map((a, i) => `<button type="button" role="tab" id="s${i}" aria-controls="p${i}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''}>${a.ad}</button>`).join('')}</div></div>
  ${PAZAR.aramalar.map(tablo).join('')}
  <p class="not alt-not">SellerPilot ölçümü, ${PAZAR.tarih}. İzlediğimiz ilanlar Trendyol’un tamamı değildir. Ciro = fiyat × adet; iade ve kampanya düşülmedi, adetler yuvarlandı. Marka adlarını gizledik.</p>
</div>
<div class="olcum"><h2>Ölçeriz. Ölçemezsek söyleriz.</h2><ul>
  <li><h3>Satış adedi</h3><p>Trendyol’un ürün için bildirdiği son 3 günlük satıştır. Biz onu 30 güne yayarız, kaç günün ölçüldüğünü de yazarız.</p></li>
  <li><h3>Aylık ciro</h3><p>Adet ile güncel fiyatın çarpımıdır. İade ve kampanya indirimi düşülmez, bunu saklamayız.</p></li>
  <li><h3>Sıfır ile «veri yok» ayrı</h3><p>Sıfır, ürün satmadı demektir. Ölçemediğimiz ürüne sıfır değil «ölçülemedi» yazarız.</p></li>
</ul></div></div></section>

<section class="bant" id="arastirma"><div class="en">
  <div class="baslik"><h2>Kalabalığa değil, boşluğa girin.</h2><p>«Termos bardak» yazan satıcı 87 bin ilanla yarışıyor. «Yemek termosu»nda ise ilan başına 35 kat daha çok arama var. Aradaki farkı ürünü almadan önce görürsünüz.</p></div>
  <div class="kutular">
    <div class="kutu genis"><h3>Kelime ve fırsat bulucu</h3><p>Çok aranan, az satılan kelimeleri bulun. İlan başına düşen aylık arama:</p>
      <div class="kelime">${kelimeler}</div>
      <p class="not">SellerPilot kelime verisi, ${PAZAR.tarih}. Arama sayısı aralık olarak ölçülür, oran aralığın ortasıyla hesaplanır.</p></div>
    <div class="kutu xray"><img src="/ana/termos.webp" width="900" height="900" loading="lazy" alt="Siyah çelik termos, temsili çizim">
      <dl><div><dt>Ayda satış</dt><dd class="rakam">${sayi(termos[2])}</dd></div><div><dt>Aylık ciro</dt><dd class="rakam">${tl(termos[3])}</dd></div><div><dt>Fiyat</dt><dd class="rakam">${tl(termos[1])}</dd></div></dl>
      <div class="xray-yazi"><h3>X-Ray Chrome eklentisi</h3><p>Trendyol’da gezerken satış adedi ürünün yanında yazar.</p></div></div>
    <div class="kutu kisa"><h3>Ürün veritabanı</h3><p>Aradığınız ürünü dört süzgeçle bulun.</p><ul class="cip"><li>Kategori</li><li>Fiyat</li><li>Puan</li><li>Satış adedi</li></ul></div>
    <div class="kutu kisa"><h3>Satıcı analizi</h3><p>Rakibin mağazasını ürün ürün açın.</p><ul class="cip"><li>Ne satıyor</li><li>Kaça satıyor</li><li>Kaç adet satıyor</li></ul></div>
  </div>
</div></section>

<section class="bant kar" id="kar"><div class="en">
  <div class="baslik"><h2>500 ₺’ye sattınız. Size kaç lira kaldı?</h2><p>Ürün maliyetinizi bir kez girin. Komisyon, kargo, iade, KDV ve stopaj düşülür; hangi ürünün kazandırdığı, hangisinin zarar yazdığı ürün ürün çıkar.</p></div>
  <div class="kutu hesap"><div class="sel">${selale}</div>
    <p class="not">Hesabı göstermek için hazırlanmış örnektir. Kendi rakamlarınız mağazanızın kayıtlarından gelir.</p></div>
  <ul class="uclu">
    <li><h3>Ürün ürün net kâr</h3><p>Çok satan ama kazandırmayan ürünü ayırın.</p></li>
    <li><h3>Hedef fiyat</h3><p>«Yüzde 25 kalsın» deyin, kaça satmanız gerektiğini söylesin.</p></li>
    <li><h3>Kampanyada kâr kontrolü</h3><p>Chrome eklentisi, kampanyaya girmeden önce o fiyatta ne kaldığını yazar.</p></li>
  </ul>
</div></section>

<section class="bant koyu" id="sorular"><div class="en iki">
  <div class="yazi">
    <h2>Gece gelen soru sabahı beklemesin.</h2>
    <p>Ürününüzü, beden tablonuzu, stoğunuzu ve mağaza kurallarınızı bilir. Sizin dilinizle cevaplar, emin değilse size bırakır.</p>
    <p class="sure"><b class="rakam">${SORU.sureSn}<small> sn</small></b>ortanca cevap süresi</p>
    <p class="not">SellerPilot kayıtları, 31 Aralık 2026’da biten 30 gün. Süre, soru bize ulaştıktan sonrasıdır.</p>
  </div>
  <div class="sohbet">
    <article><p class="m">170 boy 107 kg kaç beden olur</p><p class="c">Merhaba! Boy ve kilo ölçülerinize göre hazırladığımız beden tablomuza baktığımızda 60 beden tercih edebilirsiniz 😊</p><small>Mağazanın kendi beden tablosuna baktı.</small></article>
    <article><p class="m">başka siteden aldım ama uçuyor hemen, o kadar da para verdim; bu nasıl acaba, uçuyor mu yoksa kalıcı mı</p><p class="c">Merhaba! Vücut spreylerimiz hafif yapılı esanslardır ancak duş sonrası kullanıp gün içinde tazeleyerek kalıcılığını artırabilirsiniz 🌸</p><small>«Çok kalıcı» deyip iadeye yol açmadı.</small></article>
    <article><p class="m">Lütfen parfüme indirim yapın</p><p class="c">Fiyatlarımız dönemsel kampanyalarımıza göre belirleniyor, maalesef buradan indirim yapamıyoruz. Bu arada sepetinize ekleyeceğiniz yeni kremimizi 599 TL yerine lansmana özel 299 TL’ye alabilirsiniz 😊</p><small>İndirim yapmadı, mağazanın kampanyasını önerdi.</small></article>
    <p class="not">Üçü de Trendyol’da yayınlanmış gerçek cevaplardır. Ürün adını çıkardık.</p>
  </div>
</div></section>

<section class="bant" id="yapay-zeka"><div class="en">
  <div class="baslik"><h2>Claude’a sorun, rakamı Trendyol’dan gelsin.</h2><p>SellerPilot MCP, Claude ve ChatGPT’yi verinize bağlar. Yalnız kendi mağazanızı değil, rakibin satışını, aranan kelimeleri ve maliyeti düşülmüş kârınızı da görür. Her pakete dahildir.</p></div>
  <div class="pencere konusma">
    <div class="sor"><p>Termos satmak istiyorum. Hangi kelimeden gireyim?</p></div>
    <div class="yanit">
      <p class="arac">SellerPilot kelime verisine bakıldı</p>
      <p class="hukum">«Yemek&nbsp;termosu»ndan. «Termos&nbsp;bardak»tan kaçının.</p>
      <div class="karsi">${[KELIMELER[0], KELIMELER[4]].map((k, i) => `<div${i ? '' : ' class="iyi"'}><h3>${k.ad}</h3><dl><div><dt>Aylık arama</dt><dd class="rakam">${k.arama}</dd></div><div><dt>İlan</dt><dd class="rakam">${sayi(k.ilan)}</dd></div><div><dt>İlan başına arama</dt><dd class="rakam">${sayi(k.oran, k.oran < 10 ? 1 : 0)}</dd></div></dl></div>`).join('')}</div>
    </div>
    <p class="not alt-not">Örnek konuşma. Rakamlar gerçek: SellerPilot kelime verisi, ${PAZAR.tarih}.</p>
  </div>
  <div class="sorular-iz"><h3>Aynı sohbette bunları da sorun</h3><ul><li>Geçen aya göre kârım neden düştü?</li><li>Hangi ürünüm zarar ediyor?</li><li>Cevap bekleyen soru var mı?</li><li>Bu satıcının en çok satan ürünü ne?</li></ul><a href="/mcp">Bağlantı nasıl kurulur?</a></div>
</div></section>

<section class="bant fark-b" id="fark"><div class="en">
  <div class="baslik"><h2>Trendyol’un kendi yapay zekâsı var. SellerPilot neden gerekli?</h2></div>
  <div class="fark">
    <div><h3>Trendyol’un araçları bunları yapıyor</h3><ul><li>Kolay ürün sorularına kendisi cevap veriyor</li><li>Satış ve sipariş raporu çıkarıyor</li><li>Fiyat ve stok değiştiriyor</li><li>Kampanyaya ürün ekliyor</li></ul></div>
    <div><h3>SellerPilot bunları ekliyor</h3><ul><li>Rakip ürünün satış adedi ve aylık cirosu</li><li>Hangi kelimede boşluk olduğu</li><li>Ürün maliyetiniz düşülmüş net kâr</li><li>Trendyol’un size bıraktığı soruların, mağazanızın kurallarıyla cevabı</li></ul></div>
  </div>
  <p class="not">Trendyol satıcı paneli ve bilgi merkezine 30 Aralık 2026’da baktık. Trendyol yeni özellik ekledikçe liste değişebilir.</p>
</div></section>

<section class="bant fiyat" id="fiyat"><div class="en">
  <div class="fiyat-bas">
    <div class="baslik"><h2>Araçlar her pakette aynı.</h2><p>Paketi yalnız bir şey ayırır: yapay zekânın ayda kaç müşteri sorusunu cevaplayacağı.</p></div>
    <div class="donem" role="group" aria-label="Ödeme dönemi"><button type="button" data-d="ay" aria-pressed="true">Aylık</button><button type="button" data-d="yil" aria-pressed="false">Yıllık, %25 indirimli</button></div>
  </div>
  <div class="paketler">${FIYAT.paketler.map(paket).join('')}</div>
  <div class="iceren">
    <div><h3>Her pakette</h3><ul><li>Ürün araştırması ve X-Ray eklentisi</li><li>Kelime, fırsat ve satıcı analizi</li><li>Net kâr ve hedef fiyat</li><li>Kampanya eklentisi</li><li>Müşteri sorularına cevap</li><li>Claude ve ChatGPT bağlantısı</li></ul></div>
    <div><h3>İsterseniz ekleyin</h3><ul>${FIYAT.ekler.map((e) => `<li><span>${e.ad}<small>${e.acik}</small></span><span class="rakam">${tl(e.aylik)}${e.birim ? '' : ' / ay'}</span></li>`).join('')}<li><span>Ayda 2.000 cevaptan fazlası<small>Mağazanıza göre fiyat verelim.</small></span><span><a href="/kurumsal">Görüşelim</a></span></li></ul></div>
  </div>
  <p class="not">Fiyatlara %20 KDV eklenir. Paketler 1 mağaza içindir. Mevcut müşterilerimiz eski fiyatında kalır.</p>
</div></section>

<section class="bant" id="sss"><div class="en iki">
  <div class="yazi"><h2>Sorulanlar</h2><p>Burada yoksa <a href="${WHATSAPP}">WhatsApp’tan yazın</a>.</p><p>SellerPilot’u, 10 yıldan uzun süredir e-ticaret yapan ve dört kategoride kendi markasını satan bir satıcı kurdu.</p></div>
  <div>${SSS.map(([s, c]) => `<details><summary>${s}</summary><p>${c}</p></details>`).join('')}</div>
</div></section>

<section class="son"><img src="/ana/yakin.webp" width="2000" height="1000" loading="lazy" alt=""><div class="en">
  <h2>Satacağınız ürünü rakama bakarak seçin.</h2>
  <div class="eylem"><a class="dugme" href="${kayit('kapanis')}">Ücretsiz hesap aç</a><a class="dugme cam" href="${WHATSAPP}">Önce soru sorayım</a></div>
  <ol>
    <li><h3>Hesabınızı açın</h3><p>Google ya da e-posta yeter. Kart bilgisi istemeyiz.</p></li>
    <li><h3>3 ürüne bakın</h3><p>Menüden Ürün Araştırması’nı açın, bir kategori seçin. Satan 3 ürünü adedi ve cirosuyla görün.</p></li>
    <li><h3>Mağazanızı bağlayın</h3><p>Satıyorsanız mağazanızı bağlayın, kârınız ve sorularınız panele gelsin. Yaklaşık 5 dakika.</p></li>
  </ol>
</div></section>`;

const betik = `<script>
(function(){
  // Eski bağlantılar: bu bölümler artık ayrı sayfa.
  var t={'#mcp':'/mcp','#ortaklik':'/ortaklik','#kanit':'#sorular'}[location.hash];if(t)location.replace(t);
  var sakin=matchMedia('(prefers-reduced-motion:reduce)').matches;
  function say(e){var son=+e.dataset.n,t0;if(sakin)return;requestAnimationFrame(function f(t){t0=t0||t;var o=Math.min(1,(t-t0)/700);e.textContent=Math.round(son*(1-Math.pow(1-o,4))).toLocaleString('tr-TR');if(o<1)requestAnimationFrame(f)})}
  // Açılış görseli imleci çok hafif izler.
  var sh=document.querySelector('.sahne');
  if(!sakin&&matchMedia('(hover:hover) and (min-width:861px)').matches)sh.parentNode.addEventListener('pointermove',function(e){sh.style.translate=((.5-e.clientX/innerWidth)*18).toFixed(1)+'px '+((.5-e.clientY/innerHeight)*12).toFixed(1)+'px'});
  // Telefonda alttaki düğme, açılıştaki düğme ekrandan çıkınca görünür.
  var ac=document.querySelector('.alt-cta');
  if(window.IntersectionObserver)new IntersectionObserver(function(g){ac.toggleAttribute('data-gizli',g[0].isIntersecting)}).observe(document.querySelector('.acilis .eylem'));
  var s=[].slice.call(document.querySelectorAll('[role=tab]'));
  function sec(i,odak){s.forEach(function(b,j){var a=i===j;b.setAttribute('aria-selected',a);b.tabIndex=a?0:-1;document.getElementById('p'+j).hidden=!a});say(document.querySelector('#p'+i+' .dev'));if(odak)s[i].focus()}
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
  yeni: true, govde, betik, ekHead: `<script type="application/ld+json">${JSON.stringify(ld)}</script>\n`,
});
