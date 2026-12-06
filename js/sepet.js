// Sepet

function sepetiOku() {
    var kayit = localStorage.getItem(kisiAnahtari("mac_sepet"));
    if (kayit == null) {
        return {};
    }
    return JSON.parse(kayit);
}

function sepetiYaz(sepet) {
    localStorage.setItem(kisiAnahtari("mac_sepet"), JSON.stringify(sepet));
}

// Sepet ikonunun yanındaki sayı
function sepetSayaciGuncelle() {
    var sepet = sepetiOku();
    document.getElementById("sepet-sayac").innerHTML = Object.keys(sepet).length;
}

function sepeteEkle(id, adet) {
    var sepet = sepetiOku();
    if (sepet[id]) {
        sepet[id] += adet;
    } else {
        sepet[id] = adet;
    }
    sepetiYaz(sepet);
    sepetSayaciGuncelle();
    bildirimGoster('<i class="fas fa-shopping-cart text-primary mr-2"></i>Sepete eklendi');
}

// Sitedeki bütün "Sepete Ekle" butonlarını tek yerden dinle
document.addEventListener("click", function (olay) {
    var buton = olay.target.closest("[data-sepet]");
    if (buton == null) {
        return;
    }
    olay.preventDefault();

    var adet = 1;
    var adetKutusu = document.getElementById("detay-adet");
    if (buton.id == "detay-sepet" && adetKutusu != null) {
        adet = parseInt(adetKutusu.value) || 1;
        if (adet < 1) {
            adet = 1;
        }
        if (adet > 99) {
            adet = 99;
        }
        adetKutusu.value = adet;
    }
    sepeteEkle(buton.getAttribute("data-sepet"), adet);
});

// Kuponlar
var kuponlar = {
    "HOSGELDIN": { tur: "tutar", deger: 75, enAz: 500, aciklama: "500 TL ve üzeri siparişte 75 TL indirim" },
    "MAC10": { tur: "yuzde", deger: 10, enAz: 0, aciklama: "Tüm siparişlerde %10 indirim" }
};

// Sepetin hesabı
function sepetHesapla() {
    var sepet = sepetiOku();
    var satirlar = [];
    var araToplam = 0;
    for (var id in sepet) {
        var urun = urunBul(id);
        if (urun == null) {
            continue;
        }
        var tutar = urun.fiyat * sepet[id];
        araToplam += tutar;
        satirlar.push({ urun: urun, adet: sepet[id], tutar: tutar });
    }

    // Kupon
    var kupon = localStorage.getItem("mac_kupon");
    var indirim = 0;
    if (kupon != null && kuponlar[kupon] && araToplam >= kuponlar[kupon].enAz && araToplam > 0) {
        if (kuponlar[kupon].tur == "yuzde") {
            indirim = Math.round(araToplam * kuponlar[kupon].deger / 100);
        } else {
            indirim = kuponlar[kupon].deger;
        }
    } else {
        kupon = null;
    }

    // Kargo
    var kargo = 49;
    if (araToplam == 0 || araToplam - indirim >= 500) {
        kargo = 0;
    }

    return {
        satirlar: satirlar,
        araToplam: araToplam,
        kupon: kupon,
        indirim: indirim,
        kargo: kargo,
        toplam: araToplam - indirim + kargo
    };
}

// Sayfa açılınca sayacı ayarla
sepetSayaciGuncelle();

window.addEventListener("pageshow", function (olay) {
    if (olay.persisted) {
        location.reload();
    }
});
