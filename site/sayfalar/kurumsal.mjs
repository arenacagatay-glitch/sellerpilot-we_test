import { sayfa } from '../kabuk.mjs';
export default sayfa({
  yol: '/kurumsal', baslik: 'Büyük Trendyol mağazaları için soru-cevap | SellerPilot', mobilCta: false,
  aciklama: 'Ayda binlerce müşteri sorusu alan mağazalar için: cevaplar mağazanızın kurallarıyla hazırlanır, emin olunmayan soru ekibinize kalır.',
  govde: `<section class="ic-bas"><div class="en"><h1>Ayda binlerce soru geliyorsa ekibiniz yalnız zor olanlara baksın.</h1><p>SellerPilot ürün, beden, kargo ve iade sorularını mağazanızın kurallarıyla cevaplar. Emin olmadığını ve şikâyetleri ekibinize bırakır.</p><div class="eylem"><a class="dugme" href="#gorusme">15 dakikalık görüşme isteyin</a></div></div></section>
<section class="bant koyu"><div class="en iki"><div class="yazi"><h2>Gerçek bir cevap</h2><p>Bir terlik mağazasından; yalnız modelin adını çıkardık. Cevap üç şeye baktı: ürünün taban malzemesine, katalogdaki sessiz modele ve o günkü kampanyaya.</p></div>
<div class="sohbet"><article><p class="m">Merhaba, parkede ve fayans zeminde ses yapar mı? Teşekkürler.</p><p class="c">Merhaba! Bu terliğimizin tabanı termoplastik materyalden üretildiği için sert zeminlerde hafif bir ses yapabilir. Eğer tamamen sessiz bir kullanım arıyorsanız, [model adı] modelimize göz atabilirsiniz. Bu arada tüm ürünlerimizde 5 al 4 öde kampanyamızın olduğunu da hatırlatmak isterim! 😊</p></article></div></div></section>
<section class="bant"><div class="en"><h2>İlk hafta cevapları siz onaylarsınız.</h2><ol class="adimlar">
  <li><h3>Mağazanızı bağlayın</h3><p>Trendyol API erişimi yeterli. Kurulumu biz yaparız.</p></li>
  <li><h3>Bir hafta onaylayın</h3><p>SellerPilot hazırlar, siz bakıp gönderirsiniz. Yalnız sipariş numarası gibi kesin bilgiler kendiliğinden gider. Üslup ve kurallar bu hafta oturur.</p></li>
  <li><h3>Otomatiğe geçin</h3><p>Hazır olduğunuzda cevaplar kendiliğinden gider. Zor sorular ekibinize düşmeye devam eder.</p></li>
</ol></div></section>
<section class="bant yakinda" id="on-kayit"><div class="en iki"><div class="yazi"><h2>Yakında, kurumsal ön kayıt</h2><p>Trendyol dışında gelen müşteri sorularını da aynı kurallarla cevaplayacak bir kurumsal paket hazırlıyoruz. Bu üçü henüz kullanıma açık değil. Açıldığında önce ön kayıt yaptıranlara haber veririz.</p><div class="eylem"><a class="dugme" href="#frm" id="onkayit-ac">Ön kayıt yaptırın</a></div></div>
<ul class="maddeler"><li><b>Instagram mesajları</b><span>Mağazanızın hesabına gelen ürün, beden ve kargo soruları.</span></li><li><b>WhatsApp</b><span>İşletme hattınıza yazan müşterinin soruları.</span></li><li><b>Sesli asistan</b><span>Yazmak yerine konuşmayı seçen müşteri için.</span></li></ul></div></section>
<section class="bant acik" id="gorusme"><div class="en iki"><div class="yazi"><h2>Kendi sorularınızla deneyelim.</h2><p>Görüşmede mağazanızın son sorularını açar, SellerPilot’un nasıl cevapladığını gösteririz.</p><p>Doğrudan yazmak isterseniz: <a href="mailto:iletisim@sellerpilot.cloud">iletisim@sellerpilot.cloud</a></p></div>
<form class="form" id="frm" novalidate>
  <label>Adınız soyadınız<input name="ad" required autocomplete="name"></label>
  <label>Mağaza ya da şirket<input name="sirket" required autocomplete="organization"></label>
  <label>E-posta<input name="email" type="email" required autocomplete="email"></label>
  <label>Telefon (isteğe bağlı)<input name="tel" type="tel" autocomplete="tel"></label>
  <label>Uygun gün ve saat (isteğe bağlı)<input name="zaman" placeholder="Perşembe 14:00"></label>
  <label class="secenek"><input name="onkayit" type="checkbox"><span>Instagram, WhatsApp ve sesli asistan için ön kayıt yaptırmak istiyorum</span></label>
  <input name="web" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">
  <p id="frmnot" role="alert" hidden></p>
  <button class="dugme" type="submit">Görüşme isteyin</button>
</form></div></section>`,
  betik: `<script>
(function(){
  var f=document.getElementById('frm'),n=document.getElementById('frmnot'),b=f.querySelector('button');
  function yaz(t){n.textContent=t;n.hidden=false}
  var o=f.elements.onkayit;
  function dugme(){if(!b.disabled)b.textContent=o.checked?'Ön kayıt yaptırın':'Görüşme isteyin'}
  o.addEventListener('change',dugme);window.addEventListener('pageshow',dugme);
  document.getElementById('onkayit-ac').addEventListener('click',function(){o.checked=true;dugme()});
  f.addEventListener('submit',function(e){
    e.preventDefault();n.hidden=true;
    var d=new FormData(f),v={kaynak:'kurumsal'};
    ['ad','sirket','email','tel','zaman','web'].forEach(function(k){v[k]=String(d.get(k)||'').trim()});
    if(o.checked)v.kaynak='kurumsal, ÖN KAYIT: Instagram, WhatsApp, sesli asistan';
    if(!v.ad||!v.sirket||!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(v.email)){yaz('Ad, şirket ve geçerli bir e-posta yazın.');return}
    b.disabled=true;b.textContent='Gönderiliyor';
    fetch('/api/gorusme',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(v)})
      .then(function(r){return r.json()}).then(function(j){
        if(!j||!j.ok)throw 0;
        if(window.fbq)fbq('track','Lead',{kaynak:'kurumsal'});
        f.textContent='';var p=document.createElement('p');p.setAttribute('role','status');p.textContent=v.kaynak==='kurumsal'?'Talebinizi aldık. Aynı gün içinde '+v.email+' adresine döneceğiz.':'Ön kaydınızı aldık. Açıldığında '+v.email+' adresine haber vereceğiz.';f.appendChild(p);
      }).catch(function(){b.disabled=false;dugme();yaz('Gönderilemedi. Lütfen iletisim@sellerpilot.cloud adresine yazın.')});
  });
})();
</script>`,
});
