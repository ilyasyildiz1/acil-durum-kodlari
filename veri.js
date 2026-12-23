// UYGULAMANIN TÜM İÇERİĞİ BURADADIR. Tasarıma dokunmadan sadece bu dosya düzenlenir.
//
// İSİM DEĞİŞTİRMEK İÇİN: her kodun "kisiler" bölümünde isim: "" alanını düzenleyin.
//   Birden çok kişi varsa virgülle ayırın. isim2: aynı göreve atanan 2. ekip.
//   telefon: "" doldurulursa kişi ekranında görünür. not: "" ekranda uyarı olarak görünür.
//   Görev bir kez yazılır, bulunduğu bütün ekip listelerinde görünür.
// MADDE BİÇİMİ: ["metin", "prosedürdeki madde no", "kim yapar"]  (son ikisi isteğe bağlı)
//   "K" = Acil Durum Kodları Bilgilendirme Kılavuzu (RSK-YRD-131/08)
// kritik: kodun en üstünde büyük yazılan bilgiler [değer, açıklama, madde no]
// video: tatbikat videosu. Satır silinirse "Tatbikat videosu" bölümü de kalkar.
// taslak: true -> "henüz onaylanmadı" uyarısı görünür. Onaylanınca false yapın.
// Kılavuz ile prosedür çeliştiğinde prosedür esas alınmıştır.
// Ekipler, unvanlar ve liderler yalnızca görevlendirme klasöründeki toplu listelerden alınır.
// Görevlerin içeriği (ne yapacakları) prosedürden ve kılavuzdan gelir.
const KODLAR = [
{
  id: "mavi", ad: "Mavi Kod", numara: "2222", taslak: false,
  video: { dosya: "video/mavi.mp4", kapak: "video/mavi.jpg", sure: "3 dk 29 sn", boyut: "25 MB" },
  simge: "kalp",
  kritik: [["3 dk", "Ekibin olay yerine en geç ulaşma süresi", "6.6.1"]],
  ozet: "Kalp veya solunum durması",
  prosedur: { kod: "BHK-P09", ad: "Mavi Kod Uygulama Prosedürü", rev: "Rev. 09, 09.02.2025" },
  bilgi: [
    { baslik: "Mavi kod nedir?", maddeler: [
      ["Kalp ve/veya solunum durmasında ya da yaşamı tehdit eden diğer durumlarda, hastaya en kısa sürede temel ve ileri yaşam desteği verilmesini sağlayan acil durum kodudur.", "4.1"],
      ["Hastanenin tümünde, her gün 24 saat uygulanır.", "6.1.4"] ] },
    { baslik: "İki çeşidi vardır", maddeler: [
      ["Mavi Kod 1: erişkin, 17 yaş ve üzeri.", "6.3.2"],
      ["Mavi Kod 2: bebek ve çocuk, 31 gün ile 16 yaş arası.", "6.3.2"] ] },
    { baslik: "Mavi kod verilmeyen yerler", maddeler: [
      ["Genel, Yenidoğan, Koroner ve Kardiyovasküler Cerrahi Yoğun Bakım. Buralarda resüsitasyonu birimin kendi ekibi yapar.", "6.3.3"] ] },
    { baslik: "Formlar", maddeler: [
      ["Kardiyopulmoner Resüsitasyon (CPR) ve Mavi Kod Kayıt Formu: BHK-F41", "7.1"],
      ["Tatbikat Raporu Formu: RSK-F02", "7.3"] ] }
  ],
  kodVerme: [
    { baslik: "Kodu verme", maddeler: [
      ["Hastanın durumunu değerlendirip mavi kod kararını verin.", "6.3.1", "Hastaya en yakın sağlık personeli"],
      ["Hastanın yaşına göre kodu seçin: 17 yaş ve üzeri Mavi Kod 1, 31 gün ile 16 yaş arası Mavi Kod 2.", "6.3.2"],
      ["Mavi kod butonuna basın ya da 2222'yi arayın.", "6.3.4"],
      ["Hastanın bulunduğu yeri ve kodu söyleyin. Örnek: “Acil Servis, Mavi Kod 2”.", "6.3.4"] ] },
    { baslik: "Anons", maddeler: [
      ["“Dikkat dikkat Mavi Kod 1 (veya 2) Yer …” anonsunu 3 kez tekrarlar.", "6.3.6", "Santral / Acil Servis Danışma Bankosu"],
      ["Anons duyulmamış olabilir diye ekip üyelerini ayrıca telefonla arar.", "6.3.5", "Santral / Acil Servis Danışma Bankosu"] ] },
    { baslik: "Kodu sonlandırma", maddeler: [
      ["2222'yi arayıp iptal anonsu ister.", "6.3.8", "Kodu veren kişi veya bölüm sorumlu hemşiresi"],
      ["“Dikkat Dikkat! Mavi Kod Sona Ermiştir!” anonsunu 2 kez yapar.", "6.3.8", "Santral / Acil Servis Danışma Bankosu"] ] }
  ],
  kisiler: {
    lider:      { unvan: "Yoğun Bakım Sorumlu Hekimi (Anestezi Uzmanı), Ekip Lideri", isim: "Ahmet Dilek, Mehmet Can Er", isim2: "Fazlı Büyükgöz", telefon: "", gorevler: ["lider"] },
    liderGece:  { unvan: "Acil Servis Hekimi, Ekip Lideri", isim: "Nöbetçi hekim", telefon: "", gorevler: ["lider"] },
    kardiyolog: { unvan: "Kardiyolog", isim: "İcap listesine göre", telefon: "", gorevler: ["kardiyolog"] },
    pediatri:   { unvan: "Yenidoğan Yoğun Bakım Sorumlu Hekimi", isim: "Didem Cemile Yeşilırmak", isim2: "Aliya Javadova", telefon: "", gorevler: ["pediatri"] },
    pediatriGece:{ unvan: "Yenidoğan Yoğun Bakım Sorumlu Hekimi / Pediatri Uzmanı", isim: "Nöbetçi hekim", telefon: "", gorevler: ["pediatri"] },
    ybHemsire:  { unvan: "Yoğun Bakım Sorumlu / Shift Hemşiresi", isim: "Mücahit Kayar", isim2: "Seher Kaya", telefon: "", gorevler: ["ybHemsire"] },
    ybHemsireGece:{ unvan: "Yoğun Bakım Shift Hemşiresi", isim: "Nöbetçi shift hemşiresi", telefon: "", gorevler: ["ybHemsire"] },
    yybHemsire: { unvan: "Yenidoğan Yoğun Bakım Sorumlu Hemşiresi", isim: "Hülya Baş Akekin", isim2: "Nuriye Öztürk", telefon: "", gorevler: ["ybHemsire"] },
    yybHemsireGece:{ unvan: "Yenidoğan Yoğun Bakım Shift Hemşiresi", isim: "Nöbetçi shift hemşiresi", telefon: "", gorevler: ["ybHemsire"] },
    yonetici:   { unvan: "Hemşirelik Hizmetleri Müdürü / Yardımcısı", isim: "Nebiye Çağlar", isim2: "Serap Yıldız Özcan", telefon: "", gorevler: ["yonetici"] },
    yoneticiGece:{ unvan: "Gece Müdürü / Süpervizör", isim: "Nöbetçi süpervizör / gece müdürü", telefon: "", gorevler: ["yonetici"] },
    hastaHaklari:{ unvan: "Hasta Hakları Sorumlusu / Görevlisi", isim: "Ayşegül Özdinç", isim2: "Tuana Köse", telefon: "", gorevler: ["hastaHaklari"] },
    porter:     { unvan: "Porter", isim: "Fatma Yavuz", isim2: "Personel şefi", telefon: "", gorevler: ["porter"] },
    guvenlik:   { unvan: "Güvenlik", isim: "Hasan Çavuş", isim2: "Mehmet Özcan", telefon: "", gorevler: ["guvenlik"] },
    teknik:     { unvan: "Teknik Hizmetler", isim: "Onur Keskinsin", isim2: "Mürsel Oral", telefon: "", gorevler: ["tanimsiz"] },
    biyomedikal:{ unvan: "Biyomedikal", isim: "Zabit Yılmaz", isim2: "Sinan Görpüz", telefon: "", gorevler: ["tanimsiz"] },
    porterGece: { unvan: "Porter", isim: "Nöbetçi personel şefi", telefon: "", gorevler: ["porter"] },
    guvenlikGece:{ unvan: "Güvenlik", isim: "Nöbetçi güvenlik görevlisi", telefon: "", gorevler: ["guvenlik"] },
    teknikGece: { unvan: "Teknik Hizmetler", isim: "Nöbetçi teknik hizmetler görevlisi", telefon: "", gorevler: ["tanimsiz"] }
  },
  gorevlendirme: "GÖR-2026-559, 01.08.2026",
  // Her liste önce 1. Ekip, sonra yedek ekip olarak ayrı gösterilir (isim ve isim2). isim2 yoksa iki ekipte de isim görünür.
  takimlar: ["1. Ekip", "2. Ekip (yedek)"],
  digerUyeler: "Abdurrahman Balcı, Adem Yılmaz, Ahmet Can Çelik, Ahmet Çokyeter, Ali Rıza Erbay, Alper Özdemir, Bahar Nilay Özkurt, Büşra Kıvrak, Büşra Üzen, Can Temiz, Ceyda Güdel, Demet Değirmenci, Elham Mokhtari, Emre Aksakal, Esat Mahmut Ergün, Esra Topçuoğlu, Eyyüp Aygül, Fırat Olgaç, Gizem Çil, Gökhan Baytürk, Gülşah Aydın, Hamidenur Öksüz, Harun Akkuş, Hatice Büyükgöze, Hilal Koç, İrem Önder, Kaan Ardil, Kürşat Güneysu, Mehmet Uygun, Mesut Ali Gençdur, Murat Şimşek, Mustafa Altuntop, Mustafa Yaşan, Nihat Kılıç, Nuray Mısırlıoğlu, Oğuzhan Demir, Oğuz Ertan Kaynarca, Oktay Ertaş, Sedanur Coşkuner, Shahram Baradaranhosseini, Sibel Bağcı, Sümeyye İrdem, Yaren Çebi, Yusuf Danış",
  ekipler: [
    { ad: "Mavi Kod 1 (erişkin)",
      ic: [ { baslik: "Mavi Kod 1 ekibi", kisiler: ["lider", "kardiyolog", "ybHemsire", "yonetici", "hastaHaklari", "guvenlik", "porter", "teknik", "biyomedikal"] } ],
      dis: [ { baslik: "Mavi Kod 1 ekibi", kisiler: ["liderGece", "ybHemsireGece", "yoneticiGece", "porterGece", "teknikGece", "guvenlikGece"] } ] },
    { ad: "Mavi Kod 2 (çocuk)",
      ic: [ { baslik: "Mavi Kod 2 ekibi", kisiler: ["lider", "pediatri", "ybHemsire", "yybHemsire", "yonetici", "hastaHaklari", "guvenlik", "porter", "teknik", "biyomedikal"] } ],
      dis: [ { baslik: "Mavi Kod 2 ekibi", kisiler: ["liderGece", "pediatriGece", "ybHemsireGece", "yybHemsireGece", "yoneticiGece", "guvenlikGece", "porterGece", "teknikGece"] } ] }
  ],
  gorevler: {
    tanimsiz: { baslik: "Görev tanımı", maddeler: [
      ["Görevlendirme yazısında destek ekibinde yer alır. Prosedürde bu görev için ayrı bir görev tanımı yoktur."] ] },
    lider: { baslik: "Ekip lideri görevleri", madde: "6.2.2.1", maddeler: [
      ["CPR'da ekibe liderlik eder, süreci düzenli ve güvenli yürütür."],
      ["Ekip üyeleri arasında görev dağılımı yapar."],
      ["Hastanın bilinç, solunum ve dolaşımını değerlendirir."],
      ["Kardiyak ritim analizini yapar."],
      ["Önerileri değerlendirip son kararı verir."],
      ["Hava yolunu açar, entübasyonu yapar, ventilasyonu sürdürür."],
      ["Kardiyologla birlikte kalp masajı ve defibrilasyonu yapar."],
      ["Her defibrilasyondan sonra nabzı kontrol eder."],
      ["CPR'ı ve ara verme sürelerini kontrol eder (30 saniyeyi aşmamalı)."],
      ["Hekimi ve aileyi bilgilendirir, kritik kararları alır."],
      ["Uygulamayı sonlandırma kararını verir."],
      ["Geri dönen hastanın yoğun bakıma kabulünü organize eder, sonraki bakımını planlar."],
      ["Exitus kararını tıbbi ve hukuki çerçevede verir."] ] },
    kardiyolog: { baslik: "Kardiyolog görevleri", madde: "6.2.2.2", maddeler: [
      ["Kalp masajı ve defibrilasyonu yapar."],
      ["Gerekirse kardiyoversiyon uygular."],
      ["Kardiyak ritmi yorumlar (VF, VT, PEA, asistoli vb.)."],
      ["Arrestin kardiyak nedenini değerlendirir."],
      ["Arrest sonrası EKG'yi değerlendirir."],
      ["Kardiyak kökenli arrestlerde ileri tetkik ve tedaviyi planlar."],
      ["Monitorizasyonu ve hastanın ritmini kontrol eder."],
      ["Anestezist yoksa ekip liderliğini üstlenir."] ] },
    pediatri: { baslik: "Yenidoğan / pediatri hekimi görevleri", madde: "6.2.2.3", maddeler: [
      ["Mavi Kod 2 anonsundan sonra müdahale eden ekibi yönlendirir."],
      ["CPR'da ekibe liderlik eder, süreci düzenli ve güvenli yürütür."],
      ["Ekip üyeleri arasında görev dağılımı yapar."],
      ["Hastanın bilinç, solunum ve dolaşımını değerlendirir."],
      ["Hava yolunu açar, entübasyonu yapar, ventilasyonu sürdürür."],
      ["CPR uygulamalarını kontrol eder."],
      ["Hekimi ve aileyi bilgilendirir, kritik kararları alır."],
      ["Uygulamayı sonlandırma kararını verir."],
      ["Geri dönen hastanın yoğun bakıma kabulünü organize eder, sonraki bakımını planlar."],
      ["Exitus kararını tıbbi ve hukuki çerçevede verir."] ] },
    ybHemsire: { baslik: "Yoğun bakım hemşiresi görevleri", madde: "6.2.2.4", maddeler: [
      ["EKG monitorizasyonunu sağlar."],
      ["Ritim örneğini alır."],
      ["Damar yolu açar, ilaçları hazırlar ve uygular."],
      ["Gerektiğinde kalp masajı yapar."],
      ["Defibrilasyona ve entübasyona yardım eder."],
      ["Yoğun bakımdaki CPR'larda ekibi organize eder, görev dağıtır ve kaydı tutar."] ] },
    yonetici: { baslik: "Yönetici / süpervizör görevleri", madde: "6.2.2.7", maddeler: [
      ["Organizasyonu yapar, kod bölgesinin kontrolünü sağlar."],
      ["Malzeme ve insan gücü desteği sağlar."],
      ["Hastanın primer hekimine haber verir."],
      ["Kayıtları tutar."] ] },
    hastaHaklari: { baslik: "Hasta hakları görevleri", madde: "6.2.1.8", maddeler: [
      ["Hasta yakınlarını sakinleştirir ve alandan uzaklaştırır."] ] },
    porter: { baslik: "Porter görevleri", madde: "6.2.1.9", maddeler: [
      ["İhtiyaç duyulan malzemeleri getirir."],
      ["Asansörleri kata çağırır."],
      ["Hastanın transferine yardım eder."] ] },
    guvenlik: { baslik: "Güvenlik görevleri", madde: "6.2.1.10", maddeler: [
      ["Kod bölgesinin güvenliğini sağlar."],
      ["Ekip dışındaki personeli ve hasta yakınlarını bölgeden uzaklaştırır."] ] }
  },
  akis: [
    { baslik: "Ekip gelene kadar", maddeler: [
      ["Arrest fark edilir edilmez temel yaşam desteğine başlanır, kod verilir.", "6.1.5", "Bölümdeki sağlık personeli"],
      ["Tanık olunduysa arrest zamanı belirlenir.", "6.4.2"],
      ["Acil arabası veya çantası alana getirilir.", "6.4.3", "İkinci hemşire"],
      ["Hasta sert zemine düz yatırılır; yataktaysa altına resüsitasyon tahtası konur.", "6.4.4"],
      ["Geçici protezler varsa çıkarılır.", "6.4.5"],
      ["Hava yolu açılır, airway ve oksijen maskesi yerleştirilir. Ambu oksijen kaynağına bağlı olmalıdır.", "6.4.6 - 6.4.8"],
      ["Hasta EKG monitörüne bağlanır.", "6.4.9"] ] },
    { baslik: "Ekip gelince", maddeler: [
      ["Ekip en geç 3 dakika içinde olay yerine ulaşır.", "6.6.1", "Mavi kod ekibi"],
      ["Görev mavi kod ekibine devredilir.", "6.4.1", "Bölümdeki sağlık personeli"],
      ["VF veya nabızsız VT varsa hekim istemiyle defibrilasyon hazırlığı yapılır.", "6.4.10"],
      ["Entübasyon yapılır. Yapılamıyorsa larengeal maske ile ventilasyona devam edilir.", "6.4.11"],
      ["Kalp masajı ve solunum 30:2 oranında, hissedilir nabız gelene kadar sürdürülür.", "6.4.12.2"],
      ["En kısa sürede geniş bir damar yolu açılır.", "6.4.12.3"],
      ["Hekim ilacı yüksek sesle söyler; hemşire vermeden hemen önce adını, dozunu ve yolunu yüksek sesle tekrar eder.", "6.4.13"] ] },
    { baslik: "Müdahale sonrası", maddeler: [
      ["Hasta gözlem altında tutulur, gerekirse yoğun bakıma yatırılır.", "6.4.14.1"],
      ["Transfer gerekiyorsa Hasta Transfer Prosedürü (BHK-P05) uygulanır.", "6.4.15"],
      ["Hasta vefat ettiyse Ölüm Halinde Uygulama Prosedürü (BHK-P28) uygulanır.", "6.4.16"],
      ["2222 aranarak kod sonlandırılır.", "6.3.8", "Kodu veren kişi veya bölüm sorumlu hemşiresi"] ] },
    { baslik: "Kayıt ve bildirim", maddeler: [
      ["CPR ve Mavi Kod Kayıt Formu doldurulur, aslı hasta dosyasında kalır.", "6.5.1"],
      ["Formun fotokopisi Hasta Bakım Hizmetleri Müdürlüğü'ne ve Kalite Müdürlüğü'ne gönderilir.", "6.5.1", "Bölüm sorumlu hemşiresi, mesai dışında shift sorumlu hemşiresi"],
      ["Geç gelme veya ekipman eksikliği gibi bir olumsuzluk yaşandıysa olay bildirimi yapılır.", "6.5.3"] ] }
  ],
  onemli: [
    { baslik: "Süre ve kontrol", maddeler: [
      ["Ekip en geç 3 dakika içinde olay yerinde olmalıdır.", "6.6.1"],
      ["Alarmı alan ekip üyesi doğruluğunu sorgulamadan olay yerine gider.", "6.1.6"],
      ["Kontrol tek kişidedir: ekip lideri.", "6.1.7"],
      ["CPR'a ara verme süresi 30 saniyeyi aşmamalıdır.", "6.2.2.1"] ] },
    { baslik: "Kalp masajı", maddeler: [
      ["Erişkinde göğüs 4-5 cm çökecek şekilde, dakikada 100 bası.", "6.4.12.1"],
      ["30 bası, 2 solunum (30:2).", "6.4.12.2"] ] },
    { baslik: "Aynı anda iki mavi kod verilirse", maddeler: [
      ["İkinci koda yedek ekip olan 2. Ekip gider. İsimler “Ekip ve görevleri” bölümündedir.", "G"],
      ["Anonslar “1. Ekip” ve “2. Ekip” diye ayrılır, ekipler telefonla da aranır.", "6.3.7"] ] },
    { baslik: "Hastane yakın çevresindeki vakalar", maddeler: [
      ["Hekim, 1 sağlık personeli ve 1 porter; acil çantası, tekerlekli sandalye ve sedye ile gider.", "6.4.17", "Acil servis personeli"],
      ["İleri yaşam desteği gerekiyorsa mavi kod ekibi çağrılır.", "6.4.17"],
      ["Adli vakada 112 çağrılır ve gelene kadar beklenir.", "6.4.17"] ] }
  ]
},
{
  id: "beyaz", ad: "Beyaz Kod", numara: "1111", taslak: false,
  video: { dosya: "video/beyaz.mp4", kapak: "video/beyaz.jpg", sure: "3 dk 28 sn", boyut: "22 MB" },
  simge: "kalkan",
  kritik: [["113", "Olaydan sonra Sağlık Bakanlığı’na bildirim hattı", "4.6"]],
  ozet: "Çalışana saldırı, ciddi kavga veya tartışma",
  prosedur: { kod: "BHK-P37", ad: "Çalışan Hakları ve Güvenliği Birimi İşleyiş Prosedürü", rev: "Rev. 07, 14.01.2026" },
  bilgi: [
    { baslik: "Ne zaman verilir?", maddeler: [
      ["Çalışan personele saldırı olduğunda.", "K"],
      ["Ciddi kavga veya tartışma çıktığında.", "K"] ] },
    { baslik: "Şiddet nedir?", maddeler: [
      ["Yaralama, öldürme veya psikolojik zarar verme yönünde tehditte bulunmak ya da fiilen güç kullanmaktır. Yani tehdit de şiddettir.", "4.3"] ] },
    { baslik: "İki ayrı numara vardır", maddeler: [
      ["1111: hastane içinde beyaz kod ekibini çağırır.", "6.2"],
      ["113: Sağlık Bakanlığı Beyaz Kod Birimi'ne bildirim içindir, olaydan sonra aranır.", "4.6"] ] },
    { baslik: "Formlar", maddeler: [
      ["Sağlık Çalışanı Şiddet Olayı Bildirim Dilekçesi: DKF-239", "7.3"],
      ["Beyaz Kod Bildirimi - Kişisel Veri Paylaşım Bilgilendirme Formu: DKF-274", "7.6"],
      ["Olay Tutanağı ve Olay Kayıt Formu (güvenlik doldurur)", "K"] ] }
  ],
  kodVerme: [
    { baslik: "Kodu verme", maddeler: [
      ["Dahili telefondan 1111'i arayın.", "6.2", "Olayı gören kişi"],
      ["Olayın gerçekleştiği yeri söyleyin.", "6.2"] ] },
    { baslik: "Anons ve haber verme", maddeler: [
      ["Beyaz Kod genel anons sistemiyle herkese duyurulur.", "K", "Acil kayıt bankosu"],
      ["Güvenlik Müdürü'ne olayı ayrıntılı anlatın.", "K", "Olayı gören kişi"],
      ["Üst yönetimi bilgilendirir.", "K", "Güvenlik Müdürü"] ] }
  ],
  kisiler: {
    guvenlik:  { unvan: "Güvenlik Görevlisi", isim: "Mehmet Uygun, Gökhan Baytürk, Can Temiz, Murat Şimşek, Abdurrahman Balcı, Oğuzhan Demir", telefon: "", gorevler: ["guvenlik"] },
    mudur:     { unvan: "Güvenlik Müdürü", isim: "Hasan Çavuş", telefon: "", gorevler: ["mudur"] },
    yonetim:   { unvan: "Başhekim", isim: "Prof. Dr. Osman Hakan Leblebicioğlu", telefon: "", gorevler: ["destek"] },
    otelcilik: { unvan: "İdari İşler ve Destek Hizmetler Müdürü", isim: "Buket Gülyokuş", telefon: "", gorevler: ["destek"] },
    hemsirelik:{ unvan: "Hasta Bakım Hizmetleri Müdürü", isim: "Deniz Atmaca", telefon: "", gorevler: ["destek"] },
    hastaHaklari:{ unvan: "Hasta Hakları Müdürü", isim: "Ayşegül Özdinç", telefon: "", gorevler: ["destek"] },
    geceMudur: { unvan: "Gece Müdürü", isim: "Adem Kaçan", telefon: "", gorevler: ["gece"] },
    guvenlikGunduz:{ unvan: "Güvenlik Görevlileri", isim: "Mehmet Özcan, Mehmet Uygun, Gökhan Baytürk, Can Temiz, Murat Şimşek, Abdurrahman Balcı, Oğuzhan Demir", telefon: "", gorevler: ["guvenlik"] },
    isg:       { unvan: "İş Sağlığı ve Güvenliği Uzmanı", isim: "Fırat Kosif", telefon: "", gorevler: ["tanimsiz"] }
  },
  gorevlendirme: "GÖR-2026-195, 05.01.2026",
  ekipler: [
    { ad: "Beyaz Kod",
      ic: [ { baslik: "Beyaz Kod ekibi", kisiler: ["yonetim", "hemsirelik", "mudur", "guvenlikGunduz", "otelcilik", "hastaHaklari", "isg"] } ],
      dis: [ { baslik: "Beyaz Kod ekibi", kisiler: ["geceMudur", "guvenlik"] } ] }
  ],
  gorevler: {
    tanimsiz: { baslik: "Görev tanımı", maddeler: [
      ["Görevlendirme yazısında beyaz kod ekibinde yer alır. Kılavuzda bu görev için ayrı bir görev tanımı yoktur."] ] },
    guvenlik: { baslik: "Güvenlik görevleri", madde: "K", maddeler: [
      ["Anonsu duyunca olay yerine gider."],
      ["Olay yerinde gereken desteği sağlar."],
      ["Yönetimin direktifleri ve Genel Güvenlik Prosedürü'ne göre hareket eder."],
      ["Olay Tutanağı ve Olay Kayıt Formu'nu doldurur."],
      ["Olay Kayıt Formu'nu Kalite Müdürlüğü'ne iletir, sistemden olay bildirimi yapar."] ] },
    mudur: { baslik: "Güvenlik müdürü görevleri", madde: "K", maddeler: [
      ["Olayı gören kişiden ayrıntılı bilgi alır."],
      ["Üst yönetimi bilgilendirir."],
      ["Genel Müdür ile birlikte güvenlik ekibini yönlendirir."] ] },
    destek: { baslik: "Destek görevi", madde: "K", maddeler: [
      ["Olay yerinde gereken desteği sağlar."] ] },
    gece: { baslik: "Gece müdürü görevi", madde: "K", maddeler: [
      ["Mesai dışında anonsu duyunca olay yerine gider."] ] },
  },
  akis: [
    { baslik: "Olay anında", maddeler: [
      ["1111 aranarak beyaz kod verilir.", "6.2", "Olayı gören kişi"],
      ["Güvenlik Müdürü'ne ayrıntılı bilgi verilir.", "K", "Olayı gören kişi"],
      ["Olay yerine gidilir, olaya müdahale edilir.", "6.7", "Beyaz kod ekibi"],
      ["Üst yönetim bilgilendirilir.", "K", "Güvenlik Müdürü"] ] },
    { baslik: "Olaydan hemen sonra", maddeler: [
      ["Çalışana gerekli tıbbi ve/veya psikolojik tedavi sağlanır.", "6.7", "Hastane"],
      ["Olay Tutanağı ve Olay Kayıt Formu doldurulur.", "K", "Güvenlik görevlileri"],
      ["Tanıklarla birlikte tutanak veya Şiddet Olayı Bildirim Dilekçesi (DKF-239) düzenlenir, ÇGB'ye teslim edilir.", "6.10.1", "Şiddete maruz kalan çalışan"],
      ["Dijital Kalite Sistemi'nden olay bildirimi yapılır.", "6.7"] ] },
    { baslik: "Bakanlığa bildirim (yollardan biri)", maddeler: [
      ["Alo 113 aranır. TC kimlik no, olay yeri, tarih ve saat söylenir.", "6.10.1"],
      ["beyazkod.saglik.gov.tr adresinden “Şiddet Başvuru Formu Ekle” ile bireysel başvuru yapılır.", "6.10.2"],
      ["ÇGB ile iletişime geçilir, başvuruyu ÇGB tamamlar.", "6.10.3"] ] },
    { baslik: "Hukuki süreç", maddeler: [
      ["Başhekimlik onayıyla olay adli mercilere iletilir.", "6.11", "ÇGB"],
      ["Başvuru incelenir, gerekirse savcılığa iletilir ve mağdura hukuki yardım verilir.", "6.12", "Beyaz Kod İl Koordinatörü"],
      ["Bildirimin durumu takip edilir, çalışan bilgilendirilir.", "6.13", "ÇGB yönetici ve sorumlusu"] ] }
  ],
  onemli: [
    { baslik: "Unutmayın", maddeler: [
      ["Olay, çalışan şikâyetçi olmasa da Başhekimlik onayıyla adli mercilere iletilir.", "6.11"],
      ["Bildirimi ÇGB yapacaksa önce çalışanın yazılı onayı alınır.", "6.10"] ] },
    { baslik: "Tutanakta mutlaka olmalı", maddeler: [
      ["Olayın tarihi ve saati.", "6.10.1"],
      ["Failin kimliği, bilinmiyorsa açık eşkâli.", "6.10.1"],
      ["Olayın gelişimi ve saldırının ayrıntıları.", "6.10.1"],
      ["Tanık personelin adları ve imzaları.", "6.10.1"],
      ["Tutanağın düzenlendiği tarih.", "6.10.1"],
      ["El yazısı olabilir ama okunaklı olmalıdır.", "6.10.1"] ] }
  ]
},
{
  id: "pembe", ad: "Pembe Kod", numara: "3333", taslak: false,
  video: { dosya: "video/pembe.mp4", kapak: "video/pembe.jpg", sure: "4 dk 58 sn", boyut: "36 MB" },
  simge: "bebek",
  kritik: [["5 dk", "İlk 5 dakikada tüm katlar aranır", "6.2.2.4"], ["20 dk", "Asansörler ilk 20 dakika giriş katta tutulur", "6.2.7.1"]],
  ozet: "Bebek veya çocuğun kaçırılması, kaybolması",
  prosedur: { kod: "BHK-P42", ad: "Bebek-Çocuk Güvenliğinin Sağlanması (Pembe Kod) Prosedürü", rev: "Rev. 04, 14.01.2026" },
  bilgi: [
    { baslik: "Pembe kod nedir?", maddeler: [
      ["0-16 yaş arası bebek veya çocuğun kaçırılması ya da kaybolması durumunda verilen acil durum kodudur.", "4.1"] ] },
    { baslik: "Önleyici tedbirler", maddeler: [
      ["Doğumdan hemen sonra anne ve bebeğe aynı seri numaralı kol bilekliği takılır, taburculuğa kadar çıkarılmaz.", "6.1.1"],
      ["Bebek ve çocuğu odadan yalnızca kurum kimlik kartı takan ve kendini tanıtan personel çıkarabilir.", "6.1.5"],
      ["Yüksek riskli hastanın kapısına “Mor Bebek” görseli asılır.", "6.1.7"],
      ["Bebek hastane içinde kucakta değil, bebek yatağıyla taşınır.", "6.1.9"],
      ["Bebek ve çocuk bilgileri ailenin izni olmadan kimseye verilmez.", "6.1.13"],
      ["Kucağında bebekle yürüyerek çıkanları güvenlik sorgular.", "6.1.16"],
      ["Ebeveyn Bilgilendirme Formu ilk 2 saat içinde verilir ve imzalatılır.", "6.1.17"] ] },
    { baslik: "Formlar", maddeler: [
      ["Pembe Kod Olay Kayıt Formu: BHK-F113", "7.5"],
      ["Bebek ve Çocuk Güvenliği Ebeveyn Bilgilendirme Formu: SER-F19", "7.3"],
      ["Pembe Kod Tatbikat Raporu Formu: RSK-F05", "7.7"] ] }
  ],
  kodVerme: [
    { baslik: "Kodu verme", maddeler: [
      ["Durumu fark ettiğiniz anda en yakın telefondan 3333'ü arayın.", "6.1.22", "Durumu tespit eden çalışan"],
      ["Olay yerini kısa ve net söyleyin. “Kaçırılma” kelimesini kesinlikle kullanmayın.", "6.1.22"],
      ["Çocuğun fiziki özelliklerini ve giysisini Güvenlik Müdürü'ne bildirin.", "6.2.2.1", "Servis hemşiresi"] ] },
    { baslik: "Anons ve haber verme", maddeler: [
      ["Pembe Kod anonsu yapar. Örnek: “Dikkat, dikkat! Pembe Kod Acil Servis”.", "K", "Santral / banko"],
      ["Güvenlik kamera odasını her durumda telefonla da arar.", "6.3.1", "Santral"],
      ["En yakın taksi duraklarını arayıp bilgi verir.", "6.1.23", "Santral"] ] },
    { baslik: "Anonsun kapalı olduğu saatlerde telefonla arama sırası", maddeler: [
      ["Süpervizör Hemşire / Gece Müdürü", "6.3.1"],
      ["Güvenlik Vardiya Amiri", "6.3.1"],
      ["Birim / Pediatri Servis Hemşiresi", "6.3.1"],
      ["Teknik Hizmetler Görevlileri", "6.3.1"],
      ["Güvenlik Görevlileri", "6.3.1"],
      ["Porterler / Temizlik Görevlileri", "6.3.1"] ] },
    { baslik: "Kodu sonlandırma", maddeler: [
      ["Çocuk bulununca veya olay kolluk kuvvetlerine devredilince iptal anonsu yaptırır.", "6.2.8.9 - 6.2.8.10", "Güvenlik Müdürü"] ] }
  ],
  kisiler: {
    bashekim:   { unvan: "Başhekim, Ekip Lideri", isim: "Prof. Dr. Osman Hakan Leblebicioğlu", telefon: "", gorevler: ["bashekim"] },
    hbh:        { unvan: "Hasta Bakım Hizmetleri Müdürü", isim: "Deniz Atmaca", telefon: "", gorevler: ["hbh"] },
    gMudur:     { unvan: "Güvenlik Müdürü", isim: "Hasan Çavuş", telefon: "", gorevler: ["gMudur"] },
    guvenlik:   { unvan: "Güvenlik Görevlileri", isim: "Mehmet Özcan, Mehmet Uygun, Gökhan Baytürk, Can Temiz, Murat Şimşek, Abdurrahman Balcı, Oğuzhan Demir", telefon: "", gorevler: ["guvenlik"] },
    sorumluHem: { unvan: "Birim / Pediatri Sorumlu Hemşiresi", isim: "Kıymet Yüksel", telefon: "", gorevler: ["sorumluHem"] },
    servisHem:  { unvan: "Birim / Pediatri Servis Hemşiresi", isim: "İlayda Yavuz, Tuğba Akgül, Neşe Tulum, Kadriye Okatan", telefon: "", gorevler: ["servisHem"] },
    hastaHaklari:{ unvan: "Hasta Hakları Müdürü", isim: "Ayşegül Özdinç", telefon: "", gorevler: ["hastaHaklari"] },
    teknik:     { unvan: "Teknik Hizmetler Sorumlusu", isim: "Mürsel Oral", telefon: "", gorevler: ["teknik"] },
    porter:     { unvan: "Temizlik Personeli / Porter", isim: "Fatma Yavuz", telefon: "", gorevler: ["porter"] },
    geceMudur:  { unvan: "Gece Müdürü", isim: "Adem Kaçan", telefon: "", gorevler: ["liderGece", "hbh", "hastaHaklari"] },
    supervizor: { unvan: "Süpervizör", isim: "Seyfi Solmaz, Alper Erdoğan, Mustafa Kurt, Sultan İkinci", telefon: "", gorevler: ["liderGece", "hbh", "hastaHaklari"] },
    servisHemGece:{ unvan: "Birim / Pediatri Hemşiresi", isim: "İlayda Yavuz, Tuğba Akgül, Neşe Tulum, Kadriye Okatan, Hacer Tuğba Özel", telefon: "", gorevler: ["servisHem", "sorumluHem"] },
    guvenlikGece:{ unvan: "Güvenlik Görevlisi", isim: "Mehmet Uygun, Gökhan Baytürk, Can Temiz, Murat Şimşek, Abdurrahman Balcı, Oğuzhan Demir", telefon: "", gorevler: ["guvenlik"] },
    teknikGece: { unvan: "Teknik Hizmetler Görevlisi", isim: "Ahmet Can Çelik, Kürşat Güneysu", telefon: "", gorevler: ["teknik"] },
    porterGece: { unvan: "Temizlik Personeli", isim: "Oktay Ertaş, Nuray Mısırlıoğlu, Adem Yılmaz", telefon: "", gorevler: ["porter"] }
  },
  gorevlendirme: "GÖR-2026-210, 01.05.2026",
  ekipler: [
    { ad: "Pembe Kod",
      ic: [ { baslik: "Pembe Kod ekibi", kisiler: ["bashekim", "hbh", "gMudur", "guvenlik", "sorumluHem", "servisHem", "hastaHaklari", "teknik", "porter"] } ],
      dis: [ { baslik: "Pembe Kod ekibi", kisiler: ["geceMudur", "supervizor", "guvenlikGece", "servisHemGece", "teknikGece", "porterGece"] } ] }
  ],
  gorevler: {
    bashekim: { baslik: "Başhekim görevleri", madde: "6.2.4", maddeler: [
      ["Sorumlu hemşireden bilgi alır, kod süresince ekibe destek verir.", "6.2.4.1"],
      ["Tüm organizasyonun işleyişinden ve denetiminden sorumludur.", "6.2.4.2"],
      ["Olayın karakola bildirilmesine onay verir.", "6.2.8.4"],
      ["Medyayı ve halkı gerektiği şekilde bilgilendirir.", "6.2.4.3"],
      ["Olay sonrası ayrıntılı rapor hazırlar, aksaklıklar için ekiple birlikte önlem alır.", "6.4.1.2"] ] },
    liderGece: { baslik: "Gece müdürü / süpervizör görevleri", madde: "6.3.2", maddeler: [
      ["Organizasyonun işleyişinden ve denetiminden sorumludur."],
      ["Başhekime olay hakkında bilgi verir."],
      ["Hasta Bakım Hizmetleri Müdürü ile Hasta Hakları Müdürü / Sorumlusu'nun aşağıdaki görevlerini de üstlenir."] ] },
    hbh: { baslik: "Hasta bakım hizmetleri görevleri", madde: "6.2.5", maddeler: [
      ["Sorumlu hemşireden bilgi alır, kod süresince ekibe destek verir.", "6.2.5.1"],
      ["Çocuğun ve varsa şüphelinin tarifini diğer sorumlu hemşirelere bildirir, bölümlerini aramalarını ister.", "6.2.5.2"],
      ["Servis hemşiresinden yazılı bilgi alır, ayrıntılı rapor yazar ve olay bildirimi yapar.", "6.2.5.3"] ] },
    gMudur: { baslik: "Güvenlik müdürü görevleri", madde: "6.2.8", maddeler: [
      ["Telsiz anonsuyla tüm güvenlik görevlilerini görev noktalarına yönlendirir.", "6.2.8.1"],
      ["Giriş-çıkış kapılarının, yangın çıkışlarının ve otoparkın tutulmasını sağlar.", "6.2.8.2"],
      ["Denetimsiz çıkış kapısı varsa hemen kapattırır, kamera odasıyla sürekli iletişimde kalır.", "6.2.8.3"],
      ["Başhekimin onayını alıp olayı karakola bildirir.", "6.2.8.4"],
      ["Ekip gelene kadar görgü tanıklarından bilgi toplar.", "6.2.8.5"],
      ["Tüm gelişmeleri Başhekimle paylaşır.", "6.2.8.6"],
      ["Emniyet güçlerine bilgi verir, olay yerine götürür ve eşlik eder.", "6.2.8.7"],
      ["Çocuk bulununca veya olay kolluğa devredilince iptal anonsunu yaptırır.", "6.2.8.9 - 6.2.8.10"],
      ["Kamera görüntülerini kaydettirir, Pembe Kod Olay Kayıt Formu'nu doldurup raporuyla birlikte imza karşılığı Başhekime verir.", "6.2.8.11"],
      ["Dijital Kalite Sistemi'nden Kalite Birimi'ne bildirim yapar.", "6.2.8.12"] ] },
    guvenlik: { baslik: "Güvenlik görevlisi görevleri", madde: "6.2.9", maddeler: [
      ["Tüm görevliler: çıkış kapılarını tutar, bebekli veya çocuklu kişileri ana girişe yönlendirir, görev noktasına gidip arama yapar.", "6.2.9.1"],
      ["Çocuk bulunursa: telsizle bildirir, şüpheliyi emniyet gelene kadar gözetim altında tutar. Çocuk kontrol için acil servise alınır.", "6.2.9.1"],
      ["Acil servis girişi: yerinden ayrılmaz, çıkışı kontrol altına alır, çocukla çıkmak isteyenleri Hasta Hakları'na bildirir.", "6.2.9.2"],
      ["Ana giriş: kapıların kullanılmasını engeller, yönlendirilen kişilerin lobide kalmasını sağlar.", "6.2.9.3"],
      ["Otopark: araç içini ve bagajı kontrol eder, çocuklu araçların çıkışına izin vermez, kimlik sorgular.", "6.2.9.5"],
      ["Devriye: hızla diğer yangın çıkış kapısına gider.", "6.2.9.6"],
      ["Kamera odası: güvenlik ve teknik ekibe haber verir, en az 3 saat öncesi ve sonrasının kayıtlarını inceler ve korur.", "6.2.9.7"] ] },
    servisHem: { baslik: "Servis hemşiresi görevleri", madde: "6.2.2", maddeler: [
      ["Olayı tespit eder, hemen 3333'ü arayıp anons yaptırır, çocuğun tarifini Güvenlik Müdürü'ne verir.", "6.2.2.1"],
      ["Kattaki tüm hasta odalarını kimseyi endişelendirmeden kontrol eder, olaydan bahsetmez.", "6.2.2.2"],
      ["Gelen ekiple tanıtıcı bilgileri paylaşır: resim, kıyafet, saç ve göz rengi, yaş, boy, kilo.", "6.2.2.3"],
      ["Güvenlik Müdürü ile ilk 5 dakikada katları arar: merdivenler, yangın çıkışları, tuvaletler, kirli ve temiz odaları, elektrik pano odası.", "6.2.2.4"],
      ["Görevini sorumlu hemşireye devreder, belirlenen aile bireyiyle girişe iner.", "6.2.2.5"] ] },
    sorumluHem: { baslik: "Sorumlu hemşire görevleri", madde: "6.2.3", maddeler: [
      ["Servis hemşiresinden bilgi alır, personelin soğukkanlı davranmasını sağlar.", "6.2.3.1"],
      ["Çocuğun odasına girişi engeller, emniyet gelene kadar hiçbir şeye dokundurmaz.", "6.2.3.2"],
      ["Olayı Hasta Bakım Hizmetleri Müdürü'ne sözlü rapor eder.", "6.2.3.3"],
      ["Çocuğun hekimine bilgi verir.", "6.2.3.4"],
      ["Çocuğa ait tüm tıbbi kayıtları kilit altına alır.", "6.2.3.5"],
      ["“Pembe kod sonlandı” anonsuna kadar personelin yerini terk etmemesini sağlar.", "6.2.3.6"] ] },
    hastaHaklari: { baslik: "Hasta hakları görevleri", madde: "6.2.6", maddeler: [
      ["Aileyle birlikte kalır, olay yerinden uzak bir odada ağırlar ve destek olur.", "6.2.6.1"],
      ["Çocuğu tanıyacak, anne baba dışında sakin bir yakınını servis hemşiresiyle girişe yönlendirir (yenidoğan hariç).", "6.2.6.2"],
      ["Gelişmeleri aileye bildirir.", "6.2.6.3"],
      ["Acil kapısından çıkmak isteyen çocuklu aileleri açıklama yaparak ana girişe alır.", "6.2.6.4"],
      ["Bekleyenlere açıklama yaparak paniği önler.", "6.2.6.5"] ] },
    teknik: { baslik: "Teknik hizmetler görevleri", madde: "6.2.7", maddeler: [
      ["Tüm asansörleri ilk 20 dakika giriş katta tutar.", "6.2.7.1"],
      ["Hasta için gerekirse hasta asansörünü kontrollü çalıştırır.", "6.2.7.2"],
      ["20 dakikadan sonra porterle birlikte asansörleri kontrollü çalıştırır.", "6.2.7.1"],
      ["Asansörlerin kontrol altında olduğunu Güvenlik Müdürü'ne bildirir.", "6.2.7.3"] ] },
    porter: { baslik: "Porter / temizlik personeli görevleri", madde: "6.2.11", maddeler: [
      ["Tüm asansörleri kontrol eder.", "6.2.11.1"],
      ["Hasta asansörlerinde görev alır, bebekli veya çocuklu kişileri ana girişe yönlendirir.", "6.2.11.2"],
      ["Poliklinikteki görevliler kendi alanlarındaki yangın merdivenlerini kontrol eder.", "6.2.11.3"],
      ["Hastane içini ve çevresini kontrol eder, olası kaçışı güvenliğe bildirir.", "6.2.11.4"] ] }
  },
  akis: [
    { baslik: "İlk 5 dakika", maddeler: [
      ["3333 aranır, pembe kod anonsu yaptırılır.", "6.2.2.1", "Servis hemşiresi / durumu fark eden"],
      ["Tüm çıkış kapıları, yangın çıkışları ve otopark tutulur.", "6.2.8.2", "Güvenlik"],
      ["Asansörler giriş katta durdurulur (ilk 20 dakika).", "6.2.7.1", "Teknik hizmetler"],
      ["Katın tamamı aranır.", "6.2.2.4", "Servis hemşiresi ve güvenlik"],
      ["Çocuğun odası kapatılır, delillere dokunulmaz.", "6.2.3.2", "Sorumlu hemşire"] ] },
    { baslik: "Arama sürerken", maddeler: [
      ["Çocuğun tarifi diğer bölümlere bildirilir, her bölüm kendi alanını arar.", "6.2.5.2", "Hasta Bakım Hizmetleri Müdürü"],
      ["Bebekli veya çocuklu kişiler ana girişte toplanır ve kontrol edilir.", "6.2.9.1", "Güvenlik, Hasta Hakları, servis hemşiresi"],
      ["Aileye uzak bir odada destek verilir.", "6.2.6.1", "Hasta Hakları"],
      ["Başhekim onayıyla karakola bildirilir.", "6.2.8.4", "Güvenlik Müdürü"],
      ["Kamera kayıtları incelenir ve koruma altına alınır.", "6.2.9.7.2", "Kamera odası"] ] },
    { baslik: "Sonlandırma", maddeler: [
      ["Çocuk bulunursa genel kontrol için acil servise alınır.", "6.2.9.1"],
      ["Bulunamazsa olay kolluk kuvvetlerine devredilir.", "6.2.8.10"],
      ["Her iki durumda da iptal anonsu yaptırılır.", "6.2.8.9 - 6.2.8.10", "Güvenlik Müdürü"] ] },
    { baslik: "Kayıt ve bildirim", maddeler: [
      ["Pembe Kod Olay Kayıt Formu doldurulur, raporla birlikte Başhekime verilir.", "6.2.8.11", "Güvenlik Müdürü"],
      ["Dijital Kalite Sistemi'nden bildirim yapılır.", "6.2.8.12", "Güvenlik Müdürü"],
      ["Ayrıntılı rapor hazırlanır, aksaklıklar için önlem alınır.", "6.4.1.2", "Başhekim"] ] }
  ],
  onemli: [
    { baslik: "Kesinlikle yapmayın", maddeler: [
      ["Anons verdirirken “kaçırılma” kelimesini kullanmayın.", "6.1.22"],
      ["Diğer hasta ve yakınlarına olaydan bahsetmeyin.", "6.2.2.2"],
      ["Çocuğun odasında yatak, kapı kolu gibi delil olabilecek hiçbir şeye dokunmayın.", "6.2.3.2"],
      ["“Pembe kod sonlandı” anonsunu duymadan görev yerinizi terk etmeyin.", "6.2.3.6"] ] },
    { baslik: "Süreler", maddeler: [
      ["İlk 5 dakikada katlar aranır.", "6.2.2.4"],
      ["Asansörler ilk 20 dakika giriş katta tutulur.", "6.2.7.1"],
      ["En az 3 saat öncesi ve sonrasının kamera kayıtları incelenir.", "6.2.9.7.2"] ] },
    { baslik: "Mesai dışında görev devri", maddeler: [
      ["Servis hemşiresi, sorumlu hemşirenin görevini üstlenir.", "6.3.2"],
      ["Gece Müdürü / Süpervizör Hemşire, Hasta Bakım Hizmetleri Müdürü'nün ve Hasta Hakları'nın görevini üstlenir.", "6.3.2"] ] }
  ]
}
];
