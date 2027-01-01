// Sitedeki BÜTÜN rakamlar burada durur. Rakam değişince yalnız bu dosya değişir.
// Kural: kaynağı ve tarihi olmayan rakam eklenmez.

export const KAYIT = 'https://app.sellerpilot.cloud/kayit';
export const PANEL = 'https://app.sellerpilot.cloud';
export const WHATSAPP = 'https://wa.me/905306216139';

// Fiyat: cagatay kararı, 31.12.2026 («1.990 ₺'den başlayan tablo»). Aylık, KDV hariç.
// Panel (subscription_plans) ile AYNI ANDA değişir.
export const FIYAT = {
  yillikIndirim: 0.25,
  paketler: [
    { kod: 'baslangic', ad: 'Başlangıç', cevap: 300, aylik: 1990, kime: 'Günde 10 soruya kadar' },
    { kod: 'buyuyen', ad: 'Büyüyen', cevap: 700, aylik: 6500, kime: 'Günde yaklaşık 23 soruya kadar' },
    { kod: 'kurumsal', ad: 'Kurumsal', cevap: 2000, aylik: 19500, kime: 'Günde yaklaşık 65 soruya kadar' },
  ],
  ekler: [
    { ad: 'Sipariş Soruları', acik: 'Kargo, iade, ayıplı ürün mesajlarına da cevap verir.', aylik: 6500 },
    { ad: 'Ek mağaza', acik: 'Her ek mağaza için.', aylik: 590 },
    { ad: 'Ek 100 cevap', acik: 'Hakkınız biterse. Ayda en çok 4 kez alınır.', aylik: 1200, birim: 'adet' },
  ],
};

// Kaynak: SellerPilot ürün araması (urun_ara), 31.12.2026 16:58. Marka adları bilerek yazılmadı.
// Satır: [ürün, fiyat, son 30 günde satış adedi, aylık ciro]
export const PAZAR = {
  tarih: '31 Aralık 2026',
  aramalar: [
    { ad: 'çelik termos', ilan: 7280, satan: 880, urunler: [
      ['750 ml çift katlı termos, siyah', 1399.99, 2450, 3430439],
      ['2 litre çay termosu', 627, 1615, 1012800],
      ['900 ml pipetli, kulplu, pembe', 745, 834, 621648],
      ['Kişiye özel 280 ml kulplu bardak', 399, 824, 328702],
      ['400 ml outdoor termos, yeşil', 780, 765, 596543],
    ] },
    { ad: 'peluş panduf', ilan: 2363, satan: 512, urunler: [
      ['Noel Baba figürlü ev terliği', 325.08, 1570, 510246],
      ['Köpek figürlü, unisex', 375, 1528, 573030],
      ['Kaydırmaz tabanlı, tüylü', 300, 1487, 446229],
      ['Fiyonklu, kedi figürlü', 484.96, 838, 406207],
      ['Tüylü ev terliği', 699.90, 621, 434824],
    ] },
    { ad: 'oto kokusu', ilan: 5642, satan: 882, urunler: [
      ['3’lü set: vanilya, okyanus, pudra', 132.80, 1655, 219806],
      ['Klasik asma koku', 179.90, 1163, 209227],
      ['300 ml USB’li hava nemlendirici', 199.99, 851, 170115],
      ['Esprili yazılı asma koku', 99.99, 524, 52382],
      ['Mini mantar saksı, klipsli', 249.90, 370, 92488],
    ] },
  ],
};

// Kaynak: SellerPilot kelime araması (kelime_ara), 31.12.2026 17:00. oran = aylık arama ortası ÷ ilan.
export const KELIMELER = [
  { ad: 'yemek termosu', arama: '30.000-40.000', ilan: 1944, oran: 18 },
  { ad: 'termos', arama: '200.000-250.000', ilan: 36614, oran: 6.15 },
  { ad: 'pipetli termos', arama: '10.000-20.000', ilan: 4482, oran: 3.35 },
  { ad: 'çelik termos', arama: '10.000-20.000', ilan: 23923, oran: 0.63 },
  { ad: 'termos bardak', arama: '40.000-50.000', ilan: 87177, oran: 0.52 },
];

// ÖRNEK hesap (gerçek mağaza verisi değil; sayfada «örnek» diye yazılır). Toplam 500 olmalı, üretici denetler.
export const KAR_ORNEK = { satis: 500, kalemler: [
  ['Ürün maliyeti', 180], ['Komisyon', 100], ['Kargo', 95], ['KDV farkı', 19],
  ['Hizmet bedeli', 13], ['İade kargosu payı', 9], ['Stopaj', 4],
], net: 80 };

// Sorunun SellerPilot'a ulaşması ile cevap arası, ortanca; 31.12.2026'da biten 30 gün.
// Toplam cevap ve mağaza sayısı ticari sırdır, siteye ya da bu depoya yazılmaz (1.1.2027).
export const SORU = { sureSn: 74 };
