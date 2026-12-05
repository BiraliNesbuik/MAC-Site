// ===== Ödeme sayfası: sipariş özetini çizer, siparişi "tamamlar" =====
// Sunucu ve gerçek ödeme altyapısı olmadığı için sipariş kaydedilmez:
// form doğrulanır, sepet boşaltılır ve bir onay mesajı gösterilir.

function ozetiCiz() {
    var h = sepetHesapla();
    var html = "";
    for (var i = 0; i < h.satirlar.length; i++) {
        var s = h.satirlar[i];
        if (s.adet == 0) {
            continue;                   // sepette 0 adet bırakılan ürün siparişe girmez
        }
        html += '<div class="d-flex justify-content-between">' +
            '<p>' + s.urun.ad + ' × ' + s.adet + '</p>' +
            '<p>' + fiyatYaz(s.tutar) + '</p>' +
        '</div>';
    }
    if (h.araToplam == 0) {
        html = '<p>Sepetin boş. <a href="urunler.html">Alışverişe başla</a></p>';
    }
    document.getElementById("odeme-urunler").innerHTML = html;
    document.getElementById("odeme-ara").innerHTML = fiyatYaz(h.araToplam);
    document.getElementById("odeme-kargo").innerHTML = (h.kargo == 0 ? "Ücretsiz" : fiyatYaz(h.kargo));
    document.getElementById("odeme-toplam").innerHTML = fiyatYaz(h.toplam);
    if (h.indirim > 0) {
        document.getElementById("odeme-indirim-satir").classList.remove("d-none");
        document.getElementById("odeme-indirim-ad").innerHTML = "İndirim (" + h.kupon + ")";
        document.getElementById("odeme-indirim").innerHTML = "-" + fiyatYaz(h.indirim);
    }
}

// "Siparişi Tamamla": form geçerliyse (bütün zorunlu alanlar doluysa) burası çalışır
function siparisVer(olay) {
    olay.preventDefault();
    if (sepetHesapla().araToplam == 0) {
        bildirimGoster("Sepetin boş, önce ürün eklemelisin");
        return;
    }
    var siparisNo = "MAC-" + Math.floor(100000 + Math.random() * 900000);   // 6 haneli rastgele numara
    var ad = document.getElementById("fatura-ad").value;

    // Sepeti ve kuponu temizle
    localStorage.removeItem(kisiAnahtari("mac_sepet"));
    localStorage.removeItem("mac_kupon");
    sepetSayaciGuncelle();

    // Formun yerine onay mesajı (Bootstrap'in alert bileşeni)
    document.getElementById("odeme-alani").innerHTML =
        '<div class="col-12">' +
            '<div class="alert alert-success p-5 text-center">' +
                '<i class="fa fa-check-circle fa-3x mb-3"></i>' +
                '<h4 class="font-weight-semi-bold">Teşekkürler ' + ad + ', siparişin alındı!</h4>' +
                '<p class="mb-1">Sipariş numaran: <strong>' + siparisNo + '</strong></p>' +
                '<p>Siparişin hazırlanınca e-posta ile bilgilendireceğiz.</p>' +
                '<a href="index.html" class="btn btn-primary py-2 px-4 mt-2">Ana Sayfaya Dön</a>' +
            '</div>' +
        '</div>';
    window.scrollTo(0, 0);
}

ozetiCiz();

// Giriş yapılmışsa fatura bilgilerindeki ad, soyad ve e-postayı kendiliğinden doldur
var girisliUye = aktifUye();
if (girisliUye != null) {
    document.getElementById("fatura-ad").value = girisliUye.ad;
    document.getElementById("fatura-soyad").value = girisliUye.soyad;
    document.getElementById("fatura-eposta").value = girisliUye.eposta;
}
