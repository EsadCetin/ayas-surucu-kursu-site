export const site = {
  name: 'Ayaş Sürücü Kursu',
  phonePrimary: '0537 504 69 84',
  phoneSecondary: '0530 540 29 14',
  phonePrimaryHref: 'tel:+905375046984',
  phoneSecondaryHref: 'tel:+905305402914',
  whatsapp: 'https://wa.me/905375046984',
  studentPanel: 'https://app.ayassurucukursu.com',
  maps: 'https://maps.app.goo.gl/WaVskZcoKynaDgS1A',
  reviewWrite: 'https://search.google.com/local/writereview?placeid=ChIJ0w1m4dQG0xQRbHZ0I3bCYkY',
  mapsEmbed: 'https://www.google.com/maps?q=Aya%C5%9F%20S%C3%BCr%C3%BCc%C3%BC%20Kursu%20Hac%C4%B1veli%20Ankara%20Caddesi%20No%207%20Aya%C5%9F&output=embed',
  address: 'Hacıveli Mahallesi, Ankara Caddesi No: 7/D, Ayaş / Ankara',
  googleReviewsWidget: process.env.NEXT_PUBLIC_GOOGLE_REVIEWS_WIDGET_URL || ''
};

export const nav = [
  ['Anasayfa','/'], ['Hakkımızda','/hakkimizda'], ['Ehliyet Kursları','/ehliyet-kurslari'],
  ['Direksiyon Dersleri','/direksiyon-dersleri'], ['Bilgilendirme','/bilgilendirme'], ['Yorumlar','/yorumlar'], ['SSS','/sss'], ['İletişim','/iletisim']
];

export const courses = [
  { title:'Manuel Otomobil Ehliyeti', label:'B Sınıfı Manuel', href:'/otomobil-ehliyeti#manuel', image:'/images/clio-training.png', text:'B sınıfı manuel otomobil ehliyeti; manuel vites araç kullanmak ve ehliyetinde otomatik vites sınırlaması bulunmasını istemeyen adaylar için uygundur. Manuel tercih eden adaylar eğitimlerini manuel araçla alır ve direksiyon sınavına manuel araçla girer. Manuel kayıt yaptıran adayın sınav süreci manuel araç üzerinden yürütülür; tercihe göre otomatik araçla eğitim veya sınav yapılmaz.', bullets:['18 yaşını dolduran adaylar başvurabilir.','Eğitim manuel araçla yapılır, sınava manuel araçla girilir.','Debriyaj, vites geçişleri, yokuş kalkışı, park ve trafik akışı uygulamalı öğretilir.','Manuel B sınıfı belge, otomatik araç kullanımını da kapsar.']},
  { title:'Otomatik Otomobil Ehliyeti', label:'B Sınıfı Otomatik', href:'/otomobil-ehliyeti#otomatik', image:'/images/clio-training.png', text:'B sınıfı otomatik otomobil ehliyeti; otomatik vites araç kullanmak isteyen adaylar için daha sade, konforlu ve pratik bir eğitim süreci sunar. Aday debriyaj ve manuel vites yönetimiyle uğraşmadan trafik güvenliği, direksiyon hâkimiyeti, park ve sınav becerilerine odaklanır. Bu belge otomatik vitesli araç kullanımıyla sınırlıdır.', bullets:['18 yaşını dolduran adaylar başvurabilir.','Eğitim ve sınav otomatik araçla yapılır.','Trafikte karar verme, şerit takibi, park, geri manevra ve sınav hazırlığı çalışılır.','Otomatik belgeyle manuel vites araç kullanılamaz.']},
  { title:'A1 Motosiklet Ehliyeti', label:'A1 Sınıfı Ehliyet', href:'/motosiklet-ehliyeti#a1', image:'/images/motor-a1.png', text:'A1 sınıfı motosiklet ehliyeti, iki tekerli araç kullanımına güvenli ve kontrollü başlangıç yapmak isteyen adaylar için hazırlanır. Eğitimlerde denge, kalkış, duruş, düşük hız kontrolü, dönüş, frenleme ve sınav parkuru aşamalı şekilde çalışılır.', bullets:['16 yaşını dolduran kişiler A1 sınıfı ehliyet alabilir.','125 cc’ye kadar motosiklet kullanılabilir.','Temel motosiklet hâkimiyeti ve güvenli sürüş alışkanlıkları kazandırılır.','Sınav parkuru uygulamaları adayın seviyesine göre tekrarlanır.']},
  { title:'A2 Motosiklet Ehliyeti', label:'A2 Sınıfı Ehliyet', href:'/motosiklet-ehliyeti#a2', image:'/images/motor-a2.png', text:'A2 sınıfı motosiklet ehliyeti, daha güçlü motosikletleri kullanmak isteyen adaylar için kapsamlı bir eğitim sürecidir. Eğitimlerde motosiklet kontrolü, frenleme, dönüş, viraj yaklaşımı, denge, sınav parkuru ve güvenli sürüş davranışları üzerinde durulur.', bullets:['18 yaşını dolduran kişiler A2 sınıfı ehliyet alabilir.','600 cc’ye kadar motosiklet kullanılabilir.','Güçlü motosikletlerde denge ve kontrol becerisi geliştirilir.','Sınav parkuru, frenleme, dönüş, kalkış ve duruş çalışmaları detaylı uygulanır.']}
];

export const processSteps = [
'Kayıt işleminizin tamamlanması için gerekli belgeleri eksiksiz şekilde bizzat kursumuza teslim etmeniz gerekir.',
'Kayıt için her ayın 10’u son gündür. Bu tarihten sonra alınan kayıtlar bir sonraki ayın sınav sürecine dahil edilir.',
'Kayıt aşamasında izlemeniz gereken süreç hakkında ön bilgilendirme yapılır.',
'Teorik sınava çalışabilmeniz için kullanacağınız platform bilgisi SMS olarak gönderilir.',
'Teorik sınava girebilmek için yatırılması gereken 1.250₺ sınav harcıyla ilgili ödeme bilgisi zamanı geldiğinde SMS olarak paylaşılır.',
'Sınav harcı yatırıldıktan sonra sınav tarihiniz belli olduğunda aynı gün SMS ile sınav tarihi ve saati, WhatsApp üzerinden ise sınav giriş belgesi gönderilir.',
'Teorik sınav sonucunuz başarılı değilse tekrar sınav harcı yatırmanız gerekir. Harç yatırıldıktan sonra yeni sınav tarihiniz belirlenir ve bilgilendirme yapılır.',
'Teorik sınav sonucunuz başarılıysa direksiyon sınavına girebilmek için yatırılması gereken 2.000₺ direksiyon sınav harcı ödeme bilgisi SMS olarak gönderilir. Yaklaşık bir hafta içinde direksiyon dersleri ve direksiyon sınavı için kursumuz tarafından aranırsınız.',
'Direksiyon sınavına teorik sınavda başarılı olduktan sonra MEB’in belirlediği tarihte girersiniz. Bu süreçte direksiyon dersleriniz tamamlanmış olur.',
'Direksiyon dersleri sizin müsait olduğunuz günlerde ve uygun ders saatlerimizde planlanır. Ön bilgi olarak verdiğiniz tarihler dışına çıkmamaya özen gösterilir.',
'Derslerinizin başlayacağı tarih ve sınav tarihiniz netleştiğinde size bilgi verilir.',
'Direksiyon dersleri başladıktan sonra aklınıza takılan bir soru olursa kurs yönetimine çekinmeden iletebilirsiniz.',
'Direksiyon sınavında başarısız olursanız yatırmanız gereken direksiyon sınav harcı bilgisi SMS olarak gönderilir.',
'Bir sonraki sınav tarihiniz belirlendiğinde SMS ile bilgilendirilirsiniz ve sınav haftasında bir kez daha direksiyon dersi alırsınız. Ücretli ek ders talebiniz olursa sınavdan sonraki 3 gün içinde kursumuza haber vermeniz gerekir.',
'Direksiyon sınavında başarılı olursanız aynı hafta içinde sertifika mesajı SMS olarak gönderilir. Mesajda yazan işlemleri tamamladıktan sonra istediğiniz nüfus müdürlüğünden ehliyet başvurusu yapabilirsiniz.'
];

export const mebVideo = 'https://www.youtube.com/embed/DIfoEIs1bJ0?rel=0&modestbranding=1';
export const uploadsPlaylist = 'UULu_Bd9AuejxJXjI63cEkTw';
export const channelEmbed = `https://www.youtube.com/embed/videoseries?list=${uploadsPlaylist}&rel=0&modestbranding=1`;

// Arama sonuçlarında doğrulanan @zeynephocaa içerikleri doğrudan embed edildi.
// Kanalın tüm yüklemeleri ayrıca doğru kanalın uploads oynatıcısı ile sayfa içinde gösterilir.
export const fallbackVideos = [
  { id:'6XTRld0EGlM', title:'U Dönüşü Yeni Uygulama', embed:'https://www.youtube.com/embed/6XTRld0EGlM?rel=0&modestbranding=1' },
  { id:'kPF0B8noY74', title:'U Dönüşü Uygulaması', embed:'https://www.youtube.com/embed/kPF0B8noY74?rel=0&modestbranding=1' },
  { id:'O4wQW0_APPg', title:'Otomatik Vites Dik Yokuş Kalkışı', embed:'https://www.youtube.com/embed/O4wQW0_APPg?rel=0&modestbranding=1' },
  { id:'lamdXu7ZVlY', title:'Citroën Kaput Tanıtımı', embed:'https://www.youtube.com/embed/lamdXu7ZVlY?rel=0&modestbranding=1' },
];

export const faq = [
  {q:'Kayıt için son gün ne zaman?', a:'Her ayın 10’u kayıt için son gündür. Bu tarihten sonra yapılan kayıtlar bir sonraki ayın sınav sürecine dahil edilir.'},
  {q:'Kayıt için belgeleri kim teslim etmelidir?', a:'Kayıt işleminin tamamlanması için gerekli belgelerin eksiksiz şekilde aday tarafından bizzat kursa teslim edilmesi gerekir.'},
  {q:'Kayıt sırasında süreç anlatılıyor mu?', a:'Evet. Kayıt aşamasında teorik sınav, direksiyon dersleri, sınav harçları ve takip edilecek süreç hakkında ön bilgilendirme yapılır.'},
  {q:'Teorik sınava nasıl çalışacağım?', a:'Teorik sınava çalışabilmeniz için kullanılacak platform bilgisi SMS olarak gönderilir.'},
  {q:'Teorik sınav harcı ne zaman ödenir?', a:'Teorik sınava girebilmek için yatırılması gereken sınav harcıyla ilgili ödeme bilgisi zamanı geldiğinde SMS olarak paylaşılır.'},
  {q:'Sınav giriş belgesi nasıl gönderilir?', a:'Sınav tarihiniz belli olduğunda sınav tarihi ve saati SMS ile, sınav giriş belgesi ise WhatsApp üzerinden gönderilir.'},
  {q:'Teorik sınavdan başarısız olursam ne olur?', a:'Tekrar sınav harcı yatırmanız gerekir. Harç yatırıldıktan sonra yeni sınav tarihi belirlenir ve bilgilendirme yapılır.'},
  {q:'Teorik sınavı geçince ne olur?', a:'Direksiyon sınav harcı ödeme bilgisi SMS olarak gönderilir. Yaklaşık bir hafta içinde direksiyon dersleri ve direksiyon sınavı için kurs tarafından aranırsınız.'},
  {q:'Direksiyon dersleri nasıl planlanır?', a:'Dersler adayın uygun olduğu günler ve kursun uygun ders saatleri dikkate alınarak planlanır.'},
  {q:'Ders tarihi ve sınav tarihi ne zaman belli olur?', a:'Derslerinizin başlayacağı tarih ve direksiyon sınav tarihiniz netleştiğinde size bilgi verilir.'},
  {q:'Direksiyon derslerinde soru sorabilir miyim?', a:'Evet. Dersler başladıktan sonra aklınıza takılan her soruyu kurs yönetimine veya eğitmeninize iletebilirsiniz.'},
  {q:'Direksiyon sınavından başarısız olursam ne olur?', a:'Yeniden sınava girebilmeniz için direksiyon sınav harcı bilgisi SMS olarak gönderilir. Bir sonraki sınav haftasında bir direksiyon dersi daha planlanır.'},
  {q:'Ek direksiyon dersi alabilir miyim?', a:'Evet. Ücretli ek ders talebiniz varsa sınavdan sonraki 3 gün içinde kursa haber vermeniz gerekir.'},
  {q:'Sınavı geçince ehliyetimi nasıl alırım?', a:'Direksiyon sınavında başarılı olursanız aynı hafta içinde sertifika mesajı SMS olarak gönderilir. Mesajdaki işlemleri tamamladıktan sonra nüfus müdürlüğünden ehliyet başvurusu yapabilirsiniz.'},
  {q:'B sınıfı manuel ehliyette sınava hangi araçla girilir?', a:'Manuel otomobil ehliyeti seçen adaylar manuel araçla eğitim alır ve direksiyon sınavına manuel araçla girer. Tercihe göre otomatik araçla sınava girilmez.'},
  {q:'Otomatik otomobil ehliyeti manuel araç kullanmayı sağlar mı?', a:'Hayır. Otomatik otomobil ehliyeti otomatik vitesli araç kullanımıyla sınırlıdır. Manuel vites araç kullanmak isteyen adayın manuel eğitim ve sınav sürecini tamamlaması gerekir.'},
  {q:'A1 motosiklet ehliyeti için yaş ve motor sınırı nedir?', a:'A1 sınıfı için 16 yaşını doldurmuş olmak gerekir. A1 ile 125 cc’ye kadar motosiklet kullanılabilir.'},
  {q:'A2 motosiklet ehliyeti için yaş ve motor sınırı nedir?', a:'A2 sınıfı için 18 yaşını doldurmuş olmak gerekir. A2 ile 600 cc’ye kadar motosiklet kullanılabilir.'}
];

export const gallery = [
  {src:'/images/clio-training.png', title:'Otomobil Eğitim Aracı'},
  {src:'/images/motor-a1.png', title:'A1 Motosiklet Eğitim Aracı'},
  {src:'/images/motor-a2.png', title:'A2 Motosiklet Eğitim Aracı'}
];

export const phonePrimary = site.phonePrimary;
export const telPrimary = site.phonePrimaryHref;
export const whatsapp = site.whatsapp;
export const phoneSecondary = site.phoneSecondary;
export const telSecondary = site.phoneSecondaryHref;
