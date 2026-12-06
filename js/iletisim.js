// İletişim formu

$(function () {

    // Şablonun form doğrulama kütüphanesi
    $("#contactForm input, #contactForm textarea, #contactForm select").jqBootstrapValidation({
        preventSubmit: true,
        submitSuccess: function ($form, event) {
            event.preventDefault();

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

            // mailto
            window.location.href = "mailto:" + temsilci
                + "?subject=" + encodeURIComponent(konu)
                + "&body=" + encodeURIComponent(govde);

            // Şablonun başarı mesajı
            $('#success').html("<div class='alert alert-success'>");
            $('#success > .alert-success').html("<button type='button' class='close' data-dismiss='alert' aria-hidden='true'>&times;")
                .append("</button>");
            $('#success > .alert-success')
                .append("<strong>Mesajın hazır!</strong> Müşteri ilişkileri temsilcimize gidecek e-posta, e-posta uygulamanda açıldı. Göndermek için <em>Gönder</em>'e basman yeterli.");
            $('#success > .alert-success')
                .append('</div>');
            $('#contactForm').trigger("reset");
        },
        filter: function () {
            return $(this).is(":visible");
        },
    });
});

// Kullanıcı bir alana tekrar tıklayınca eski mesajı kaldır
$('#name').focus(function () {
    $('#success').html('');
});
