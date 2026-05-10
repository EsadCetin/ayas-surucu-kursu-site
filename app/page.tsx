import Image from 'next/image';
import Link from 'next/link';
import { courses, mebVideo, site } from '@/components/data';
import GoogleReviews from '@/components/GoogleReviews';
import type { ReactNode } from 'react';

export default function Home(){
  return <main className="bg-slate-50">
    <section className="relative min-h-[640px] overflow-hidden pt-[78px]">
      <Image src="/images/clio-training.png" alt="Ayaş Sürücü Kursu eğitim aracı" fill priority className="object-cover object-[70%_center]"/>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,17,31,.98)_0%,rgba(4,17,31,.90)_30%,rgba(4,17,31,.38)_56%,rgba(4,17,31,.08)_100%)]"/>
      <button className="absolute left-4 top-1/2 hidden -translate-y-1/2 text-4xl text-white/90 md:block">‹</button>
      <button className="absolute right-4 top-1/2 hidden -translate-y-1/2 text-4xl text-white/90 md:block">›</button>
      <div className="relative mx-auto flex min-h-[562px] max-w-[1600px] items-center px-6 xl:px-11">
        <div className="reveal max-w-[560px] py-14">
          <h1 className="text-5xl font-black leading-[1.07] tracking-tight text-white md:text-7xl">Güvenli Sürüş,<br/><span className="text-gold2">Güvenli Gelecek</span></h1>
          <p className="mt-6 max-w-[420px] text-xl font-medium leading-8 text-white/95">1999 yılından bu yana Ayaş'ta binlerce sürücü adayına kaliteli ve güvenilir eğitim sunuyoruz.</p>
          <div className="mt-8 flex flex-wrap gap-4"><a href={site.whatsapp} className="btn-gold gap-2">Kayıt Ol</a><Link href="/iletisim" className="btn-outline-white">İletişime Geç</Link></div>
          <div className="mt-12 grid max-w-[520px] grid-cols-3 gap-6 text-white">
            <Stat icon={<UsersIcon />} value="25+" text="Yıllık Deneyim"/>
            <Stat icon={<GradIcon />} value="Binlerce" text="Başarılı Öğrenci"/>
            <Stat icon={<ShieldIcon />} value="Güvenli" text="Eğitim Anlayışı"/>
          </div>
        </div>
      </div>
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-3"><span className="h-2 w-2 rounded-full bg-white"/><span className="h-2 w-2 rounded-full bg-white/80"/><span className="h-2 w-2 rounded-full bg-white/80"/></div>
    </section>

    <section className="bg-gradient-to-r from-[#061724] via-[#082947] to-[#061724] py-7 text-white shadow-[0_12px_35px_rgba(2,8,23,.18)]">
      <div className="mx-auto grid max-w-[1500px] gap-7 px-6 md:grid-cols-2 xl:grid-cols-4">
        <Feature icon={<UsersIcon />} title="Uzman Eğitmen Kadrosu" text="Deneyimli ve sertifikalı eğitmenler ile kaliteli eğitim."/>
        <Feature icon={<CalendarIcon />} title="Esnek Ders Saatleri" text="Size uygun gün ve saatlerde ders planlama imkanı."/>
        <Feature icon={<MapIcon />} title="Modern Eğitim Araçları" text="Güncel ve bakımlı araçlarımız ile güvenli eğitim."/>
        <Feature icon={<ShieldIcon />} title="Yüksek Başarı Oranı" text="Öğrencilerimizin başarı oranı bizim gururumuz."/>
      </div>
    </section>

    <section className="bg-slate-50 py-6 md:py-10">
      <div className="mx-auto max-w-[1500px] px-6">
        <div className="mb-7 text-center"><h2 className="text-3xl font-black tracking-tight text-slate-950 md:text-4xl">Ehliyet Kurslarımız</h2><div className="gold-line mx-auto mt-3"/></div>
        <div className="grid gap-6 lg:grid-cols-4">
          {courses.map((c)=><Link key={c.title} href={c.href} className="group relative min-h-[330px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_10px_35px_rgba(15,23,42,.09)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_55px_rgba(15,23,42,.16)]">
            <Image src={c.image} alt={c.title} fill className="object-cover object-[70%_center] transition duration-500 group-hover:scale-105"/>
            <div className="absolute inset-0 bg-[linear-gradient(90deg,#fff_0%,#fff_45%,rgba(255,255,255,.86)_60%,rgba(255,255,255,.12)_82%,rgba(255,255,255,0)_100%)]"/>
            <div className="relative z-10 flex h-full max-w-[63%] flex-col justify-between p-5 md:p-6">
              <div><p className="text-xs font-black uppercase tracking-widest text-gold">{c.label}</p><h3 className="mt-3 text-2xl font-black leading-tight text-slate-950">{c.title}</h3><p className="mt-4 max-h-28 overflow-hidden text-sm leading-7 text-slate-800">{c.text}</p></div>
              <span className="mt-4 inline-flex w-fit rounded-lg bg-navy px-4 py-3 text-sm font-black text-white">Detaylı Bilgi</span>
            </div>
          </Link>)}
        </div>
      </div>
    </section>

    <section className="bg-slate-50 pb-10">
      <div className="mx-auto max-w-[1500px] px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_10px_35px_rgba(15,23,42,.08)]">
          <h3 className="text-xl font-black text-slate-950">Direksiyon Sınavı Animasyonu</h3>
          <p className="mt-3 text-sm leading-7 text-slate-700">2025 yılı itibari ile yürürlüğe giren güncel direksiyon sınavı animasyonunu izleyerek sınavın işleyişi hakkında bilgi sahibi olabilirsiniz.</p>
          <div className="video-frame mt-5 rounded-xl"><iframe src={mebVideo} title="Direksiyon Sınavı Animasyonu" allowFullScreen/></div>
        </div>
      </div>
      <GoogleReviews />
    </section>
  </main>
}

function Stat({icon,value,text}:{icon:ReactNode;value:string;text:string}){return <div className="flex items-center gap-3"><div className="text-gold2">{icon}</div><div><b className="block text-2xl font-black leading-none text-white">{value}</b><span className="text-sm font-semibold text-white/90">{text}</span></div></div>}
function Feature({icon,title,text}:{icon:ReactNode;title:string;text:string}){return <div className="flex items-center gap-4"><div className="text-gold2">{icon}</div><div><b className="text-base font-black">{title}</b><p className="mt-1 text-sm font-medium leading-5 text-white/85">{text}</p></div></div>}
function UsersIcon(){return <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2"/><circle cx="9.5" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>}
function GradIcon(){return <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m22 10-10-5-10 5 10 5 10-5Z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/><path d="M22 10v6"/></svg>}
function ShieldIcon(){return <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>}
function CalendarIcon(){return <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01"/></svg>}
function MapIcon(){return <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>}
