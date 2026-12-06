# AKRAN – Akıllı Kolay Randevu (Tanıtım Web Sitesi)

Randevuyla çalışan berber, kuaför, güzellik salonu ve benzeri işletmelere yönelik randevu yönetim platformu **AKRAN**'ın tanıtım web sitesidir.

| | |
|---|---|
| **Üniversite** | İstanbul Beykent Üniversitesi |
| **Bölüm** | Bilgisayar Mühendisliği |
| **Hazırlayanlar** | Mustafa Yancı, Mustafa Ata |
| **Danışman** | Fuat Candan |
| **Canlı site** | https://mustafaync.github.io/akran-web |
| **Uygulama (web sürümü)** | https://mustafaync.github.io/akran-mobil/ |
| **Uygulama kaynak kodu** | https://github.com/mustafaync/akran-mobil |

> **Not:** Bu site bir **tanıtım sitesidir**. Randevu oluşturma ve veritabanı bu projede bulunmaz; randevu işlemleri [AKRAN mobil uygulaması](https://github.com/mustafaync/akran-mobil) prototipinde yer alır. Sitedeki bülten, iletişim ve canlı destek bölümleri **demo** amaçlıdır; girilen bilgiler hiçbir yere gönderilmez. Özellikler bölümünde listelenen özelliklerin bir kısmı (SMS, çevrimiçi ödeme, çok şube vb.) planlanan özelliklerdir.

## Özellikler

- **Ana sayfa:** Giriş bölümü, özellikler, nasıl çalışır (3 adım), fiyatlandırma, güvenlik ve hedef kullanıcılar, mobil uygulama bağlantısı, bülten ve alt bilgi
- **Blog sayfası** (`/blog`)
- **Giriş / kayıt sayfası** (`/login`): Demo hesaplarla (musteri@akran.com / isletme@akran.com, şifre: 123456) veya yeni kayıtla giriş yapılır. Sunucu olmadığı için hesaplar yalnızca kullanılan tarayıcının `localStorage` alanında tutulur; şifreler düz metin değil, kullanıcıya özel salt ile SHA-256 özeti olarak saklanır. Giriş sonrası "Hesabım" ekranı gösterilir; buradan uygulamanın web sürümü açılabilir. Randevu işlemleri uygulamadadır.
- **Yardım ve destek** (`/support`): SSS ve proje bilgilerinin yer aldığı iletişim sekmesi
- **Türkçe / İngilizce dil desteği:** Menüdeki TR / EN butonlarıyla anlık değişir; seçim tarayıcıda saklanır (varsayılan: Türkçe)
- **Çerez onayı:** Tercih `localStorage`'da saklanır
- **Duyarlı tasarım:** Telefon, tablet ve masaüstünde düzgün görünür

## Kullanılan Teknolojiler

| Teknoloji | Kullanım amacı |
|---|---|
| [Next.js 14](https://nextjs.org/) (App Router) | Sayfa yapısı, yönlendirme ve statik site çıktısı |
| React 18 | Arayüz bileşenleri |
| TypeScript | Tip güvenliği |
| Tailwind CSS | Stil ve duyarlı tasarım |
| ESLint | Kod kalitesi kontrolü |
| GitHub Pages + GitHub Actions | Ücretsiz yayınlama |

## Kurulum ve Çalıştırma

Bilgisayarda [Node.js](https://nodejs.org/) 18 veya üzeri kurulu olmalıdır.

```bash
npm install        # bağımlılıkları yükle
npm run dev        # geliştirme sunucusu: http://localhost:3000
npm run build      # statik site çıktısı (out/ klasörü)
npm run lint       # kod kontrolü
```

## Yayınlama (GitHub Pages)

Site, `main` dalına yapılan her yüklemede `.github/workflows/deploy.yml` dosyasındaki GitHub Actions iş akışı ile otomatik olarak derlenir ve **https://mustafaync.github.io/akran-web** adresinde yayınlanır.

- `next.config.js` içinde `output: 'export'` ile statik HTML çıktısı alınır.
- Site bir alt klasörde (`/akran-web`) yayınlandığı için derleme sırasında `PAGES_BASE_PATH=/akran-web` verilir. Yerelde bu değer boştur.

## Proje Yapısı

```
src/
├── app/
│   ├── layout.tsx            # Ana şablon, dil sağlayıcısı
│   ├── page.tsx              # Ana sayfa
│   ├── globals.css           # Genel stiller
│   ├── blog/page.tsx         # Blog sayfası
│   ├── login/page.tsx        # Giriş / kayıt ve Hesabım ekranı
│   └── support/page.tsx      # Yardım ve destek
├── components/               # Navbar, Hero, Features, Pricing, Trust, CTA, Newsletter, Footer, CookieConsent, LiveChat
└── lib/
    ├── auth.ts               # Demo hesap sistemi (localStorage + SHA-256 şifre özeti)
    └── language-context.tsx  # TR/EN metinler ve dil durumu (React Context)
public/images/logo1.png       # Logo
.github/workflows/deploy.yml  # GitHub Pages yayın iş akışı
```

## Çoklu Dil Desteği Nasıl Çalışıyor?

Tüm metinler `src/lib/language-context.tsx` dosyasında `tr` ve `en` olarak iki nesnede tutulur. `LanguageProvider`, seçili dili React Context ile bütün sayfaya dağıtır. Bileşenler `useLanguage()` ile `t('hero.subtitle')` gibi çağrılarla metne ulaşır. Seçilen dil `localStorage`'a kaydedilir.

## Geliştirilebilecek Yönler

- Giriş sisteminin sunucuya taşınması (şifrelerin sunucuda bcrypt ile saklanması, oturum için token)
- Randevu alma ve işletme paneli için backend (veritabanı + API) ve mobil uygulamayla ortak veri
- Bülten, iletişim formu ve canlı desteğin gerçek bir servise bağlanması
- Blog yazılarının içeriklerinin eklenmesi

## Geliştirme Sürecine Dair Not

Bu projenin geliştirilmesinde kod yazımı ve dokümantasyon aşamalarında yapay zekâ destekli araçlardan yardım alınmıştır.
