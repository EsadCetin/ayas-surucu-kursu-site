"use client";
import { openPanel } from "./openPanel";
import ChatIcon from "./ChatIcon";
import { useState, useRef } from "react";
import {
  ArrowUpRight,
  CarFront,
  Check,
  ChevronRight,
  Phone,
  X,
} from "lucide-react";
import Link from "next/link";
import { Term } from "./Mobile";
import { site } from "./data";
const classes = [
  {
    label: "Manuel",
    course: "B sınıfı manuel vites",
    url: "/otomobil-ehliyeti#manuel",
  },
  {
    label: "Otomatik",
    course: "B sınıfı otomatik vites",
    url: "/otomobil-ehliyeti#otomatik",
  },
  {
    label: "A1 sınıfı",
    course: "A1 sınıfı motosiklet",
    url: "/motosiklet-ehliyeti#a1",
  },
  {
    label: "A2 sınıfı",
    course: "A2 sınıfı motosiklet",
    url: "/motosiklet-ehliyeti#a2",
  },
];
function Moto() {
  return (
    <svg
      aria-hidden
      width="23"
      height="23"
      viewBox="0 0 28 26"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="5.5" cy="17.5" r="4" />
      <circle cx="22.5" cy="17.5" r="4" />
      <path d="M22.5 17.5 17.8 5H14M19 8h3.5v2.5H20M18.5 9h-5l-3.5 3H7l-2-2H1.5M5.5 17.5l3.5-5 4.5 5h2l4-6M5.5 17.5h8" />
    </svg>
  );
}
export default function Drive() {
  const [id, set] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const motor = id > 1;
  const mode = motor ? 2 : 0;
  const select = (next: number) => {
    set(next);
    window.dispatchEvent(
      new CustomEvent("course-change", { detail: classes[next].course }),
    );
  };
  const startX = useRef(0);
  const item = classes[id];
  const text =
    "Merhaba, " +
    item.course +
    " eğitimi için ücret, kayıt belgeleri ve ders tarihleri hakkında bilgi alabilir miyim?";
  return (
    <section className="drive" id="kurslar" aria-label="Ehliyet eğitimi">
      <div className="switch10" role="group" aria-label="Araç türü">
        <button aria-pressed={!motor} onClick={() => motor && select(0)}>
          <CarFront size={22} />
          Otomobil
        </button>
        <button aria-pressed={motor} onClick={() => !motor && select(2)}>
          <Moto />
          Motosiklet
        </button>
      </div>
      <div className="headline10" key={mode} aria-live="polite">
        <div className="since10">
          AYAŞ <i /> 1999’DAN BERİ
        </div>
        <h1>
          {motor ? "Motosiklet" : "Otomobil"} <em>ehliyeti.</em>
        </h1>
      </div>
      <div
        className="view10"
        onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - startX.current;
          if (dx > 58 && motor) select(0);
          if (dx < -58 && !motor) select(2);
        }}
      >
        <img
          key={mode}
          className={motor ? "two10" : "four10"}
          src={motor ? "/images/ayas-gun.webp" : "/images/ayas-clio.webp"}
          alt={
            motor
              ? "Ayaş manzarasında beyaz motosiklet"
              : "Ayaş manzarasında beyaz Clio eğitim aracı"
          }
          fetchPriority="high"
        />
      </div>
      <div className="config10">
        <div className="config-head">
          <h2>{motor ? "Ehliyet sınıfı" : "Vites tercihi"}</h2>
          <Link href={item.url}>
            Kurs detayı
            <ChevronRight size={16} />
          </Link>
        </div>
        <div
          className="options10"
          role="group"
          aria-label={motor ? "Motosiklet sınıfı" : "Vites tercihi"}
        >
          {[mode, mode + 1].map((i) => (
            <button key={i} onClick={() => select(i)} aria-pressed={i === id}>
              <span>{i === id && <Check size={13} strokeWidth={3} />}</span>
              {classes[i].label}
            </button>
          ))}
        </div>
        <button className="ask10" onClick={() => openPanel(dialog.current)}>
          Kayıt bilgisi al
          <ArrowUpRight size={21} />
        </button>
        <Term />
      </div>
      <dialog
        className="enquiry request10"
        aria-label="Kayıt bilgisi"
        ref={dialog}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div>
          <button
            className="close-form"
            aria-label="Kapat"
            onClick={() => dialog.current?.close()}
          >
            <X size={20} />
          </button>
          <span className="tag">KAYIT BİLGİSİ</span>
          <h2>{item.course}</h2>
          <p>{text}</p>
          <a
            className="action primary"
            rel="noreferrer"
            href={site.whatsapp + "?text=" + encodeURIComponent(text)}
          >
            <ChatIcon />
            WhatsApp ile devam et
          </a>
          <a className="dial" href={site.phonePrimaryHref}>
            <Phone size={17} />
            {site.phonePrimary}
          </a>
        </div>
      </dialog>
    </section>
  );
}
