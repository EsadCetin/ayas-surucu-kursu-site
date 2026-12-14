import PageHero from "@/components/PageHero";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Visit from "@/components/Visit";
export const metadata = { title: "Hakkımızda" };
export default function Page() {
  return (
    <main>
      <PageHero title="1999’dan beri Ayaş’ta" eyebrow="Hakkımızda" />
      <div className="wrap story">
        <img src="/images/ayas-city.webp" alt="Ayaş manzarası" />
        <article>
          <span className="tag">AYAŞ SÜRÜCÜ KURSU</span>
          <h2>
            İlk dersten <em>trafiğe.</em>
          </h2>
          <p>
            1999’da Ankara’nın Ayaş ilçesinde eğitime başladık. Bugün otomobil
            ve motosiklet adaylarıyla aynı yollarda çalışıyoruz.
          </p>
          <p>
            İlk dersinizde seviyenizi birlikte değerlendiriyoruz. Kalkış, duruş
            ve manevralardan başlayarak kavşaklara, trafik akışına ve sınav
            parkuruna geçiyoruz.
          </p>
          <p>
            Dersleri müsait olduğunuz saatlere göre planlıyor, sınav
            tarihlerinizi ve bir sonraki adımı sizinle paylaşıyoruz.
          </p>
          <Link className="plain" href="/ehliyet-kurslari">
            Eğitimleri inceleyin <ArrowRight size={17} />
          </Link>
        </article>
      </div>
      <Visit />
    </main>
  );
}
