// ===== Tüm Duyurular sayfası: bütün duyurular, yeniden eskiye =====
// duyuru_veri.js zaten yeniden eskiye sıralı. O yüzden listeyi baştan sona
// gezmemiz yeterli, ayrıca sıralama yapmıyoruz.

var liste = document.getElementById("tum-duyurular");

for (var i = 0; i < duyurular.length; i++) {
    var d = duyurular[i];

    // Görseli olmayan duyuruda varsayılan görsel (ana sayfadaki kuralın aynısı)
    var gorsel = d.gorsel;
    if (gorsel == undefined || gorsel == "") {
        gorsel = "img/duyurular/varsayilan.jpg";
    }

    // Bir satır: solda görsel, sağda yazı. Aralarında sadece ince bir çizgi var, kutu yok.
    liste.innerHTML +=
        '<div class="row align-items-center pb-4 mb-4 border-bottom">' +
            '<div class="col-md-4 mb-3 mb-md-0">' +
                '<a href="#" class="mac-haber-gorsel d-block" data-toggle="modal" data-target="#duyuruModal" onclick="duyuruAc(' + i + ')">' +
                    '<img class="img-fluid" src="' + gorsel + '" alt="' + d.baslik + '">' +
                '</a>' +
            '</div>' +
            '<div class="col-md-8">' +
                '<p class="small text-muted mb-2">' + tarihYaz(d.tarih) + ' · ' + d.tur + '</p>' +
                '<h4 class="font-weight-semi-bold mb-2">' + d.baslik + '</h4>' +
                '<p class="mb-4">' + d.ozet + '</p>' +
                '<a href="#" class="btn btn-primary py-2 px-4" data-toggle="modal" data-target="#duyuruModal" onclick="duyuruAc(' + i + ')">Devamını Oku</a>' +
            '</div>' +
        '</div>';
}

// Modalı seçilen duyurunun bilgisiyle doldur (ana sayfadakiyle aynı fonksiyon)
function duyuruAc(sira) {
    var d = duyurular[sira];
    document.getElementById("duyuruModalBaslik").innerHTML = d.baslik;
    document.getElementById("duyuruModalTarih").innerHTML = tarihYaz(d.tarih) + " · " + d.tur;
    document.getElementById("duyuruModalIcerik").innerHTML = d.icerik;
    document.getElementById("duyuruModalEkler").innerHTML = ekleriYaz(d);
}
