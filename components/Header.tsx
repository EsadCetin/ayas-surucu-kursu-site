"use client";
import { car, bike } from "./menuImages";
import { openPanel } from "./openPanel";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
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
import ThemePicker from "./ThemePicker";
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
  const [closing, setClosing] = useState(false);
  const close = useCallback(() => {
    const dialog = ref.current;
    if (!dialog?.open) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dialog.close();
    } else {
      setClosing(true);
    }
  }, []);
  useEffect(() => {
    if (!closing) return;
    // Also unlock the page if the closing animation is interrupted.
    const timer = window.setTimeout(() => ref.current?.close(), 320);
    return () => window.clearTimeout(timer);
  }, [closing]);
  useEffect(close, [path, close]);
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
        data-closing={closing || undefined}
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onAnimationEnd={(event) => {
          if (event.target === ref.current && event.animationName === "drawer-out")
            ref.current?.close();
        }}
        onClose={() => {
          setClosing(false);
          setOpen(false);
        }}
        onClick={(e) => {
          if (e.target === ref.current || (e.target as Element).closest("a"))
            close();
        }}
      >
        <div className="directory-body">
          <div className="drawer-top">
            <LogoMark />
            <div className="drawer-actions">
              <ThemePicker />
              <button
                className="nav-trigger"
                aria-label="Menüyü kapat"
                onClick={close}
              >
                <X size={22} />
              </button>
            </div>
          </div>
          <nav aria-label="Tüm sayfalar">
            <div className="nav-photos">
              {["Otomobil", "Motosiklet"].map((name, i) => (
                <Link
                  key={i}
                  href={i ? "/motosiklet-ehliyeti" : "/otomobil-ehliyeti"}
                >
                  <div className="crop">
                    <img src={i ? bike : car} width="440" height="330" alt="" />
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
                style={{ animationDelay: (75 + i * 20) + "ms" }}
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
