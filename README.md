# AKRAN – Akıllı Kolay Randevu (Tanıtım Web Sitesi)

Randevuyla çalışan berber, kuaför, güzellik salonu ve benzeri işletmelere yönelik randevu yönetim platformu **AKRAN**'ın tanıtım web sitesidir.

| | |
|---|---|
| **Üniversite** | İstanbul Beykent Üniversitesi |
| **Bölüm** | Bilgisayar Mühendisliği |
| **Hazırlayan** | Mustafa Yancı |
| **Canlı site** | https://mustafaync.github.io/akran-web |
| **Uygulama (web sürümü)** | https://mustafaync.github.io/akran-mobil/ |
| **Uygulama kaynak kodu** | https://github.com/mustafaync/akran-mobil |

> **Not:** Bu site bir **tanıtım sitesidir**. Sunucu ve veritabanı henüz yoktur; web paneli ve mobil uygulama verileri kullanılan cihazda/tarayıcıda saklar ve birbirleriyle ortak değildir; randevu işlemleri [AKRAN mobil uygulaması](https://github.com/mustafaync/akran-mobil) prototipinde yer alır. Sitedeki bülten, iletişim ve canlı destek bölümleri **demo** amaçlıdır; girilen bilgiler hiçbir yere gönderilmez. Özellikler bölümünde listelenen özelliklerin bir kısmı (SMS, çevrimiçi ödeme, çok şube vb.) planlanan özelliklerdir.

## Özellikler

- **Ana sayfa:** Giriş bölümü, özellikler, nasıl çalışır (3 adım), fiyatlandırma, güvenlik ve hedef kullanıcılar, mobil uygulama bağlantısı, bülten ve alt bilgi
- **Blog sayfası** (`/blog`)
- **Ana sayfada Giriş Yap / Kayıt Ol butonları**
- **Web paneli** (`/panel`): Masaüstü için sol menü, üst bilgi çubuğu ve kontrol paneli (Genel Bakış) içeren arayüz. Giriş yapan kullanıcının rolüne göre müşteri veya işletme paneli açılır.
  - *Bildirimler:* Yeni randevu talebinde işletmeye; işletme onaylayınca/iptal edince müşteriye; müşteri iptal edince işletmeye bildirim düşer. Okunmamış bildirim sayısı menüde ve zil simgesinde görünür.
  - *Müşteri:* işletmeleri arama ve kategoriye göre filtreleme, işletme detayı, hizmet → çalışan → tarih → saat seçerek randevu alma, dolu saatte en yakın 3 boş saatin önerilmesi, kapalı günde ilk uygun zamanın önerilmesi, Randevularım (yaklaşan / geçmiş-iptal) ve iptal, profil düzenleme.
  - *İşletme:* gelen randevuları onaylama/iptal etme, "tamamlandı" ve "gelmedi" olarak işaretleme, çalışanlara göre günlük ve haftalık takvim, hizmet ekleme/düzenleme/silme, çalışan ekleme/düzenleme/silme (hangi hizmeti verdiği seçilebilir), işletme bilgilerini düzenleme, çalışma saatleri ve açık günler.
  - *Müşteri (ek):* hesabı silme; silinince geçmiş randevulardaki ad "Silinmiş kullanıcı" olarak değiştirilir.
  - *Sistem yöneticisi* (yonetici@akran.com, şifre: 123456): işletmeleri ve kullanıcıları listeler, pasifleştirir/aktifleştirir. Pasif işletme müşterilere gösterilmez, pasif kullanıcı giriş yapamaz.
  - Randevu algoritması (`src/lib/booking.ts`) mobil uygulamadaki ile aynı mantıktadır: aynı çalışana süresi çakışan randevu verilmez, kaydetmeden önce kontrol tekrar yapılır.
- **Giriş / kayıt sayfası** (`/login`): Demo hesaplarla (musteri@akran.com / isletme@akran.com, şifre: 123456) veya yeni kayıtla giriş yapılır. Sunucu olmadığı için hesaplar yalnızca kullanılan tarayıcının `localStorage` alanında tutulur; şifreler düz metin değil, kullanıcıya özel salt ile SHA-256 özeti olarak saklanır. Giriş sonrası web paneline yönlendirilir.
- **Yardım ve destek** (`/support`): SSS ve proje bilgilerinin yer aldığı iletişim sekmesi
- **Türkçe / İngilizce dil desteği:** Menüdeki TR / EN butonlarıyla anlık değişir; seçim tarayıcıda saklanır (varsayılan: Türkçe)
- **Çerez onayı:** Tercih `localStorage`'da saklanır
- **Duyarlı tasarım:** Telefon, tablet ve masaüstünde düzgün görünür

## Testler

```bash
npm test
```

`tests/booking.test.ts` dosyasında randevu çakışması, çalışma günü ve boş saat hesabı için basit testler vardır (aynı çalışana aynı saat ikinci kez verilmez, iptal edilen saat tekrar alınabilir vb.).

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
│   ├── login/page.tsx        # Giriş / kayıt ekranı
│   ├── panel/page.tsx        # Müşteri ve işletme paneli
│   └── support/page.tsx      # Yardım ve destek
├── components/panel/         # Panel ekranları (müşteri, işletme, ortak parçalar)
├── components/               # Navbar, Hero, Features, Pricing, Trust, CTA, Newsletter, Footer, CookieConsent, LiveChat
└── lib/
    ├── auth.ts               # Demo hesap sistemi (localStorage + SHA-256 şifre özeti)
    ├── booking.ts            # Akıllı randevu algoritması (çakışma, boş saatler, öneriler)
    ├── store.ts              # Örnek veriler ve panel verilerinin localStorage'da saklanması
    └── language-context.tsx  # TR/EN metinler ve dil durumu (React Context)
public/images/logo1.png       # Logo
.github/workflows/deploy.yml  # GitHub Pages yayın iş akışı
```

## Çoklu Dil Desteği Nasıl Çalışıyor?

Tüm metinler `src/lib/language-context.tsx` dosyasında `tr` ve `en` olarak iki nesnede tutulur. `LanguageProvider`, seçili dili React Context ile bütün sayfaya dağıtır. Bileşenler `useLanguage()` ile `t('hero.subtitle')` gibi çağrılarla metne ulaşır. Seçilen dil `localStorage`'a kaydedilir.

## Web ve Mobil Arasındaki Veri Paylaşımı (Mevcut Durum)

Web paneli ve mobil uygulama **aynı randevu algoritmasını ve aynı örnek verileri** kullanır, ancak şu anda **ortak bir sunucuya bağlı değildir**:

- Web paneli verileri tarayıcının `localStorage` alanında, mobil uygulama telefonun AsyncStorage alanında saklar.
- Bu nedenle mobilde açılan hesap webde, webde alınan randevu mobilde **henüz görünmez**.
- Ortak kullanım için ücretsiz katmanı olan bir arka uç (ör. Supabase: PostgreSQL + kimlik doğrulama + REST API) eklenmesi planlanmaktadır. Kodda veri işlemleri tek dosyada toplandığı için (`src/lib/store.ts`, `src/lib/auth.ts`; mobilde `src/services`) bu geçişte ekranların değişmesi gerekmez.

## Geliştirilebilecek Yönler

- Giriş sisteminin sunucuya taşınması (şifrelerin sunucuda bcrypt ile saklanması, oturum için token)
- Randevu alma ve işletme paneli için backend (veritabanı + API) ve mobil uygulamayla ortak veri
- Bülten, iletişim formu ve canlı desteğin gerçek bir servise bağlanması
- Blog yazılarının içeriklerinin eklenmesi

## Geliştirme Sürecine Dair Not

Bu projenin geliştirilmesinde kod yazımı ve dokümantasyon aşamalarında yapay zekâ destekli araçlardan yardım alınmıştır.
