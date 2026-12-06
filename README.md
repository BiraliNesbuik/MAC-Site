# MAÇ — Manga, Aksesuar ve Çizgi Roman Mağazası

**Canlı site:** https://biralinesbuik.github.io/MAC-Site/

MAÇ; manga, çizgi roman ve koleksiyon aksesuarları satan kurgusal bir mağazanın web sitesidir. Kocaeli Üniversitesi Web Tasarımı dersi dönem projesi olarak, hazır bir şablon üzerine geliştirildi.

Sitede sunucu tarafında kod yok. Ürün ve duyuru verileri JavaScript dosyalarında, kullanıcıya ait veriler (sepet, favoriler, üyelik) ve yönetim panelinden eklenen içerikler ise tarayıcının `localStorage` alanında tutuluyor.


## Kullanılan Teknolojiler

| Teknoloji | Kullanım |
|---|---|
| HTML5, CSS3, JavaScript | Sayfalar, özel stiller ve etkileşimler |
| [Eshopper](https://htmlcodex.com/bootstrap-shop-template) (HTML Codex) | Temel şablon |
| Bootstrap 4.4 | Grid, menü, slider, modal, sekme, form bileşenleri |
| SCSS | Şablon renklerinin (`$primary`, `$dark`) değiştirilmesi |
| jQuery | Şablonun bileşenleri ve form doğrulama |
| Owl Carousel | "Bunları da Beğenebilirsin" ürün şeridi |
| Chart.js | Sayılarla MAÇ grafikleri |
| Font Awesome 5 | İkonlar |
| Google Fonts | Poppins ve Bangers yazı tipleri |
| localStorage | Sepet, favoriler, üyelik ve yönetim paneli verileri |
| GitHub Pages | Canlı yayın |

## Sistem Akış Diyagramı

```mermaid
flowchart TD
    G[Siteye giriş] --> K{Kim?}
    K -->|Ziyaretçi| AS[Ana Sayfa]
    K -->|Yönetici| AP[Yönetim Paneli<br/>giriş]

    AS --> SL[Slider] --> UD[Ürün Detay]
    AS --> UR[Ürünlerimiz<br/>filtre, arama, sıralama] --> UD
    UD --> SP[Sepet] --> OD[Ödeme] --> SN[Sipariş onayı]
    UD --> FV[Favoriler] --> SP
    AS --> DY[Duyurular<br/>modal] --> TD[Tüm Duyurular]
    AS --> UY[Giriş / Üye Ol]
    AS --> BR[Birimlerimiz<br/>Kargo, Müşteri Hizmetleri,<br/>Etkinlik & Atölye]
    AS --> KR[Hakkımızda,<br/>Misyon-Vizyon]
    AS --> SM[Sayılarla MAÇ]
    AS --> IL[İletişim<br/>harita + şikâyet formu]

    AP --> UE[Ürün ekle / sil]
    AP --> DE[Duyuru ekle / sil<br/>görsel, PDF, Word]
    UE -.-> UR
    DE -.-> DY
```

Ziyaretçi ana sayfadan slider ya da Ürünlerimiz üzerinden ürün detayına, oradan sepete ve ödemeye ilerler; duyurular, birimler, kurumsal sayfalar, Sayılarla MAÇ ve İletişim ana sayfadaki menüden tek tıkla açılır. Yönetici, panelden ürün ve duyuru ekleyip silebilir. Kesikli oklar, panelden eklenen içeriğin sitede görünmesini gösterir: eklenen kayıtlar localStorage'a yazılır ve sayfalar açılırken ürün ve duyuru listelerine eklenir.

## Dosya Yapısı

```
MAC-Site/
├── index.html               Ana sayfa
├── urunler.html             Ürün listesi (filtre, arama, sıralama)
├── urun-detay.html          Ürün detay sayfası (?id= ile)
├── duyurular.html           Tüm duyurular
├── sepet.html               Sepet
├── favoriler.html           Favoriler
├── odeme.html               Ödeme
├── giris.html               Giriş / Üye Ol
├── admin.html               Yönetim paneli
├── sayilarla-mac.html       İstatistik sayfası
├── hakkimizda.html          Hakkımızda
├── misyon-vizyon.html       Misyon-Vizyon
├── kargo.html               Birimlerimiz: Sipariş & Kargo
├── musteri-hizmetleri.html  Birimlerimiz: Müşteri Hizmetleri
├── etkinlik-atolye.html     Birimlerimiz: Etkinlik & Atölye
├── iletisim.html            İletişim
├── iskelet.html             Yeni sayfalar için ortak header/footer kalıbı
│
├── css/
│   ├── style.css            Şablonun stili (scss/style.scss'ten derlenir)
│   └── mac.css              Projeye özel stiller
├── scss/                    Şablonun SCSS kaynakları (renk değişkenleri)
│
├── js/
│   ├── urun_veri.js         Ürün verileri ve ortak ürün fonksiyonları
│   ├── duyuru_veri.js       Duyuru verileri
│   ├── uyelik.js            Üyelik (tüm sayfalarda)
│   ├── favori.js            Favoriler (tüm sayfalarda)
│   ├── sepet.js             Sepet ve sepet hesabı (tüm sayfalarda)
│   ├── anasayfa.js          Ana sayfa duyuruları ve Yeni Gelenler
│   ├── urunler.js           Ürün listesi
│   ├── urun-detay.js        Ürün detay sayfası
│   ├── duyurular-sayfa.js   Tüm duyurular sayfası
│   ├── sepet-sayfa.js       Sepet sayfası
│   ├── favoriler-sayfa.js   Favoriler sayfası
│   ├── odeme.js             Ödeme sayfası
│   ├── giris.js             Giriş / Üye Ol
│   ├── admin.js             Yönetim paneli
│   ├── iletisim.js          İletişim formu
│   ├── sayilarla-mac.js     Grafikler
│   └── main.js              Şablonun kendi dosyası
│
├── img/
│   ├── slider/              Slider arka planları
│   ├── urunler/             Ürün kapakları
│   └── duyurular/           Duyuru görselleri
├── lib/                     Şablon kütüphaneleri (Owl Carousel, easing)
└── mail/                    Şablonun form doğrulama kütüphanesi
```

`shop.html`, `detail.html`, `cart.html`, `checkout.html` ve `contact.html` şablonun orijinal sayfalarıdır; sitede kullanılmıyorlar.

## Çalıştırma

Canlı sürüm: https://biralinesbuik.github.io/MAC-Site/

Yerelde çalıştırmak için klasördeki `index.html` dosyasını tarayıcıda açmak yeterli.

**Deneme bilgileri**

- Kuponlar: `HOSGELDIN` (500 TL ve üzeri siparişte 75 TL indirim), `MAC10` (%10 indirim)

> Veriler tarayıcının localStorage alanında tutulduğu için panelden eklenen içerikler ve üyelikler yalnızca o tarayıcıda görünür.


## Geliştirici

**Emir Tekin** (231307062)
Kocaeli Üniversitesi, Teknoloji Fakültesi, Bilişim Sistemleri Mühendisliği
Web Tasarımı, 2026–2027 Güz Dönemi
