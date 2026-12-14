import Link from "next/link";
import {
  FileCheck2,
  BookOpen,
  CarFront,
  Award,
  ArrowRight,
} from "lucide-react";
const steps = [
  {
    icon: FileCheck2,
    title: "Kayıt",
    desc: "Kursunuzu seçin ve belgelerinizi bize teslim edin.",
  },
  {
    icon: BookOpen,
    title: "Teori ve e-sınav",
    desc: "Derslere katılın, deneme sınavlarıyla hazırlanın.",
  },
  {
    icon: CarFront,
    title: "Direksiyon",
    desc: "Eğitmeninizle trafikte ve sınav parkurunda pratik yapın.",
  },
  {
    icon: Award,
    title: "Sınav ve belge",
    desc: "Sınavı geçtikten sonra sertifika mesajınızdaki adımları izleyin.",
  },
];
export default function Journey() {
  return (
    <section className="journey wrap block-pad" id="surec">
      <div className="section-head">
        <div>
          <span className="tag">KAYIT REHBERİ</span>
          <h2>
            Ehliyete giden <em>dört adım.</em>
          </h2>
        </div>
        <Link href="/bilgilendirme" className="plain">
          Ayrıntılı rehber
          <ArrowRight size={18} />
        </Link>
      </div>
      <ol>
        {steps.map(({ title, desc, icon: Icon }, i) => (
          <li key={title}>
            <span>
              <Icon size={23} />
            </span>
            <div>
              <h3>
                {i + 1}. {title}
              </h3>
              <p>{desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
