import PageHero from "@/components/PageHero";
import { site } from "@/components/data";
import Visit from "@/components/Visit";
import ChatIcon from "@/components/ChatIcon";
import { Phone, ArrowUpRight } from "lucide-react";
export const metadata = { title: "İletişim" };
export default function Page() {
  return (
    <main>
      <PageHero title="Bize ulaşın" eyebrow="İletişim" />
      <section className="wrap reach">
        {[
          [site.phonePrimaryHref, site.phonePrimary, "Kurs telefonu"],
          [site.phoneSecondaryHref, site.phoneSecondary, "İkinci hat"],
          [site.whatsapp, "WhatsApp", "Mesaj gönderin"],
        ].map(([url, title, desc], i) => (
          <a key={url} href={url} rel="noreferrer">
            <i>{i === 2 ? <ChatIcon /> : <Phone size={20} />}</i>
            <span>
              <small>{desc}</small>
              {title}
            </span>
            <ArrowUpRight size={18} />
          </a>
        ))}
      </section>
      <Visit />
      <div className="wrap mapbox">
        <iframe
          src={site.mapsEmbed}
          title="Ayaş Sürücü Kursu haritası"
          loading="lazy"
          allowFullScreen
        />
      </div>
    </main>
  );
}
