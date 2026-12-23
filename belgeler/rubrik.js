/* Değerlendirme rubriği verisi.
   rubrik.html ve egitmen/degerlendirme.html bu dosyayı kullanır. */

window.MYO_RUBRIK = [
  {
    kod: "K1",
    ad: "Ekran gereksinimleri",
    puan: 30,
    tur: "ekran",
    aciklama: "6 ekran × 5 zorunlu öğe = 30 madde, her biri 1 puan. Öğe eksiksiz ve çalışır durumdaysa 1, var ama eksik ya da hatalıysa 0,5, yoksa 0.",
    maddeler: [] // ekran kartlarından gelir
  },
  {
    kod: "K2",
    ad: "Kurumsal uyum",
    puan: 20,
    tur: "liste",
    aciklama: "Kurumsal kimlik kılavuzundaki kurallara uyum.",
    maddeler: [
      { metin: "Kurumsal HTML alanları (üst şerit, header, program bandı, footer) 6 sayfada da değiştirilmemiş; [PROGRAM ADI] yer tutucuları doldurulmuş.", puan: 4 },
      { metin: "bolum.css içinde üç vurgu değişkeni dışında renk kodu (#hex, rgb, hsl, renk adı) yok.", puan: 4 },
      { metin: "Yazı tipi, yazı boyutu, boşluk, köşe ve gölge değerleri kurumsal değişkenlerden geliyor.", puan: 4 },
      { metin: "Bütün butonlar .k-buton; kendi sınıflar p- önekli; kurumsal sınıflar yeniden tanımlanmamış; !important ve satır içi style yok.", puan: 4 },
      { metin: "Diğer program sayfalarıyla yan yana konduğunda aynı portalın parçası gibi görünüyor.", puan: 4 }
    ]
  },
  {
    kod: "K3",
    ad: "Program kimliği ve görsel kalite",
    puan: 15,
    tur: "seviye",
    aciklama: "Kurumsal çerçevenin içinde kalarak programa özgü bir karakter yaratılmış mı? Hiyerarşi, hizalama ve tutarlılık nasıl?",
    seviyeler: [
      { ad: "Çok iyi", min: 13, max: 15, tanim: "Program bandını kapatsanız bile sayfanın hangi programa ait olduğu görsellerden, vurgu renginden ve tasarım dilinden anlaşılıyor. Gözün ilk gittiği yer doğru; boşluklar ve hizalama tutarlı; benzer öğeler her yerde aynı görünüyor." },
      { ad: "İyi", min: 9, max: 12, tanim: "Program hissediliyor ama bu his çoğunlukla içerikten geliyor, görsel dil genel kalmış. Ya da düzende tek bir belirgin zayıflık var (ör. hiyerarşi belirsiz, bir bölüm dağınık)." },
      { ad: "Yeterli", min: 5, max: 8, tanim: "Program adı değiştirilse sayfa başka bir programa da uyar; hazır şablon gibi duruyor. Düzende birden fazla sorun var." },
      { ad: "Yetersiz", min: 0, max: 4, tanim: "Sayfa yarım ya da içeriksiz; okunabilirlik bozuk; öğeler üst üste biniyor veya taşıyor." }
    ]
  },
  {
    kod: "K4",
    ad: "Responsive",
    puan: 10,
    tur: "liste",
    aciklama: "Kontroller 6 sayfanın hepsinde 375, 768 ve 1280 px genişliklerde yapılır.",
    maddeler: [
      { metin: "Üç genişlikte de yatay kaydırma çubuğu çıkmıyor (kendi kabında kaydırılan tablo hariç).", puan: 2 },
      { metin: "Düzen kırılım noktalarında anlamlı biçimde değişiyor (yalnızca daralmıyor).", puan: 2 },
      { metin: "Mobilde okunabilirlik: gövde metni en az 16 px, dokunma hedefleri en az 44 px, metin satırları rahat.", puan: 2 },
      { metin: "Görseller oranı bozulmadan ölçekleniyor.", puan: 2 },
      { metin: "Mobilde içerik sırası mantıklı; en önemli içerik önce geliyor.", puan: 2 }
    ]
  },
  {
    kod: "K5",
    ad: "Erişilebilirlik",
    puan: 10,
    tur: "liste",
    aciklama: "",
    maddeler: [
      { metin: "Metin kontrastı WCAG AA (normal metin 4.5:1, büyük metin 3:1).", puan: 3 },
      { metin: "Bilgi taşıyan görsellerin anlamlı alt metni var; süs görsellerinde alt=\"\".", puan: 2 },
      { metin: "Başlık hiyerarşisi doğru (main içinde h2 ile başlıyor, seviye atlanmıyor) ve anlamsal etiketler kullanılmış.", puan: 2 },
      { metin: "Sayfa yalnızca klavye ile gezilebiliyor ve odak her öğede görünür.", puan: 3 }
    ]
  },
  {
    kod: "K6",
    ad: "Kurumsal revizyon",
    puan: 10,
    tur: "liste",
    aciklama: "Proje süresince yayımlanacak kurumsal kimlik güncellemesine uyum. Yeni kurallar revizyon duyurusunda açıklanacaktır ve 6 sayfanın hepsine uygulanmalıdır.",
    maddeler: [
      { metin: "Yeni kurumsal.css kullanılıyor ve sayfa yeni sürümde bozulmuyor; eski renk, yazı tipi veya köşe kalıntısı yok.", puan: 4 },
      { metin: "Duyurudaki 1. yeni kural uygulanmış.", puan: 2 },
      { metin: "Duyurudaki 2. yeni kural uygulanmış.", puan: 2 },
      { metin: "Duyurudaki 3. yeni kural uygulanmış.", puan: 2 }
    ]
  },
  {
    kod: "K7",
    ad: "Tasarım notu",
    puan: 5,
    tur: "liste",
    aciklama: "NOT.md dosyası.",
    maddeler: [
      { metin: "Üç tasarım kararı gerekçeli yazılmış ve sayfayla tutarlı.", puan: 2 },
      { metin: "Yapay zeka bölümü: istemler ve yapay zekanın önerisinde yapılan somut bir değişiklik.", puan: 2 },
      { metin: "Revizyon bölümü dolu.", puan: 1 }
    ]
  }
];

window.MYO_KESINTILER = [
  { metin: "“Lorem ipsum” veya anlamsız yer tutucu içerik", puan: -5 },
  { metin: "Teslim biçimine uyulmaması (klasör adı, eksik dosya vb.)", puan: -5 },
  { metin: "Geç teslim (her 5 dakika için)", puan: -5 }
];
