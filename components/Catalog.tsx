import { courses } from "./data";
import Link from "next/link";
import { ArrowUpRight, Check, ChevronRight } from "lucide-react";
import PageHero from "./PageHero";
import Enquiry from "./Enquiry";
import { Term } from "./Mobile";
const labels = ["Manuel vites", "Otomatik vites", "A1 sınıfı", "A2 sınıfı"];
const categories = ["Otomobil", "Motosiklet"];
const intros = [
  "Debriyaj, vites geçişleri ve yokuşta kalkıştan başlayıp şehir içi sürüşe geçin.",
  "Debriyaj ve vites değişimiyle uğraşmadan trafik takibine ve manevralara odaklanın.",
  "İlk kalkıştan kontrollü duruşa kadar motosikletle tanışın.",
  "Farklı hızlarda denge, viraj, gaz ve fren kontrolü üzerine çalışın.",
];
export function CourseImage({ motor = false }: { motor?: boolean }) {
  return (
    <div className={"crop " + (motor ? "motor" : "")}>
      <img
        src={motor ? "/images/ayas-gun.webp" : "/images/ayas-clio.webp"}
        alt={motor ? "Motosiklet" : "Beyaz Clio eğitim aracı"}
      />
    </div>
  );
}
export function Catalog() {
  return (
    <main>
      <PageHero
        title="Ehliyet kursları"
        eyebrow="Eğitimler"
        subtitle="Araç türünü seçin, eğitim seçeneklerini karşılaştırın."
      />
      <div className="wrap duo">
        {categories.map((name, i) => (
          <section className="catalog" key={name}>
            <Link href={i ? "/motosiklet-ehliyeti" : "/otomobil-ehliyeti"}>
              <CourseImage motor={!!i} />
              <h2>
                {name}
                <ArrowUpRight size={22} />
              </h2>
            </Link>
            {[i * 2, i * 2 + 1].map((j) => (
              <Link className="course-row" key={j} href={courses[j].href}>
                <strong>{labels[j]}</strong>
                <span>
                  {j < 2
                    ? "B sınıfı"
                    : j === 2
                      ? "125 cc’ye kadar"
                      : "35 kW’a kadar"}
                </span>
                <ChevronRight size={17} />
              </Link>
            ))}
          </section>
        ))}
      </div>
      <div className="wrap plan">
        <Term />
        <Enquiry label="Kurs seçimi için bilgi al" />
      </div>
    </main>
  );
}
export function Detail({ motor = false }: { motor?: boolean }) {
  const ids = motor ? [2, 3] : [0, 1];
  return (
    <main>
      <PageHero
        eyebrow="Ehliyet kursları"
        title={categories[Number(motor)] + " eğitimi"}
      />
      <div className="wrap detail">
        <aside>
          <CourseImage motor={motor} />
          <Term />
        </aside>
        <div>
          <nav className="choices-bar" aria-label="Eğitim seçenekleri">
            {ids.map((i) => (
              <a key={i} href={"#" + courses[i].href.split("#")[1]}>
                {labels[i]}
                <ChevronRight size={16} />
              </a>
            ))}
          </nav>
          {ids.map((i) => (
            <article
              className="course-info"
              key={i}
              id={courses[i].href.split("#")[1]}
            >
              <span className="tag">{i < 2 ? "B sınıfı" : "Motosiklet"}</span>
              <h2>{labels[i]}</h2>
              <p>{intros[i]}</p>
              <ul>
                {courses[i].bullets.map((b) => (
                  <li key={b}>
                    <Check size={16} />
                    {b}
                  </li>
                ))}
              </ul>
              <Enquiry initial={i} />
            </article>
          ))}
          <Link className="plain" href="/ehliyet-kurslari">
            Tüm kursları karşılaştır <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </main>
  );
}
