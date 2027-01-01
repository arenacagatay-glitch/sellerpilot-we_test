# sellerpilot.cloud

Düz HTML üreten küçük site. `main` dalına gönderim **canlı siteyi yayınlar**.

- `npm ci && npm run build` siteyi `dist/` klasörüne yazar, `npm test` bağlantıları ve kuralları denetler.
- Rakamlar ve fiyatlar yalnız `site/veri.mjs` dosyasındadır. Fiyat değişirse panelle aynı anda değişir.
- Sayfalar `site/sayfalar/`, ortak çerçeve `site/kabuk.mjs`, görünüm `public/site.css`.
- Blog yazıları `blogContent*.ts`, yasal metinler `site/yasal/` (sözleri değiştirilmez).
- `api/gorusme.js`: /kurumsal formunu e-posta ve Telegram'a iletir.

Metin kuralları: kaynağı ve tarihi olmayan rakam yazılmaz. «Ücretsiz deneme» ya da «X gün ücretsiz» yazılmaz. Toplam cevap ve müşteri sayısı yazılmaz. Müşteri mağazasının ve rakip markanın adı yazılmaz.
