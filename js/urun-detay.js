// ===== Ürün detay sayfası =====
// Adresteki ?id= değerine göre ürünü urun_veri.js'ten bulur ve sayfayı doldurur.
// Örnek: urun-detay.html?id=naruto-1

var urunId = new URLSearchParams(window.location.search).get("id");
var urun = urunBul(urunId);

if (urun == null) {
    // Ürün bulunamadı: içeriği gizle, uyarı göster
    document.getElementById("detay-bolum").innerHTML =
        '<div class="text-center py-5"><h4 class="mb-3">Ürün bulunamadı</h4>' +
        '<a href="urunler.html" class="btn btn-primary py-2 px-4">Tüm Ürünler</a></div>';
} else {
    // Sekme başlığı
    document.title = urun.ad + " | MAÇ";

    // Görsel (dosya yoksa varsayılan görsel)
    var gorsel = document.getElementById("detay-gorsel");
    gorsel.src = urun.gorsel;
    gorsel.alt = urun.ad + " kapağı";

    // Sağ taraf: ad, yıldızlar, fiyat, özet, bilgiler
    document.getElementById("detay-ad").innerHTML = urun.ad;
    document.getElementById("detay-yildiz").innerHTML = yildizlar(urun.puan);
    // Puanı Türkçe yaz: 4.9 → "4,9" (henüz puanı olmayan ürünlerde "–")
    var puanYazisi = "–";
    if (urun.puan > 0) {
        puanYazisi = urun.puan.toFixed(1).replace(".", ",");
    }
    document.getElementById("detay-yorum-sayisi").innerHTML = puanYazisi + " / 5 · " + urun.yorumlar.length + " yorum";
    document.getElementById("ozet-puan").innerHTML = puanYazisi;
    document.getElementById("ozet-yildiz").innerHTML = yildizlar(urun.puan);
    document.getElementById("ozet-sayi").innerHTML = urun.yorumlar.length + " değerlendirme";
    var fiyat = fiyatYaz(urun.fiyat);
    if (urun.eskiFiyat) {
        fiyat += ' <small class="text-muted ml-2"><del>' + fiyatYaz(urun.eskiFiyat) + '</del></small>';
    }
    document.getElementById("detay-fiyat").innerHTML = fiyat;
    document.getElementById("detay-ozet").innerHTML = urun.ozet;
    document.getElementById("detay-kategori").innerHTML = kategoriAdlari[urun.kategori];
    document.getElementById("detay-tur").innerHTML = urun.tur;
    document.getElementById("detay-yazar").innerHTML = urun.yazar;

    // Butonlar hangi ürüne ait olduğunu bilsin (sepet ve favoriler bu bilgiyi kullanır)
    document.getElementById("detay-sepet").setAttribute("data-sepet", urun.id);
    document.getElementById("detay-favori").setAttribute("data-urun", urun.id);

    // Sekme 1: Açıklama
    var aciklama = "";
    for (var i = 0; i < urun.aciklama.length; i++) {
        aciklama += "<p>" + urun.aciklama[i] + "</p>";
    }
    document.getElementById("detay-aciklama").innerHTML = aciklama;

    // Sekme 2: Bilgiler (özellikleri iki sütuna böl)
    var sol = "", sag = "", sira = 0;
    for (var ozellik in urun.ozellikler) {
        var satir = '<li class="list-group-item px-0"><strong>' + ozellik + ':</strong> ' + urun.ozellikler[ozellik] + '</li>';
        if (sira % 2 == 0) { sol += satir; } else { sag += satir; }
        sira++;
    }
    document.getElementById("detay-ozellik-1").innerHTML = sol;
    document.getElementById("detay-ozellik-2").innerHTML = sag;

    // Sekme 3: Yorumlar
    document.getElementById("yorum-sekme").innerHTML = "Yorumlar (" + urun.yorumlar.length + ")";
    var yorumlar = "";
    if (urun.yorumlar.length == 0) {
        yorumlar = "<p>Bu ürüne henüz yorum yapılmamış. İlk yorumu sen yaz!</p>";
    }
    for (var j = 0; j < urun.yorumlar.length; j++) {
        var y = urun.yorumlar[j];
        yorumlar += '<div class="media mb-4">' +
            '<img src="img/user.jpg" alt="" class="img-fluid mr-3 mt-1" style="width: 45px;">' +
            '<div class="media-body">' +
                '<h6>' + y.ad + '<small> - <i>' + tarihYaz(y.tarih) + '</i></small></h6>' +
                '<div class="text-primary mb-2">' + yildizlar(y.puan) + '</div>' +
                '<p>' + y.metin + '</p>' +
            '</div></div>';
    }
    document.getElementById("detay-yorumlar").innerHTML = yorumlar;

    // Alttaki "Bunları da beğenebilirsin": aynı kategorideki diğer ürünler
    var benzer = "";
    for (var k = 0; k < urunler.length; k++) {
        if (urunler[k].kategori == urun.kategori && urunler[k].id != urun.id) {
            benzer += kartIci(urunler[k]);
        }
    }
    document.getElementById("benzer-urunler").innerHTML = benzer;
}

// "2026-11-21" -> "21.11.2026"
function tarihYaz(tarih) {
    var p = tarih.split("-");
    return p[2] + "." + p[1] + "." + p[0];
}

// Yorum formu: sunucu olmadığı için yorumu kaydetmiyoruz, sadece teşekkür ediyoruz
function yorumGonder(olay) {
    olay.preventDefault();
    bildirimGoster('<i class="fas fa-check text-primary mr-2"></i>Yorumun alındı, onaylandıktan sonra yayınlanacak');
    document.getElementById("yorum-formu").reset();
}
