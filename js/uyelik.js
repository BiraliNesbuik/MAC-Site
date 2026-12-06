// Üyelik

function uyeleriOku() {
    var kayit = localStorage.getItem("mac_uyeler");
    if (kayit == null) {
        return [];
    }
    return JSON.parse(kayit);
}

function uyeleriYaz(liste) {
    localStorage.setItem("mac_uyeler", JSON.stringify(liste));
}

// Giriş yapmış üyeyi döndürür, kimse yoksa null
function aktifUye() {
    var kayit = localStorage.getItem("mac_aktif_uye");
    if (kayit == null) {
        return null;
    }
    return JSON.parse(kayit);
}

function cikisYap() {
    localStorage.removeItem("mac_aktif_uye");
    location.href = "index.html";
}

// Sepet ve favoriler her kişi için ayrı saklanır
function kisiAnahtari(ad) {
    var uye = aktifUye();
    if (uye == null) {
        return ad;
    }
    return ad + "_" + uye.eposta;
}

// Başlıktaki kişi butonu
function uyeAlaniniGuncelle() {
    var uye = aktifUye();
    if (uye == null) {
        return;
    }
    document.getElementById("uye-adi").innerHTML = uye.ad;
}

uyeAlaniniGuncelle();
