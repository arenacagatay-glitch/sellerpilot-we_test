import { sayfa, kapanis } from '../kabuk.mjs';
import { WHATSAPP } from '../veri.mjs';

const ornek = (kaynak, kaynakAlt, cikan) => `<div class="foto">
  <figure><img src="${kaynak[0]}" width="${kaynak[1]}" height="${kaynak[2]}" alt="${kaynakAlt}"><figcaption>Satıcının gönderdiği fotoğraf</figcaption></figure>
  <figure><div class="cikan">${cikan.map(([s, a]) => `<img src="${s}" width="800" height="1200" alt="${a}" loading="lazy">`).join('')}</div><figcaption>Yapay zekânın bu fotoğraftan ürettiği karelerden üçü</figcaption></figure>
</div>`;
const wa = (p) => `${WHATSAPP}?text=${encodeURIComponent(`Merhaba, Görsel Stüdyo ${p} paketinden sipariş vermek istiyorum.`)}`;

export default sayfa({
  yol: '/gorsel-studyo', baslik: 'Trendyol ürün fotoğrafı: tek kareden 6 ilan görseli | SellerPilot',
  aciklama: 'Ürününüzün tek fotoğrafını gönderin, Trendyol ölçüsünde 6 ilan görseli alın. Sipariş başına 249 ₺ ve 349 ₺.',
  govde: `<section class="ic-bas"><div class="en"><h1>Telefonla çektiğiniz bir fotoğraftan 6 ilan görseli.</h1><p>Ürününüzü gönderin; biri ana görsel olmak üzere 6 kare hazırlayalım. Kareleri yapay zekâ üretir, yayınlamadan önce siz bakarsınız.</p><div class="eylem"><a class="dugme" href="${wa('Vitrin')}">WhatsApp’tan sipariş ver</a><a class="yazi-bag" href="#fiyat">Fiyatlar</a></div></div></section>
<section class="bant"><div class="en">
  <h2 style="margin-bottom:36px">Ne gönderildi, ne çıktı?</h2>
  ${ornek(['/studyo/sets/oyuncak/ref.jpg', 800, 600], 'Halı üstünde, karanlık odada çekilmiş ahşap tren yolu', [['/studyo/sets/oyuncak/1.jpg', 'Ahşap tren yolu, beyaz zeminde'], ['/studyo/sets/oyuncak/5.jpg', 'Köprü ve vagon yakın çekim'], ['/studyo/sets/oyuncak/4.jpg', 'Özellikleri yazan bilgi görseli']])}
  <div style="height:56px"></div>
  ${ornek(['/studyo/nevresim-ref.jpg', 1200, 1800], 'Bahçede çekilmiş çiçekli nevresim takımı', [['/studyo/nevresim-1.jpg', 'Nevresim takımı, açık gri zeminde'], ['/studyo/nevresim-2.jpg', 'Nevresim takımı, yatak odasında'], ['/studyo/nevresim-4.jpg', 'Kumaş ve desen yakın çekim']])}
</div></section>
<section class="bant acik" id="fiyat"><div class="en">
  <h2>Sipariş başına ödersiniz</h2>
  <div class="paketler" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))">
    <div><h3>Vitrin</h3><p class="cevap">6 görsel</p><p class="kime">Günlük ilanlar için.</p><p class="tutar rakam">249 ₺ <small>/ sipariş</small></p><p class="pesin">1 ana görsel, 5 ek kare</p><a class="dugme" href="${wa('Vitrin')}">Vitrin sipariş ver</a></div>
    <div><h3>Stüdyo</h3><p class="cevap">6 görsel, en yüksek çözünürlük</p><p class="kime">Etiketinde yazı olan ürünler için.</p><p class="tutar rakam">349 ₺ <small>/ sipariş</small></p><p class="pesin">1 ana görsel, 5 ek kare</p><a class="dugme" href="${wa('Stüdyo')}">Stüdyo sipariş ver</a></div>
  </div>
  <p class="dipnot">Üretilen görsel ürünün aynısını göstermelidir. Renk, desen ya da etikette fark görürseniz yayınlamayın, bize yazın.</p>
</div></section>
${kapanis('studyo')}`,
});
