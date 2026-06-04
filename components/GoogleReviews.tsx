import { site } from './data';

type Review = {
  name: string;
  date: string;
  text: string;
};

const googleReviews: Review[] = [
  {
    name: 'Sinem TİMURTAŞ',
    date: '3 ay önce',
    text: 'Direksiyon derslerim Zeynep Hoca ile çok rahat geçti. Sabırlı ve motive edici anlatımıyla kendime güvenmemi sağladı. Kurs sürecinden genel olarak memnun kaldım, emeği geçen herkese teşekkür ederimm. İyi ki Ayaş Sürücü Kurusu, İyiki Zeynep Hocam🤍 …'
  },
  {
    name: 'Ülviye AKDOĞAN',
    date: '3 ay önce',
    text: 'Başta Murat bey Mehmet bey olmak üzere Ayaş sürücü kursu ekibine gösterdikleri ilgi alaka ve hoşgörü den dolayı teşekkür ederim. Bu süreçte üzerimde emeği olan kıymetli Leyla hocama çok teşekkür ederim. Sabırla, anlayışla ve samimi olmasıyla çok destekledi her detayı öğretti.'
  },
  {
    name: 'Nuray Erevik',
    date: '3 ay önce düzenlendi',
    text: 'Gerçekten çok ilgililer. Bütün hocaları çok cana yakın ve yardımcı oluyorlar. Leyla hocama çok teşekkür ederim. Araba kullanmayı sevdiren kadın. Tekte ehliyetimi aldım. Canım hocam. Gerçekten eğitim almak isteyen Leyla hocam ve ayaş sürücü kursuna gitmeli.'
  },
  {
    name: 'Didem Koca',
    date: '3 ay önce',
    text: 'Çok heyecanla ve stresle gittiğim derste Zeynep hocamin anlayışı ve sabrı sayesinde cok guzel bir şekilde eğitimimi tamamlayıp sınavı tekte geçtim. Zeynep hocama ve diğer ilgili öğretmenlere teşekkür edip herkese kesinlikle bu kursu öneriyorum😊👏 …'
  },
  {
    name: 'İbrahim Başkıran',
    date: '3 ay önce',
    text: 'Direksiyon eğitimim boyunca bana destek olan leyla hocama çok teşekkür ederim.Sabrı güler yüzlülüğü sayesinde başarıyla sınavdan geçtim gönül rahatlığıyla tercih edebiliceğiniz bir sürücü kursu.'
  },
  {
    name: 'Kezban Can',
    date: '3 ay önce',
    text: 'Bugün tek seferde ehliyetimi aldım. Zeynep hocama emeklerinden güler yüzünden dolayı teşekkür ederim.Ayaş sürücü kursuna\'da her koşulda yardımcı olduğu için teşekkür ederim.'
  },
  {
    name: 'Hafize Koca',
    date: '3 ay önce',
    text: 'Öncelikle ayaş sürücü kursuna çok ama çok teşekkür ederim emeklerine sağlık bir kurs değil aile gibiler dosya yakarak başka bir kurstan geldim kötü bir deneyim geçirdim Rümeysa 💜hocam sayesinde hepsini silip tekrar dan yeni bir eğitimle …'
  },
  {
    name: 'Kübra Baysal',
    date: '4 ay önce',
    text: 'Kursta ki bütün hocalara çok teşekkür ediyorum. Benim hocam zeynep hocaydı ama güleryüzlülük olsun a dan z ye bütün güzelliklerin olduğu bir kurs. Evindeymiş gibi rahat ve huzurlu hissettiğin her şekilde yardım eli uzatan kurs. Hocam …'
  },
  {
    name: 'Aleyna rana Yurduseven',
    date: '4 ay önce',
    text: 'Direksiyon eğitimim boyunca sabırla güler yüzüyle ilgilendiği için başta Zeynep hocama ve bütün kursa teşekkür ederim ilgi ve alakalarından dolayı güvenerek ve gönül rahatlığıyla Ayaş sürücü kursunu tercih edebilirsiniz 😊😍 …'
  },
  {
    name: 'Fatma Keskin',
    date: '5 ay önce',
    text: 'Ne kadar övgüler yazsam az gelir. Canım Zeynep hocam dört dörtlük bir eğitim verdi çok destekledi onun sayesinde tekde geçtim sınavı. Ayaş sürücü kursu olarak başta Mehmet beye Zeynep hocama ve ordaki diğer hocalarıma çok teşekkür ederim …'
  },
  {
    name: 'Zeynep Turgut',
    date: '5 ay önce',
    text: 'Ayaş Sürücü Kursu verdiği eğitim ile güler yüzlü ekibiyle 10 yıldızı bile hak ediyor başta Zeynep hocam olmak üzere tüm Ekim çok iyi ilgili iyiki Ayaş Sürücü Kursu na yazılmışım zeynep hocama verdiği eğitim için çok teşekkür ederim...'
  },
  {
    name: 'Rabia Duran',
    date: '4 ay önce',
    text: 'Ayaş sürücü kursuna ve hocalarına çok teşekkür ederim. Zeynep hocanın Sabrı ve güler yüzlülüğü sayesinde sınavı tek seferde geçtim. İyi ki sizi tercih etmişim. Tekrardan teşekkür ederim🥰🥰 …'
  },
  {
    name: 'Mutlu Güney',
    date: '4 ay önce',
    text: 'Derslerim boyunca sabrı ve anlayışlı tavrını hiç bozmayan kıymetli Leyla hocam ve ekip arkadaşlarına ayrıca her aradığımız da ulaşabildiğimiz Mehmet beye ilgilerinden ve desteklerinden ötürü çok teşekkür ederim.Sizin sayenizde ehliyeti tekte geçtim. İyi ki sizleri tanımışım.(vesile olan herkesten Allah razı olsun.)'
  },
  {
    name: 'Murat Kaya',
    date: '7 ay önce',
    text: 'Eşimin ehliyet alması için eğitim veren Zeynep Hoca Hanım a ve Kurs sahibi Mehmet Bey e ilgilerinden dolayı teşekkür ederim. Ayaş Sürücü Kursunu düşünen adaylara Gönül rahatlığı ile tavsiye ederim.'
  },
  {
    name: 'Gaye Güzel',
    date: '5 ay önce',
    text: 'Değerli Zeynep Hocam çok ilgili ve sabırlıydı. Direksiyon eğitiminde her şeyi gerçekten öğretmeye odaklanıyorlar. Derslerinde kendime güvenmemi sağladılar. Süreç boyunca iletişimleri çok düzenliydi, hiçbir aşamada yalnız hissetmedim. Ehliyet almak isteyen herkese gönül rahatlığıyla tavsiye ederim. ☺️'
  },
  {
    name: 'Muazzez Cengiz',
    date: '6 ay önce',
    text: 'Süreç boyunca desteğini, güler yüzünü esirgemeyen ve tüm özverisi ile bu işi yapan canım Zeynep Hocama hususen teşekkürlerimi sunuyorum.🤍 İki hafta gibi bir süre zarfında eğitimimi tamamlayıp sınavda başarılı oldum. …'
  },
  {
    name: 'Irmak Ölmez',
    date: '7 ay önce',
    text: 'Ehliyet sürecim boyunca her zaman destek olan tüm hocalarıma çok teşekkür ederim. Özellikle Zeynep hocam, sabrınız ve motive edici tavrınız sayesinde özgüvenle direksiyon başına geçtim. İyi ki bu kursu tercih etmişim.'
  },
  {
    name: 'yorgunsavasci',
    date: '3 ay önce',
    text: 'Başta Leyla hocam olmak üzere Ayaş sürücü kursunu herkese tavsiye ediyorum Leyla hocam adaylara karşı çok nazik sevecen ve çok iyi bir eğitmen tanıdığım için çok şanslıyım Melek Kargın'
  },
  {
    name: 'Fatmanur Altunsoy',
    date: '3 ay önce',
    text: 'Ayaş sürücü kursundan memnun kaldim sevgili Rümeysa hocam emeginiz icin tesekkür ederim gerek ders anlatmasi gerek stresimi almasiyla müthis dersler gecirdik birlikte sabri ve anlayisi icin tesekkürler'
  },
  {
    name: 'Sena Mutlu',
    date: '3 ay önce',
    text: 'Rumeysa Hocayla calistik hic araba kullanmayan birine cok iyi bir sekilde egitim verdi ve ilk sınavda geçtim. Sabrı ve öğrencisine iyi yaklaşımından dolayı Rumeysa Hocaya ve Ayaş Sürücü Kursuna teşekkür ederim.'
  },
  {
    name: 'Süheyla Karasu',
    date: '6 ay önce',
    text: 'Ayaş sürücü kursunda Zeynep Hocam ile birlikte çok güzel eğitim aldım ve anlatmalariyla sınavımı tek seferde geçerek tamamladım .... Kendisi bir eğitmen olarak güler yüzlü, sabırlı ve diğer hocalarımız da aynı şekilde ... iyi ki siz Zeynep Hocam çok teşekkür ederim 🌸 …'
  },
  {
    name: 'kübra Aktepe',
    date: '6 ay önce',
    text: 'Ayaş Sürücü kursuna teşekkür ederim. Çok güzel bir eğitim aldım. Güler yüzlü eğitmenleri sayesinde eğitimlerimiz güzel geçti. Sinavida başarıyla geçtim. Zeynep hocama da ayriyetten teşekkür ederim.💐 …'
  },
  {
    name: 'Gamze Avci',
    date: '3 ay önce',
    text: 'Ayaş sürücü kursundan ehliyet aldım direksiyon derslerimi Zeynep hocadan aldım sayesinde ilk seferde geçtim emekleri için teşekkür ederim kendisine'
  },
  {
    name: 'Medine Kara',
    date: '7 ay önce',
    text: 'Ayş sürücü kursundan herkes gibi bende memnun kaldım özellikle eğitmenim RÜMEYSA TOKGÖZ kendisine emeklerinden , engin bilgilerinden ve sabırla öğretmesinden dolayı çok teşekkür ederim. Ben hiç araba kullanmamış birisi olarak o kadar güzel …'
  },
  {
    name: 'Banu Tanyeri',
    date: '3 ay önce',
    text: 'Rümeysa hoca sayesinde gayet güzel,başarılı ve verimli bir şekilde araba kullanmayı öğrendim. Nezaketiniz ve ilginiz için teşekkür ederim çok memnun kaldım😊 …'
  },
  {
    name: 'Bora Yeler',
    date: '4 ay önce',
    text: 'kurs hayatım boyunca bana herseyi öğreten zeynep hocam ve ekip arkadaslarına ve her aradığımda beni anlayışla tek tek herseyı anlatan mehmet beye ilgi alakalarından dolayı teşekkür ediyorum iyiki ayaş sürücü kursundan almışım'
  },
  {
    name: 'Hatice Nur Can',
    date: '3 ay önce',
    text: 'Rümeysa hocamdan aldığım yoğun ilgi ve destek sayesinde başarılı olduğumu düşünüyorum. Her şey için teşekkürler. Bütün adaylara başarılar dilerim.'
  },
  {
    name: 'Elifsu Özder',
    date: '7 ay önce',
    text: 'Ayas Sürücü Kursu’ndan gerçekten çok memnun kaldım! Özellikle Zeynep hocama sabrı, güler yüzü ve motive edici yaklaşımı için çok teşekkür ederim. Direksiyon derslerinde hem özgüven kazandım hem de araba kullanmayı sevdim. Kursun genel …'
  },
  {
    name: 'Ebubekir Gulum',
    date: '8 ay önce',
    text: 'Sadece sürüş eğitimi değil dostluk, yardımseverlik ve hoşgörünün hakim olduğu Ankara’nın en iyi kurslarından birisi. Eşimin ehliyet almasında sabır ve büyük ilgiyle inanılmaz yardım gördük. …'
  },
  {
    name: 'Ahmet Efe GÜLDOĞAN',
    date: '3 ay önce',
    text: 'Çok iyi bir sürücü kursu. Öğretmenler çok iyi. Ehliyeti tek seferde aldım. Emeği geçen herkesten teşekkür ederim.'
  },
  {
    name: 'Gülizarr İltr',
    date: '6 ay önce',
    text: 'Hocaların ve kurs sahibinin güler yüzlülüğü ilgisi harikaydı hepsine çok teşekkür ederim. Özellikle zeynep hocaya onun sayesinde başarıyla ehliyetimi aldım. Kesinlikle tavsiye ediyorum 😍 …'
  }
];

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);

  if (parts.length === 0) return 'AK';
  if (parts.length === 1) return parts[0].slice(0, 2).toLocaleUpperCase('tr-TR');

  return `${parts[0][0] ?? ''}${parts[parts.length - 1][0] ?? ''}`.toLocaleUpperCase('tr-TR');
}

export default function GoogleReviews() {
  return (
    <section className="bg-[#f8fafc] py-10" id="yorumlar">
      <div className="mx-auto max-w-[1500px] px-5">
        <div className="mb-7 text-center">
          <p className="eyebrow-dark">Öğrenci Değerlendirmeleri</p>
          <h2 className="text-3xl font-black text-slate-950 md:text-4xl">Google Yorumlarımız</h2>
          <div className="gold-line mx-auto mt-3" />
          <p className="mx-auto mt-4 max-w-3xl leading-7 text-slate-600">
            Kursumuz hakkında yapılan değerlendirmeleri aşağıdan inceleyebilir, dilerseniz kendi deneyiminizi de paylaşabilirsiniz.
          </p>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-4 shadow-[0_18px_50px_rgba(15,23,42,.10)] md:p-7">
          <div className="mb-6 flex flex-col gap-4 rounded-3xl bg-gradient-to-r from-[#061724] to-[#082947] p-5 text-white md:flex-row md:items-center md:justify-between md:p-6">
            <div>
              <h3 className="text-2xl font-black">Google işletme yorumları</h3>
              <p className="mt-2 text-sm leading-6 text-white/80">
                Bu bölüm öğrencilerimizin kursumuz hakkında yapmış oldukları değerlendirmeleri gösterir. Yoruma tıkladığınızda Google Maps sayfamız açılır.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={site.maps} target="_blank" rel="noreferrer" className="rounded-xl border border-white/25 px-5 py-3 text-sm font-black text-white transition hover:bg-white hover:text-navy">
                Google’da Gör
              </a>
              <a href={site.reviewWrite} target="_blank" rel="noreferrer" className="rounded-xl bg-gold px-5 py-3 text-sm font-black text-navy transition hover:bg-gold2">
                Yorum Yap
              </a>
            </div>
          </div>

          <div className="mb-5 rounded-2xl bg-slate-50 p-5">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-lg font-black text-slate-950">
                  <span className="tracking-tight"><span className="text-[#4285f4]">G</span><span className="text-[#ea4335]">o</span><span className="text-[#fbbc05]">o</span><span className="text-[#4285f4]">g</span><span className="text-[#34a853]">l</span><span className="text-[#ea4335]">e</span> Yorumlar</span>
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <span className="text-xl font-black text-slate-950">5.0</span>
                  <span className="text-lg tracking-[2px] text-[#fbbc05]" aria-label="5 yıldız">★★★★★</span>
                  <span className="text-sm font-semibold text-slate-500">(297)</span>
                </div>
              </div>
              <a href={site.reviewWrite} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full bg-[#1a73e8] px-6 py-3 text-sm font-black text-white transition hover:bg-[#1558b0]">
                Bizi Google üzerinde değerlendirin
              </a>
            </div>
          </div>

          <div className="-mx-1 overflow-x-auto pb-3 [scrollbar-width:thin]">
            <div className="flex snap-x gap-4 px-1">
              {googleReviews.map((review) => (
                <a
                  key={`${review.name}-${review.date}`}
                  href={site.maps}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${review.name} yorumunu Google Maps üzerinde aç`}
                  className="group flex min-h-[300px] w-[300px] shrink-0 snap-start flex-col rounded-2xl border border-slate-100 bg-slate-50 p-5 text-left transition hover:-translate-y-1 hover:border-gold/70 hover:bg-white hover:shadow-[0_18px_45px_rgba(15,23,42,.12)] md:w-[340px]"
                >
                  <div className="mb-4 flex items-start gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#061724] to-gold text-sm font-black text-white shadow-sm">
                      {getInitials(review.name)}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h4 className="truncate text-base font-black text-slate-950">{review.name}</h4>
                        <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#1a73e8] text-[10px] font-black text-white">✓</span>
                      </div>
                      <p className="mt-1 text-xs font-semibold text-slate-500">{review.date}</p>
                    </div>
                  </div>

                  <div className="mb-3 text-base tracking-[2px] text-[#fbbc05]" aria-label="5 yıldız">★★★★★</div>
                  <p className="line-clamp-7 flex-1 text-sm leading-6 text-slate-700">{review.text}</p>
                  <span className="mt-5 text-sm font-black text-[#1a73e8] transition group-hover:text-navy">Google Maps’te görüntüle</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
