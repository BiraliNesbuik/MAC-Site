// ===== Ana sayfa: duyuru kartları ve modal =====

// 1) Kartların konulacağı boş kutuyu bul
var liste = document.getElementById("duyuru-listesi");

// 2) En yeni 5 duyuru için birer kart oluştur
//    (duyuru_veri.js yeniden eskiye sıralı olduğu için ilk 5 = en yeni 5)
for (var i = 0; i < 5; i++) {
    var d = duyurular[i];

    liste.innerHTML +=
        '<div class="col-lg-4 col-md-6 mb-4">' +
            '<a href="#" class="mac-duyuru-kart" data-toggle="modal" data-target="#duyuruModal" onclick="duyuruAc(' + i + ')">' +
                '<span class="mac-duyuru-tur">' + d.tur + '</span>' +
                '<h5 class="mt-3">' + d.baslik + '</h5>' +
                '<p>' + d.ozet + '</p>' +
                '<small class="text-muted">' + tarihYaz(d.tarih) + '</small>' +
            '</a>' +
        '</div>';
}

// 3) Bir karta tıklanınca modalın içini o duyurunun bilgisiyle doldur
function duyuruAc(sira) {
    var d = duyurular[sira];
    document.getElementById("duyuruModalBaslik").innerHTML = d.baslik;
    document.getElementById("duyuruModalTarih").innerHTML = tarihYaz(d.tarih) + " · " + d.tur;
    document.getElementById("duyuruModalIcerik").innerHTML = d.icerik;
}