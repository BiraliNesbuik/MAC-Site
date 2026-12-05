// ===== Giriş Yap / Üye Ol sayfası =====

// Formun üstündeki mesaj kutusuna Bootstrap alert'i yaz
// tur: "success" (yeşil) ya da "danger" (kırmızı)
function mesajGoster(tur, metin) {
    document.getElementById("giris-mesaj").innerHTML =
        '<div class="alert alert-' + tur + '">' + metin + '</div>';
}

// E-postayı küçük harfe çevirip boşlukları atıyoruz:
// "Emir@Mail.com " ile "emir@mail.com" aynı kişi sayılsın.
function epostaDuzelt(eposta) {
    return eposta.trim().toLowerCase();
}

// Giriş de üye olma da en sonda buraya gelir
function girisiTamamla(ad, soyad, eposta) {
    // Aktif üyeye şifreyi koymuyoruz, sadece gösterilecek bilgiler
    localStorage.setItem("mac_aktif_uye", JSON.stringify({ ad: ad, soyad: soyad, eposta: eposta }));
    misafirVerileriniAktar();
    location.href = "index.html";
}

// Giriş yapmadan sepete/favoriye eklenenler kaybolmasın: hesaba taşı.
// (Gerçek sitelerde de böyle: misafirken sepete atıp sonra giriş yaparsın, sepet seninle gelir.)
// Bu fonksiyon çağrıldığında aktif üye artık yazılı, yani sepetiOku() ÜYENİN sepetini okur.
function misafirVerileriniAktar() {
    var kayit = localStorage.getItem("mac_sepet");          // misafir sepeti
    if (kayit != null) {
        var misafirSepeti = JSON.parse(kayit);
        var sepet = sepetiOku();                             // üyenin sepeti
        for (var id in misafirSepeti) {                      // nesnedeki her ürün kimliğini gez
            if (sepet[id] == undefined) {
                sepet[id] = 0;
            }
            sepet[id] = sepet[id] + misafirSepeti[id];       // aynı ürün varsa adetleri topla
        }
        sepetiYaz(sepet);
        localStorage.removeItem("mac_sepet");
    }

    kayit = localStorage.getItem("mac_favoriler");          // misafir favorileri
    if (kayit != null) {
        var misafirFavorileri = JSON.parse(kayit);
        var favoriler = favorileriOku();                     // üyenin favorileri
        for (var i = 0; i < misafirFavorileri.length; i++) {
            if (favoriler.indexOf(misafirFavorileri[i]) == -1) {   // zaten yoksa ekle
                favoriler.push(misafirFavorileri[i]);
            }
        }
        favorileriYaz(favoriler);
        localStorage.removeItem("mac_favoriler");
    }
}

function girisYap(olay) {
    olay.preventDefault();              // form sayfayı yenilemesin
    var eposta = epostaDuzelt(document.getElementById("giris-eposta").value);
    var sifre = document.getElementById("giris-sifre").value;

    var uyeler = uyeleriOku();
    for (var i = 0; i < uyeler.length; i++) {
        if (uyeler[i].eposta == eposta && uyeler[i].sifre == sifre) {
            // Aktif üyeye şifreyi koymuyoruz, sadece gösterilecek bilgiler
            girisiTamamla(uyeler[i].ad, uyeler[i].soyad, uyeler[i].eposta);
            return;
        }
    }
    // Döngü bitti ve eşleşen yoksa buraya düşer.
    // "E-posta yok" ya da "şifre yanlış" diye ayırmıyoruz: gerçek siteler de ayırmaz,
    // yoksa kötü niyetli biri hangi e-postaların üye olduğunu öğrenebilir.
    mesajGoster("danger", "E-posta ya da şifre hatalı.");
}

function uyeOl(olay) {
    olay.preventDefault();
    var ad = document.getElementById("uye-ad").value.trim();
    var soyad = document.getElementById("uye-soyad").value.trim();
    var eposta = epostaDuzelt(document.getElementById("uye-eposta").value);
    var sifre = document.getElementById("uye-sifre").value;
    var sifre2 = document.getElementById("uye-sifre2").value;

    // Boş alan, e-posta biçimi ve en az 6 karakter kontrolünü HTML (required,
    // type="email", minlength) zaten yapıyor. JS sadece HTML'in yapamadığını kontrol ediyor:
    if (sifre.trim().length < 6) {
        mesajGoster("danger", "Şifre en az 6 karakter olmalı (boşluklar sayılmaz).");
        return;
    }
    if (sifre != sifre2) {
        mesajGoster("danger", "Şifreler birbirini tutmuyor.");
        return;
    }

    var uyeler = uyeleriOku();
    for (var i = 0; i < uyeler.length; i++) {
        if (uyeler[i].eposta == eposta) {
            mesajGoster("danger", "Bu e-posta ile zaten üye olunmuş. Giriş Yap sekmesini dene.");
            return;
        }
    }

    uyeler.push({ ad: ad, soyad: soyad, eposta: eposta, sifre: sifre });
    uyeleriYaz(uyeler);

    // Üye olan kişiyi doğrudan giriş yapmış say
    girisiTamamla(ad, soyad, eposta);
}

// Zaten giriş yapılmışsa formları değil, bir bilgi kutusu göster
var uye = aktifUye();
if (uye != null) {
    document.getElementById("giris-alani").innerHTML =
        '<div class="alert alert-success text-center">' +
            '<strong>' + uye.ad + ' ' + uye.soyad + '</strong> olarak giriş yaptın.' +
        '</div>' +
        '<div class="text-center">' +
            '<a href="index.html" class="btn btn-primary py-2 px-4 mr-2">Alışverişe Devam Et</a>' +
            '<a href="#" class="btn border py-2 px-4" onclick="cikisYap()">Çıkış Yap</a>' +
        '</div>';
}
