// ===== Sayılarla MAÇ: 3 grafik (Chart.js) =====
// Her grafik için aynı kalıp: new Chart(tuval, { type: tür, data: veriler, options: ayarlar })
// Biz sadece verileri ve rengi veriyoruz; eksenleri, ölçeği ve fareyle üstüne
// gelince çıkan kutucuğu (tooltip) Chart.js kendisi çiziyor.

// Bütün grafiklerde sitenin yazı tipi kullanılsın (yoksa Chart.js kendi fontunu kullanır)
Chart.defaults.font.family = "Poppins";
Chart.defaults.color = "#6c757d";               // eksen yazıları gri, veriden sönük dursun

var kirmizi = "#E4002B";                         // MAÇ kırmızısı (style.scss'teki $primary)

// Tek seri olduğu için lejanta (legend) gerek yok: grafiğin başlığı neyi gösterdiğini söylüyor
var ortakAyarlar = {
    plugins: { legend: { display: false } },
    scales: { y: { beginAtZero: true } }
};

// 1) Yıllara göre sipariş: zaman içinde büyüme → sütun grafik
new Chart(document.getElementById("grafik-siparis"), {
    type: "bar",
    data: {
        labels: ["2019", "2020", "2021", "2022", "2023", "2024", "2025", "2026"],
        datasets: [{
            label: "Sipariş",
            data: [900, 2100, 3600, 5400, 7300, 8900, 10400, 9400],   // toplamı 48.000
            backgroundColor: kirmizi,
            borderRadius: 4
        }]
    },
    options: ortakAyarlar
});

// 2) Kategorilere göre satış payı: 3 kategoriyi karşılaştırma → yatay sütun
new Chart(document.getElementById("grafik-kategori"), {
    type: "bar",
    data: {
        labels: ["Manga", "Çizgi Roman", "Aksesuar"],
        datasets: [{
            label: "Satış payı (%)",
            data: [58, 27, 15],                                       // toplamı 100
            backgroundColor: kirmizi,
            borderRadius: 4
        }]
    },
    options: {
        indexAxis: "y",                                               // sütunlar yatay olsun
        plugins: { legend: { display: false } },
        scales: { x: { beginAtZero: true, max: 100 } }
    }
});

// 3) 2026 etkinlik katılımcıları: aylara göre değişim → çizgi grafik
new Chart(document.getElementById("grafik-etkinlik"), {
    type: "line",
    data: {
        labels: ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas"],
        datasets: [{
            label: "Katılımcı",
            data: [85, 92, 110, 104, 130, 96, 70, 78, 140, 155, 168],
            borderColor: kirmizi,
            backgroundColor: kirmizi,
            borderWidth: 2,
            pointRadius: 4
        }]
    },
    options: ortakAyarlar
});
