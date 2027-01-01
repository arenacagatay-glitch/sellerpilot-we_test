import { sayfa } from '../kabuk.mjs';
import { WHATSAPP } from '../veri.mjs';

export default sayfa({
  yol: '/ortaklik', baslik: 'SellerPilot iş ortaklığı: her ay %20 komisyon', mobilCta: false,
  aciklama: 'Getirdiğiniz müşteri ödediği sürece her ay %20 komisyon alırsınız. Ödeme banka havalesiyle yapılır.',
  govde: `<section class="ic-bas"><div class="en"><h1>Getirdiğiniz müşteri ödedikçe her ay %20 sizin.</h1><p>Müşteri 12 ay kalırsa 12 ay komisyon alırsınız. Ödeme banka hesabınıza yapılır.</p><div class="eylem"><a class="dugme" href="${WHATSAPP}?text=${encodeURIComponent('Merhaba, SellerPilot iş ortaklığı linkimi almak istiyorum.')}">WhatsApp’tan linkimi iste</a></div></div></section>
<section class="bant"><div class="en iki"><div class="yazi"><h2>Kurallar</h2><p>Başvuru formu yoktur. WhatsApp’tan yazın, linkinizi gönderelim.</p></div>
<ul class="maddeler" style="margin-top:0">
  <li><b>Süre</b><span>Müşteri ödediği sürece devam eder. İptal ederse o aydan sonra durur, geçmiş aylar geri alınmaz.</span></li>
  <li><b>Ödeme</b><span>Her ayın ilk haftası, en az 500 ₺. Altında kalan tutar sonraki aya eklenir.</span></li>
  <li><b>Yıllık paketler</b><span>Komisyon yıllık ödemede de geçerlidir.</span></li>
  <li><b>İade</b><span>İlk ay ücreti iade edilirse o ayın komisyonu geri çekilir.</span></li>
  <li><b>Kendi hesabınız</b><span>Kendi kodunuzu kendi aboneliğinizde kullanamazsınız.</span></li>
  <li><b>Tanıtım malzemesi</b><span>Ekran görüntüsü, örnek metin ve video başlıklarını biz veririz.</span></li>
</ul></div></section>`,
});
