type PageHeroProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  text?: string;
};

export default function PageHero({ eyebrow = 'Ayaş Sürücü Kursu', title, subtitle, text }: PageHeroProps) {
  const description = subtitle ?? text ?? '';

  return (
    <section className="hero-mini pt-32">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="max-w-3xl text-4xl font-black tracking-tight text-white md:text-6xl">{title}</h1>
        {description ? <p className="mt-5 max-w-2xl text-lg text-white/75">{description}</p> : null}
      </div>
    </section>
  );
}
