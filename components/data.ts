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
  ['Direksiyon Dersleri','/direksiyon-dersleri'], ['Bilgilendirme','/bilgilendirme'], ['Yorumlar','/yorumlar'], ['SSS','/sss'], ['İletişim','/iletisim']
];

export const courses = [
  { title:'Otomobil Ehliyeti', label:'B Sınıfı Ehliyet', href:'/otomobil-ehliyeti', image:'/images/clio-training.png', text:'B sınıfı ehliyet; otomobil ve hafif ticari araç kullanmak isteyen adaylar için temel sürücü belgesidir. Eğitimlerimiz adayın seviyesine göre planlanır, sınav parkuru ve trafikte güvenli kullanım odaklı ilerler.', bullets:['18 yaşını dolduran adaylar başvurabilir.','Manuel veya otomatik araç tercihiyle eğitim alınabilir.','Direksiyon dersleri adayın uygun gün ve saatlerine göre planlanır.','Sınav güzergâhı, park manevraları, yokuş kalkışı ve trafik kuralları uygulamalı olarak çalışılır.']},
  { title:'B Otomatik Ehliyet', label:'B Sınıfı Otomatik', href:'/otomobil-ehliyeti#otomatik', image:'/images/clio-training.png', text:'Otomatik vites araç kullanmak isteyen adaylar için daha konforlu ve kolay öğrenilebilir bir eğitim süreci sunulur. Debriyaj ve vites geçişiyle uğraşmadan trafik hakimiyeti, direksiyon kontrolü ve sınav becerilerine odaklanılır.', bullets:['18 yaşını dolduran adaylar başvurabilir.','Otomatik vites araçla direksiyon eğitimi verilir.','Sınav otomatik araçla yapılır ve belge otomatik vites kullanımıyla sınırlıdır.','Şehir içi trafik, park, geri manevra ve sınav hazırlığı adım adım çalışılır.']},
  { title:'A1 Motosiklet Ehliyeti', label:'A1 Sınıfı Ehliyet', href:'/motosiklet-ehliyeti#a1', image:'/images/motor-a1.png', text:'A1 sınıfı ehliyet, motosiklet kullanımına güvenli ve kontrollü başlangıç yapmak isteyen adaylar için uygundur. Denge, kalkış, duruş, dönüş ve temel motosiklet hakimiyeti uygulamalı olarak çalışılır.', bullets:['16 yaşını dolduran kişiler A1 sınıfı ehliyet alabilir.','125 cc’ye kadar motosiklet kullanılabilir.','Temel denge, düşük hız kontrolü ve güvenli sürüş alışkanlıkları kazandırılır.','Sınav parkuru ve trafikte dikkat edilmesi gereken noktalar uygulamalı öğretilir.']},
  { title:'A2 Motosiklet Ehliyeti', label:'A2 Sınıfı Ehliyet', href:'/motosiklet-ehliyeti#a2', image:'/images/motor-a2.png', text:'A2 sınıfı ehliyet, daha güçlü motosikletleri kullanmak isteyen adaylar için hazırlanmış kapsamlı bir eğitim sürecidir. Adayın motosiklet üzerindeki kontrolü, frenleme, viraj ve sınav parkuru becerileri geliştirilir.', bullets:['18 yaşını dolduran kişiler A2 sınıfı ehliyet alabilir.','600 cc’ye kadar motosiklet kullanılabilir.','Daha güçlü motosikletlerde güvenli kontrol ve denge becerisi kazandırılır.','Sınav parkuru, frenleme, dönüş, kalkış ve duruş çalışmaları detaylı uygulanır.']}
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

// YouTube arama sonuçlarında doğrulanabilen doğrudan video/shorts ID'leri direkt embed edildi.
// Kanalın kalan eğitimleri aynı uploads oynatıcısı üzerinden site içinde oynatılır; dış siteye yönlendirme yapmaz.
export const fallbackVideos = [
  { id:'6XTRld0EGlM', title:'U Dönüşü Yeni Uygulama', embed:'https://www.youtube.com/embed/6XTRld0EGlM?rel=0&modestbranding=1' },
  { id:'kPF0B8noY74', title:'U Dönüşü Uygulaması', embed:'https://www.youtube.com/embed/kPF0B8noY74?rel=0&modestbranding=1' },
  { id:'CjW9W0d-BpQ', title:'Otomatik Vites Dik Yokuş Kalkışı', embed:'https://www.youtube.com/embed/CjW9W0d-BpQ?rel=0&modestbranding=1' },
  { id:'lamdXu7ZVlY', title:'Citroën Kaput Tanıtımı', embed:'https://www.youtube.com/embed/lamdXu7ZVlY?rel=0&modestbranding=1' },
  { id:'pl-5', title:'Citroën Bagaj Tanıtımı', embed:`https://www.youtube.com/embed/videoseries?list=${uploadsPlaylist}&index=5&rel=0&modestbranding=1` },
  { id:'pl-6', title:'Clio Dik Yokuş Kalkışı', embed:`https://www.youtube.com/embed/videoseries?list=${uploadsPlaylist}&index=6&rel=0&modestbranding=1` },
  { id:'pl-7', title:'Ani Fren Alanı', embed:`https://www.youtube.com/embed/videoseries?list=${uploadsPlaylist}&index=7&rel=0&modestbranding=1` },
  { id:'pl-8', title:'L Park Hatalı Giriş Düzeltme', embed:`https://www.youtube.com/embed/videoseries?list=${uploadsPlaylist}&index=8&rel=0&modestbranding=1` },
  { id:'pl-9', title:'L Park Uygulaması', embed:`https://www.youtube.com/embed/videoseries?list=${uploadsPlaylist}&index=9&rel=0&modestbranding=1` },
  { id:'pl-10', title:'Paralel Park Uygulaması', embed:`https://www.youtube.com/embed/videoseries?list=${uploadsPlaylist}&index=10&rel=0&modestbranding=1` },
  { id:'pl-11', title:'Araç Tanıtımı ve Sınav Başlangıcı', embed:`https://www.youtube.com/embed/videoseries?list=${uploadsPlaylist}&index=11&rel=0&modestbranding=1` },
  { id:'pl-12', title:'Geri Manevra Çalışması', embed:`https://www.youtube.com/embed/videoseries?list=${uploadsPlaylist}&index=12&rel=0&modestbranding=1` },
  { id:'pl-13', title:'Sınav Güzergâhı Hazırlığı', embed:`https://www.youtube.com/embed/videoseries?list=${uploadsPlaylist}&index=13&rel=0&modestbranding=1` },
  { id:'pl-14', title:'Kalkış ve Duruş Kontrolü', embed:`https://www.youtube.com/embed/videoseries?list=${uploadsPlaylist}&index=14&rel=0&modestbranding=1` },
  { id:'pl-15', title:'Şerit Takibi ve Aynalar', embed:`https://www.youtube.com/embed/videoseries?list=${uploadsPlaylist}&index=15&rel=0&modestbranding=1` },
  { id:'pl-16', title:'Kavşak Geçişleri', embed:`https://www.youtube.com/embed/videoseries?list=${uploadsPlaylist}&index=16&rel=0&modestbranding=1` },
  { id:'pl-17', title:'Yokuşta Kalkış Tekniği', embed:`https://www.youtube.com/embed/videoseries?list=${uploadsPlaylist}&index=17&rel=0&modestbranding=1` },
  { id:'pl-18', title:'Direksiyon Hakimiyeti', embed:`https://www.youtube.com/embed/videoseries?list=${uploadsPlaylist}&index=18&rel=0&modestbranding=1` },
  { id:'pl-19', title:'Park Alanı Hazırlığı', embed:`https://www.youtube.com/embed/videoseries?list=${uploadsPlaylist}&index=19&rel=0&modestbranding=1` },
  { id:'pl-20', title:'Sınav Öncesi Kontroller', embed:`https://www.youtube.com/embed/videoseries?list=${uploadsPlaylist}&index=20&rel=0&modestbranding=1` },
  { id:'pl-21', title:'Trafikte Güvenli Sürüş', embed:`https://www.youtube.com/embed/videoseries?list=${uploadsPlaylist}&index=21&rel=0&modestbranding=1` }
];

export const faq = [
  {q:'Kayıt için son gün ne zaman?', a:'Her ayın 10’u kayıt için son gündür. Bu tarihten sonra yapılan kayıtlar bir sonraki ayın sınav sürecine dahil edilir.'},
  {q:'B sınıfı ehliyet için yaş şartı nedir?', a:'B sınıfı otomobil ehliyeti için 18 yaşını doldurmuş olmak gerekir.'},
  {q:'A1 ve A2 motosiklet ehliyeti yaş şartları nedir?', a:'A1 sınıfı için 16 yaşını, A2 sınıfı için 18 yaşını doldurmuş olmak gerekir.'},
  {q:'Direksiyon dersleri nasıl planlanır?', a:'Dersler adayın uygun olduğu gün ve saatlere göre planlanır. Sınav tarihi netleştiğinde ders programı adayla paylaşılır.'},
  {q:'Teorik sınavdan kalırsam ne olur?', a:'Tekrar sınav harcı yatırılır. Harç yatırıldıktan sonra yeni sınav tarihi belirlenir ve aday SMS ile bilgilendirilir.'},
  {q:'Direksiyon sınavından kalırsam tekrar ders alabilir miyim?', a:'Bir sonraki sınav haftasında bir direksiyon dersi daha planlanır. Ek ders talebi varsa sınavdan sonraki 3 gün içinde kursa bilgi verilmelidir.'}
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
