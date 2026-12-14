import { BusFront, MapPin, ArrowUpRight, Navigation } from "lucide-react";
import { site } from "./data";
export default function Visit() {
  return (
    <section className="visit wrap block-pad" id="ulasim">
      <div>
        <span className="tag">KURSA ULAŞIM</span>
        <h2>
          Kursa <em>yol tarifi.</em>
        </h2>
        <p>
          <MapPin size={19} />
          {site.address}
        </p>
      </div>
      <div>
        <a
          href="https://www.google.com/maps/dir/?api=1&destination=40.019460898704075%2C32.33293165459504&travelmode=transit"
          target="_blank"
          rel="noreferrer"
        >
          <BusFront />
          Toplu taşımayla gelin
          <ArrowUpRight size={17} />
        </a>
        <p>
          Google Haritalar’da başlangıç noktanızı ve derse varmak istediğiniz
          saati seçin.
        </p>
        <a href={site.maps} target="_blank" rel="noreferrer">
          <Navigation size={21} />
          Haritada göster
          <ArrowUpRight size={17} />
        </a>
      </div>
    </section>
  );
}
