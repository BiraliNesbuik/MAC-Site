// ===== İletişim formu =====
// Eshopper'ın mail/contact.js dosyasından uyarlandı. Şablon formu sunucudaki contact.php'ye
// gönderiyordu; sunucumuz olmadığı için mesajı, müşteri ilişkileri temsilcisine giden bir
// e-posta taslağı (mailto) olarak kullanıcının e-posta uygulamasında açıyoruz.

$(function () {

    // Şablonun form doğrulama kütüphanesi: boş ya da hatalı alanda uyarı gösterir
    $("#contactForm input, #contactForm textarea, #contactForm select").jqBootstrapValidation({
        preventSubmit: true,
        submitSuccess: function ($form, event) {
            event.preventDefault();               // sayfanın yenilenmesini engelle

            // Formdaki bilgileri al
            var ad = $("input#name").val();
            var eposta = $("input#email").val();
            var tur = $("select#tur").val();
            var baslik = $("input#subject").val();
            var mesaj = $("textarea#message").val();

            // E-posta taslağını hazırla
            var temsilci = "musteri.iliskileri@macmanga.com.tr";
            var konu = "[" + tur + "] " + baslik;
            var govde = "Gönderen: " + ad + " (" + eposta + ")\n\n" + mesaj;

            // mailto: bağlantısı kullanıcının e-posta uygulamasını bu taslakla açar.
            // encodeURIComponent: boşluk, Türkçe karakter ve satır sonlarını adrese uygun hâle getirir.
            window.location.href = "mailto:" + temsilci
                + "?subject=" + encodeURIComponent(konu)
                + "&body=" + encodeURIComponent(govde);

            // Şablonun başarı mesajı (aynı yapı, Türkçe metin)
            $('#success').html("<div class='alert alert-success'>");
            $('#success > .alert-success').html("<button type='button' class='close' data-dismiss='alert' aria-hidden='true'>&times;")
                .append("</button>");
            $('#success > .alert-success')
                .append("<strong>Mesajın hazır!</strong> Müşteri ilişkileri temsilcimize gidecek e-posta, e-posta uygulamanda açıldı. Göndermek için <em>Gönder</em>'e basman yeterli.");
            $('#success > .alert-success')
                .append('</div>');
            $('#contactForm').trigger("reset");   // formu temizle
        },
        filter: function () {
            return $(this).is(":visible");
        },
    });
});

// Kullanıcı bir alana tekrar tıklayınca eski mesajı kaldır (şablondaki davranış)
$('#name').focus(function () {
    $('#success').html('');
});
