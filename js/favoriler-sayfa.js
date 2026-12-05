// ===== Favoriler sayfası: favori listesini tablo olarak çizer =====

function favorileriCiz() {
    var liste = favorileriOku();
    var html = "";

    for (var i = 0; i < liste.length; i++) {
        var u = urunBul(liste[i]);
        if (u == null) {
            continue;
        }
        html += '<tr>' +
            '<td class="align-middle text-left"><img src="' + u.gorsel + '" alt="" style="width: 50px;" onerror="this.src=\'img/duyurular/varsayilan.jpg\'"> ' +
                '<a href="urun-detay.html?id=' + u.id + '" class="text-dark">' + u.ad + '</a></td>' +
            '<td class="align-middle">' + kategoriAdlari[u.kategori] + '</td>' +
            '<td class="align-middle">' + fiyatYaz(u.fiyat) + '</td>' +
            '<td class="align-middle"><button class="btn btn-sm btn-primary px-3" data-sepet="' + u.id + '"><i class="fa fa-shopping-cart mr-1"></i> Sepete Ekle</button></td>' +
            '<td class="align-middle"><button class="btn btn-sm btn-primary" onclick="favoriKaldir(\'' + u.id + '\')" aria-label="Favorilerden kaldır"><i class="fa fa-times"></i></button></td>' +
        '</tr>';
    }
    if (html == "") {
        html = '<tr><td colspan="5" class="py-5">Henüz favori ürünün yok. Ürünlerdeki <i class="far fa-heart text-primary"></i> ikonuna tıklayarak ekleyebilirsin. <a href="urunler.html">Ürünlere göz at</a></td></tr>';
    }
    document.getElementById("favori-satirlari").innerHTML = html;
}

function favoriKaldir(id) {
    var liste = favorileriOku();
    var sira = liste.indexOf(id);
    if (sira != -1) {
        liste.splice(sira, 1);
    }
    favorileriYaz(liste);
    favoriSayaciGuncelle();
    favorileriCiz();
    bildirimGoster('<i class="far fa-heart mr-2"></i>Favorilerden çıkarıldı');
}

favorileriCiz();
