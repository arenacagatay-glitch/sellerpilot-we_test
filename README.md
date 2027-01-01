# sellerpilot.cloud

Düz HTML üreten küçük site. `main` dalına gönderim **canlı siteyi yayınlar**.

- `npm ci && npm run build` siteyi `dist/` klasörüne yazar, `npm test` bağlantıları ve kuralları denetler.
- Rakamlar ve fiyatlar yalnız `site/veri.mjs` dosyasındadır. Fiyat değişirse panelle aynı anda değişir.
- Sayfalar `site/sayfalar/`, ortak çerçeve `site/kabuk.mjs`, görünüm `public/site.css`.
- Blog yazıları `blogContent*.ts`, yasal metinler `site/yasal/` (sözleri değiştirilmez).
- `api/gorusme.js`: /kurumsal formunu e-posta ve Telegram'a iletir.

Metin kuralları: kaynağı ve tarihi olmayan rakam yazılmaz. «Ücretsiz deneme» ya da «X gün ücretsiz» yazılmaz. Toplam cevap ve müşteri sayısı yazılmaz. Müşteri mağazasının ve rakip markanın adı yazılmaz.

## Ana sayfanın görünümü

Ana sayfa `public/ana.css` ile çizilir, öteki sayfalar `public/site.css` ile. 3B görseller (`public/ana/alan*.webp`, `yakin.webp`, `termos.webp`) yapay zekâ görseli değildir; `gorsel/` altındaki Blender betikleriyle çizilir. `alan.py` taşları ilan sayısına göre dizer: 728 taş, 88'i yanık. `site/veri.mjs` içindeki «çelik termos» rakamı değişirse görsel de yeniden çizilir.
