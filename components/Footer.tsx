import Link from "next/link";
import LogoMark from "./LogoMark";
import { site } from "./data";
import { ArrowUp, ArrowUpRight } from "lucide-react";
export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-head">
          <LogoMark />
          <a
            className="top-link"
            aria-label="Sayfa başına dön"
            href="#baslangic"
          >
            <ArrowUp size={19} />
          </a>
        </div>
        <div className="foot-body">
          <nav>
            <b>Kursumuz</b>
            <Link href="/hakkimizda">Hakkımızda</Link>
            <Link href="/ehliyet-kurslari">Ehliyet kursları</Link>
            <Link href="/yorumlar">Yorumlar</Link>
            <Link href="/iletisim">İletişim ve ulaşım</Link>
          </nav>
          <nav>
            <b>Öğrenci rehberi</b>
            <Link href="/bilgilendirme">Kayıt süreci</Link>
            <Link href="/direksiyon-dersleri">Direksiyon dersleri</Link>
            <Link href="/uygulama">E-sınav uygulaması</Link>
            <Link href="/sss">Sık sorulan sorular</Link>
          </nav>
          <nav>
            <b>Ayaş, Ankara</b>
            <a href={site.maps} target="_blank" rel="noreferrer">
              {site.address}
            </a>
            <a href={site.phonePrimaryHref}>{site.phonePrimary}</a>
            <a href={site.phoneSecondaryHref}>{site.phoneSecondary}</a>
            <a href={site.studentPanel}>
              Öğrenci paneli <ArrowUpRight size={14} />
            </a>
          </nav>
        </div>
        <div className="fine">
          <span>© Ayaş Sürücü Kursu</span>
          <Link href="/gizlilik-politikasi">Gizlilik politikası</Link>
        </div>
      </div>
    </footer>
  );
}
