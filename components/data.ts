export const site = {
  name: 'Ayaş Sürücü Kursu',
  phonePrimary: '0537 504 69 84',
  phoneSecondary: '0530 540 29 14',
  phonePrimaryHref: 'tel:+905375046984',
  phoneSecondaryHref: 'tel:+905305402914',
  whatsapp: 'https://wa.me/905375046984',
  studentPanel: 'https://app.ayassurucukursu.com',
  maps: 'https://maps.app.goo.gl/WaVskZcoKynaDgS1A',
  reviewWrite: 'https://g.page/r/CX1vdkMuiG-_EAE/review',
  mapsEmbed: 'https://www.google.com/maps?q=Aya%C5%9F%20S%C3%BCr%C3%BCc%C3%BC%20Kursu%20Hac%C4%B1veli%20Ankara%20Caddesi%20No%207%20Aya%C5%9F&output=embed',
  address: 'Hacıveli Mahallesi, Ankara Caddesi No: 7/D, Ayaş / Ankara',
  googleReviewsWidget: process.env.NEXT_PUBLIC_GOOGLE_REVIEWS_WIDGET_URL || ''
};

export const nav = [
  ['Anasayfa','/'], ['Hakkımızda','/hakkimizda'], ['Ehliyet Kursları','/ehliyet-kurslari'],
  ['Direksiyon Dersleri','/direksiyon-dersleri'], ['Bilgilendirme','/bilgilendirme'], ['Yorumlar','/yorumlar'], ['SSS','/sss'], ['İletişim','/iletisim']
];

export const homeCourses = [
  { title:'Otomobil Ehliyeti', label:'B Sınıfı Manuel / Otomatik', href:'/otomobil-ehliyeti', image:'/images/clio-training.png', text:'B sınıfı otomobil ehliyeti eğitimlerinde adayın tercihine göre manuel veya otomatik araçla süreç planlanır. Manuel eğitim ve sınav manuel araçla, otomatik eğitim ve sınav otomatik araçla yapılır. Dersler; araç hâkimiyeti, park, yokuş kalkışı, trafik akışı ve sınav güzergâhı odaklı uygulanır.', bullets:['18 yaşını dolduran adaylar başvurabilir.','Manuel ve otomatik seçenekleri ayrı eğitim sürecidir.','Birebir direksiyon eğitimi ile sınava hazırlık yapılır.']},
  { title:'A1 Motosiklet Ehliyeti', label:'A1 Sınıfı Ehliyet', href:'/motosiklet-ehliyeti#a1', image:'/images/motor-a1.png', text:'A1 motosiklet ehliyeti, motosiklet kullanımına güvenli bir başlangıç yapmak isteyen adaylar için temel sürüş becerilerini kapsar. Denge, kalkış, duruş, dönüş, frenleme ve sınav parkuru adayın seviyesine göre çalışılır.', bullets:['16 yaşını dolduran kişiler başvurabilir.','125 cc’ye kadar motosiklet kullanılabilir.','Temel kontrol ve güvenli sürüş alışkanlığı kazandırılır.']},
  { title:'A2 Motosiklet Ehliyeti', label:'A2 Sınıfı Ehliyet', href:'/motosiklet-ehliyeti#a2', image:'/images/motor-a2.png', text:'A2 motosiklet ehliyeti, daha güçlü motosikletleri kullanmak isteyen adaylar için kapsamlı bir eğitim süreci sunar. Eğitimlerde denge, gaz-fren kontrolü, dönüş teknikleri, sınav parkuru ve trafikte güvenli karar verme becerileri geliştirilir.', bullets:['18 yaşını dolduran kişiler başvurabilir.','600 cc’ye kadar motosiklet kullanılabilir.','Güçlü motosikletlerde kontrollü sürüş becerisi geliştirilir.']}
];

export const courses = [
  { title:'Manuel Otomobil Ehliyeti', label:'B Sınıfı Manuel', href:'/otomobil-ehliyeti#manuel', image:'/images/clio-training.png', text:'Manuel otomobil ehliyeti; hem manuel hem otomatik vites araç kullanabilmek isteyen adaylar için en kapsamlı B sınıfı eğitim tercihidir. Eğitim ve sınav manuel araçla yapılır. Aday; debriyaj kullanımı, kavrama noktası, vites geçişleri, yokuş kalkışı, park uygulamaları ve trafik içinde güvenli sürüş konularında aşamalı olarak hazırlanır.', bullets:['18 yaşını dolduran adaylar başvurabilir.','Eğitim ve sınav manuel araçla yapılır.','Manuel belge, otomatik vites araç kullanımını da kapsar.','Sınav parkuru, trafik akışı, park ve yokuş kalkışı uygulamalı çalışılır.']},
  { title:'Otomatik Otomobil Ehliyeti', label:'B Sınıfı Otomatik', href:'/otomobil-ehliyeti#otomatik', image:'/images/clio-training.png', text:'Otomatik otomobil ehliyeti; otomatik vites araç kullanmak isteyen adaylar için konforlu ve anlaşılır bir eğitim süreci sunar. Debriyaj ve manuel vites geçişleri olmadığı için aday; direksiyon hâkimiyeti, ayna kontrolü, trafik akışı, park manevraları ve sınav kurallarına daha rahat odaklanır. Belge otomatik vites araç kullanımıyla sınırlıdır.', bullets:['18 yaşını dolduran adaylar başvurabilir.','Eğitim ve sınav otomatik araçla yapılır.','Otomatik belgeyle manuel vites araç kullanılamaz.','Park, geri manevra, şerit takibi ve sınav hazırlığı çalışılır.']},
  { title:'A1 Motosiklet Ehliyeti', label:'A1 Sınıfı Ehliyet', href:'/motosiklet-ehliyeti#a1', image:'/images/motor-a1.png', text:'A1 motosiklet ehliyeti, motosiklet kullanımına güvenli ve doğru temellerle başlamak isteyen adaylar için hazırlanır. Eğitimlerde yalnızca sınav parkuru değil; denge, kalkış, kontrollü duruş, düşük hız hâkimiyeti, dönüş, frenleme ve güvenli motosiklet kullanma alışkanlıkları da çalışılır. Amaç adayın motosikleti kontrollü, bilinçli ve güvenli şekilde kullanabilmesidir.', bullets:['16 yaşını dolduran kişiler A1 sınıfı ehliyet alabilir.','125 cc’ye kadar motosiklet kullanılabilir.','Denge, kalkış, duruş, dönüş ve frenleme uygulamalı öğretilir.','Sınav parkuru adayın seviyesine göre tekrar edilerek pekiştirilir.']},
  { title:'A2 Motosiklet Ehliyeti', label:'A2 Sınıfı Ehliyet', href:'/motosiklet-ehliyeti#a2', image:'/images/motor-a2.png', text:'A2 motosiklet ehliyeti, daha güçlü motosikletleri kullanmak isteyen adaylar için kapsamlı ve disiplinli bir eğitim sürecidir. Eğitimlerde motosiklet hâkimiyeti, gaz-fren dengesi, dönüş teknikleri, kontrollü duruş, sınav parkuru, güvenli sürüş davranışları ve trafikte doğru karar verme becerileri üzerinde durulur.', bullets:['18 yaşını dolduran kişiler A2 sınıfı ehliyet alabilir.','600 cc’ye kadar motosiklet kullanılabilir.','Daha güçlü motosikletlerde denge ve kontrol becerisi geliştirilir.','Sınav parkuru, frenleme, dönüş, kalkış ve duruş çalışmaları detaylı uygulanır.']}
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
export const fallbackVideos = [
  { id:'EOi2l7b8LT0', title:'Güzergâh Çalışması - Sanayi Kavşağı', embed:'https://www.youtube.com/embed/EOi2l7b8LT0?rel=0&modestbranding=1' },
  { id:'rsN9hd0bhUQ', title:'Güzergâh Çalışması - Zafer Kavşağı', embed:'https://www.youtube.com/embed/rsN9hd0bhUQ?rel=0&modestbranding=1' },
  { id:'DAyVR_jaNUA', title:'Geri Park Uygulaması', embed:'https://www.youtube.com/embed/DAyVR_jaNUA?rel=0&modestbranding=1' },
  { id:'8QCz94CwarE', title:'Vites Çalışması', embed:'https://www.youtube.com/embed/8QCz94CwarE?rel=0&modestbranding=1' },
  { id:'gd-emfi-vr8', title:'Citroën L Park Uygulaması', embed:'https://www.youtube.com/embed/gd-emfi-vr8?rel=0&modestbranding=1' },
  { id:'TMWFPzkOpQQ', title:'Clio L Park Uygulaması', embed:'https://www.youtube.com/embed/TMWFPzkOpQQ?rel=0&modestbranding=1' },
  { id:'e_lDA2veMOo', title:'Ani Fren Alanı', embed:'https://www.youtube.com/embed/e_lDA2veMOo?rel=0&modestbranding=1' },
  { id:'hWwH56NoG2g', title:'Manuel Dik Rampa Kalkış', embed:'https://www.youtube.com/embed/hWwH56NoG2g?rel=0&modestbranding=1' },
  { id:'O4wQW0_APPg', title:'Otomatik Dik Rampa Kalkış', embed:'https://www.youtube.com/embed/O4wQW0_APPg?rel=0&modestbranding=1' },
  { id:'CGitf1zI9Pw', title:'25 Metre Geri Gelme', embed:'https://www.youtube.com/embed/CGitf1zI9Pw?rel=0&modestbranding=1' },
  { id:'6XTRld0EGlM', title:'U Dönüşü', embed:'https://www.youtube.com/embed/6XTRld0EGlM?rel=0&modestbranding=1' },
  { id:'5K-sVzlXlV0', title:'Paralel Park Hatalı Giriş Düzeltme', embed:'https://www.youtube.com/embed/5K-sVzlXlV0?rel=0&modestbranding=1' },
  { id:'nBCklEd_Z6g', title:'L Park Hatalı Giriş Düzeltme', embed:'https://www.youtube.com/embed/nBCklEd_Z6g?rel=0&modestbranding=1' },
  { id:'PlH7mnu14tU', title:'Clio Araç İçi Tanıtımı', embed:'https://www.youtube.com/embed/PlH7mnu14tU?rel=0&modestbranding=1' },
  { id:'8HU_nnOFTbc', title:'Clio Bagaj Tanıtımı', embed:'https://www.youtube.com/embed/8HU_nnOFTbc?rel=0&modestbranding=1' },
  { id:'Lo-vs2U4FXE', title:'Clio Kaput Tanıtımı', embed:'https://www.youtube.com/embed/Lo-vs2U4FXE?rel=0&modestbranding=1' },
  { id:'LghhIMxJMsU', title:'Citroën Araç İçi Tanıtımı', embed:'https://www.youtube.com/embed/LghhIMxJMsU?rel=0&modestbranding=1' },
  { id:'Q7PT6N70TWo', title:'Citroën Bagaj Tanıtımı', embed:'https://www.youtube.com/embed/Q7PT6N70TWo?rel=0&modestbranding=1' },
  { id:'lamdXu7ZVlY', title:'Citroën Kaput Tanıtımı', embed:'https://www.youtube.com/embed/lamdXu7ZVlY?rel=0&modestbranding=1' }
];

export const faq = [
  {q:'Kayıt için son gün ne zamandır?', a:'Her ayın 10’u kayıt için son gündür. Ayın 10’undan sonra yapılan kayıtlar bir sonraki ayın sınav sürecine dahil edilir. Bu nedenle sınav dönemine yetişmek isteyen adayların belgelerini zamanında teslim etmesi gerekir.'},
  {q:'Kayıt için belgeleri nasıl teslim etmeliyim?', a:'Kayıt işleminizin tamamlanması için gerekli belgeleri eksiksiz şekilde bizzat kursumuza teslim etmeniz gerekir. Belgeler tamamlanmadan resmi kayıt süreci başlatılamaz.'},
  {q:'Kayıt sırasında süreç hakkında bilgi veriliyor mu?', a:'Evet. Kayıt aşamasında teorik sınav, direksiyon dersleri, sınav harçları, sınav tarihleri ve sonraki adımlar hakkında adaylara ön bilgilendirme yapılır.'},
  {q:'Teorik sınava çalışmak için kaynak veriliyor mu?', a:'Teorik sınava hazırlanabilmeniz için kullanacağınız çalışma platformu SMS olarak gönderilir. Bu platform üzerinden sınav konularına ve deneme içeriklerine ulaşabilirsiniz.'},
  {q:'Teorik sınav harcı ne zaman yatırılır?', a:'Teorik sınava girebilmeniz için yatırılması gereken sınav harcıyla ilgili ödeme bilgisi zamanı geldiğinde SMS olarak gönderilir. Ödeme bilgisi gelmeden işlem yapmanız gerekmez.'},
   {q:'Teorik sınav tarihim ne zaman belli olur?', a:'Teorik sınav tarihiniz harcınızı yatırdıktan yaklaşık 1-2 hafta içinde belli olur. Sınav tarihiniz belirlendiğinde aynı gün SMS ile sınav tarihi ve saati, WhatsApp üzerinden ise sınav giriş belgesi gönderilir.'},
  {q:'Sınav tarihim ve sınav giriş belgem nasıl gönderilir?', a:'Sınav harcı yatırıldıktan sonra sınav tarihiniz belli olduğunda sınav tarihi ve saati SMS ile bildirilir. Sınav giriş belgeniz ise WhatsApp üzerinden gönderilir.'},
  {q:'Teorik sınavdan başarısız olursam ne yapmam gerekir?', a:'Teorik sınavda başarısız olmanız durumunda yeniden sınav harcı yatırmanız gerekir. Harcınızı yatırdıktan sonra yeni sınav tarihiniz belirlenir ve tarafınıza tekrar bilgilendirme yapılır.'},
  {q:'Teorik sınavı geçtikten sonra süreç nasıl ilerler?', a:'Teorik sınavda başarılı olduğunuzda direksiyon sınavına girebilmeniz için gerekli sınav harcı ödeme bilgisi SMS olarak gönderilir. Yaklaşık bir hafta içinde direksiyon dersleri ve sınav süreci için kursumuz tarafından aranırsınız.'},
  {q:'Direksiyon dersleri neye göre planlanır?', a:'Direksiyon dersleri adayın müsait olduğu günler ve kursumuzun uygun ders saatleri dikkate alınarak planlanır. Ön bilgi olarak verdiğiniz uygunluk tarihleri mümkün olduğunca dikkate alınır.'},
  {q:'Direksiyon derslerinde hangi konular çalışılır?', a:'Araç hâkimiyeti, kalkış-duruş, vites kullanımı, ayna kontrolü, şerit takibi, kavşak geçişleri, park uygulamaları, geri manevra, yokuş kalkışı ve sınav güzergâhı çalışmaları adayın seviyesine göre uygulanır.'},
  {q:'Direksiyon sınavı ne zaman yapılır?', a:'Direksiyon sınavı, teorik sınavda başarılı olduktan sonra MEB tarafından belirlenen tarihte yapılır. Sınav tarihi netleştiğinde adaylara bilgi verilir ve ders planı bu tarihe göre tamamlanır.'},
  {q:'Direksiyon sınavında başarısız olursam ne olur?', a:'Direksiyon sınavında başarısız olursanız yeniden sınava girebilmeniz için gerekli sınav harcı bilgisi SMS olarak gönderilir. Bir sonraki sınav tarihiniz belirlendiğinde tekrar bilgilendirilirsiniz.'},
  {q:'Başarısız olursam tekrar ders alır mıyım?', a:'Bir sonraki direksiyon sınavınızın olduğu hafta bir kez daha direksiyon dersi alırsınız. Ücretli ek ders talebiniz varsa sınavdan sonraki 3 gün içinde kursumuza bildirmeniz gerekir.'},
  {q:'Direksiyon sınavını geçince ehliyetimi nasıl alırım?', a:'Direksiyon sınavında başarılı olduğunuzda aynı hafta içinde sertifika mesajı SMS olarak gönderilir. Mesajda belirtilen işlemleri tamamladıktan sonra istediğiniz nüfus müdürlüğünden ehliyet başvurusu yapabilirsiniz.'},
  {q:'Manuel otomobil ehliyeti alan aday otomatik araç kullanabilir mi?', a:'Evet. Manuel otomobil ehliyeti alan adaylar otomatik vites araçları da kullanabilir. Bu nedenle manuel ehliyet daha geniş kullanım hakkı sağlar.'},
  {q:'Manuel otomobil eğitiminde sınava hangi araçla girilir?', a:'Manuel otomobil ehliyeti tercih eden adaylarda eğitim ve sınav manuel araçla yapılır. Manuel sınıfa kayıt yaptıran adaylar tercihe göre otomatik araçla eğitim veya sınav alamaz.'},
  {q:'Otomatik otomobil ehliyeti manuel araç kullanmayı sağlar mı?', a:'Hayır. Otomatik otomobil ehliyeti yalnızca otomatik vites araç kullanımı için geçerlidir. Manuel araç kullanmak isteyen adayların manuel eğitim ve sınav sürecini tamamlaması gerekir.'},
  {q:'A1 motosiklet ehliyeti kimler için uygundur?', a:'A1 sınıfı motosiklet ehliyeti, 16 yaşını dolduran ve 125 cc’ye kadar motosiklet kullanmak isteyen adaylar için uygundur. Eğitimlerde güvenli başlangıç, denge, frenleme ve sınav parkuru uygulamaları yapılır.'},
  {q:'A2 motosiklet ehliyeti kimler için uygundur?', a:'A2 sınıfı motosiklet ehliyeti, 18 yaşını dolduran ve daha güçlü motosiklet kullanmak isteyen adaylar için uygundur. 600 cc’ye kadar motosiklet kullanımını kapsar.'},
  {q:'Kursla nasıl iletişime geçebilirim?', a:'Kayıt, ders planlama veya süreç hakkında bilgi almak için bizi telefonla arayabilir ya da WhatsApp üzerinden doğrudan mesaj gönderebilirsiniz.'}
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
