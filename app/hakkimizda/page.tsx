import PageHero from "@/components/PageHero";
import Link from "next/link";
import Visit from "@/components/Visit";

export const metadata = {
  title: "Hakkımızda",
  description:
    "1999’dan beri Ankara’nın Ayaş ilçesinde otomobil ve motosiklet eğitimi veriyoruz. Birebir sürüş derslerimizi ve sınava hazırlık sürecimizi tanıyın.",
};

export default function Page() {
  return (
    <main>
      <PageHero title="1999’dan beri Ayaş’ta" eyebrow="Hakkımızda" />
      <div className="wrap story">
        <img src="/images/ayas-city.webp" alt="Ankara’nın Ayaş ilçesinden bir görünüm" />
        <article>
          <span className="tag">Ayaş Sürücü Kursu</span>
          <h2>İlk dersten <em>trafiğe.</em></h2>
          <p>
            Ayaş Sürücü Kursu olarak 1999 yılında Ankara’nın Ayaş ilçesinde
            eğitime başladık. Bugün B sınıfı için manuel ve otomatik vitesli
            otomobillerle, A1 ve A2 sınıfları için motosikletlerle eğitim
            veriyoruz.
          </p>
          <p>
            Amacımız, ehliyetinizi aldıktan sonra farklı trafik koşullarında
            güvenle karar verebilmeniz. Örneğin kavşak çalışmalarında
            eğitmeninizle birlikte görüş alanınızı daraltan engelleri,
            yayaların hareketlerini ve diğer araçların hızını değerlendirerek
            ne zaman yavaşlamanız gerektiğini öğreniyorsunuz.
          </p>
          <section>
            <h3>Deneyiminize göre birebir eğitim</h3>
            <p>
              İlk derste sürüş deneyiminizi ve hangi konularda desteğe ihtiyaç
              duyduğunuzu belirliyoruz. Direksiyona ilk kez geçiyorsanız
              önce aracın kumandalarını tanıtıyoruz. Kalkış ve duruş
              çalışmalarının ardından park, yokuşta kalkış ve şehir içi
              sürüşe geçiyoruz.
            </p>
            <p>
              Motosiklet derslerinde denge, gaz ve fren kontrolü üzerine
              çalışıyoruz. Ardından dönüşleri, düşük hızda manevraları ve
              sınav parkurundaki uygulamaları adım adım ele alıyoruz.
            </p>
          </section>
          <section>
            <h3>Kayıttan sınav gününe</h3>
            <p>
              Kayıt sırasında gerekli belgeleri ve eğitim takvimini sizinle
              paylaşıyoruz. Teorik sınava hazırlanırken e-sınav uygulamamızdan
              konu tekrarı yapabilir, deneme sınavlarıyla eksiklerinizi
              görebilirsiniz.
            </p>
            <p>
              Direksiyon derslerini planlarken uygun olduğunuz gün ve saatleri
              dikkate alıyoruz. Onaylanan derslerinizi öğrenci panelinden takip
              edebilirsiniz. Sınav tarihiniz netleştiğinde sizi bilgilendiriyor,
              sınav günü için gereken hazırlıkları açıklıyoruz.
            </p>
          </section>
          <Link className="plain" href="/ehliyet-kurslari">
            Eğitimleri inceleyin
          </Link>
        </article>
      </div>
      <Visit />
    </main>
  );
}
