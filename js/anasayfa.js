// ===== Ana sayfa: duyuru kartları ve modal =====

// 1) Kartların konulacağı boş kutuyu bul
var liste = document.getElementById("duyuru-listesi");

// 2) En yeni 5 duyuru için birer kart oluştur
//    (duyuru_veri.js yeniden eskiye sıralı olduğu için ilk 5 = en yeni 5)
for (var i = 0; i < 5; i++) {
    var d = duyurular[i];

    // Görseli olmayan duyuruda (ör. admin'den görselsiz eklenen) varsayılan görsel kullan
    var gorsel = d.gorsel;
    if (gorsel == undefined || gorsel == "") {
        gorsel = "img/duyurular/varsayilan.jpg";
    }

    // Kart: Eshopper'ın "cat-item" (kategori kartı) bileşenini baz alıyor
    liste.innerHTML +=
        '<div class="col-lg-4 col-md-6 mb-5">' +
            '<div class="cat-item mac-haber">' +
                '<p class="small text-white-50 mb-2">' + tarihYaz(d.tarih) + ' · ' + d.tur + '</p>' +
                '<a href="#" class="cat-img mac-haber-gorsel d-block mb-3" data-toggle="modal" data-target="#duyuruModal" onclick="duyuruAc(' + i + ')">' +
                    '<img class="img-fluid" src="' + gorsel + '" alt="' + d.baslik + '">' +
                '</a>' +
                '<h5 class="text-white mb-2">' + d.baslik + '</h5>' +
                '<p class="text-white-50 mb-4">' + d.ozet + '</p>' +
                '<a href="#" class="btn btn-primary py-2 px-4" data-toggle="modal" data-target="#duyuruModal" onclick="duyuruAc(' + i + ')">Devamını Oku</a>' +
            '</div>' +
        '</div>';
}

// 3) Bir karta tıklanınca modalın içini o duyurunun bilgisiyle doldur
function duyuruAc(sira) {
    var d = duyurular[sira];
    document.getElementById("duyuruModalBaslik").innerHTML = d.baslik;
    document.getElementById("duyuruModalTarih").innerHTML = tarihYaz(d.tarih) + " · " + d.tur;
    document.getElementById("duyuruModalIcerik").innerHTML = d.icerik;
    document.getElementById("duyuruModalEkler").innerHTML = ekleriYaz(d);
}
// 4) Yeni Gelenler: admin panelinden eklenen ürünler varsa en yeni 4 tanesini göster.
//    Hiç ürün eklenmediyse bölüm gizli kalır (HTML'de d-none ile başlıyor).
//    Kartı çizen kartIci() fonksiyonu urun_veri.js'te hazır, Ürünlerimiz sayfası da onu kullanıyor.
var yeniKayit = localStorage.getItem("mac_admin_urunler");
if (yeniKayit != null) {
    var yeniUrunler = JSON.parse(yeniKayit);          // admin en yenisini başa ekliyor
    var yeniKutu = document.getElementById("yeni-urunler");
    for (var y = 0; y < yeniUrunler.length && y < 4; y++) {
        yeniKutu.innerHTML += '<div class="col-lg-3 col-6 pb-1">' + kartIci(yeniUrunler[y]) + '</div>';
    }
    if (yeniUrunler.length > 0) {
        document.getElementById("yeni-gelenler").classList.remove("d-none");
    }
}
