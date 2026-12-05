// MAÇ'ın "veritabanı": sunucu olmadığı için veriyi bir JS dizisinde tutuyoruz.
// index.html, duyurular.html ve admin.html bu listeyi okuyacak.
// SIRALAMA KURALI: en yeni duyuru en üstte. Yeni duyuru eklerken listenin BAŞINA ekle.

const duyurular = [
    {
        id: "dnd-masasi",
        tarih: "2026-12-04",
        tur: "Etkinlik",
        gorsel: "img/duyurular/dnd.jpg",
        baslik: "Her cuma D&D masası: sen de katıl!",
        ozet: "Her cuma 19:00'da mağazamızda Dungeons & Dragons oynuyoruz. Hiç oynamadıysan da gel. Öğretiriz :)",
        icerik: "Her cuma 19:00–23:00 arasında Kadıköy mağazamızın okuma köşesinde Dungeons & Dragons masası kuruyoruz. Yeni başlayanlar için hazır karakterler ve zarlar bizden, kuralları oyun içinde öğretiyoruz. Masa 6 kişilik, yerini ayırtmak için İletişim sayfasından bize yazabilirsin. Katılım ücretsiz."
    },
    {
        id: "cosplay-atolyesi",
        tarih: "2026-12-02",
        tur: "Etkinlik",
        gorsel: "img/duyurular/cosplay.jpg",
        baslik: "Cosplay atölyesi: kendi aksesuarını yap",
        ozet: "13 Aralık Cumartesi 13:00–17:00. EVA köpüğü ve kumaşla kendi cosplay aksesuarını tasarla.",
        icerik: "Cosplay sezonuna hazırlık için aksesuar atölyesi düzenliyoruz. EVA köpüğü ve kumaşla kalkan, taç ya da maske gibi bir aksesuarı baştan sona birlikte yapacağız. Bütün malzemeler ücrete dahil, atölye sonunda ürün senin. Kontenjan 12 kişi."
    },
    {
        id: "cizgi-roman-sohbet",
        tarih: "2026-11-28",
        tur: "Etkinlik",
        gorsel: "img/duyurular/sohbet.jpg",
        baslik: "Çizgi roman sohbet günü: Watchmen",
        ozet: "19 Aralık Cumartesi 16:00'da Alan Moore'un Watchmen'ini konuşuyoruz. Çay ve kahve bizden.",
        icerik: "Ayın çizgi roman sohbetinde Alan Moore ve Dave Gibbons'ın Watchmen'i masada. Hikâyenin katmanlarını, karakterleri ve çizgi roman tarihindeki yerini birlikte konuşacağız. Okumadıysan da gel, sohbet sonunda Watchmen'de %10 indirim var."
    },
    {
        id: "takas-gunu",
        tarih: "2026-11-24",
        tur: "Etkinlik",
        gorsel: "img/duyurular/takas.jpg",
        baslik: "Manga ve çizgi roman takas günü",
        ozet: "20 Aralık Pazar 14:00–18:00. Okuduğun ciltleri getir, hem yeni insanlarla tanış hem de yeni çizgi romanlar edin.",
        icerik: "Yılın son takas gününde rafında bekleyen ciltleri getir, başka okurların ciltleriyle değiştir. Takasa getirdiğin her cilt için mağazada geçerli %5 indirim kuponu veriyoruz. Manga, çizgi roman ve artbook getirebilirsin. Kayıt gerekmez."
    },
    {
        id: "cizim-atolyesi",
        tarih: "2026-11-20",
        tur: "Etkinlik",
        gorsel: "img/duyurular/cizim.jpg",
        baslik: "Ücretsiz manga çizim atölyesi",
        ozet: "27 Aralık Cumartesi 14:00'te temel manga çizim teknikleri dersimiz olacak. Seni de bekliyoruz.",
        icerik: "Etkinlik & Atölye Birimimizin düzenlediği temel manga çizimi atölyesi 27 Aralık Cumartesi 14:00–16:30 arasında Kadıköy mağazamızda. Karakter yüz oranları, ifade çizimi ve panel düzeni işlenecek. Kâğıt ve kalemler bizden, katılım ücretsiz."
    }
];

// Admin panelinden eklenen duyurular listenin BAŞINA eklenir.
// Admin her zaman bugünün tarihiyle eklediği için "yeniden eskiye" kuralı bozulmaz:
// ana sayfa ilk 5'i, Duyurular sayfası hepsini aynı sırayla gösterir.
var adminDuyuruKaydi = localStorage.getItem("mac_admin_duyurular");
if (adminDuyuruKaydi != null) {
    var adminDuyurulari = JSON.parse(adminDuyuruKaydi);
    for (var ad2 = adminDuyurulari.length - 1; ad2 >= 0; ad2--) {
        duyurular.unshift(adminDuyurulari[ad2]);
    }
}

// Duyurunun PDF / Word eki varsa modalda indirme butonu olarak göster.
// d.pdf = { ad: "program.pdf", veri: "data:application/pdf;base64,..." }
// "download" özelliği, tıklanınca dosyanın açılmak yerine bu adla indirilmesini sağlar.
function ekleriYaz(d) {
    var html = "";
    if (d.pdf) {
        html += '<a class="btn border mr-2 mb-2" href="' + d.pdf.veri + '" download="' + d.pdf.ad + '">' +
                '<i class="fas fa-file-pdf text-primary mr-2"></i>' + d.pdf.ad + '</a>';
    }
    if (d.word) {
        html += '<a class="btn border mr-2 mb-2" href="' + d.word.veri + '" download="' + d.word.ad + '">' +
                '<i class="fas fa-file-word text-primary mr-2"></i>' + d.word.ad + '</a>';
    }
    if (html != "") {
        html = '<p class="font-weight-semi-bold mt-4 mb-2">Ekler</p>' + html;
    }
    return html;
}

// "2026-11-21" biçimindeki tarihi "21.11.2026" biçimine çevirir
function tarihYaz(tarih) {
    var parcalar = tarih.split("-");   // ["2026", "11", "21"]
    return parcalar[2] + "." + parcalar[1] + "." + parcalar[0];
}