// ===== Sepet: "Sepete Ekle" butonları, topbar sayacı ve sepet hesabı =====
// Bu dosya BÜTÜN sayfalarda yüklenir. Sepet, favoriler gibi tarayıcının hafızasında tutulur.
// Sepetin yapısı: { "naruto-1": 2, "frieren-1": 1 }  (ürün kimliği: adet)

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

// Sepet ikonunun yanındaki sayı: sepette KAÇ FARKLI ÜRÜN var (adetler değil).
// Aynı üründen 30 tane de alınsa 1 sayılır; Object.keys nesnedeki anahtarları dizi olarak verir.
function sepetSayaciGuncelle() {
    var sepet = sepetiOku();
    document.getElementById("sepet-sayac").innerHTML = Object.keys(sepet).length;
}

function sepeteEkle(id, adet) {
    var sepet = sepetiOku();
    if (sepet[id]) {
        sepet[id] += adet;          // zaten sepetteyse adedini artır
    } else {
        sepet[id] = adet;           // değilse ekle
    }
    sepetiYaz(sepet);
    sepetSayaciGuncelle();
    bildirimGoster('<i class="fas fa-shopping-cart text-primary mr-2"></i>Sepete eklendi');
}

// Sitedeki bütün "Sepete Ekle" butonlarını tek yerden dinle.
// Hangi ürün olduğu butonun data-sepet niteliğinde yazıyor (ör. data-sepet="naruto-1").
document.addEventListener("click", function (olay) {
    var buton = olay.target.closest("[data-sepet]");
    if (buton == null) {
        return;                     // tıklanan şey bir "Sepete Ekle" butonu değil
    }
    olay.preventDefault();          // href="#" sayfanın başına zıplamasın

    // Ürün detay sayfasında adet kutusundaki sayı kadar ekle, diğer yerlerde 1 tane
    var adet = 1;
    var adetKutusu = document.getElementById("detay-adet");
    if (buton.id == "detay-sepet" && adetKutusu != null) {
        adet = parseInt(adetKutusu.value) || 1;
        if (adet < 1) {
            adet = 1;           // "-5" gibi eksi değerler sepete girmesin
        }
        if (adet > 99) {
            adet = 99;          // "999999999" gibi saçma adetler de girmesin
        }
        adetKutusu.value = adet;   // kutuda da düzeltilmiş sayı görünsün
    }
    sepeteEkle(buton.getAttribute("data-sepet"), adet);
});

// Kuponlar (Duyurulardaki "Hoş geldin kuponu" burada gerçekten çalışıyor)
var kuponlar = {
    "HOSGELDIN": { tur: "tutar", deger: 75, enAz: 500, aciklama: "500 TL ve üzeri siparişte 75 TL indirim" },
    "MAC10": { tur: "yuzde", deger: 10, enAz: 0, aciklama: "Tüm siparişlerde %10 indirim" }
};

// Sepetin hesabı: satırlar, ara toplam, indirim, kargo, toplam.
// Sepet ve Ödeme sayfaları aynı sonucu buradan alır. (urun_veri.js gerekir)
function sepetHesapla() {
    var sepet = sepetiOku();
    var satirlar = [];
    var araToplam = 0;
    for (var id in sepet) {
        var urun = urunBul(id);
        if (urun == null) {
            continue;               // verisi olmayan bir kimlik varsa atla
        }
        var tutar = urun.fiyat * sepet[id];
        araToplam += tutar;
        satirlar.push({ urun: urun, adet: sepet[id], tutar: tutar });
    }

    // Kupon: kayıtlı bir kupon varsa ve şartı sağlıyorsa indirim uygula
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

    // Kargo: indirimden sonra 500 TL ve üzeriyse ücretsiz, değilse 49 TL (Kargo sayfasındaki kural)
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

// Geri / ileri tuşuyla dönülünce tarayıcı sayfayı hafızadan (bfcache) eski haliyle
// gösterir ve JS tekrar çalışmaz. Böyle bir dönüşse sayfayı yenile ki
// sepet, favoriler ve sayaçlar localStorage'daki güncel hâli göstersin.
window.addEventListener("pageshow", function (olay) {
    if (olay.persisted) {
        location.reload();
    }
});
