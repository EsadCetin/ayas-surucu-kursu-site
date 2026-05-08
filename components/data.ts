export const site = {
  name: 'Ayaş Sürücü Kursu',
  phonePrimary: '0537 504 69 84',
  phoneSecondary: '0530 540 29 14',
  phonePrimaryHref: 'tel:+905375046984',
  phoneSecondaryHref: 'tel:+905305402914',
  whatsapp: 'https://wa.me/905375046984',
  studentPanel: 'https://app.ayassurucukursu.com',
  maps: 'https://maps.app.goo.gl/WaVskZcoKynaDgS1A',
  mapsEmbed: 'https://www.google.com/maps?q=Aya%C5%9F%20S%C3%BCr%C3%BCc%C3%BC%20Kursu%20Ankara&output=embed',
  address: 'Hacıveli Mahallesi, Ankara Caddesi No: 7/D, Ayaş / Ankara',
  googleReviewsWidget: process.env.NEXT_PUBLIC_GOOGLE_REVIEWS_WIDGET_URL || ''
};

export const nav = [
  ['Anasayfa','/'], ['Hakkımızda','/hakkimizda'], ['Ehliyet Kursları','/ehliyet-kurslari'],
  ['Direksiyon Dersleri','/direksiyon-dersleri'], ['Bilgilendirme','/bilgilendirme'], ['Galeri','/galeri'], ['Yorumlar','/yorumlar'], ['İletişim','/iletisim']
];

export const courses = [
  { title:'Otomobil Ehliyeti', label:'B Sınıfı Ehliyet', href:'/otomobil-ehliyeti', image:'/images/clio-training.png', text:'18 yaşını dolduran kişiler otomobil kullanmak için B sınıfı ehliyet alabilir.', bullets:['Manuel ve otomatik eğitim seçeneği','Birebir direksiyon dersi planlama','Sınav güzergâhına uygun hazırlık']},
  { title:'A1 Motosiklet Ehliyeti', label:'A1 Sınıfı Ehliyet', href:'/motosiklet-ehliyeti#a1', image:'/images/motor-a1.png', text:'16 yaşını dolduran kişiler A1 sınıfı ehliyet alabilir. 125 cc’ye kadar motosiklet kullanabilirsiniz.', bullets:['16 yaşını dolduran kişiler başvurabilir','125 cc’ye kadar motosiklet kullanımı','Temel denge ve güvenli sürüş eğitimi']},
  { title:'A2 Motosiklet Ehliyeti', label:'A2 Sınıfı Ehliyet', href:'/motosiklet-ehliyeti#a2', image:'/images/motor-a2.png', text:'18 yaşını dolduran kişiler A2 sınıfı ehliyet alabilir. 600 cc’ye kadar motosiklet kullanabilirsiniz.', bullets:['18 yaşını dolduran kişiler başvurabilir','600 cc’ye kadar motosiklet kullanımı','İleri seviye kontrol ve sınav hazırlığı']}
];

export const processSteps = [
'İlk olarak kayıt işleminizin tamamlanması için gerekli belgeleri eksiksiz bir şekilde bizzat kendinizin kursumuza teslim etmesi gerekmektedir.',
'Kayıt için her ayın 10’u son gündür. O günden sonra alınan kayıt bir sonraki ay sınava girecektir.',
'Kayıt aşamasında ön bilgi olarak sizlere izlemeniz gereken süreç anlatılmaktadır.',
'Teorik sınava çalışabilmeniz için sizlere SMS olarak bir platform gönderilecektir.',
'Teorik sınava girebilmeniz için yatırmanız gereken 1.250₺ sınav harcının zamanı geldiğinde ödeme bilgisi sizlere SMS olarak gönderilecektir.',
'Sınav harcını yatırdıktan sonra sınav tarihiniz belli olduğunda aynı gün size SMS olarak sınav tarihi ve saati, WhatsApp üzerinden ise sınav giriş belgesi gönderilecektir.',
'Teorik sınav sonucunuz başarılı değil ise tekrar sınav harcı yatırmanız gerekmektedir. Bununla ilgili SMS sizlere gönderilecektir. Harcınızı yatırdıktan sonra sınav tarihiniz belli olacak ve tekrar sizlere bilgilendirmesi yapılacaktır.',
'Teorik sınav sonucunuz başarılı ise sizlere direksiyon sınavına girebilmeniz için yatırmanız gereken 2.000₺ direksiyon sınav harcının ödeme bilgisi SMS olarak gönderilecektir ve yaklaşık 1 hafta içerisinde direksiyon dersleri ve direksiyon sınavı için bilgilendirilmek üzere kursumuz tarafından aranacaksınız.',
'Direksiyon sınavına, teorik sınavda başarılı olduktan sonra MEB’in belirlediği tarihte gireceksiniz. Bu süreçte dersleriniz tamamlamış olacağız.',
'Direksiyon dersleri tamamen sizin müsait olduğunuz günlerde ve uygun olduğunuz ders saatlerimizde yapılmaktadır. Ön bilgi olarak verdiğiniz tarihler dışına çıkmamaya özen göstermekteyiz.',
'Derslerinizin başlayacağı tarih ve sınav tarihiniz netleştiği zaman sizlere bilgi verilecektir.',
'Direksiyon dersleri başladıktan sonra aklınıza takılan bir soru olursa lütfen çekinmeden kurs yönetimine bunu dile getirin.',
'Direksiyon sınavında başarısız olursanız yatırmanız gereken direksiyon sınavı harcı mesajı SMS olarak gelmektedir.',
'Bir sonraki sınav tarihiniz belirlendiğinde sizlere sınav tarihi SMS olarak gelecektir ve sınavın olacağı hafta 1 kez daha direksiyon dersi alacaksınız. Eğer ücretli ek ders talebiniz olursa kursumuza sınavdan sonraki 3 gün içerisinde haber vermeniz gerekmektedir.',
'Direksiyon sınavında başarılı olursanız o hafta içerisinde sizlere sertifika mesajı SMS olarak gönderilecektir. Mesajda yazan işlemleri yaptıktan sonra istediğiniz nüfus müdürlüğünden ehliyet başvurusunda bulunabilirsiniz.'
];

export const mebVideo = 'https://www.youtube.com/embed/DIfoEIs1bJ0?rel=0&modestbranding=1';
export const uploadsPlaylist = 'UULu_Bd9AuejxJXjI63cEkTw';
export const videoPlaylist = `https://www.youtube.com/embed/videoseries?list=${uploadsPlaylist}&rel=0&modestbranding=1`;

export const fallbackVideos = Array.from({length: 21}).map((_, index) => ({
  id: `playlist-${index + 1}`,
  title: [
    'U Dönüşü Yeni Uygulama', 'U Dönüşü Uygulaması', 'Otomatik Vites Dik Yokuş Kalkışı', 'Citroën Bagaj Tanıtımı',
    'Citroën Kaput Tanıtımı', 'Clio Dik Yokuş Kalkışı', 'Ani Fren Alanı', 'L Park Uygulaması', 'Paralel Park Uygulaması',
    'Araç Tanıtımı ve Sınav Başlangıcı', 'Geri Manevra Çalışması', 'Sınav Güzergâhı Hazırlığı', 'Kalkış ve Duruş Kontrolü',
    'Şerit Takibi ve Aynalar', 'Kavşak Geçişleri', 'Yokuşta Kalkış Tekniği', 'Direksiyon Hakimiyeti', 'Park Alanı Hazırlığı',
    'Sınav Öncesi Kontroller', 'Trafikte Güvenli Sürüş', 'Direksiyon Dersi Genel Tekrar'
  ][index],
  embed: `https://www.youtube.com/embed/videoseries?list=${uploadsPlaylist}&index=${index + 1}&rel=0&modestbranding=1`
}));

export const gallery = [
  {src:'/images/clio-training.png', title:'Otomobil Eğitim Aracı'},
  {src:'/images/motor-a1.png', title:'A1 Motosiklet Eğitim Aracı'},
  {src:'/images/motor-a2.png', title:'A2 Motosiklet Eğitim Aracı'}
];

export const reviews = [
  {name:'Ahmet Y.', time:'2 hafta önce', text:'İlgi, alaka ve eğitim kalitesi çok iyi. İlk sınavda geçtim, herkese tavsiye ederim.'},
  {name:'Zeynep K.', time:'5 gün önce', text:'Eğitmenler sabırlı ve anlayışlı. Direksiyon dersleri tamamen bana göre planlandı.'},
  {name:'Mehmet T.', time:'3 hafta önce', text:'Kursun iletişimi çok iyi, her konuda destek oldular. Teşekkürler Ayaş Sürücü Kursu.'}
];

// Geriye dönük uyumluluk
export const phonePrimary = site.phonePrimary;
export const telPrimary = site.phonePrimaryHref;
export const whatsapp = site.whatsapp;
export const phoneSecondary = site.phoneSecondary;
export const telSecondary = site.phoneSecondaryHref;
