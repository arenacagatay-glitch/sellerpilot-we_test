import { sayfa } from '../kabuk.mjs';
import { WHATSAPP } from '../veri.mjs';
const wa = (m) => `${WHATSAPP}?text=${encodeURIComponent(m)}`;
const BASVUR = wa('Merhaba, Trendyol danışmanlığı için başvurmak istiyorum. Mağaza linkim: ');

export default sayfa({
  yol: '/danismanlik', baslik: 'Trendyol danışmanlığı ve hesap yönetimi | SellerPilot', mobilCta: false,
  aciklama: 'Aylık 15.000 ₺ danışmanlık ya da mağazanızın tam yönetimi. Katkımızı görmezseniz ücretiniz iade edilir. En az 1 yıllık satıcılar için.',
  govde: `<section class="ic-bas"><div class="en"><h1>Satışlarınızı artıramazsak paranızı iade ediyoruz.</h1><p>Trendyol’da 6 yıldır satış yapan bir ekibiz. Önce mağazanıza ücretsiz bakarız; katkımız olmayacaksa almayız.</p><div class="eylem"><a class="dugme" href="${BASVUR}">WhatsApp’tan başvurun</a></div><p style="font-size:1rem">En az 1 yıldır Trendyol’da satıcı olmanız gerekir.</p></div></section>
<section class="bant"><div class="en">
  <h2>İki çalışma şekli</h2>
  <div class="paketler" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));border:1px solid var(--cizgi)">
    <div><h3>Danışmanlık</h3><p class="cevap">Mağazayı siz yönetirsiniz.</p><p class="kime">Her hafta rakamlara birlikte bakar, fiyat, kampanya ve reklam kararlarında size yol gösteririz.</p><p class="tutar rakam">15.000 ₺ <small>/ ay, KDV dahil</small></p><p class="pesin">Katkısı olmadığını düşünürseniz ücretiniz iade edilir.</p><a class="dugme" href="${wa('Merhaba, aylık danışmanlık için başvurmak istiyorum. Mağaza linkim: ')}">Danışmanlık için yazın</a></div>
    <div><h3>Hesap yönetimi</h3><p class="cevap">Mağazayı biz yönetiriz.</p><p class="kime">İlan, fiyat, kampanya ve reklam bizde olur. Soru-cevap sınırsız, Stüdyo paketinden 10 görsel ücretsizdir.</p><p class="tutar" style="font-size:1.9rem;white-space:normal">Ürün sayınıza göre</p><p class="pesin">Mağazanıza baktıktan sonra fiyat veririz.</p><a class="dugme" href="${wa('Merhaba, hesap yönetimi için başvurmak istiyorum. Mağaza linkim: ')}">Hesap yönetimi için yazın</a></div>
  </div>
</div></section>
<section class="bant acik"><div class="en"><h2>Nasıl başlıyoruz?</h2><ol class="adimlar">
  <li><h3>Mağaza linkinizi gönderin</h3><p>WhatsApp’tan yazmanız yeterli.</p></li>
  <li><h3>Mağazanıza bakalım</h3><p>Ücretsizdir. Kategorinizi ve rakiplerinizi inceleriz, olmayacaksa açıkça söyleriz.</p></li>
  <li><h3>Planı onaylayın</h3><p>Ne yapacağımızı yazılı görürsünüz. Onayınızla başlarız.</p></li>
</ol></div></section>`,
});
