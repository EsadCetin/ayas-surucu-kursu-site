# Ayaş Sürücü Kursu

Kurumsal web sitesi. Next.js 15.5, React, TypeScript, Tailwind CSS. Öğrenci paneli ayrı bir uygulamadır.

## Yerel çalışma

Node.js 22 ile çalıştırabilirsiniz. Proje kökünde `npm ci` ve `npm run dev` komutlarını sırayla çalıştırıp [yerel siteyi](http://localhost:3000) açın. Üretim sürümünü denemek için geliştirme sunucusunu durdurun, `npm run build` ve ardından `npm start` çalıştırın.

## İçerik yönetimi

- `components/data.ts` dosyasında iletişim bilgileri, kurslar, kayıt süreci, sık sorulan sorular ve ders videoları bulunur.
- `components/GoogleReviews.tsx` seçilmiş Google yorumlarının sabit bir kopyasını içerir. Güncel yorumlar için harita bağlantısı kullanılır.
- `components/Enquiry.tsx` içinde seçilen eğitim için WhatsApp mesajı hazırlanır. Kullanıcı gönderene kadar kursa mesaj iletilmez. Site kayıt bilgisi saklamaz.
- `app/uygulama/page.tsx` telefonları işletim sistemine uygun mağaza sayfasına yönlendirir. Mağaza adresleri değişirse `public/images/exam-*.png` QR görsellerini ve iOS uygulama kimliğini de kontrol edin.
- Ana sayfa içeriği `app/page.tsx`, ortak stiller `app/site.css`, `app/sabah.css` ve `app/globals.css` içindedir. Araç ve ders görselleri `public/images/ayas-gun.webp` ile `public/images/yolda.webp` dosyalarındadır.

## Yayından önce

Kurs bilgilerini, sınav ve kayıt adımlarını, telefonları, haritayı ve öğrenci bağlantılarını kontrol edin. Mobil mağaza yönlendirmelerini gerçek Android ve iOS cihazlarda deneyin. Videolar, harita, öğrenci paneli ve mesajlaşma harici hizmetlerdir.

## Mobil sürüm • V8

- Dönem otomatik olarak Türkiye saatine göre hesaplanır. Son gün ayın 10’udur. Hafta sonuna denk gelirse takip eden ilk iş günü de kayıt alınır. Ertesi gün saat 00.00’da yeni gruba geçilir. Duyuruyu ana sayfada ve kayıt rehberinde aynı bileşen üretir.
- Hareketli bayram günleri için tarayıcının Ümmü’l-Kurâ takvimi yaklaşık olarak kullanılır. Türkiye’deki resmî takvimle fark veya ek idari tatil varsa components/term.ts içindeki overrides listesinde YYYY-MM-DD anahtarına true (kapalı) veya false (açık) verilebilir. Hafta sonu daima kapalıdır. Normal aylarda elle değişiklik gerekmez.
- Dönem testleri için Node.js 22.13 ve üzeriyle `node --experimental-strip-types tests/term.mjs` çalıştırın.
- Mobil kısayollar, kartlar ve dönem duyurusu components/Mobile.tsx dosyasındadır. Toplu taşıma düğmesi Google Haritalar’a kursun koordinatlarını gönderir. Hat ve sefer bilgilerini Google Haritalar sağlar.
