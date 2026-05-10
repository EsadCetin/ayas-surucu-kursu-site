import Image from 'next/image';
import Link from 'next/link';

type Props = {
  href?: string;
  className?: string;
};

export default function LogoMark({ href = '/', className = '' }: Props) {
  const mark = (
    <div className={`relative flex h-[74px] w-[228px] items-center sm:h-[82px] sm:w-[252px] ${className}`}>
      <Image
        src="/images/logo-header.png"
        alt="Ayaş Sürücü Kursu"
        width={360}
        height={250}
        priority
        className="h-full w-full object-contain"
      />
    </div>
  );

  return href ? <Link href={href} aria-label="Ayaş Sürücü Kursu Anasayfa">{mark}</Link> : mark;
}
