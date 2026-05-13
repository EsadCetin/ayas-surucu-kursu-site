import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import HeroSlider from '@/components/HeroSlider';
import GoogleReviews from '@/components/GoogleReviews';
import { homeCourses, mebVideo, motorcycleExamVideo, site } from '@/components/data';

export default function Home() {
  return (
    <main>
      <HeroSlider />

      <section className="bg-gradient-to-r from-[#061724] via-[#082947] to-[#061724] py-7 text-white shadow-[0_12px_35px_rgba(2,8,23,.18)]">
        <div className="mx-auto grid max-w-[1700px] gap-7 px-6 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6">
          <Feature
            icon={<BookIcon />}
            title="E-sınav Uygulaması"
            text="İstediğiniz yerden e-sınava çalışma imkanı"
            href={site.eSinavApp}
          />
          <Feature
            icon={<PhoneIcon />}
            title="Süreç Takip Uygulaması"
            text="Öğrencilerimizin Ehliyet Alma Sürecini Takip Edebileceği Mobil Uygulama"
            href={site.studentPanel}
          />
          <Feature icon={<UsersIcon />} title="Uzman Eğitmen Kadrosu" text="Deneyimli ve sertifikalı eğitmenler ile kaliteli eğitim." />
          <Feature icon={<CalendarIcon />} title="Esnek Ders Saatleri" text="Size uygun gün ve saatlerde ders planlama imkanı." />
          <Feature icon={<MapIcon />} title="100% Müşteri Memnuniyeti" text="Müşterilerimizin memnuniyeti bizim için en önemli önceliktedir." />
          <Feature icon={<ShieldIcon />} title="Yüksek Başarı Oranı" text="Öğrencilerimizin başarı oranı bizim gururumuz." />
        </div>
      </section>

      <section className="bg-slate-50 py-8 md:py-12">
        <div className="mx-auto max-w-[1700px] px-5 md:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-black tracking-tight text-slate-950 md:text-4xl">
              Ehliyet Kurslarımız
            </h2>
            <div className="gold-line mx-auto mt-3" />
          </div>

          <div className="grid gap-7 lg:grid-cols-3">
            {homeCourses.map((c) => (
              <Link
                key={c.title}
                href={c.href}
                className="group relative min-h-[360px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_10px_35px_rgba(15,23,42,.09)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_55px_rgba(15,23,42,.16)]"
              >
                <Image
                  src={c.image}
                  alt={c.title}
                  fill
                  className="object-cover object-center transition duration-500 group-hover:scale-105"
                />

                <div className="relative z-10 flex h-full flex-col justify-between p-5 md:p-6">
                  <div>
                    <p className="text-xs font-black uppercase tracking-widest text-gold [text-shadow:0_1px_2px_rgba(255,255,255,0.95)]">
                      {c.label}
                    </p>

                    <h3 className="mt-3 text-2xl font-black leading-tight text-slate-950 [text-shadow:0_2px_4px_rgba(255,255,255,0.95)]">
                      {c.title}
                    </h3>
                  </div>

                  <span className="mt-4 inline-flex w-fit rounded-lg bg-navy px-4 py-3 text-sm font-black text-white shadow-[0_8px_22px_rgba(2,8,23,.28)]">
                    Detaylı Bilgi
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 pb-10">
        <div className="mx-auto max-w-[1300px] px-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_10px_35px_rgba(15,23,42,.08)]">
            <h3 className="text-xl font-black text-slate-950">
              Direksiyon Sınavı Animasyonu
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-700">
              2025 yılı itibari ile yürürlüğe giren güncel direksiyon sınavı animasyonunu izleyerek sınavın işleyişi hakkında bilgi sahibi olabilirsiniz.
            </p>
            <div className="mt-5 grid gap-5 lg:grid-cols-2">
              <div>
                <div className="video-frame rounded-xl">
                  <iframe
                    src={mebVideo}
                    title="Otomobil Direksiyon Sınavı Animasyonu"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
                <p className="mt-3 text-center text-sm font-black text-slate-900">Otomobil için</p>
              </div>

              <div>
                <div className="video-frame rounded-xl">
                  <iframe
                    src={motorcycleExamVideo}
                    title="Motosiklet Direksiyon Sınavı Animasyonu"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
                <p className="mt-3 text-center text-sm font-black text-slate-900">Motosiklet için</p>
              </div>
            </div>
          </div>
        </div>

        <GoogleReviews />
      </section>
    </main>
  );
}

function Feature({ icon, title, text, href }: { icon: ReactNode; title: string; text: string; href?: string }) {
  const content = (
    <>
      <div className="text-gold2">{icon}</div>
      <div className="min-w-0">
        <b className="text-base font-black">{title}</b>
        <p className="mt-1 text-sm font-medium leading-5 text-white/85">{text}</p>
      </div>
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex min-h-[118px] items-center gap-4 rounded-2xl border border-gold/70 bg-white/10 p-4 shadow-[0_12px_32px_rgba(0,0,0,.18)] ring-1 ring-white/10 transition duration-300 hover:-translate-y-1 hover:border-gold2 hover:bg-white/15 hover:shadow-[0_18px_42px_rgba(0,0,0,.25)] focus:outline-none focus:ring-2 focus:ring-gold2"
        aria-label={`${title} sayfasını aç`}
      >
        <span className="absolute right-3 top-3 rounded-full bg-gold px-3 py-1 text-[10px] font-black uppercase tracking-wider text-navy shadow-[0_8px_18px_rgba(0,0,0,.22)] transition duration-300 group-hover:bg-gold2">
          Tıkla Aç
        </span>
        <div className="flex items-center gap-4 pr-8">
          {content}
        </div>
        <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/10 text-gold2 transition duration-300 group-hover:translate-x-1 group-hover:bg-white/20" aria-hidden="true">
          <ArrowRightIcon />
        </span>
      </Link>
    );
  }

  return <div className="flex min-h-[118px] items-center gap-4 p-4">{content}</div>;
}

function UsersIcon() {
  return (
    <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
      <circle cx="9.5" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
      <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01" />
    </svg>
  );
}

function MapIcon() {
  return (
    <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
function PhoneIcon() {
  return (
    <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect width="12" height="20" x="6" y="2" rx="2" />
      <path d="M12 18h.01" />
    </svg>
  );
}
function BookIcon() {
  return (
    <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5z" />
      <path d="M8 6h8" />
      <path d="M8 10h6" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}
