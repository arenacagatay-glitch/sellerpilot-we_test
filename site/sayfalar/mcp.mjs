import { sayfa, kapanis, kayit } from '../kabuk.mjs';
import { PANEL } from '../veri.mjs';
const M = 'https://xomqtedspgqnnavdssgl.supabase.co/storage/v1/object/public/ad-creatives/mcp';
const ADIM = [
  ['Panelde Yapay Zekâ Bağlantısı ekranını açın', 'Sol menünün en altındadır.'],
  ['Bağlantıya bir ad verin', 'Örneğin «Claude, ofis bilgisayarı». Sonra <b>Bağlantı oluştur</b>’a basın.'],
  ['Çıkan adresi kopyalayın', 'Adres yalnız bir kez gösterilir. Kaybederseniz iptal edip yenisini oluşturursunuz.'],
  ['Claude kullanıyorsanız', 'Ayarlar, Bağlayıcılar, Özel bağlayıcı ekle. Adresi yapıştırın, adına SellerPilot yazın, <b>Ekle</b>’ye basın.'],
  ['ChatGPT kullanıyorsanız', 'Ayarlar, Entegrasyonlar, Eklentiler, Add, Add MCP server. Tür olarak <b>Akış destekli HTTP</b> seçin. Görselli anlatım aşağıda.'],
  ['İlk sorunuzu sorun', 'Yeni bir sohbette «mağazamın son 7 günlük kârı ne?» yazın. Çalışıyorsa paneldeki satır «çalışıyor» olur.'],
  ['İsterseniz yazma iznini açın', '«Bağlantı ne yapabilsin?» kartındaki iki anahtar kapalı gelir. Açarsanız sohbetten görsel ürettirir, başlık, fiyat ve stok güncellersiniz.'],
];
const SSS = [
  ['Mağazamda bir şeyi değiştirebilir mi?', 'Siz izin vermeden Trendyol mağazanızda hiçbir şeyi değiştiremez. Siz isterseniz SellerPilot’taki gider defterinize kayıt ekler. Görsel üretme ve ilan güncelleme için panelde iki ayrı anahtar vardır, ikisi de kapalı gelir.'],
  ['Ücreti ne?', 'Her pakete dahildir, ayrıca ödeme yapmazsınız. Rakip ürün ve kelime soruları için paket gerekir.'],
  ['Hangi araçlarla çalışır?', 'Claude, Claude Code, ChatGPT, Codex ve Cursor. MCP standardını destekleyen başka araçlar da bağlanır.'],
  ['Claude ya da ChatGPT’nin ücretsiz sürümü yeter mi?', 'Claude’da özel bağlayıcı ücretli planlarda (Pro, Max) açıktır; takım hesaplarında önce hesap sahibi ekler. ChatGPT’de ücretli planla (Plus, Pro, Business), bilgisayardan eklenir.'],
  ['Birden fazla mağazam var, ne yapmalıyım?', 'Her mağaza için ayrı bağlantı oluşturun. Bir bağlantı yalnız bir mağazayı görür.'],
];
export default sayfa({
  yol: '/mcp', baslik: 'Trendyol mağazanızı Claude ve ChatGPT’ye bağlayın | SellerPilot',
  aciklama: 'Kârınızı, satışınızı, müşteri sorularınızı ve rakip ürünleri Claude ya da ChatGPT içinden sorun. Her pakete dahildir.',
  govde: `<section class="ic-bas"><div class="en"><h1>Mağazanızı Claude ya da ChatGPT’ye bağlayın, rakamı sohbette sorun.</h1><p>Kâr, satış, müşteri soruları ve rakip ürünler aynı bağlantıdan gelir. Siz izin vermedikçe mağazanızda hiçbir şeyi değiştirmez.</p><div class="eylem"><a class="dugme" href="${kayit('mcp')}">Ücretsiz hesap aç</a><a class="yazi-bag" href="#kurulum">Nasıl kurulur?</a></div></div></section>
<section class="bant"><div class="en iki"><div class="yazi"><h2>Ne sorabilirsiniz?</h2><p>Cevap, mağazanızın kayıtlarından ve SellerPilot’un Trendyol ölçümlerinden gelir. Eksik veri varsa hangi dönemin eksik olduğunu söyler.</p></div>
<ul class="maddeler" style="margin-top:0">
  <li><b>«Geçen aya göre kârım neden düştü?»</b><span>Komisyon, kargo, iade ve maliyet farkını ayırır.</span></li>
  <li><b>«Hangi ürünüm zarar ediyor?»</b><span>Ürün ürün net kârı sıralar.</span></li>
  <li><b>«Cevap bekleyen soru var mı?»</b><span>Size bırakılan soruları listeler.</span></li>
  <li><b>«Yemek termosu aramasında yer var mı?»</b><span>Aylık aramayı, ilan sayısını ve satan ürünleri getirir.</span></li>
  <li><b>«Bu satıcının en çok satan ürünü ne?»</b><span>Rakibin ürünlerini fiyat ve satış adediyle gösterir.</span></li>
</ul></div></section>
<section class="bant acik" id="kurulum"><div class="en"><h2>Kurulum</h2><p style="margin:16px 0 32px;max-width:36em">Video 2 dakika 28 saniye, sessizdir; adımlar ekranda yazar. Aynı yol aşağıda da var. Paneliniz açıksa <a href="${PANEL}">buradan geçin</a>.</p>
<video controls preload="none" playsinline width="1920" height="1080" poster="${M}/kurulum-kapak-v2.png" aria-label="Kurulum videosu"><source src="${M}/kurulum-v2.mp4" type="video/mp4"></video>
<ol class="kurulum">${ADIM.map(([b, a]) => `<li><div><h3>${b}</h3><p>${a}</p></div></li>`).join('')}</ol>
<h2 style="margin-top:64px;font-size:1.7rem">ChatGPT’de takılan iki yer</h2>
<ol class="kurulum">
  <li><div><h3>Sağ üstteki Add, sonra Add MCP server</h3><img src="${M}/kur-chatgpt-1.png" width="840" height="480" loading="lazy" alt="ChatGPT eklentiler ekranında Add düğmesi ve Add MCP server seçeneği"></div></li>
  <li><div><h3>Tür: Akış destekli HTTP</h3><p>Form STDIO seçili açılır ve «Başlatma komutu» sorar. Adresi oraya yazarsanız hata çıkmaz ama bağlantı çalışmaz. Akış destekli HTTP’yi seçince URL kutusu gelir; adresin tamamını oraya yapıştırın, diğer alanları boş bırakın.</p><img src="${M}/kur-chatgpt-2.png" width="1500" height="440" loading="lazy" alt="Tür satırında Akış destekli HTTP seçeneği ve altındaki URL kutusu"></div></li>
</ol></div></section>
<section class="bant" id="sss"><div class="en iki"><div class="yazi"><h2>Sorulanlar</h2></div><div>${SSS.map(([s, c]) => `<details><summary>${s}</summary><p>${c}</p></details>`).join('')}</div></div></section>
${kapanis('mcp-alt')}`,
});
