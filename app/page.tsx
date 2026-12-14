import Drive from "@/components/Drive";
import Visit from "@/components/Visit";
import Journey from "@/components/Journey";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Film,
  FileCheck2,
  Route,
  Play,
  Plus,
} from "lucide-react";
import GoogleReviews from "@/components/GoogleReviews";

import { site, faq } from "@/components/data";
const shortcuts = [
  {
    title: "E-sınav uygulaması",
    sub: "Deneme sınavları",
    href: site.eSinavApp,
    icon: BookOpen,
  },
  {
    title: "Ders videoları",
    sub: "Direksiyon eğitimi",
    href: "/direksiyon-dersleri",
    icon: Film,
  },
  {
    title: "Kayıt rehberi",
    sub: "Adım adım süreç",
    href: "#surec",
    icon: FileCheck2,
  },
  {
    title: "Kursa ulaşım",
    sub: "Toplu taşıma ve harita",
    href: "#ulasim",
    icon: Route,
  },
];
export default function Home() {
  return (
    <main className="start">
      <Drive />
      <div className="fast">
        <nav className="wrap quick" aria-label="Hızlı erişim">
          {shortcuts.map(({ title, href, icon: Icon, sub }, i) => {
            const body = (
              <>
                <span className={"quick-icon q" + i}>
                  <Icon size={28} strokeWidth={1.9} />
                </span>
                <span>
                  {title}
                  <small>{sub}</small>
                </span>
                <ArrowUpRight className="ext" size={18} />
              </>
            );
            return (
              <Link key={href} href={href}>
                {body}
              </Link>
            );
          })}
        </nav>
      </div>
      <GoogleReviews compact />
      <Journey />
      <section className="wrap lesson-link">
        <Link className="media-lead" href="/direksiyon-dersleri">
          <img src="/images/yolda.webp" alt="" />
          <span>
            <small>VİDEO ARŞİVİ</small>Direksiyon dersleri
          </span>
          <i>
            <Play size={21} fill="currentColor" />
          </i>
        </Link>
      </section>
      <section className="answers">
        <div className="wrap split">
          <div>
            <span className="tag">SİZDEN GELENLER</span>
            <h2>
              Sık sorulan <em>sorular.</em>
            </h2>
            <Link className="plain" href="/sss">
              Tüm soruları gör
              <ArrowRight size={18} />
            </Link>
          </div>
          <div>
            {[0, 1, 8, 9].map((i) => (
              <details key={i}>
                <summary>
                  {faq[i].q}
                  <Plus size={20} />
                </summary>
                <p>{faq[i].a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <Visit />
    </main>
  );
}
