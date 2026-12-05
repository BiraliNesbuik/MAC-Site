// ===== Üyelik (bütün sayfalarda yüklenir) =====
// Sunucu olmadığı için üyeleri tarayıcının localStorage'ında tutuyoruz:
//   mac_uyeler    → üye olmuş herkesin listesi
//   mac_aktif_uye → şu an giriş yapmış üye (yoksa hiç kayıt yok)
// NOT: Şifreler açık metin duruyor. Gerçek bir sitede şifre sunucuda,
// "hash"lenmiş olarak saklanır. Burası sadece gerçek gibi görünen bir örnek.

function uyeleriOku() {
    var kayit = localStorage.getItem("mac_uyeler");
    if (kayit == null) {
        return [];                      // henüz kimse üye olmamış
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

// Sepet ve favoriler HER KİŞİ İÇİN AYRI saklanır:
//   misafir → "mac_sepet"
//   Emir    → "mac_sepet_emir@mail.com"
// favori.js ve sepet.js localStorage'a yazarken anahtarı bu fonksiyondan alır.
// Bu yüzden uyelik.js sayfada onlardan ÖNCE yüklenmeli.
function kisiAnahtari(ad) {
    var uye = aktifUye();
    if (uye == null) {
        return ad;
    }
    return ad + "_" + uye.eposta;
}

// Başlıktaki kişi butonu: giriş yapılmışsa "Giriş Yap" yerine üyenin adını yaz
function uyeAlaniniGuncelle() {
    var uye = aktifUye();
    if (uye == null) {
        return;                         // giriş yok, HTML'deki "Giriş Yap" kalsın
    }
    document.getElementById("uye-adi").innerHTML = uye.ad;
}

uyeAlaniniGuncelle();
