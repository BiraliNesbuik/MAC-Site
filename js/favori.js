// ===== Favoriler: kalp butonları, topbar sayacı ve bildirim =====
// Bu dosya BÜTÜN sayfalarda yüklenir (topbar'daki sayaç her sayfada var).
// Sunucu olmadığı için favori listesi tarayıcının hafızasında (localStorage) tutulur.

// Favori listesini tarayıcının hafızasından oku (ör. ["one-piece-1", "naruto-1"])
function favorileriOku() {
    var kayit = localStorage.getItem(kisiAnahtari("mac_favoriler"));
    if (kayit == null) {
        return [];                       // daha önce hiç favori eklenmemiş
    }
    return JSON.parse(kayit);            // metni tekrar diziye çevir
}

// Favori listesini tarayıcının hafızasına yaz
function favorileriYaz(liste) {
    localStorage.setItem(kisiAnahtari("mac_favoriler"), JSON.stringify(liste));   // diziyi metne çevirip sakla
}

// Topbar'daki kalbin yanındaki sayıyı güncelle
function favoriSayaciGuncelle() {
    document.getElementById("favori-sayac").innerHTML = favorileriOku().length;
}

// Sayfadaki bütün kalpleri boya: favorideyse dolu (fas), değilse boş (far)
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

// Ekranın altında kısa bir bildirim göster (Bootstrap'in "toast" bileşeni)
function bildirimGoster(metin) {
    document.getElementById("bildirim-metin").innerHTML = metin;
    $("#bildirim").toast("show");
}

// Bir kalbe tıklanınca: favoride değilse ekle, favorideyse çıkar
function favoriDegistir(buton) {
    var urun = buton.getAttribute("data-urun");
    var liste = favorileriOku();
    var sira = liste.indexOf(urun);       // listede yoksa -1 döner

    if (sira == -1) {
        liste.push(urun);                 // sona ekle
        bildirimGoster('<i class="fas fa-heart text-primary mr-2"></i>Favorilere eklendi');
    } else {
        liste.splice(sira, 1);            // o sıradaki 1 elemanı sil
        bildirimGoster('<i class="far fa-heart mr-2"></i>Favorilerden çıkarıldı');
    }

    favorileriYaz(liste);
    kalpleriBoya();
    favoriSayaciGuncelle();
}

// Sayfa açılınca: kalpleri ve sayacı hafızadaki listeye göre ayarla
kalpleriBoya();
favoriSayaciGuncelle();
