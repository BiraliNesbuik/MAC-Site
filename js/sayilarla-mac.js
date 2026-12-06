// Sayılarla MAÇ

// Bütün grafiklerde sitenin yazı tipi kullanılsın
Chart.defaults.font.family = "Poppins";
Chart.defaults.color = "#6c757d";

var kirmizi = "#E4002B";

// Tek seri olduğu için lejanta (legend) gerek yok
var ortakAyarlar = {
    plugins: { legend: { display: false } },
    scales: { y: { beginAtZero: true } }
};

// 1) Yıllara göre sipariş
new Chart(document.getElementById("grafik-siparis"), {
    type: "bar",
    data: {
        labels: ["2019", "2020", "2021", "2022", "2023", "2024", "2025", "2026"],
        datasets: [{
            label: "Sipariş",
            data: [900, 2100, 3600, 5400, 7300, 8900, 10400, 9400],
            backgroundColor: kirmizi,
            borderRadius: 4
        }]
    },
    options: ortakAyarlar
});

// 2) Kategorilere göre satış payı
new Chart(document.getElementById("grafik-kategori"), {
    type: "bar",
    data: {
        labels: ["Manga", "Çizgi Roman", "Aksesuar"],
        datasets: [{
            label: "Satış payı (%)",
            data: [58, 27, 15],
            backgroundColor: kirmizi,
            borderRadius: 4
        }]
    },
    options: {
        indexAxis: "y",
        plugins: { legend: { display: false } },
        scales: { x: { beginAtZero: true, max: 100 } }
    }
});

// 3) 2026 etkinlik katılımcıları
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
