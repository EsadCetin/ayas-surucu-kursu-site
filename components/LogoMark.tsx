import Link from 'next/link';

type Props = {
  compact?: boolean;
  href?: string;
  className?: string;
};

export default function LogoMark({ compact = false, href = '/', className = '' }: Props) {
  const mark = (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-gold/45 bg-[#07111f] shadow-lg">
        <svg viewBox="0 0 80 80" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <path d="M16 58 L36 30 L44 30 L64 58" fill="none" stroke="#f4c76a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M40 31 V58" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeDasharray="8 8" />
          <path d="M20 33 C25 18 55 18 60 33" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
          <path d="M26 39 H54" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
        </svg>
      </div>
      <div className="leading-none">
        <div className="flex items-center gap-2">
          <span className="text-[31px] font-black tracking-tight text-white">AYAŞ</span>
          <span className="hidden h-10 w-8 rounded-r-full border-r-4 border-t-4 border-gold/80 md:inline-block" />
        </div>
        {!compact && <div className="mt-1 text-[14px] font-black tracking-wide text-gold2">SÜRÜCÜ KURSU</div>}
      </div>
    </div>
  );

  return href ? <Link href={href}>{mark}</Link> : mark;
}
