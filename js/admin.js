// Yönetim Paneli

// Sabit yönetici hesabı
var ADMIN_KULLANICI = "admin";
var ADMIN_SIFRE = "mac2026";

// ---------- Ortak yardımcılar ----------
function adminListeOku(anahtar) {
    var kayit = localStorage.getItem(anahtar);
    if (kayit == null) {
        return [];
    }
    return JSON.parse(kayit);
}

// localStorage'ın tarayıcı başına ~5 MB sınırı var
function adminListeYaz(anahtar, liste) {
    try {
        localStorage.setItem(anahtar, JSON.stringify(liste));
        return true;
    } catch (hata) {
        return false;
    }
}

function mesajGoster(kutuId, tur, metin) {
    document.getElementById(kutuId).innerHTML = '<div class="alert alert-' + tur + '">' + metin + '</div>';
}

// Bugünün tarihi "2026-12-05" biçiminde
function bugun() {
    var t = new Date();
    var ay = ("0" + (t.getMonth() + 1)).slice(-2);
    var gun = ("0" + t.getDate()).slice(-2);
    return t.getFullYear() + "-" + ay + "-" + gun;
}

// ---------- Özet kartları ----------
var temelUrunSayisi = urunler.length - adminListeOku("mac_admin_urunler").length;
var temelDuyuruSayisi = duyurular.length - adminListeOku("mac_admin_duyurular").length;

function ozetiYaz() {
    var eklenenUrun = adminListeOku("mac_admin_urunler").length;
    var eklenenDuyuru = adminListeOku("mac_admin_duyurular").length;
    document.getElementById("ozet-urun").innerHTML = temelUrunSayisi + eklenenUrun;
    document.getElementById("ozet-duyuru").innerHTML = temelDuyuruSayisi + eklenenDuyuru;
    document.getElementById("ozet-uye").innerHTML = uyeleriOku().length;
    document.getElementById("ozet-eklenen").innerHTML = eklenenUrun + eklenenDuyuru;
}

// ---------- Giriş / çıkış ----------
function paneliGoster() {
    document.getElementById("admin-giris").classList.add("d-none");
    document.getElementById("admin-panel").classList.remove("d-none");
    listeleriCiz();
}

function adminGiris(olay) {
    olay.preventDefault();
    var kullanici = document.getElementById("admin-kullanici").value.trim();
    var sifre = document.getElementById("admin-sifre").value;
    if (kullanici == ADMIN_KULLANICI && sifre == ADMIN_SIFRE) {
        sessionStorage.setItem("mac_admin", "evet");
        paneliGoster();
    } else {
        mesajGoster("admin-giris-mesaj", "danger", "Kullanıcı adı ya da şifre hatalı.");
    }
}

function adminCikis() {
    sessionStorage.removeItem("mac_admin");
    location.reload();
}

// ---------- Dosya seçimi ----------
var secilenDosyalar = {};

function dosyaSecildi(input) {
    var dosya = input.files[0];
    secilenDosyalar[input.id] = null;
    if (dosya == undefined) {
        return;
    }
    if (dosya.size > 1024 * 1024) {
        input.value = "";
        mesajGoster(input.form.getAttribute("data-mesaj"), "danger",
            "<strong>" + dosya.name + "</strong> 1 MB'tan büyük. Lütfen daha küçük bir dosya seç.");
        return;
    }
    var okuyucu = new FileReader();
    okuyucu.onload = function () {
        secilenDosyalar[input.id] = { ad: dosya.name, veri: okuyucu.result };
    };
    okuyucu.readAsDataURL(dosya);
}

// ---------- Ürün ekle ----------
function urunEkle(olay) {
    olay.preventDefault();
    var ad = document.getElementById("urun-ad").value.trim();
    var kategori = document.getElementById("urun-kategori").value;
    var tur = document.getElementById("urun-tur").value.trim();
    var yazar = document.getElementById("urun-yazar").value.trim();
    var fiyat = Number(document.getElementById("urun-fiyat").value);
    var eskiFiyatYazi = document.getElementById("urun-eski-fiyat").value;
    var ozet = document.getElementById("urun-ozet").value.trim();
    var aciklama = document.getElementById("urun-aciklama").value.trim();

    var eskiFiyat = null;
    if (eskiFiyatYazi != "") {
        eskiFiyat = Number(eskiFiyatYazi);
        if (eskiFiyat <= fiyat) {
            mesajGoster("urun-mesaj", "danger", "İndirimden önceki fiyat, satış fiyatından yüksek olmalı. İndirim yoksa boş bırak.");
            return;
        }
    }

    var gorsel = "img/duyurular/varsayilan.jpg";
    if (secilenDosyalar["urun-gorsel"]) {
        gorsel = secilenDosyalar["urun-gorsel"].veri;
    }

    // urun_veri.js'teki ürünlerle AYNI yapıda bir nesne kuruyoruz
    var urun = {
        id: "admin-" + Date.now(),
        kategori: kategori,
        tur: tur,
        ad: ad,
        yazar: yazar,
        fiyat: fiyat,
        eskiFiyat: eskiFiyat,
        puan: 0,
        gorsel: gorsel,
        ozet: ozet,
        aciklama: [aciklama],
        ozellikler: {
            "Yazar / Marka": yazar,
            "Kategori": kategoriAdlari[kategori],
            "Tür": tur
        },
        yorumlar: []
    };

    var liste = adminListeOku("mac_admin_urunler");
    liste.unshift(urun);
    if (!adminListeYaz("mac_admin_urunler", liste)) {
        mesajGoster("urun-mesaj", "danger", "Kaydedilemedi: tarayıcı hafızası doldu. Daha küçük bir görsel dene ya da eski kayıtları sil.");
        return;
    }

    olay.target.reset();
    secilenDosyalar["urun-gorsel"] = null;
    mesajGoster("urun-mesaj", "success",
        "<strong>" + ad + "</strong> eklendi. <a href=\"urun-detay.html?id=" + urun.id + "\">Ürün sayfasını gör</a>");
    listeleriCiz();
}

// ---------- Duyuru ekle ----------
function duyuruEkle(olay) {
    olay.preventDefault();
    var baslik = document.getElementById("duyuru-baslik").value.trim();

    var duyuru = {
        id: "admin-" + Date.now(),
        tarih: bugun(),
        tur: document.getElementById("duyuru-tur").value,
        gorsel: "",
        baslik: baslik,
        ozet: document.getElementById("duyuru-ozet").value.trim(),
        icerik: document.getElementById("duyuru-icerik").value.trim(),
        pdf: secilenDosyalar["duyuru-pdf"] || null,
        word: secilenDosyalar["duyuru-word"] || null
    };
    if (secilenDosyalar["duyuru-gorsel"]) {
        duyuru.gorsel = secilenDosyalar["duyuru-gorsel"].veri;
    }

    var liste = adminListeOku("mac_admin_duyurular");
    liste.unshift(duyuru);
    if (!adminListeYaz("mac_admin_duyurular", liste)) {
        mesajGoster("duyuru-mesaj", "danger", "Kaydedilemedi: tarayıcı hafızası doldu. Daha küçük dosyalar dene ya da eski kayıtları sil.");
        return;
    }

    olay.target.reset();
    secilenDosyalar["duyuru-gorsel"] = null;
    secilenDosyalar["duyuru-pdf"] = null;
    secilenDosyalar["duyuru-word"] = null;
    mesajGoster("duyuru-mesaj", "success",
        "<strong>" + baslik + "</strong> yayınlandı. <a href=\"duyurular.html\">Duyurular sayfasında gör</a>");
    listeleriCiz();
}

// ---------- Eklenenler sekmesi ----------
function listeleriCiz() {
    ozetiYaz();
    var urunlerim = adminListeOku("mac_admin_urunler");
    var satirlar = "";
    for (var i = 0; i < urunlerim.length; i++) {
        var u = urunlerim[i];
        satirlar +=
            '<tr>' +
                '<td class="text-left"><img src="' + u.gorsel + '" alt="" style="width: 40px;"> ' + u.ad + '</td>' +
                '<td>' + kategoriAdlari[u.kategori] + '</td>' +
                '<td>' + fiyatYaz(u.fiyat) + '</td>' +
                '<td><a href="urun-detay.html?id=' + u.id + '" class="btn btn-sm border mr-1">Gör</a>' +
                    '<button class="btn btn-sm btn-primary" onclick="urunSil(\'' + u.id + '\')"><i class="fa fa-times"></i></button></td>' +
            '</tr>';
    }
    if (satirlar == "") {
        satirlar = '<tr><td colspan="4" class="text-muted">Henüz ürün eklenmedi.</td></tr>';
    }
    document.getElementById("eklenen-urunler").innerHTML = satirlar;

    var duyurularim = adminListeOku("mac_admin_duyurular");
    satirlar = "";
    for (var j = 0; j < duyurularim.length; j++) {
        var d = duyurularim[j];
        var ekler = "";
        if (d.gorsel) { ekler += '<i class="fas fa-image text-primary mr-1" title="Görsel"></i>'; }
        if (d.pdf)    { ekler += '<i class="fas fa-file-pdf text-primary mr-1" title="PDF"></i>'; }
        if (d.word)   { ekler += '<i class="fas fa-file-word text-primary" title="Word"></i>'; }
        satirlar +=
            '<tr>' +
                '<td class="text-left">' + d.baslik + '</td>' +
                '<td>' + tarihYaz(d.tarih) + '</td>' +
                '<td>' + ekler + '</td>' +
                '<td><button class="btn btn-sm btn-primary" onclick="duyuruSil(\'' + d.id + '\')"><i class="fa fa-times"></i></button></td>' +
            '</tr>';
    }
    if (satirlar == "") {
        satirlar = '<tr><td colspan="4" class="text-muted">Henüz duyuru eklenmedi.</td></tr>';
    }
    document.getElementById("eklenen-duyurular").innerHTML = satirlar;
}

// Listeden kimliği verilen kaydı çıkarıp geri yazar
function kayitSil(anahtar, id) {
    var liste = adminListeOku(anahtar);
    var yeniListe = [];
    for (var i = 0; i < liste.length; i++) {
        if (liste[i].id != id) {
            yeniListe.push(liste[i]);
        }
    }
    adminListeYaz(anahtar, yeniListe);
    listeleriCiz();
}

function urunSil(id) {
    kayitSil("mac_admin_urunler", id);
}

function duyuruSil(id) {
    kayitSil("mac_admin_duyurular", id);
}

// Sayfa açılınca
if (sessionStorage.getItem("mac_admin") == "evet") {
    paneliGoster();
}
