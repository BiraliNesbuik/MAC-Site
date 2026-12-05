// ===== MAÇ ürünleri =====
// Ürünler, Ürün Detay (ve ileride Sepet, Favoriler) sayfaları ürün bilgisini buradan okur.
// Bir ürünün fiyatını ya da açıklamasını değiştirmek için sadece bu dosyayı düzenlemek yeterli.

const kategoriAdlari = {
    "manga": "Manga",
    "cizgi-roman": "Çizgi Roman",
    "aksesuar": "Aksesuar"
};

const urunler = [
    {
        id: "one-piece-1",
        kategori: "manga",
        tur: "Shonen",
        ad: "One Piece Cilt 1",
        yazar: "Eiichiro Oda",
        fiyat: 165,
        eskiFiyat: 185,
        puan: 4.9,
        gorsel: "img/urunler/onepiece.jpg",
        ozet: "Monkey D. Luffy'nin korsanlar kralı olma hayaliyle denize açıldığı efsanevi serinin ilk cildi.",
        aciklama: [
            "Lastik gibi esneyen bir vücuda sahip Monkey D. Luffy, efsanevi hazine One Piece'i bulup korsanlar kralı olmaya kararlıdır. Bu ilk ciltte Luffy denize açılıyor, kılıç ustası Zoro ile tanışıyor ve Hasır Şapka tayfasının temelleri atılıyor.",
            "Dünyada en çok satan manga serilerinden biri olan One Piece'e başlamak için en doğru adres. Koleksiyonunu tamamlamak isteyenler için diğer ciltler de mağazamızda."
        ],
        ozellikler: {
            "Yazar / Çizer": "Eiichiro Oda",
            "Seri": "One Piece",
            "Cilt": "1",
            "Tür": "Shonen, Macera",
            "Sayfa Sayısı": "208",
            "Boyut": "13 x 18 cm",
            "Kapak": "Karton kapak",
            "Dil": "Türkçe",
            "Yaş Grubu": "10+"
        },
        yorumlar: [
            { ad: "Ece K.", tarih: "2026-10-30", puan: 5, metin: "Paketleme çok özenliydi, köşelerde tek bir ezik yok. Seriye bu ciltle başladım, bayıldım!" },
            { ad: "Mert A.", tarih: "2026-09-12", puan: 5, metin: "Ertesi gün kargodaydı. Baskı kalitesi gayet iyi." }
        ]
    },
    {
        id: "naruto-1",
        kategori: "manga",
        tur: "Shonen",
        ad: "Naruto Cilt 1",
        yazar: "Masashi Kishimoto",
        fiyat: 155,
        eskiFiyat: null,
        puan: 4.8,
        gorsel: "img/urunler/naruto.jpg",
        ozet: "Köyünün dışladığı yaramaz ninja Naruto Uzumaki'nin Hokage olma yolculuğu başlıyor.",
        aciklama: [
            "Gizli Yaprak Köyü'nün en gürültülü ve en yaramaz ninjası Naruto Uzumaki, herkesin kendisini tanımasını ve bir gün köyün lideri Hokage olmayı hayal ediyor.",
            "İlk ciltte Takım 7 kuruluyor; Naruto, Sasuke ve Sakura, öğretmenleri Kakashi'nin meşhur zil sınavıyla tanışıyor."
        ],
        ozellikler: {
            "Yazar / Çizer": "Masashi Kishimoto",
            "Seri": "Naruto",
            "Cilt": "1",
            "Tür": "Shonen, Aksiyon",
            "Sayfa Sayısı": "192",
            "Boyut": "13 x 18 cm",
            "Kapak": "Karton kapak",
            "Dil": "Türkçe",
            "Yaş Grubu": "10+"
        },
        yorumlar: [
            { ad: "Selin D.", tarih: "2026-11-02", puan: 5, metin: "Kardeşime hediye aldım, çok sevdi." }
        ]
    },
    {
        id: "chainsaw-man-1",
        kategori: "manga",
        tur: "Shonen",
        ad: "Chainsaw Man Cilt 1",
        yazar: "Tatsuki Fujimoto",
        fiyat: 175,
        eskiFiyat: null,
        puan: 4.7,
        gorsel: "img/urunler/chainsaw.jpg",
        ozet: "Borç batağındaki Denji, şeytan köpeği Pochita ile birleşerek Testere Adam'a dönüşüyor.",
        aciklama: [
            "Babasından kalan borçları ödemek için şeytan avcılığı yapan Denji'nin tek dostu, testere şeytanı köpeği Pochita'dır. Bir ihanetin ardından ikisi birleşir ve Denji, Testere Adam olarak yeniden doğar.",
            "Tatsuki Fujimoto'nun karanlık mizahla dolu, hızlı tempolu aksiyon serisi. Sert sahneler içerdiği için yetişkin okurlara önerilir."
        ],
        ozellikler: {
            "Yazar / Çizer": "Tatsuki Fujimoto",
            "Seri": "Chainsaw Man",
            "Cilt": "1",
            "Tür": "Shonen, Aksiyon, Korku",
            "Sayfa Sayısı": "192",
            "Boyut": "13 x 18 cm",
            "Kapak": "Karton kapak",
            "Dil": "Türkçe",
            "Yaş Grubu": "16+"
        },
        yorumlar: [
            { ad: "Kaan Y.", tarih: "2026-11-15", puan: 5, metin: "Stokta kalmamıştı, gelir gelmez haber verdiler. Teşekkürler MAÇ!" }
        ]
    },
    {
        id: "berserk-deluxe-1",
        kategori: "manga",
        tur: "Seinen",
        ad: "Berserk Deluxe Edition 1",
        yazar: "Kentaro Miura",
        fiyat: 1250,
        eskiFiyat: 1390,
        puan: 5.0,
        gorsel: "img/urunler/berserk.jpg",
        ozet: "Kara Kılıç Ustası Guts'un destansı hikâyesi; büyük boy, sert kapaklı deluxe baskıda.",
        aciklama: [
            "Dev kılıcı ve demir koluyla Kara Kılıç Ustası Guts, karanlık bir orta çağ dünyasında intikam peşindedir. Kentaro Miura'nın karanlık fantastik başyapıtı, seinen türünün en etkili eserlerinden biri kabul edilir.",
            "Bu deluxe baskı serinin ilk üç cildini büyük boy, sert kapak ve kaliteli kâğıtla tek kitapta topluyor. İthal, İngilizce baskıdır."
        ],
        ozellikler: {
            "Yazar / Çizer": "Kentaro Miura",
            "Seri": "Berserk",
            "Kapsam": "1–3. ciltler",
            "Tür": "Seinen, Karanlık Fantastik",
            "Sayfa Sayısı": "696",
            "Boyut": "18 x 26 cm",
            "Kapak": "Sert kapak",
            "Dil": "İngilizce (ithal)",
            "Yaş Grubu": "18+"
        },
        yorumlar: [
            { ad: "Barış T.", tarih: "2026-08-21", puan: 5, metin: "Kutulu ve balonlu paketlenmiş geldi. Koleksiyonun gözdesi oldu." }
        ]
    },
    {
        id: "jujutsu-kaisen-1",
        kategori: "manga",
        tur: "Shonen",
        ad: "Jujutsu Kaisen Cilt 1",
        yazar: "Gege Akutami",
        fiyat: 170,
        eskiFiyat: null,
        puan: 4.8,
        gorsel: "img/urunler/jjk.jpg",
        ozet: "Lise öğrencisi Yuji Itadori, lanetli bir parmağı yutunca kendini büyücülerin dünyasında bulur.",
        aciklama: [
            "Olağanüstü fiziksel gücüyle tanınan Yuji Itadori, arkadaşlarını korumak için lanetlerin kralı Sukuna'nın parmağını yutar ve bedenini onunla paylaşmak zorunda kalır.",
            "Tokyo Büyücülük Okulu'na katılan Yuji'nin lanetlere karşı mücadelesi bu ciltte başlıyor."
        ],
        ozellikler: {
            "Yazar / Çizer": "Gege Akutami",
            "Seri": "Jujutsu Kaisen",
            "Cilt": "1",
            "Tür": "Shonen, Doğaüstü",
            "Sayfa Sayısı": "192",
            "Boyut": "13 x 18 cm",
            "Kapak": "Karton kapak",
            "Dil": "Türkçe",
            "Yaş Grubu": "13+"
        },
        yorumlar: []
    },
    {
        id: "mushoku-tensei-1",
        kategori: "manga",
        tur: "Isekai",
        ad: "Mushoku Tensei Cilt 1",
        yazar: "Rifujin na Magonote, Yuka Fujikawa",
        fiyat: 160,
        eskiFiyat: null,
        puan: 4.6,
        gorsel: "img/urunler/mushokutensei.jpg",
        ozet: "Hayatını boşa harcadığını düşünen bir adam, büyülü bir dünyada bebek olarak yeniden doğar ve bu kez her şeyi doğru yapmaya karar verir.",
        aciklama: [
            "Otuzlu yaşlarında, evinden çıkmayan bir adam trafik kazasında hayatını kaybeder ve kendini kılıç ile büyünün hüküm sürdüğü bir dünyada, Rudeus Greyrat adında bir bebek olarak bulur. Önceki hayatının anılarını koruyan Rudeus, bu ikinci şansı boşa harcamamaya kararlıdır.",
            "Isekai türünün kurucu eserlerinden biri sayılan serinin ilk cildi; büyü eğitimi, aile ve büyüme temalarını macerayla harmanlıyor."
        ],
        ozellikler: {
            "Yazar / Çizer": "Rifujin na Magonote, Yuka Fujikawa",
            "Seri": "Mushoku Tensei",
            "Cilt": "1",
            "Tür": "Isekai, Fantastik",
            "Sayfa Sayısı": "180",
            "Boyut": "13 x 18 cm",
            "Kapak": "Karton kapak",
            "Dil": "Türkçe",
            "Yaş Grubu": "16+"
        },
        yorumlar: [
            { ad: "Kaan Y.", tarih: "2026-11-10", puan: 5, metin: "Animesini izleyip mangaya geçtim, çizimler çok temiz." },
            { ad: "İrem S.", tarih: "2026-10-22", puan: 4, metin: "Isekai sevenler için iyi bir başlangıç." }
        ]
    },
    {
        id: "frieren-1",
        kategori: "manga",
        tur: "Fantastik",
        ad: "Frieren Cilt 1",
        yazar: "Kanehito Yamada, Tsukasa Abe",
        fiyat: 170,
        eskiFiyat: null,
        puan: 4.9,
        gorsel: "img/urunler/frieren.jpg",
        ozet: "Kahramanlar iblis kralı yendikten sonra ne olur? Ölümsüze yakın büyücü Frieren, yoldaşlarının ardından yeni bir yolculuğa çıkıyor.",
        aciklama: [
            "On yıllık yolculuğun sonunda iblis kral yenilmiş, kahramanlar evlerine dönmüştür. Bin yılı aşkın ömrüyle elf büyücü Frieren için bu on yıl göz açıp kapayıncaya kadar geçmiştir; ama yoldaşları yaşlanıp birer birer veda ettikçe, onları ne kadar az tanıdığını fark eder.",
            "Sakin anlatımı ve duygusal derinliğiyle son yılların en çok sevilen fantastik serilerinden biri."
        ],
        ozellikler: {
            "Yazar / Çizer": "Kanehito Yamada, Tsukasa Abe",
            "Seri": "Frieren",
            "Cilt": "1",
            "Tür": "Fantastik, Macera",
            "Sayfa Sayısı": "192",
            "Boyut": "13 x 18 cm",
            "Kapak": "Karton kapak",
            "Dil": "Türkçe",
            "Yaş Grubu": "13+"
        },
        yorumlar: [
            { ad: "Deniz A.", tarih: "2026-11-15", puan: 5, metin: "Yılın keşfi. Sessiz ama çok etkileyici bir hikâye." }
        ]
    },
    {
        id: "spy-x-family-1",
        kategori: "manga",
        tur: "Komedi",
        ad: "Spy x Family Cilt 1",
        yazar: "Tatsuya Endo",
        fiyat: 160,
        eskiFiyat: 180,
        puan: 4.8,
        gorsel: "img/urunler/spyfamily.jpg",
        ozet: "Bir casus, bir suikastçı ve zihin okuyabilen bir kız: birbirinin sırrını bilmeyen sahte bir ailenin komik maceraları.",
        aciklama: [
            "Usta casus Twilight, yeni görevi için bir aile kurmak zorundadır. Evlat edindiği küçük Anya'nın zihin okuyabildiğinden, evlendiği Yor'un ise gizli bir suikastçı olduğundan haberi yoktur.",
            "Aksiyon ve aile komedisini bir araya getiren seri, her yaştan okura hitap ediyor."
        ],
        ozellikler: {
            "Yazar / Çizer": "Tatsuya Endo",
            "Seri": "Spy x Family",
            "Cilt": "1",
            "Tür": "Komedi, Aksiyon",
            "Sayfa Sayısı": "216",
            "Boyut": "13 x 18 cm",
            "Kapak": "Karton kapak",
            "Dil": "Türkçe",
            "Yaş Grubu": "10+"
        },
        yorumlar: [
            { ad: "Ece K.", tarih: "2026-11-01", puan: 5, metin: "Anya için bile alınır. Okurken sesli güldüm." },
            { ad: "Mert A.", tarih: "2026-10-18", puan: 5, metin: "Ailecek okuyoruz." }
        ]
    },
    {
        id: "death-note-1",
        kategori: "manga",
        tur: "Psikolojik gerilim",
        ad: "Death Note Cilt 1",
        yazar: "Tsugumi Ohba, Takeshi Obata",
        fiyat: 165,
        eskiFiyat: null,
        puan: 4.9,
        gorsel: "img/urunler/deathnote.jpg",
        ozet: "İçine adı yazılan kişiyi öldüren bir defter, kendini adaletin ta kendisi sanan parlak bir öğrencinin eline geçer.",
        aciklama: [
            "Lise öğrencisi Light Yagami, bir ölüm meleğinin düşürdüğü Death Note'u bulur. Defterin gücünü suçluları cezalandırmak için kullanmaya başlar; ancak dünyanın en zeki dedektifi L peşindedir.",
            "Kedi fare oyununu andıran zekâ düellosuyla psikolojik gerilim türünün en bilinen örneklerinden biri."
        ],
        ozellikler: {
            "Yazar / Çizer": "Tsugumi Ohba, Takeshi Obata",
            "Seri": "Death Note",
            "Cilt": "1",
            "Tür": "Psikolojik gerilim, Polisiye",
            "Sayfa Sayısı": "200",
            "Boyut": "13 x 18 cm",
            "Kapak": "Karton kapak",
            "Dil": "Türkçe",
            "Yaş Grubu": "16+"
        },
        yorumlar: [
            { ad: "Burak T.", tarih: "2026-09-30", puan: 5, metin: "Yıllar sonra tekrar okudum, hâlâ aynı gerilim." }
        ]
    },
    {
        id: "sailor-moon-1",
        kategori: "manga",
        tur: "Shoujo",
        ad: "Sailor Moon Cilt 1",
        yazar: "Naoko Takeuchi",
        fiyat: 175,
        eskiFiyat: null,
        puan: 4.7,
        gorsel: "img/urunler/sailormoon.jpg",
        ozet: "Sakar bir lise öğrencisi olan Usagi, konuşan bir kedi sayesinde Ay'ın koruyucusu Sailor Moon olduğunu öğrenir.",
        aciklama: [
            "On dört yaşındaki Usagi Tsukino'nun hayatı, alnında hilal olan siyah kedi Luna ile tanışınca değişir. Artık kötü güçlere karşı savaşan Sailor Moon'dur ve yanında savaşacak arkadaşlarını bulması gerekir.",
            "Büyülü kız türünü dünyaya tanıtan, nesiller boyu sevilen shoujo klasiği."
        ],
        ozellikler: {
            "Yazar / Çizer": "Naoko Takeuchi",
            "Seri": "Sailor Moon",
            "Cilt": "1",
            "Tür": "Shoujo, Büyülü kız",
            "Sayfa Sayısı": "240",
            "Boyut": "13 x 18 cm",
            "Kapak": "Karton kapak",
            "Dil": "Türkçe",
            "Yaş Grubu": "10+"
        },
        yorumlar: [
            { ad: "Zehra B.", tarih: "2026-10-05", puan: 5, metin: "Çocukluğumun çizgi filmi, şimdi kitaplığımda." }
        ]
    },
    {
        id: "haikyu-1",
        kategori: "manga",
        tur: "Spor",
        ad: "Haikyu!! Cilt 1",
        yazar: "Haruichi Furudate",
        fiyat: 155,
        eskiFiyat: null,
        puan: 4.8,
        gorsel: "img/urunler/haikyu.jpg",
        ozet: "Boyu kısa ama zıplaması müthiş Hinata, voleybolun zirvesine çıkmak için ezeli rakibiyle aynı takımda oynamak zorunda kalır.",
        aciklama: [
            "Küçük Dev'i televizyonda izleyip voleybola âşık olan Hinata Shoyo, lisede Karasuno takımına katılır. Ancak takımda onu bekleyen kişi, ortaokulda kendisini yenen 'sahanın kralı' Kageyama'dır.",
            "Takım ruhu ve azim üzerine kurulu, spor mangalarının en sevilenlerinden biri."
        ],
        ozellikler: {
            "Yazar / Çizer": "Haruichi Furudate",
            "Seri": "Haikyu!!",
            "Cilt": "1",
            "Tür": "Spor, Komedi",
            "Sayfa Sayısı": "192",
            "Boyut": "13 x 18 cm",
            "Kapak": "Karton kapak",
            "Dil": "Türkçe",
            "Yaş Grubu": "10+"
        },
        yorumlar: []
    },
    {
        id: "re-zero-1",
        kategori: "manga",
        tur: "Light novel",
        ad: "Re:Zero Cilt 1",
        yazar: "Tappei Nagatsuki, Shinichirou Otsuka",
        fiyat: 195,
        eskiFiyat: null,
        puan: 4.8,
        gorsel: "img/urunler/rezero.jpg",
        ozet: "Başka bir dünyaya düşen Subaru'nun tek gücü ölünce zamanda geri dönmek. Kurtarmak istediklerini korumak için defalarca ölmesi gerekecek.",
        aciklama: [
            "Marketten dönerken kendini bir fantastik dünyada bulan Natsuki Subaru, gümüş saçlı gizemli bir kızla tanışır. Ancak bu dünyada ona verilen tek yetenek, öldüğünde belli bir ana geri dönmektir: Return by Death.",
            "Isekai türünün en sevilen light novel serilerinden biri. Romanın Türkçe ilk cildi; çizimler Shinichirou Otsuka'ya ait."
        ],
        ozellikler: {
            "Yazar": "Tappei Nagatsuki",
            "Çizer": "Shinichirou Otsuka",
            "Seri": "Re:Zero",
            "Cilt": "1",
            "Tür": "Light novel, Isekai, Fantastik",
            "Sayfa Sayısı": "256",
            "Boyut": "13 x 19 cm",
            "Kapak": "Karton kapak",
            "Dil": "Türkçe",
            "Yaş Grubu": "16+"
        },
        yorumlar: [
            { ad: "Ece K.", tarih: "2026-11-08", puan: 5, metin: "Animesini izleyip romanına başladım, Subaru'nun iç sesi kitapta çok daha güçlü." }
        ]
    },
    {
        id: "batman-kara-sovalye",
        kategori: "cizgi-roman",
        tur: "DC",
        ad: "Batman: Kara Şövalye Dönüyor",
        yazar: "Frank Miller",
        fiyat: 650,
        eskiFiyat: null,
        puan: 4.9,
        gorsel: "img/urunler/batman.jpg",
        ozet: "Emekliliğinden on yıl sonra Gotham'a dönen yaşlı bir Batman. Çizgi roman tarihini değiştiren klasik.",
        aciklama: [
            "Bruce Wayne pelerinini asalı on yıl olmuştur. Suçun boğduğu Gotham'da, yaşlanmış ama kararlı Kara Şövalye son bir kez sahneye çıkar.",
            "Frank Miller'ın 1986 tarihli eseri, süper kahraman hikâyelerine getirdiği karanlık ve olgun bakışla türün en etkili çizgi romanları arasında gösterilir."
        ],
        ozellikler: {
            "Yazar / Çizer": "Frank Miller",
            "Yayın Evreni": "DC Comics",
            "Tür": "Süper kahraman, Polisiye",
            "Sayfa Sayısı": "224",
            "Boyut": "17 x 26 cm",
            "Kapak": "Karton kapak",
            "Dil": "Türkçe",
            "Yaş Grubu": "16+"
        },
        yorumlar: [
            { ad: "Onur S.", tarih: "2026-07-04", puan: 5, metin: "Her çizgi roman okurunun kitaplığında olmalı." }
        ]
    },
    {
        id: "watchmen",
        kategori: "cizgi-roman",
        tur: "DC",
        ad: "Watchmen",
        yazar: "Alan Moore & Dave Gibbons",
        fiyat: 850,
        eskiFiyat: 940,
        puan: 4.9,
        gorsel: "img/urunler/watchmen.jpg",
        ozet: "Süper kahramanların yasaklandığı alternatif bir 1985'te başlayan karanlık bir gizem.",
        aciklama: [
            "Maskeli kahramanların yasaklandığı alternatif bir 1985 yılında, eski bir kahramanın ölümü emekli maskelileri yeniden bir araya getirir. Soğuk Savaş'ın gölgesinde ilerleyen hikâye, kahramanlık kavramını sorgular.",
            "Alan Moore ve Dave Gibbons'ın eseri, tek ciltlik tam hikâye olarak sunuluyor."
        ],
        ozellikler: {
            "Yazar": "Alan Moore",
            "Çizer": "Dave Gibbons",
            "Yayın Evreni": "DC Comics",
            "Tür": "Gizem, Distopya",
            "Sayfa Sayısı": "448",
            "Boyut": "17 x 26 cm",
            "Kapak": "Karton kapak",
            "Dil": "Türkçe",
            "Yaş Grubu": "18+"
        },
        yorumlar: []
    },
    {
        id: "spider-man-mavi",
        kategori: "cizgi-roman",
        tur: "Marvel",
        ad: "Spider-Man: Mavi",
        yazar: "Jeph Loeb & Tim Sale",
        fiyat: 380,
        eskiFiyat: null,
        puan: 4.6,
        gorsel: "img/urunler/spiderman.jpg",
        ozet: "Peter Parker'ın Gwen Stacy'ye duyduğu sevgiyi ve kaybını anlatan nostaljik bir hikâye.",
        aciklama: [
            "Peter Parker, Sevgililer Günü gecesi geçmişe dönüp Gwen Stacy ile tanıştığı günleri bir ses kaydına anlatır. Aksiyonun yanında duygusal yanı ağır basan bir Spider-Man hikâyesi.",
            "Jeph Loeb ve Tim Sale ikilisinin renk temalı serisinin bir parçasıdır."
        ],
        ozellikler: {
            "Yazar": "Jeph Loeb",
            "Çizer": "Tim Sale",
            "Yayın Evreni": "Marvel",
            "Tür": "Süper kahraman, Dram",
            "Sayfa Sayısı": "152",
            "Boyut": "17 x 26 cm",
            "Kapak": "Karton kapak",
            "Dil": "Türkçe",
            "Yaş Grubu": "12+"
        },
        yorumlar: []
    },
    {
        id: "saga-1",
        kategori: "cizgi-roman",
        tur: "Bağımsız",
        ad: "Saga Cilt 1",
        yazar: "Brian K. Vaughan & Fiona Staples",
        fiyat: 420,
        eskiFiyat: null,
        puan: 4.7,
        gorsel: "img/urunler/saga.jpg",
        ozet: "Savaşan iki gezegenden âşık iki asker ve yeni doğan kızlarının galaksiler arası kaçışı.",
        aciklama: [
            "Birbiriyle savaşan iki dünyanın askerleri Alana ve Marko âşık olup bir bebek sahibi olunca, iki taraf da onların peşine düşer. Bilimkurgu ve fantastiği harmanlayan, ödüllü bir uzay operası.",
            "Yetişkin temalar içerdiği için 18 yaş üstü okurlara uygundur."
        ],
        ozellikler: {
            "Yazar": "Brian K. Vaughan",
            "Çizer": "Fiona Staples",
            "Yayın Evreni": "Image Comics",
            "Tür": "Bilimkurgu, Fantastik",
            "Sayfa Sayısı": "160",
            "Boyut": "17 x 26 cm",
            "Kapak": "Karton kapak",
            "Dil": "Türkçe",
            "Yaş Grubu": "18+"
        },
        yorumlar: []
    },
    {
        id: "hasir-sapka",
        kategori: "aksesuar",
        tur: "Kostüm",
        ad: "Hasır Şapka Replika",
        yazar: "MAÇ Atölye",
        fiyat: 450,
        eskiFiyat: 520,
        puan: 4.8,
        gorsel: "img/urunler/hasirsapka.jpg",
        ozet: "One Piece hayranları için doğal hasırdan, kırmızı kurdeleli birebir replika şapka.",
        aciklama: [
            "Luffy'nin efsanevi hasır şapkasının doğal hasırdan örülmüş replikası. Kırmızı kurdelesi ve ayarlanabilir iç bandıyla cosplay'den günlük kullanıma kadar her yerde.",
            "Hafif yapısı sayesinde uzun etkinliklerde bile rahatsız etmez. Şeklini koruması için kutulu gönderilir."
        ],
        ozellikler: {
            "Malzeme": "Doğal hasır, kumaş kurdele",
            "Çap": "38 cm",
            "Beden": "Tek ebat (ayarlanabilir iç bant)",
            "Ağırlık": "120 g",
            "Paketleme": "Kutulu",
            "Bakım": "Nemli bezle silinebilir"
        },
        yorumlar: [
            { ad: "Deniz Ç.", tarih: "2026-10-05", puan: 5, metin: "Comic Con'da herkes nereden aldığımı sordu!" }
        ]
    },
    {
        id: "akatsuki-kolye",
        kategori: "aksesuar",
        tur: "Takı",
        ad: "Akatsuki Bulut Kolye",
        yazar: "MAÇ Atölye",
        fiyat: 180,
        eskiFiyat: null,
        puan: 4.5,
        gorsel: "img/urunler/akatsuki.jpg",
        ozet: "Akatsuki'nin kırmızı bulut sembolü; emaye kaplama, paslanmaz çelik kolye.",
        aciklama: [
            "Naruto evrenindeki Akatsuki örgütünün ikonik kırmızı bulut sembolü, emaye kaplamalı bir kolye ucu olarak tasarlandı.",
            "Paslanmaz çelik zinciri sayesinde kararmaz ve alerji yapmaz. Hediye kesesiyle gönderilir."
        ],
        ozellikler: {
            "Malzeme": "Paslanmaz çelik, emaye",
            "Uç Boyutu": "3 x 2 cm",
            "Zincir Uzunluğu": "50 cm",
            "Paketleme": "Hediye kesesi"
        },
        yorumlar: []
    },
    {
        id: "ayrac-seti",
        kategori: "aksesuar",
        tur: "Kırtasiye",
        ad: "Manga Ayraç Seti (6'lı)",
        yazar: "MAÇ Atölye",
        fiyat: 120,
        eskiFiyat: null,
        puan: 4.6,
        gorsel: "img/urunler/ayrac.jpg",
        ozet: "Mangalarını kırışmadan işaretlemek için mat laminasyonlu 6'lı manyetik ayraç seti.",
        aciklama: [
            "Sayfaları kırmadan ve iz bırakmadan kapanan manyetik ayraçlar. Altı farklı çizgi roman temalı tasarım içerir.",
            "Mat laminasyon sayesinde parmak izi tutmaz; manga ve çizgi roman ebatlarına uygundur."
        ],
        ozellikler: {
            "Adet": "6",
            "Malzeme": "Karton, mıknatıs, mat laminasyon",
            "Boyut": "6 x 4 cm (kapalı)",
            "Paketleme": "Zarf"
        },
        yorumlar: []
    }
];

// Admin panelinden eklenen ürünler (localStorage'da durur) listenin BAŞINA eklenir.
// Böylece Ürünlerimiz sayfasında en üstte görünür, Ürün Detay sayfası da onları
// diğer ürünlerden farksız gösterir. Hiçbir sayfa kodu değişmeden çalışır.
var adminUrunKaydi = localStorage.getItem("mac_admin_urunler");
if (adminUrunKaydi != null) {
    var adminUrunleri = JSON.parse(adminUrunKaydi);
    // Sondan başa gidip her birini başa koyuyoruz: böylece kendi sıraları korunur
    for (var au = adminUrunleri.length - 1; au >= 0; au--) {
        urunler.unshift(adminUrunleri[au]);
    }
}

// Kimliği verilen ürünü bulur (ör. "naruto-1"). Bulamazsa null döner.
function urunBul(id) {
    for (var i = 0; i < urunler.length; i++) {
        if (urunler[i].id == id) {
            return urunler[i];
        }
    }
    return null;
}

// 1250 -> "1.250 TL"
function fiyatYaz(fiyat) {
    return fiyat.toLocaleString("tr-TR") + " TL";
}

// 4.5 -> ★★★★½ (şablonun yıldız ikonları)
function yildizlar(puan) {
    var html = "";
    for (var i = 1; i <= 5; i++) {
        if (puan >= i) {
            html += '<small class="fas fa-star"></small> ';
        } else if (puan >= i - 0.5) {
            html += '<small class="fas fa-star-half-alt"></small> ';
        } else {
            html += '<small class="far fa-star"></small> ';
        }
    }
    return html;
}

// Şablonun ürün kartı (ana sayfadaki kartların aynısı).
// Görsel dosyası henüz yoksa varsayılan görsel gösterilir (onerror).
function kartIci(u) {
    var eskiFiyat = "";
    if (u.eskiFiyat) {
        eskiFiyat = '<h6 class="text-muted ml-2"><del>' + fiyatYaz(u.eskiFiyat) + '</del></h6>';
    }
    return '<div class="card product-item border-0 mb-4">' +
        '<div class="card-header product-img position-relative overflow-hidden bg-transparent border p-0">' +
            '<a href="urun-detay.html?id=' + u.id + '">' +
                '<img class="img-fluid w-100" src="' + u.gorsel + '" alt="' + u.ad + '" onerror="this.src=\'img/duyurular/varsayilan.jpg\'">' +
            '</a>' +
            '<button type="button" class="mac-favori-btn" data-urun="' + u.id + '" onclick="favoriDegistir(this)" aria-label="Favorilere ekle">' +
                '<i class="far fa-heart text-primary"></i>' +
            '</button>' +
        '</div>' +
        '<div class="card-body border-left border-right text-center p-0 pt-4 pb-3">' +
            '<h6 class="text-truncate mb-3">' + u.ad + '</h6>' +
            '<div class="d-flex justify-content-center"><h6>' + fiyatYaz(u.fiyat) + '</h6>' + eskiFiyat + '</div>' +
        '</div>' +
        '<div class="card-footer d-flex justify-content-between bg-light border">' +
            '<a href="urun-detay.html?id=' + u.id + '" class="btn btn-sm text-dark p-0"><i class="fas fa-eye text-primary mr-1"></i>İncele</a>' +
            '<a href="#" class="btn btn-sm text-dark p-0" data-sepet="' + u.id + '"><i class="fas fa-shopping-cart text-primary mr-1"></i>Sepete Ekle</a>' +
        '</div>' +
    '</div>';
}
