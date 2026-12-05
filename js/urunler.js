// ===== Ürünler sayfası: filtreleme, arama, sıralama =====

// Adresteki notları oku: urunler.html?kategori=manga ya da urunler.html?ara=naruto
var adres = new URLSearchParams(window.location.search);
var secilenKategori = adres.get("kategori") || "hepsi";
var secilenFiyat = "hepsi";
var siralama = "varsayilan";
document.getElementById("urun-ara").value = adres.get("ara") || "";

// Fiyat bir aralığa uyuyor mu?
function fiyatUygunMu(fiyat, aralik) {
    if (aralik == "0-200") return fiyat < 200;
    if (aralik == "200-500") return fiyat >= 200 && fiyat < 500;
    if (aralik == "500+") return fiyat >= 500;
    return true;   // "hepsi"
}

// Ürünleri seçilen filtrelere göre süzüp ekrana bas
function listele() {
    var aranan = document.getElementById("urun-ara").value.trim().toLocaleLowerCase("tr-TR");
    var sonuc = [];

    for (var i = 0; i < urunler.length; i++) {
        var u = urunler[i];
        var kategoriUygun = (secilenKategori == "hepsi" || u.kategori == secilenKategori);
        var fiyatUygun = fiyatUygunMu(u.fiyat, secilenFiyat);
        var aramaUygun = (aranan == "" ||
            u.ad.toLocaleLowerCase("tr-TR").indexOf(aranan) != -1 ||
            u.yazar.toLocaleLowerCase("tr-TR").indexOf(aranan) != -1);
        if (kategoriUygun && fiyatUygun && aramaUygun) {
            sonuc.push(u);
        }
    }

    // Sıralama: iki ürünün farkı negatifse ilki öne geçer
    if (siralama == "fiyat-artan") {
        sonuc.sort(function (a, b) { return a.fiyat - b.fiyat; });
    } else if (siralama == "fiyat-azalan") {
        sonuc.sort(function (a, b) { return b.fiyat - a.fiyat; });
    } else if (siralama == "puan") {
        sonuc.sort(function (a, b) { return b.puan - a.puan; });
    }

    // Kartları bas
    var html = "";
    for (var j = 0; j < sonuc.length; j++) {
        html += '<div class="col-xl-3 col-lg-4 col-6 pb-1">' + kartIci(sonuc[j]) + '</div>';
    }
    if (sonuc.length == 0) {
        html = '<div class="col-12 text-center py-5"><p class="mb-0">Aradığın kriterlere uygun ürün bulunamadı.</p></div>';
    }
    document.getElementById("urun-listesi").innerHTML = html;
    document.getElementById("sonuc-bilgi").innerHTML = sonuc.length + " ürün listeleniyor";

    // Yeni çizilen kartlardaki kalpleri favorilere göre boya (favori.js)
    if (typeof kalpleriBoya == "function") {
        kalpleriBoya();
    }
}

// Soldaki seçeneklerden biri değişince
function filtreDegisti() {
    secilenKategori = document.querySelector('input[name="kategori"]:checked').value;
    secilenFiyat = document.querySelector('input[name="fiyat"]:checked').value;
    basligiGuncelle();
    listele();
}

// "Sırala" menüsünden bir seçenek seçilince
function sirala(tur, etiket) {
    siralama = tur;
    document.getElementById("siralama-btn").innerHTML = etiket;
    listele();
}

// Sayfa başındaki bandın başlığını seçilen kategoriye göre değiştir
function basligiGuncelle() {
    var ad = "Ürünlerimiz";
    if (secilenKategori != "hepsi") {
        ad = kategoriAdlari[secilenKategori];
    }
    document.getElementById("bant-baslik").innerHTML = ad;
}

// Soldaki seçeneklerin yanındaki sayıları yaz
function sayilariYaz() {
    var sayilar = { "hepsi": urunler.length, "manga": 0, "cizgi-roman": 0, "aksesuar": 0 };
    for (var i = 0; i < urunler.length; i++) {
        sayilar[urunler[i].kategori]++;
    }
    for (var k in sayilar) {
        document.getElementById("sayi-" + k).innerHTML = sayilar[k];
    }
}

// Sayfa açılınca: adresteki kategoriyi işaretle, sayıları yaz, listele
document.getElementById("kat-" + secilenKategori).checked = true;
sayilariYaz();
basligiGuncelle();
listele();
