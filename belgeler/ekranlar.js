/* Sınav verisi: programlar ve ekran türleri.
   ekran-kartlari.html ve egitmen/dagitim.html bu dosyayı kullanır. */

window.MYO_PROGRAMLAR = [
  { ad: "Adalet", url: "https://www.istinye.edu.tr/tr/myo/programlar/adalet" },
  { ad: "Aşçılık", url: "https://www.istinye.edu.tr/tr/myo/programlar/ascilik" },
  { ad: "Bilgisayar Destekli Tasarım ve Animasyon", url: "https://www.istinye.edu.tr/tr/myo/programlar/bilgisayar-destekli-tasarim-ve-animasyon" },
  { ad: "Bilgisayar Programcılığı", url: "https://www.istinye.edu.tr/tr/myo/programlar/bilgisayar-programciligi" },
  { ad: "Bilgisayar Teknolojisi", url: "https://www.istinye.edu.tr/tr/myo/programlar/bilgisayar-teknolojisi/program-hakkinda" },
  { ad: "Bilişim Güvenliği Teknolojisi", url: "https://www.istinye.edu.tr/tr/myo/programlar/bilisim-guvenligi-teknolojisi/program-hakkinda" },
  { ad: "Biyomedikal Cihaz Teknolojisi", url: "https://www.istinye.edu.tr/tr/myo/programlar/biyomedikal-cihaz-teknolojisi" },
  { ad: "E-Ticaret ve Pazarlama", url: "https://www.istinye.edu.tr/tr/myo/programlar/e-ticaret-ve-pazarlama/program-hakkinda" },
  { ad: "Elektronik Teknolojisi", url: "https://www.istinye.edu.tr/tr/myo/programlar/elektronik-teknolojisi/program-hakkinda" },
  { ad: "Dış Ticaret", url: "https://www.istinye.edu.tr/tr/myo/programlar/dis-ticaret/program-hakkinda" },
  { ad: "Grafik Tasarımı", url: "https://www.istinye.edu.tr/tr/myo/programlar/grafik-tasarim/program-hakkinda" },
  { ad: "Gıda Teknolojisi", url: "https://www.istinye.edu.tr/tr/myo/programlar/gida-teknolojisi/gida-teknolojisi" },
  { ad: "İç Mekan Tasarımı", url: "https://www.istinye.edu.tr/tr/myo/programlar/ic-mekan-tasarimi" },
  { ad: "Lojistik", url: "https://www.istinye.edu.tr/tr/myo/programlar/lojistik/program-hakkinda" },
  { ad: "Otomotiv Teknolojisi", url: "https://www.istinye.edu.tr/tr/myo/programlar/otomotiv-teknolojisi/program-hakkinda" },
  { ad: "Sivil Havacılık ve Kabin Hizmetleri", url: "https://www.istinye.edu.tr/tr/myo/programlar/sivil-havacilik-kabin-hizmetleri/program-hakkinda" },
  { ad: "Uçak Teknolojisi", url: "https://www.istinye.edu.tr/tr/myo/programlar/ucak-teknolojisi/program-hakkinda" }
];

window.MYO_EKRANLAR = [
  {
    kod: "E1",
    dosya: "index.html",
    ad: "Program Hakkında",
    olcer: "Hero alanı, bölümler arası ritim, istatistik kutuları, görsel–metin dengesi",
    ozet: "Aday öğrencinin programla ilk karşılaştığı tanıtım sayfası. Sayfayı gören kişi 10 saniyede programın ne olduğunu ve neden seçmesi gerektiğini anlamalı.",
    zorunlu: [
      "Hero alanı: programı anlatan bir görsel, tek cümlelik slogan ve iki buton (ör. “Ders Planı” ve “Bilgi Al”). Mobilde metin ve görsel alt alta, metin önce gelir.",
      "“Rakamlarla Program” bölümü: en az 4 istatistik kutusu (ör. kontenjan, staj süresi, laboratuvar sayısı, istihdam oranı). Masaüstünde yan yana, mobilde 2×2.",
      "“Neler Öğreneceksiniz” bölümü: en az 4 kazanım kartı; her kartta ikon (SVG veya emoji), başlık ve kısa açıklama.",
      "“Mezunlar Nerede Çalışır” bölümü: en az 5 sektör/pozisyon, liste ya da etiket bulutu olarak.",
      "“Dikey Geçiş” bölümü: programdan DGS ile geçilebilecek en az 3 lisans programı ve sayfayı kapatan bir çağrı alanı (CTA bandı)."
    ]
  },
  {
    kod: "E2",
    dosya: "akademik-kadro.html",
    ad: "Akademik Kadro",
    olcer: "Kart grid’i, görsel oranları, gruplama, sütun sayısının ekrana göre değişmesi",
    ozet: "Programın öğretim elemanlarını tanıtan sayfa. Ziyaretçi aradığı kişiyi hızlıca bulabilmeli ve iletişime geçebilmeli.",
    zorunlu: [
      "Program başkanı için öne çıkan büyük kart: fotoğraf, unvan, ad, kısa biyografi (2–3 cümle) ve iletişim bağlantıları. Masaüstünde yatay, mobilde dikey yerleşim.",
      "En az 6 öğretim elemanı kartı: fotoğraf, unvan, ad soyad, uzmanlık alanı ve e-posta bağlantısı (mailto:).",
      "Fotoğraflar farklı boyutlarda olsa bile kartlarda aynı oranda görünmeli (aspect-ratio + object-fit). Fotoğrafın bozulması/uzaması puan kaybettirir.",
      "Kadro unvana göre gruplanmış olmalı (ör. Dr. Öğr. Üyesi / Öğr. Gör.); her grubun başlığı ve kişi sayısı görünmeli.",
      "Grid sütun sayısı: mobilde 1, tablette 2, masaüstünde 3 veya 4. Kartların hover ve klavye odak (focus-within) durumu görünür olmalı."
    ]
  },
  {
    kod: "E3",
    dosya: "ders-plani.html",
    ad: "Ders Planı",
    olcer: "details/summary ile akordeon, iç içe tablolar, durum göstergeleri",
    ozet: "Programın iki yıllık müfredatı. Öğrenci hangi dönem hangi dersi alacağını ve kaç AKTS yapacağını görebilmeli.",
    zorunlu: [
      "4 yarıyıl, her biri <details>/<summary> ile açılıp kapanan bir akordeon. İlk yarıyıl varsayılan olarak açık.",
      "Her yarıyılda en az 5 ders içeren bir tablo: Ders kodu, Ders adı, T (teorik), U (uygulama), AKTS, Tür. Tabloda <caption> ve <th scope> kullanılmalı.",
      "Zorunlu (Z) ve seçmeli (S) dersler rozetle ayrılmalı; ayrım yalnızca renkle değil metinle de yapılmalı.",
      "Her yarıyıl tablosunun sonunda toplam AKTS satırı ve akordeon başlığında (summary) yarıyıl AKTS özeti. Açık/kapalı durumu bir ikonla (ör. dönen ok) gösterilmeli.",
      "“Zorunlu Staj” bilgi kutusu (süre, dönem, ilgili belgeler). Mobilde tablolar sayfayı taşırmamalı (yatay kaydırma kabı veya kart görünümü)."
    ]
  },
  {
    kod: "E4",
    dosya: "ders-programi.html",
    ad: "Haftalık Ders Programı",
    olcer: "Karmaşık tablo düzeni, sticky başlıklar, tablonun mobilde yeniden düşünülmesi",
    ozet: "1. sınıf güz dönemi haftalık ders çizelgesi. Öğrenci bir bakışta hangi gün, hangi saatte, hangi derslikte olacağını görebilmeli.",
    zorunlu: [
      "Gerçek bir <table>: 5 gün (Pazartesi–Cuma) × en az 6 ders saati. <caption>, <thead> ve <th scope> kullanılmalı.",
      "Her ders hücresinde ders kodu, ders adı ve derslik bilgisi. En az bir ders iki saat sürmeli (rowspan).",
      "Ders türleri (Teorik / Uygulama / Laboratuvar) farklı görünmeli ve bir lejantla açıklanmalı. Ayrım yalnızca renkle değil, ikon/desen/metinle de yapılmalı.",
      "Tablo kaydırılırken gün başlık satırı (ve tercihen saat sütunu) sabit kalmalı (position: sticky). Öğle arası satırı görsel olarak ayrılmalı.",
      "Mobil çözüm: 375 px’de sayfa yatay taşmamalı. Ya güne göre kart listesine dönüşmeli ya da tablo kendi kabında yatay kaydırılmalı ve kaydırılabildiği görsel olarak belli olmalı."
    ]
  },
  {
    kod: "E5",
    dosya: "etkinlikler.html",
    ad: "Etkinlik ve Duyurular",
    olcer: "Karma liste/kart düzeni, kenar çubuğu, tarih rozetleri, durum stilleri",
    ozet: "Programın seminer, teknik gezi, atölye ve duyurularını toplayan sayfa. Yaklaşan etkinlik hemen fark edilmeli.",
    zorunlu: [
      "Öne çıkan etkinlik: büyük görsel, tarih, saat, yer ve “Kayıt Ol” butonu. Sayfanın en dikkat çeken öğesi olmalı.",
      "En az 6 etkinlik kartı; her kartta gün/ay şeklinde bir tarih rozeti, başlık, kısa açıklama ve kategori etiketi (Seminer, Atölye, Teknik Gezi, Söyleşi vb.).",
      "Geçmiş etkinlikler (en az 2) yaklaşanlardan görsel olarak ayrılmalı (ör. soluk görünüm + “Tamamlandı” etiketi).",
      "Duyurular listesi: en az 5 duyuru, tarih + başlık, kompakt liste görünümünde. Masaüstünde kenar çubuğunda (sidebar), mobilde etkinliklerin altında.",
      "Kategori filtre görünümü: kategori butonları (statik, JavaScript gerekmez) ve seçili kategori durumu görsel olarak belirgin."
    ]
  },
  {
    kod: "E6",
    dosya: "bilgi-talep.html",
    ad: "Bilgi Talep Formu",
    olcer: "Form elemanları, etiketleme, odak/geçersiz durumları, iki sütunlu düzen",
    ozet: "Aday öğrencinin programla ilgili bilgi istediği form. JavaScript kullanılmaz; tüm durumlar CSS ve HTML öznitelikleriyle sağlanır.",
    zorunlu: [
      "En az 8 alan: ad soyad, e-posta, telefon, ilgilenilen program (select), mezun olunan lise türü (radio), bizi nereden duydunuz (checkbox grubu), mesaj (textarea), KVKK onayı (checkbox). Radio ve checkbox grupları <fieldset> + <legend> içinde.",
      "Her alanın görünür bir <label>’ı var; zorunlu alanlar işaretli ve işaretin anlamı formun başında açıklanmış.",
      "Odak (:focus-visible) ve geçersiz (:user-invalid veya :invalid) durumları için tasarlanmış stiller; hata durumu yalnızca renkle değil ikon veya metinle de belirtilmeli.",
      "Masaüstünde form alanları iki sütun (kısa alanlar yan yana, mesaj tam genişlik), mobilde tek sütun. Gönder butonu .k-buton ile.",
      "Formun yanında (masaüstü) / altında (mobil) bir bilgi paneli: program iletişim bilgileri, başvuru takvimi ve sık sorulan 3 soru (details/summary)."
    ]
  }
];
