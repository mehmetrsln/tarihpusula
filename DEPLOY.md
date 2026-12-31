# TarihPusula — Ücretsiz İnternet Sitesi Yayınlama Rehberi

Bu proje modern bir **Vite + React + TypeScript** statik web uygulamasıdır. Aşağıdaki yöntemlerden biriyle **2 dakikada tamamen ücretsiz** olarak internette yayına alabilirsiniz.

---

## Seçenek 1: Vercel (En Hızlı — Önerilen)

1. Projeyi GitHub'a yükleyin (veya doğrudan Vercel CLI kullanın):
   ```bash
   npx vercel
   ```
2. Veya [vercel.com](https://vercel.com) üzerinden ücretsiz hesap açıp **Add New Project** → GitHub reponuzu seçin.
3. Build ayarları otomatik algılanır (`npm run build`, çıktı klasörü: `dist`). `vercel.json` dosyası hazır durumdadır.
4. **Deploy** tuşuna basın — birkaç saniye içinde `https://tarihpusula.vercel.app` gibi paylaşılabilir bir link alırsınız!
5. İsterseniz daha sonra kendi alan adınızı (ör. `tarihpusula.com`) Vercel ayarlarından ücretsiz SSL ile bağlayabilirsiniz.

---

## Seçenek 2: Netlify (Sürükle-Bırak ile Anında Yayın)

1. Terminalde derleme alın:
   ```bash
   npm run build
   ```
2. [app.netlify.com/drop](https://app.netlify.com/drop) sayfasını açın.
3. Proje içindeki `dist` klasörünü tarayıcıya sürükleyip bırakın — siteniz anında yayında!

---

## Gerçek Kullanıcılardan Geri Bildirim Toplamak

- Şu anki **Geri Bildirim** penceresi tarayıcıda (`localStorage`) çalışır.
- Yayına aldıktan sonra gelen tüm oyları ve e-postaları doğrudan kendi e-postanıza veya Google Sheets'e düşürmek için [Formspree](https://formspree.io) (ücretsiz) veya [Supabase](https://supabase.com) bağlayabiliriz.
