"use client";
import { openPanel } from "./openPanel";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronRight,
  GraduationCap,
  X,
  MapPin,
  MessagesSquare,
  BookOpen,
  Route,
  FileCheck2,
  Info,
  HelpCircle,
  Layers,
  House,
} from "lucide-react";
import { site } from "./data";
import LogoMark from "./LogoMark";
const links = [
  ["Ana sayfa", "/", House],
  ["Tüm kurslar", "/ehliyet-kurslari", Layers],
  ["Direksiyon dersleri", "/direksiyon-dersleri", Route],
  ["Kayıt rehberi", "/bilgilendirme", FileCheck2],
  ["E-sınav uygulaması", "/uygulama", BookOpen],
  ["Sık sorulan sorular", "/sss", HelpCircle],
  ["Hakkımızda", "/hakkimizda", Info],
  ["Yorumlar", "/yorumlar", MessagesSquare],
  ["İletişim ve ulaşım", "/iletisim", MapPin],
] as const;
export default function Header() {
  const ref = useRef<HTMLDialogElement>(null);
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => ref.current?.close();
  useEffect(close, [path]);
  return (
    <header className="ayas-top">
      <div className="wrap header-line">
        <LogoMark />
        <nav className="desktop-links" aria-label="Ana menü">
          {[1, 2, 3, 7, 8].map((i) => (
            <Link
              key={i}
              href={links[i][1]}
              aria-current={path === links[i][1] ? "page" : undefined}
            >
              {i === 1 ? "Kurslar" : i === 8 ? "İletişim" : links[i][0]}
            </Link>
          ))}
        </nav>
        <div className="top-actions">
          <a className="student" href={site.studentPanel}>
            <GraduationCap size={19} />
            Öğrenci paneli
          </a>
          <button
            className="nav-trigger"
            aria-label="Menüyü aç"
            aria-controls="site-menu"
            aria-expanded={open}
            onClick={() => {
              openPanel(ref.current);
              setOpen(true);
            }}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 22 22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M2 7h18M7 15h13" />
            </svg>
          </button>
        </div>
      </div>
      <dialog
        className="directory"
        id="site-menu"
        ref={ref}
        aria-label="Site menüsü"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === ref.current || (e.target as Element).closest("a"))
            close();
        }}
      >
        <div className="directory-body">
          <div className="drawer-top">
            <LogoMark />
            <button
              className="nav-trigger"
              aria-label="Menüyü kapat"
              onClick={close}
            >
              <X size={22} />
            </button>
          </div>
          <nav aria-label="Tüm sayfalar">
            <div className="nav-photos">
              {["Otomobil", "Motosiklet"].map((name, i) => (
                <Link
                  key={i}
                  href={i ? "/motosiklet-ehliyeti" : "/otomobil-ehliyeti"}
                >
                  <div className={"crop " + (i ? "motor" : "")}>
                    <img
                      src={
                        i ? "/images/ayas-gun.webp" : "/images/ayas-clio.webp"
                      }
                      alt=""
                    />
                  </div>
                  <b>
                    {name}
                    <ArrowUpRight size={16} />
                  </b>
                </Link>
              ))}
            </div>
            {links.map(([title, url, Icon], i) => (
              <Link
                key={url}
                className={"dir-link " + (i === 2 || i === 6 ? "divide" : "")}
                aria-current={path === url ? "page" : undefined}
                href={url}
              >
                <Icon size={19} />
                {title}
                <ChevronRight size={16} />
              </Link>
            ))}
          </nav>
          <a className="panel-entry" href={site.studentPanel}>
            <GraduationCap size={21} />
            Öğrenci paneli
            <ArrowUpRight size={18} />
          </a>
        </div>
      </dialog>
    </header>
  );
}
