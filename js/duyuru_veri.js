// MAÇ'ın "veritabanı": sunucu olmadığı için veriyi bir JS dizisinde tutuyoruz.
// index.html, duyurular.html ve admin.html bu listeyi okuyacak.
// SIRALAMA KURALI: en yeni duyuru en üstte. Yeni duyuru eklerken listenin BAŞINA ekle.

const duyurular = [
    {
        id: "hosgeldin-kuponu",
        tarih: "2026-11-21",
        tur: "Kampanya",
        baslik: "Hoş geldin kuponu: ilk siparişine 75 TL indirim",
        ozet: "HOSGELDIN koduyla 500 TL ve üzeri ilk siparişinde 75 TL indirim.",
        icerik: "MAÇ'ta ilk alışverişini yapacak okurlarımıza özel: sepette HOSGELDIN kodunu gir, 500 TL ve üzeri ilk siparişinde 75 TL indirim kazan. Kod yalnızca ilk siparişte geçerlidir ve kasım manga festivali indirimiyle birlikte kullanılabilir."
    },
    {
        id: "okuma-kulubu-chainsaw",
        tarih: "2026-11-20",
        tur: "Etkinlik",
        baslik: "Manga okuma kulübü: Chainsaw Man",
        ozet: "2 Aralık Çarşamba 19:00'da serinin ilk cildini birlikte tartışıyoruz.",
        icerik: "Aylık okuma kulübümüzün bu ayki konuğu Chainsaw Man. Serinin ilk cildini, Denji'nin hikâyesini ve Tatsuki Fujimoto'nun anlatım dilini birlikte konuşacağız. Kitabı okumadıysan da gelebilirsin. Çay ve kahve bizden."
    },
    {
        id: "kasim-manga-festivali",
        tarih: "2026-11-18",
        tur: "Kampanya",
        baslik: "Kasım manga festivali: tüm mangalarda %20 indirim",
        ozet: "18–30 Kasım arasında tüm manga ciltlerinde %20 indirim. 3 cilt alana ayraç seti hediye!",
        icerik: "Yılın en büyük manga kampanyası başladı! 18–30 Kasım tarihleri arasında hem sitemizde hem Kadıköy mağazamızda tüm manga ciltlerinde %20 indirim uygulanıyor. Aynı siparişte 3 veya daha fazla cilt alan okurlarımıza 6'lı manga ayraç seti hediye. İndirim sepette otomatik uygulanır."
    },
    {
        id: "chainsaw-man-on-siparis",
        tarih: "2026-11-12",
        tur: "Yeni Ürün",
        baslik: "Chainsaw Man'in yeni cildi ön siparişte",
        ozet: "Yeni Türkçe cilt aralık başında raflarda. Ön sipariş verenlere kartpostal hediye.",
        icerik: "Chainsaw Man'in yeni Türkçe cildi için ön siparişler açıldı. Kitap aralık ayının ilk haftasında raflarda olacak. Ön sipariş veren okurlarımıza MAÇ'a özel çift taraflı kartpostal hediye ediyoruz."
    },
    {
        id: "cizim-atolyesi",
        tarih: "2026-11-05",
        tur: "Etkinlik",
        baslik: "Ücretsiz manga çizim atölyesi",
        ozet: "28 Kasım Cumartesi 14:00'te temel manga çizim teknikleri atölyesi. Kontenjan 20 kişi.",
        icerik: "Etkinlik & Atölye Birimimizin düzenlediği temel manga çizimi atölyesi 28 Kasım Cumartesi 14:00–16:30 arasında Kadıköy mağazamızda yapılacak. Karakter yüz oranları, ifade çizimi ve panel düzeni işlenecek. Kâğıt ve kalemler bizden. Katılım ücretsiz."
    },
    {
        id: "ucretsiz-kargo-500",
        tarih: "2026-10-28",
        tur: "Duyuru",
        baslik: "Ücretsiz kargo limiti 500 TL'ye düştü",
        ozet: "Artık 500 TL ve üzeri tüm siparişlerde kargo bizden.",
        icerik: "Okurlarımızdan gelen talepler doğrultusunda ücretsiz kargo limitini 750 TL'den 500 TL'ye indirdik. Tüm siparişler, kitap köşeleri ezilmesin diye karton köşe koruyucularla ve sağlam kutularda gönderilmeye devam ediyor."
    },
    {
        id: "aksesuar-rafi",
        tarih: "2026-10-15",
        tur: "Yeni Ürün",
        baslik: "Aksesuar rafımız genişledi",
        ozet: "Akatsuki kolye, ayraç setleri ve Hasır Şapka replikası artık stoklarımızda.",
        icerik: "Koleksiyoncu okurlarımız için aksesuar rafımızı genişlettik. Akatsuki Bulut Kolye, 6'lı Manga Ayraç Seti ve Hasır Şapka Replika artık hem mağazamızda hem sitemizde. Önümüzdeki aylarda figür ve poster koleksiyonları da eklenecek."
    }
];

// "2026-11-21" biçimindeki tarihi "21.11.2026" biçimine çevirir
function tarihYaz(tarih) {
    var parcalar = tarih.split("-");   // ["2026", "11", "21"]
    return parcalar[2] + "." + parcalar[1] + "." + parcalar[0];
}