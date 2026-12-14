import Link from "next/link";
import { ChevronRight } from "lucide-react";
export default function PageHero({
  title,
  subtitle,
  eyebrow = "Kursumuz",
}: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
}) {
  const words = title.split(" ");
  const end = words.pop();
  return (
    <header className="page-heading wrap">
      <div className="trail">
        <Link href="/">Ana sayfa</Link>
        <ChevronRight size={13} />
        {eyebrow}
      </div>
      <h1>
        {words.join(" ")} <em>{end}</em>
      </h1>
      {subtitle && <p>{subtitle}</p>}
    </header>
  );
}
