import Link from 'next/link';
import { site } from './data';

type CTAProps = {
  title?: string;
  text?: string;
};

export default function CTA({
  title = 'Kayıt ve bilgi için bize ulaşın.',
  text = 'Ayaş Sürücü Kursu olarak kayıt, ders planı ve sınav süreci hakkında hızlı şekilde bilgilendirme sağlıyoruz.'
}: CTAProps) {
  return (
    <section className="section bg-[#06111f] text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-premium md:flex-row md:items-center md:justify-between">
        <div>
          <p className="eyebrow">Ayaş Sürücü Kursu</p>
          <h2 className="mt-3 text-3xl font-black md:text-4xl">{title}</h2>
          <p className="mt-3 max-w-2xl leading-7 text-white/70">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={site.phonePrimaryHref} className="btn-gold">Hemen Ara</a>
          <Link href="/iletisim" className="btn-dark border border-white/20">İletişim</Link>
        </div>
      </div>
    </section>
  );
}
