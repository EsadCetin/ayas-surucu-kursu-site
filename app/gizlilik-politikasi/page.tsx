import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { site } from "@/components/data";

export const metadata: Metadata = {
  title: "Gizlilik Politikası",
  description:
    "Ayaş Sürücü Kursu internet sitesinde kişisel verilerin işlenmesi, çerezler, üçüncü taraf hizmetleri ve KVKK kapsamındaki haklarınız hakkında bilgi.",
  alternates: { canonical: "/gizlilik-politikasi" },
};

const sections = [
  {
    id: "kapsam",
    title: "1. Amaç ve kapsam",
    paragraphs: [
      "Bu gizlilik politikası, Ayaş Sürücü Kursu tarafından işletilen www.ayassurucukursu.com internet sitesini ziyaret eden kişilere ve site üzerinden sunulan iletişim kanallarını kullanan kişilere yöneliktir. Kişisel verilerin korunmasına ilişkin yaklaşımımızı ve 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamındaki haklarınızı açıklar.",
      "Kursiyer kayıtları, eğitim ve sınav işlemleri ile öğrenci paneli ve mobil uygulamadaki veri işleme faaliyetleri, ilgili hizmetin niteliğine uygun ayrı bilgilendirmeler kapsamında değerlendirilir. Bu sayfa bu süreçlere özgü aydınlatma metinlerinin yerine geçmez.",
    ],
  },
  {
    id: "veriler",
    title: "2. İşlenen kişisel veriler ve toplama yöntemleri",
    paragraphs: [
      "İnternet sitesine erişim sırasında barındırma ve ağ altyapısı üzerinden IP adresi, erişim tarihi ve saati, tarayıcı ve cihaz bilgileri, istenen sayfa adresi ve teknik hata kayıtları işlenebilir. Telefon veya WhatsApp üzerinden iletişime geçmeniz durumunda adınız, telefon numaranız, ilettiğiniz mesaj ve paylaşmayı tercih ettiğiniz diğer bilgiler alınabilir.",
      "Google işletme profilimizde herkese açık olarak yayımlanmış değerlendirmelerden seçilen yorumlar, yorum sahibinin Google profilinde görünen adı, yorum metni ve değerlendirme bilgisiyle birlikte sitemizde gösterilebilir. Profil görseli yerine ad ve soyad baş harfleri kullanılmaktadır.",
      "Veriler; siteye erişim sırasında otomatik yöntemlerle, iletişim kanallarında doğrudan sizden ve yayımlanan değerlendirmeler bakımından Google işletme profilindeki herkese açık içeriklerden elde edilir.",
    ],
  },
  {
    id: "amaclar",
    title: "3. İşleme amaçları ve hukuki sebepler",
    paragraphs: [
      "Site erişimine ilişkin teknik veriler, sitenin çalışmasını sağlamak, güvenlik olaylarını önlemek ve teknik sorunları gidermek amacıyla, KVKK madde 5/2(f) kapsamındaki meşru menfaat şartı çerçevesinde; kanunen zorunlu kayıtlar ise uygulanabildiği ölçüde madde 5/2(ç) uyarınca işlenir.",
      "İletişim bilgileri ve mesajlar; soruların yanıtlanması, kurs ve kayıt taleplerinin değerlendirilmesi ve iletişim sürecinin yürütülmesi için kullanılır. İşlemin niteliğine göre sözleşmenin kurulması veya ifası için gereklilik (madde 5/2(c)), hukuki yükümlülük (madde 5/2(ç)) veya temel hak ve özgürlüklere zarar vermeyen meşru menfaat (madde 5/2(f)) şartı esas alınır.",
      "Kamuya açık Google değerlendirmeleri, ziyaretçilerin kurs hakkında bilgi edinmesi amacıyla gösterilir. Yorumların yeniden yayımlanmasında ilgili kişinin alenileştirme amacı ve KVKK madde 5 kapsamındaki uygulanabilir işleme şartı gözetilmelidir. Açık rıza gerektiren işlemlerde rıza ayrıca alınır; siteyi ziyaret etmek tek başına açık rıza anlamına gelmez.",
    ],
  },
  {
    id: "cerezler",
    title: "4. Çerezler ve benzer teknolojiler",
    paragraphs: [
      "Çerezler, tarayıcınıza kaydedilebilen küçük veri dosyalarıdır. İnternet sitesinin teknik işleyişi ve üçüncü taraf içeriklerin sunulması sırasında çerezler ve benzer teknolojiler kullanılabilir. Google Maps ve YouTube gibi gömülü içerikler yüklenirken ilgili sağlayıcılar kendi çerezlerini veya benzer teknolojilerini kullanabilir.",
      "Aydınlık veya karanlık modu seçtiğinizde bu tercih, sonraki ziyaretlerinizde aynı görünümü sunabilmek için tarayıcınızın yerel depolama alanına kaydedilir. Tercihinizi menüden değiştirebilir veya tarayıcınızdaki site verilerini temizleyerek sıfırlayabilirsiniz.",
      "Tarayıcınızın ayarlarından çerezleri yönetebilir, silebilir veya engelleyebilirsiniz. Bazı çerezleri engellemeniz harita ve video gibi özelliklerin çalışmasını etkileyebilir. Zorunlu olmayan çerezler bakımından gerekli olduğu durumlarda açık rıza alınması gerekir; tarayıcı ayarları tek başına bu yükümlülüğün yerine geçmez.",
    ],
  },
  {
    id: "aktarim",
    title: "5. Üçüncü taraf hizmetleri ve veri aktarımı",
    paragraphs: [
      "İnternet sitesinin yayınlanması için kullanılan Vercel barındırma altyapısı, siteye erişimle ilgili teknik verileri hizmetin sunulması ve güvenliği kapsamında işleyebilir. Google Maps ve YouTube içerikleri açıldığında veya yüklendiğinde IP adresi, tarayıcı bilgisi ve içerikle etkileşime ilişkin veriler ilgili sağlayıcıya iletilebilir.",
      "WhatsApp, Google Maps yorum sayfası, e-sınav platformu, öğrenci paneli ve uygulama mağazası bağlantıları sizi ilgili hizmete yönlendirir. Bu hizmetlerin kendi veri işleme koşulları bulunabilir. WhatsApp üzerinden kursumuzla paylaştığınız iletişim bilgileri ve mesajlar ayrıca iletişim talebiniz kapsamında değerlendirilir.",
      "Kanuni yükümlülüklerin yerine getirilmesi veya yetkili mercilerin hukuka uygun taleplerinin karşılanması gerektiğinde, ilgili veriler yetkili kamu kurum ve kuruluşlarına aktarılabilir. Bir hizmet kapsamında yurt dışına veri aktarımı söz konusu olduğunda KVKK madde 9 kapsamındaki aktarım şartlarının sağlanması gerekir.",
    ],
  },
  {
    id: "saklama",
    title: "6. Verilerin saklanması ve güvenliği",
    paragraphs: [
      "Kişisel verilerin işlenme amacıyla sınırlı ve gerekli süre boyunca, varsa ilgili mevzuatın öngördüğü saklama sürelerine uygun şekilde muhafaza edilmesi esastır. İşleme şartları ortadan kalktığında veriler ilgili mevzuata uygun şekilde silinir, yok edilir veya anonim hâle getirilir.",
      "Kişisel verilere hukuka aykırı erişimin ve işlemenin önlenmesi, verilerin korunması için uygun teknik ve idari tedbirlerin alınması esastır. İnternet üzerinden iletişimde gereksiz kimlik, sağlık veya ödeme bilgisi paylaşmamanızı öneririz.",
    ],
  },
  {
    id: "haklar",
    title: "7. KVKK kapsamındaki haklarınız",
    paragraphs: [
      "KVKK’nın 11. maddesi uyarınca veri sorumlusuna başvurarak aşağıdaki haklarınızı kullanabilirsiniz:",
    ],
    items: [
      "Kişisel verilerinizin işlenip işlenmediğini öğrenmek ve işlenmişse bilgi istemek.",
      "İşleme amacını ve verilerin bu amaç doğrultusunda kullanılıp kullanılmadığını öğrenmek.",
      "Verilerin aktarıldığı yurt içindeki veya yurt dışındaki üçüncü kişileri öğrenmek.",
      "Eksik veya hatalı verilerin düzeltilmesini talep etmek.",
      "Kanuni şartlar oluştuğunda verilerin silinmesini veya yok edilmesini istemek.",
      "Düzeltme, silme veya yok etme işlemlerinin verilerin aktarıldığı üçüncü kişilere bildirilmesini istemek.",
      "Yalnızca otomatik analiz sonucunda aleyhinize ortaya çıkan sonuçlara itiraz etmek.",
      "Hukuka aykırı veri işleme nedeniyle uğradığınız zararın giderilmesini talep etmek.",
    ],
  },
  {
    id: "basvuru",
    title: "8. Başvuru ve iletişim",
    paragraphs: [
      "KVKK kapsamındaki taleplerinizi, aşağıdaki adrese yazılı ve imzalı olarak veya mevzuatta öngörülen diğer geçerli başvuru yöntemleriyle iletebilirsiniz. Başvurunuzda ad ve soyadınız, mevzuatın gerektirdiği kimlik bilgileri, tebligata esas adresiniz ve talebiniz yer almalıdır. Başvurular, niteliğine göre en kısa sürede ve en geç 30 gün içinde sonuçlandırılır; mevzuatın izin verdiği ücret istisnaları saklıdır.",
      "Sitemizde gösterilen bir Google yorumunun kaldırılmasını veya düzeltilmesini istemeniz hâlinde de bizimle iletişime geçebilirsiniz. Aşağıdaki telefon numaraları başvuru yöntemleri hakkında bilgi almak için kullanılabilir.",
    ],
  },
  {
    id: "guncelleme",
    title: "9. Politikanın güncellenmesi",
    paragraphs: [
      "İnternet sitesinde kullanılan hizmetler veya ilgili mevzuat değiştiğinde bu politika güncellenebilir. Güncel metin bu sayfada yayımlanır.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main>
      <PageHero eyebrow="Kurumsal" title="Gizlilik politikası" />
      <div className="wrap legal">
        <nav aria-label="Gizlilik politikası içindekiler">
          <b>İçindekiler</b>
          {sections.map((section) => (
            <a key={section.id} href={"#" + section.id}>
              {section.title}
            </a>
          ))}
        </nav>
        <article>
          <div className="operator">
            <span className="tag">İnternet sitesi işletmecisi</span>
            <h2>{site.name}</h2>
            <p>{site.address}</p>
          </div>
          {sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-28 border-b border-slate-200 py-6 first:pt-0 last:border-0"
            >
              <h2 className="mb-4 text-xl font-black tracking-tight text-navy md:text-2xl">
                {section.title}
              </h2>
              {section.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="mb-3 leading-8 text-slate-700 last:mb-0"
                >
                  {paragraph}
                </p>
              ))}
              {section.items && (
                <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-slate-700 marker:text-gold">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {section.id === "aktarim" && (
                <p className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold text-navy">
                  <a
                    className="underline"
                    href="https://vercel.com/legal/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Vercel
                  </a>
                  <a
                    className="underline"
                    href="https://policies.google.com/privacy?hl=tr"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Google / YouTube
                  </a>
                  <a
                    className="underline"
                    href="https://www.whatsapp.com/legal/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>
                </p>
              )}
              {section.id === "basvuru" && (
                <div className="mt-5 rounded-2xl bg-slate-50 p-5 text-slate-700">
                  <p className="font-black text-navy">{site.name}</p>
                  <p className="mt-2 leading-7">{site.address}</p>
                  <a
                    className="mt-2 block font-semibold text-navy underline"
                    href={site.phonePrimaryHref}
                  >
                    {site.phonePrimary}
                  </a>
                  <a
                    className="mt-1 block font-semibold text-navy underline"
                    href={site.phoneSecondaryHref}
                  >
                    {site.phoneSecondary}
                  </a>
                  <Link className="plain mt-4" href="/iletisim">
                    İletişim Sayfası
                  </Link>
                </div>
              )}
            </section>
          ))}
        </article>
      </div>
    </main>
  );
}
