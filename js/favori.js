// Favoriler

// Favori listesini tarayıcının hafızasından oku (ör
function favorileriOku() {
    var kayit = localStorage.getItem(kisiAnahtari("mac_favoriler"));
    if (kayit == null) {
        return [];
    }
    return JSON.parse(kayit);
}

// Favori listesini tarayıcının hafızasına yaz
function favorileriYaz(liste) {
    localStorage.setItem(kisiAnahtari("mac_favoriler"), JSON.stringify(liste));
}

// Topbar'daki kalbin yanındaki sayıyı güncelle
function favoriSayaciGuncelle() {
    document.getElementById("favori-sayac").innerHTML = favorileriOku().length;
}

// Sayfadaki bütün kalpleri boya
function kalpleriBoya() {
    var liste = favorileriOku();
    var butonlar = document.querySelectorAll(".mac-favori-btn, .mac-favori-detay");
    for (var i = 0; i < butonlar.length; i++) {
        var urun = butonlar[i].getAttribute("data-urun");
        var ikon = butonlar[i].querySelector("i");
        if (liste.indexOf(urun) != -1) {
            ikon.className = "fas fa-heart text-primary";
        } else {
            ikon.className = "far fa-heart text-primary";
        }
    }
}

// Ekranın altında kısa bir bildirim göster
function bildirimGoster(metin) {
    document.getElementById("bildirim-metin").innerHTML = metin;
    $("#bildirim").toast("show");
}

// Bir kalbe tıklanınca
function favoriDegistir(buton) {
    var urun = buton.getAttribute("data-urun");
    var liste = favorileriOku();
    var sira = liste.indexOf(urun);

    if (sira == -1) {
        liste.push(urun);
        bildirimGoster('<i class="fas fa-heart text-primary mr-2"></i>Favorilere eklendi');
    } else {
        liste.splice(sira, 1);
        bildirimGoster('<i class="far fa-heart mr-2"></i>Favorilerden çıkarıldı');
    }

    favorileriYaz(liste);
    kalpleriBoya();
    favoriSayaciGuncelle();
}

// Sayfa açılınca
kalpleriBoya();
favoriSayaciGuncelle();
