import Image from 'next/image';
import Link from 'next/link';

type Props = {
  compact?: boolean;
  href?: string;
  className?: string;
};

export default function LogoMark({ href = '/', className = '' }: Props) {
  const mark = (
    <div className={`relative flex h-[120px] w-[120px] md:h-[64px] md:w-[174px] items-center ${className}`}>
      <Image
        src="/images/logo-dark.png"
        alt="Ayaş Sürücü Kursu"
        width={320}
        height={200}
        priority
        className="h-full w-full object-contain"
      />
    </div>
  );

  return href ? (
    <Link href={href} aria-label="Ayaş Sürücü Kursu Anasayfa">
      {mark}
    </Link>
  ) : (
    mark
  );
}