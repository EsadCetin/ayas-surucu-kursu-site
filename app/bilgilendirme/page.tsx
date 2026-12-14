import PageHero from "@/components/PageHero";
import { Term } from "@/components/Mobile";
import { processSteps } from "@/components/data";
import Enquiry from "@/components/Enquiry";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export const metadata = { title: "Kayıt Rehberi" };
const steps = [
  ["Kursa kayıt", 0, 3, "Kursları karşılaştır", "/ehliyet-kurslari"],
  ["Teori ve e-sınav", 3, 7, "E-sınav uygulaması", "/uygulama"],
  [
    "Direksiyon eğitimi",
    7,
    12,
    "Ders videolarını izle",
    "/direksiyon-dersleri",
  ],
  ["Sınav ve sertifika", 12, 15, "Sık sorulan sorular", "/sss"],
] as const;
export default function Page() {
  return (
    <main>
      <PageHero
        title="Kayıt rehberi"
        eyebrow="Öğrenci rehberi"
        subtitle="İlk başvurudan sertifikaya kadar dört adım."
      />
      <div className="wrap reading">
        <Term inline />
        <div className="roadmap">
          {steps.map(([title, a, b, text, url], i) => (
            <details key={title} open={i === 0}>
              <summary>
                <i>0{i + 1}</i>
                {title}
                <span>+</span>
              </summary>
              <div>
                {processSteps.slice(a, b).map((s) => (
                  <p key={s}>{s}</p>
                ))}
                <Link className="plain" href={url}>
                  {text}
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </details>
          ))}
        </div>
        <Enquiry />
      </div>
    </main>
  );
}
