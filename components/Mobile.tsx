"use client";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect, Children, type ReactNode } from "react";
import { Phone, CalendarDays, ChevronRight, ChevronLeft } from "lucide-react";
import ChatIcon from "./ChatIcon";
import { site } from "./data";
import { nextTerm } from "./term";
import Link from "next/link";

export function Term({ inline = false }: { inline?: boolean } = {}) {
  const [term, setTerm] = useState<ReturnType<typeof nextTerm>>();
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const update = () => {
      clearTimeout(timer);
      const now = new Date();
      setTerm(nextTerm(now));
      timer = setTimeout(
        update,
        60000 - now.getSeconds() * 1000 - now.getMilliseconds() + 10,
      );
    };
    update();

    document.addEventListener("visibilitychange", update);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  const body = (
    <>
      <CalendarDays size={17} />
      <strong>{term?.title ?? "Kayıt dönemi"}</strong>
      <i />{" "}
      <span>
        Son gün{" "}
        <time dateTime={term?.iso}>{term?.deadline ?? "takvime göre"}</time>
      </span>
    </>
  );
  return inline ? (
    <div className="term-line">{body}</div>
  ) : (
    <Link className="term-line" href="/bilgilendirme">
      {body}
      <ChevronRight size={16} />
    </Link>
  );
}

export function MobileActions() {
  const path = usePathname();
  const [course, setCourse] = useState("");
  useEffect(() => {
    const syncCourse = (event?: Event) => {
      if (event && path === "/") return;
      if (path === "/") {
        setCourse("B sınıfı manuel vites");
        return;
      }
      const id = window.location.hash.split("#").pop() || "";
      const choices: Record<string, string> = {
        manuel: "B sınıfı manuel vites",
        otomatik: "B sınıfı otomatik vites",
        a1: "A1 sınıfı motosiklet",
        a2: "A2 sınıfı motosiklet",
      };
      setCourse(path.endsWith("-ehliyeti") ? choices[id] || "" : "");
    };
    syncCourse();
    window.addEventListener("hashchange", syncCourse);
    const choose = (e: Event) => setCourse((e as CustomEvent<string>).detail);
    window.addEventListener("course-change", choose);
    return () => {
      window.removeEventListener("course-change", choose);
      window.removeEventListener("hashchange", syncCourse);
    };
  }, [path]);
  useEffect(() => {
    const top = document.querySelector(".ayas-top");
    const adjust = () => {
      if (!top) return;
      if (scrollY > 90) top.classList.add("mini");
      if (scrollY < 60) top.classList.remove("mini");
    };
    adjust();
    window.addEventListener("scroll", adjust, { passive: true });
    let io: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const targets = document.querySelectorAll<HTMLElement>([
        ".quick a", ".section-head", ".review", ".journey li", ".media-lead",
        ".split > div:first-child", ".faq-item", ".visit > div", ".foot-body > div",
        ".catalog", ".course-info", ".roadmap details", ".playlist > button",
        ".story > img", ".story article section", ".stores a", ".reach > a", ".mapbox",
      ].join(","));
      io = new IntersectionObserver((entries, observer) => {
        let order = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          observer.unobserve(el);
          el.style.setProperty("--stagger", Math.min(order++, 3) * 65 + "ms");
          el.classList.replace("reveal-ready", "appeared");
        }
      }, { rootMargin: "0px 0px -28px 0px" });
      // Keep the initial viewport and restored scroll position immediately readable.
      targets.forEach(el => {
        if (el.getBoundingClientRect().top >= window.innerHeight) {
          el.classList.add("reveal-ready");
          io?.observe(el);
        }
      });
    }
    return () => {
      window.removeEventListener("scroll", adjust);
      io?.disconnect();
      document.querySelectorAll(".reveal-ready").forEach(el => el.classList.remove("reveal-ready"));
    };
  }, [path]);
  return (
    <nav className="bottom-contact" aria-label="Kursla iletişime geçin">
      <a href={site.phonePrimaryHref}>
        <span>
          <Phone size={19} />
        </span>
        Kursu ara
      </a>
      <a
        href={
          site.whatsapp +
          "?text=" +
          encodeURIComponent(
            course
              ? "Merhaba, " + course + " eğitimi hakkında bilgi alabilir miyim?"
              : "Merhaba, yeni dönem kayıtları hakkında bilgi alabilir miyim?",
          )
        }
        rel="noopener noreferrer"
      >
        <span>
          <ChatIcon />
        </span>
        WhatsApp
      </a>
    </nav>
  );
}
export function Cards({
  children,
  label,
}: {
  children: ReactNode;
  label: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [active, set] = useState(0);
  const n = Children.count(children);
  function step() {
    const items = track.current?.children;
    return items && items.length > 1
      ? (items[1] as HTMLElement).offsetLeft -
          (items[0] as HTMLElement).offsetLeft
      : 1;
  }
  function go(i: number) {
    track.current?.scrollTo({
      left: i * step(),
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  return (
    <div className="deck" role="region" aria-label={label}>
      <div
        className="three swipe"
        ref={track}
        onScroll={(e) =>
          set(
            Math.min(
              n - 1,
              Math.max(0, Math.round(e.currentTarget.scrollLeft / step())),
            ),
          )
        }
      >
        {children}
      </div>
      <div className="paging">
        <button
          disabled={!active}
          aria-label="Önceki kart"
          onClick={() => go(active - 1)}
        >
          <ChevronLeft size={18} />
        </button>
        <span aria-live="polite">
          {active + 1} / {n}
        </span>
        <button
          disabled={active === n - 1}
          aria-label="Sonraki kart"
          onClick={() => go(active + 1)}
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
