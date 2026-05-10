import Image from 'next/image';
import Link from 'next/link';

type Props = {
  compact?: boolean;
  href?: string;
  className?: string;
};

export default function LogoMark({ href = '/', className = '' }: Props) {
  const mark = (
    <div className={`relative flex h-[58px] w-[150px] items-center ${className}`}>
      <Image
        src="/images/logo-dark.png"
        alt="Ayaş Sürücü Kursu"
        width={139}
        height={54}
        priority
        className="h-auto w-full object-contain"
      />
    </div>
  );

  return href ? <Link href={href} aria-label="Ayaş Sürücü Kursu Anasayfa">{mark}</Link> : mark;
}
