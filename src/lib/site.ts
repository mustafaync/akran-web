// Site genelinde kullanılan sabit bilgiler ve içerik verileri.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://mustafaync.github.io/akran-web').replace(/\/$/, '')
export const BASE_PATH = process.env.PAGES_BASE_PATH || ''
export const SUPABASE_REST = 'https://ansygndkzjrvrjuxiloc.supabase.co/rest/v1'
export const SUPABASE_KEY = 'sb_publishable_oUES1vA9K5M4JUUWjkuqKA_D_m4hpx-'

// Türkçe karakterleri URL uyumlu hale getirir: "Işıltı Güzellik" -> "isilti-guzellik"
export function slugify(text: string): string {
  return text
    .replace(/İ/g, 'i').replace(/I/g, 'i').replace(/ı/g, 'i')
    .toLocaleLowerCase('tr')
    .replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ç/g, 'c')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export const NAV = [
  { href: '/', label: 'Ana Sayfa' },
  { href: '/ozellikler/', label: 'Özellikler' },
  { href: '/nasil-calisir/', label: 'Nasıl Çalışır?' },
  { href: '/isletmeler/', label: 'İşletmeler' },
  { href: '/sektorler/', label: 'Sektörler' },
  { href: '/fiyatlandirma/', label: 'Fiyatlandırma' },
  { href: '/sss/', label: 'SSS' },
  { href: '/iletisim/', label: 'İletişim' },
]

export interface Sector {
  slug: string
  name: string
  title: string
  intro: string
  needs: string[]
  examples: string[]
}

export const SECTORS: Sector[] = [
  { slug: 'berber', name: 'Erkek Berberi', title: 'Berber Randevu Sistemi', intro: 'Koltuk başına randevu yönetimi, sıra beklemeyen müşteriler ve telefonla dolmayan bir dükkân için.', needs: ['Her usta için ayrı takvim', 'Kısa süreli hizmetlerin (kesim, sakal) hızlı planlanması', 'Aynı saate iki randevunun yazılmasının engellenmesi'], examples: ['Saç kesimi 30 dk, sakal 30 dk, birlikte 60 dk olarak tanımlanır.', 'Müşteri ustasını seçer ya da "fark etmez" der.', 'Dolu saatler müşteriye hiç gösterilmez.'] },
  { slug: 'kuafor', name: 'Kadın Kuaförü', title: 'Kuaför Randevu Sistemi', intro: 'Boya, fön ve bakım gibi uzun süren hizmetlerin takvimde doğru yer kaplaması için.', needs: ['Saatler süren hizmetler için uzun süre tanımı', 'Çalışana göre hizmet yetkilendirmesi', 'Randevu iptalinde saatin yeniden açılması'], examples: ['Saç boyama 120 dk olarak tanımlanır, takvimde iki saat kapanır.', 'Yalnızca boya yapabilen çalışan sadece o hizmette listelenir.', 'İptal edilen saat başka müşteriye açılır.'] },
  { slug: 'guzellik-merkezi', name: 'Güzellik Merkezi', title: 'Güzellik Merkezi Randevu Programı', intro: 'Cilt bakımı, kaş tasarımı ve manikür gibi farklı sürelerde hizmet veren merkezler için.', needs: ['Farklı süre ve fiyatlı hizmet listesi', 'Uzman bazlı randevu', 'Müşteri bildirimleri'], examples: ['Cilt bakımı 60 dk, kaş tasarımı 30 dk olarak ayrı hizmet olur.', 'Müşteri randevularını panelinde görür.', 'İşletme günlük listeyi panelden takip eder.'] },
  { slug: 'nail-art', name: 'Nail Art', title: 'Nail Art Randevu Sistemi', intro: 'Tırnak bakımı ve tasarımı yapan stüdyolarda süre planlaması için.', needs: ['Hizmet süresine göre takvim', 'Uzmana özel randevu', 'İptal ve değişiklik yönetimi'], examples: ['Manikür ve protez tırnak ayrı sürelerle tanımlanır.', 'Uzman seçilerek randevu alınır.', 'Müşteri randevusunu panelinden iptal edebilir.'] },
  { slug: 'spa-masaj', name: 'Spa ve Masaj', title: 'Spa ve Masaj Salonu Randevu Sistemi', intro: 'Seans bazlı çalışan salonlarda doluluğu düzenli yönetmek için.', needs: ['Seans sürelerine uygun takvim', 'Terapist bazlı planlama', 'Randevu durum takibi'], examples: ['Masaj seansı 60 veya 90 dk olarak tanımlanır.', 'Terapist seçimi randevu sırasında yapılır.', 'Randevu durumu bekliyor, onaylandı, tamamlandı olarak izlenir.'] },
  { slug: 'oto-yikama', name: 'Oto Yıkama', title: 'Oto Yıkama Randevu Sistemi', intro: 'Yıkama ve detaylı temizlik işlerinde yoğunluğu saatlere yaymak için.', needs: ['İş süresine göre slot', 'Yoğun saatlerin dağıtılması', 'Basit müşteri kaydı'], examples: ['İç-dış yıkama ve detaylı temizlik ayrı hizmet olur.', 'Müşteri uygun saati kendisi seçer.', 'İşletme günlük iş listesini panelde görür.'] },
  { slug: 'oto-bakim', name: 'Oto Bakım Servisi', title: 'Oto Bakım Servisi Randevu Sistemi', intro: 'Bakım ve servis girişlerinde atölye kapasitesini düzenli kullanmak için.', needs: ['Uzun süreli işler için takvim', 'Usta bazlı iş planı', 'Randevu geçmişi'], examples: ['Periyodik bakım için süre tanımlanır.', 'Müşteri uygun gün ve saatte randevu alır.', 'Geçmiş randevular müşteri panelinde durur.'] },
  { slug: 'spor-egitmeni', name: 'Spor Eğitmenleri', title: 'Spor Eğitmeni Randevu Sistemi', intro: 'Birebir antrenman veren eğitmenlerin seanslarını düzenlemek için.', needs: ['Seans bazlı takvim', 'Çalışma saatleri ve kapalı günler', 'Kolay iptal'], examples: ['Antrenman 60 dk olarak tanımlanır.', 'Eğitmen çalışma günlerini belirler.', 'Müşteri uygun saati seçer.'] },
  { slug: 'fotograf-studyosu', name: 'Fotoğraf Stüdyoları', title: 'Fotoğraf Stüdyosu Randevu Sistemi', intro: 'Çekim seanslarını çakışmadan planlamak isteyen stüdyolar için.', needs: ['Çekim süresine göre rezervasyon', 'Çakışma engelleme', 'Müşteri bilgisi toplama'], examples: ['Portre ve ürün çekimi ayrı hizmettir.', 'Dolu saatler seçilemez.', 'İşletme tüm çekimleri panelden görür.'] },
  { slug: 'danismanlik', name: 'Danışmanlık Hizmetleri', title: 'Danışmanlık Randevu Sistemi', intro: 'Görüşme bazlı çalışan danışmanlar için düzenli bir takvim.', needs: ['Görüşme süresi tanımı', 'Müsaitlik saatleri', 'Randevu hatırlatma altyapısı'], examples: ['İlk görüşme 30 dk, devam görüşmesi 60 dk olur.', 'Danışman çalışma saatlerini belirler.', 'Müşteri randevusunu panelinden izler.'] },
  { slug: 'ozel-ders', name: 'Özel Ders Verenler', title: 'Özel Ders Randevu Sistemi', intro: 'Ders saatlerini öğrencilerle çakıştırmadan yönetmek için.', needs: ['Ders süresine göre takvim', 'Haftalık çalışma günleri', 'Öğrenci randevu geçmişi'], examples: ['Ders 60 dk olarak tanımlanır.', 'Öğrenci boş saati seçer.', 'Öğretmen programını panelden izler.'] },
]

export const FAQ: { q: string; a: string }[] = [
  { q: 'AKRAN nedir?', a: 'AKRAN (Akıllı Kolay Randevu), randevuyla çalışan işletmelerin randevularını çevrimiçi yönetmesini ve müşterilerin tarayıcıdan randevu almasını sağlayan bir sistemdir.' },
  { q: 'Kullanmak ücretli mi?', a: 'Şu anda AKRAN ücretsizdir. Ücretli paketler henüz yayında değildir ve herhangi bir ücret tahsil edilmemektedir.' },
  { q: 'Uygulama indirmem gerekiyor mu?', a: 'Hayır. Web sitesi bilgisayar, tablet ve telefon tarayıcısında çalışır. Ayrıca ayrı bir Android uygulaması da bulunmaktadır.' },
  { q: 'Aynı saate iki randevu alınabilir mi?', a: 'Aynı çalışan için zamanı çakışan iki randevu veritabanı seviyesinde engellenir. Eş zamanlı isteklerde de kural geçerlidir.' },
  { q: 'Randevumu nasıl iptal ederim?', a: 'Giriş yaptıktan sonra müşteri panelindeki Randevularım bölümünden iptal edebilirsiniz.' },
  { q: 'E-posta doğrulaması neden var?', a: 'Hesapların gerçek e-posta adresleriyle açılması için kayıttan sonra e-postanıza bir doğrulama bağlantısı gönderilir.' },
  { q: 'İşletmemi nasıl eklerim?', a: 'Kayıt sayfasında “İşletme hesabı”nı seçip işletme adınızı, kategorinizi ve adresinizi girerek hesap açabilirsiniz. E-posta doğrulamasından sonra panelden hizmetlerinizi, çalışanlarınızı ve çalışma saatlerinizi ekleyebilirsiniz.' },
  { q: 'WhatsApp ve SMS hatırlatması var mı?', a: 'Henüz yok. Site içi bildirimler vardır; WhatsApp ve SMS gibi harici servisler için API anahtarı ve onay gerektiği için bu özellikler yayında değildir.' },
]

export const LEGAL_NOTE = 'Bu metin bir taslaktır ve yayına alınmadan önce hukuki olarak incelenmelidir.'
