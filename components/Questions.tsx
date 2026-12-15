"use client";
import { useState } from "react";
import { Search, X } from "lucide-react";
import { faq } from "./data";
import Accordion from "./Accordion";
import Link from "next/link";
const clean = (s: string) =>
  s
    .toLocaleLowerCase("tr-TR")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i");
export default function Questions() {
  const [q, set] = useState("");
  const groups = [
    ["Kayıt", 0, 3],
    ["Teorik sınav", 3, 8],
    ["Direksiyon ve sınav", 8, 14],
    ["Ehliyet sınıfları", 14, faq.length],
  ] as const;
  const results = groups.map(([title, start, end]) => ({
    title,
    rows: faq
      .slice(start, end)
      .filter((item) => clean(item.q + " " + item.a).includes(clean(q.trim()))),
  }));
  return (
    <section className="wrap reading">
      <div className="lookup">
        <Search size={20} />
        <input
          placeholder="Kayıt, sınav, ders saati…"
          aria-label="Sorularda ara"
          value={q}
          onChange={(e) => set(e.target.value)}
        />
        {q && (
          <button aria-label="Aramayı temizle" onClick={() => set("")}>
            <X size={20} />
          </button>
        )}
      </div>
      <Accordion groups={results} key={clean(q.trim())} />
      {results.every((g) => !g.rows.length) && (
        <p className="empty">
          Bu aramayla eşleşen soru bulamadık. Daha kısa bir ifade deneyin.
        </p>
      )}
      <Link href="/iletisim" className="plain">
        Başka bir sorunuz mu var? Bize ulaşın →
      </Link>
    </section>
  );
}
