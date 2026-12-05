// ===== Sepet sayfası: tabloyu ve özeti çizer =====

function sepetiCiz() {
    var h = sepetHesapla();
    var html = "";

    for (var i = 0; i < h.satirlar.length; i++) {
        var s = h.satirlar[i];
        html += '<tr>' +
            '<td class="align-middle text-left"><img src="' + s.urun.gorsel + '" alt="" style="width: 50px;" onerror="this.src=\'img/duyurular/varsayilan.jpg\'"> ' +
                '<a href="urun-detay.html?id=' + s.urun.id + '" class="text-dark">' + s.urun.ad + '</a></td>' +
            '<td class="align-middle">' + fiyatYaz(s.urun.fiyat) + '</td>' +
            '<td class="align-middle">' +
                '<div class="input-group mx-auto" style="width: 100px;">' +
                    '<div class="input-group-btn"><button class="btn btn-sm btn-primary" onclick="adetDegistir(\'' + s.urun.id + '\', -1)" aria-label="Azalt"><i class="fa fa-minus"></i></button></div>' +
                    '<input type="text" class="form-control form-control-sm bg-dark text-white text-center" value="' + s.adet + '" readonly aria-label="Adet">' +
                    '<div class="input-group-btn"><button class="btn btn-sm btn-primary" onclick="adetDegistir(\'' + s.urun.id + '\', 1)" aria-label="Artır"><i class="fa fa-plus"></i></button></div>' +
                '</div>' +
            '</td>' +
            '<td class="align-middle">' + fiyatYaz(s.tutar) + '</td>' +
            '<td class="align-middle"><button class="btn btn-sm btn-primary" onclick="sepettenCikar(\'' + s.urun.id + '\')" aria-label="Sepetten çıkar"><i class="fa fa-times"></i></button></td>' +
        '</tr>';
    }
    if (h.satirlar.length == 0) {
        html = '<tr><td colspan="5" class="py-5">Sepetin boş. <a href="urunler.html">Alışverişe başla</a></td></tr>';
    }
    document.getElementById("sepet-satirlari").innerHTML = html;

    // Sağdaki özet kartı
    document.getElementById("ozet-ara").innerHTML = fiyatYaz(h.araToplam);
    document.getElementById("ozet-kargo").innerHTML = (h.kargo == 0 ? "Ücretsiz" : fiyatYaz(h.kargo));
    document.getElementById("ozet-toplam").innerHTML = fiyatYaz(h.toplam);
    if (h.indirim > 0) {
        document.getElementById("ozet-indirim-satir").classList.remove("d-none");
        document.getElementById("ozet-indirim-ad").innerHTML = "İndirim (" + h.kupon + ")";
        document.getElementById("ozet-indirim").innerHTML = "-" + fiyatYaz(h.indirim);
    } else {
        document.getElementById("ozet-indirim-satir").classList.add("d-none");
    }

    // Sepet boşsa ya da bütün adetler 0 ise ödemeye geçilemesin
    var odemeBtn = document.getElementById("odeme-btn");
    if (h.araToplam == 0) {
        odemeBtn.classList.add("disabled");
        odemeBtn.setAttribute("tabindex", "-1");          // Tab tuşu üstüne gelmesin
        odemeBtn.setAttribute("aria-disabled", "true");   // ekran okuyuculara "kapalı" desin
    } else {
        odemeBtn.classList.remove("disabled");
        odemeBtn.removeAttribute("tabindex");
        odemeBtn.removeAttribute("aria-disabled");
    }
}

// +/- butonları
function adetDegistir(id, fark) {
    var sepet = sepetiOku();
    sepet[id] += fark;
    if (sepet[id] < 0) {
        sepet[id] = 0;              // 0'ın altına inmesin. Ürün sadece X butonuyla silinir.
    }
    sepetiYaz(sepet);
    sepetSayaciGuncelle();
    sepetiCiz();
}

// X butonu
function sepettenCikar(id) {
    var sepet = sepetiOku();
    delete sepet[id];
    sepetiYaz(sepet);
    sepetSayaciGuncelle();
    sepetiCiz();
    bildirimGoster('<i class="fa fa-times text-primary mr-2"></i>Ürün sepetten çıkarıldı');
}

// Kupon formu
function kuponUygula(olay) {
    olay.preventDefault();
    // toUpperCase: "hosgeldin" yazılsa da "HOSGELDIN" olsun.
    // (Türkçe büyütme "HOSGELDİN" yapardı ve kupon bulunamazdı.)
    var kod = document.getElementById("kupon-kodu").value.trim().toUpperCase();
    var mesaj = document.getElementById("kupon-mesaj");

    if (kuponlar[kod] == undefined) {
        mesaj.className = "text-danger d-block mt-2";
        mesaj.innerHTML = "Bu kupon kodu geçerli değil.";
        return;
    }
    if (sepetHesapla().araToplam < kuponlar[kod].enAz) {
        mesaj.className = "text-danger d-block mt-2";
        mesaj.innerHTML = "Bu kupon " + fiyatYaz(kuponlar[kod].enAz) + " ve üzeri siparişlerde geçerli.";
        return;
    }
    localStorage.setItem("mac_kupon", kod);
    mesaj.className = "text-success d-block mt-2";
    mesaj.innerHTML = "Kupon uygulandı: " + kuponlar[kod].aciklama;
    sepetiCiz();
}

sepetiCiz();
