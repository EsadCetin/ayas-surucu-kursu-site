"use client";
import { openPanel } from "./openPanel";
import ChatIcon from "./ChatIcon";
import { useState, useRef } from "react";
import {
  ArrowUpRight,
  X,
  Check,
  Phone,
  CarFront,
  Bike,
  Info,
} from "lucide-react";
import { site } from "./data";
const options = [
  "B sınıfı · Manuel",
  "B sınıfı · Otomatik",
  "A1 · Motosiklet",
  "A2 · Motosiklet",
  "Henüz karar vermedim",
];
export default function Enquiry({
  initial = 4,
  label = "Kayıt bilgisi al",
}: {
  initial?: number;
  label?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [chosen, setChosen] = useState(initial);
  const subjects = [
    "manuel vites B sınıfı otomobil",
    "otomatik vites B sınıfı otomobil",
    "A1 sınıfı motosiklet",
    "A2 sınıfı motosiklet",
  ];
  const message =
    chosen === 4
      ? "Merhaba, ehliyet kursuna kayıt olmak istiyorum. Bana uygun sınıfı seçmemde yardımcı olur musunuz?"
      : "Merhaba, " +
        subjects[chosen] +
        " eğitimi için yeni dönem tarihlerini, ücretleri ve kayıt belgelerini öğrenebilir miyim?";
  return (
    <>
      <button className="action primary" onClick={() => openPanel(ref.current)}>
        {label}
        <ArrowUpRight size={20} />
      </button>
      <dialog
        ref={ref}
        className="enquiry"
        aria-label="Kayıt bilgisi al"
        onClick={(e) => {
          if (e.target === ref.current) ref.current.close();
        }}
      >
        <div>
          <button
            className="close-form"
            aria-label="Kapat"
            onClick={() => ref.current?.close()}
          >
            <X size={21} />
          </button>
          <span className="tag">KAYIT VE BİLGİ</span>
          <h2>Hangi kursla ilgileniyorsunuz?</h2>
          <p>
            Seçiminize göre WhatsApp mesajınızı hazırlayalım. Mesajı göndermeden
            önce düzenleyebilirsiniz.
          </p>
          <div className="choices">
            {options.map((name, i) => {
              const Icon = i === 4 ? Info : i < 2 ? CarFront : Bike;
              return (
                <button
                  key={name}
                  aria-pressed={chosen === i}
                  onClick={() => setChosen(i)}
                >
                  <Icon size={21} />
                  {name}
                  {chosen === i && <Check size={19} />}
                </button>
              );
            })}
          </div>
          <a
            href={site.whatsapp + "?text=" + encodeURIComponent(message)}
            rel="noreferrer"
            className="action primary"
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
    </>
  );
}
