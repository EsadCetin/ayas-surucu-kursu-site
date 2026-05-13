'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState, type ReactNode } from 'react';
import { site } from './data';

const slides = [
  { src:'/images/hero-clio.png', title:'Kaliteli Eğitim,', highlight:'Yüksek Başarı', text:"1999 yılından bu yana Ayaş'ta binlerce sürücü adayına kaliteli ve güvenilir eğitim sunuyoruz. Önceliğimiz memnuniyetiniz." },
  { src:'/images/hero-a1.png', title:'Temel Eğitim,', highlight:'Güvenli Sürüş', text:'A1 motosiklet eğitimlerinde denge, kalkış, duruş ve sınav parkuru uygulamaları adayın seviyesine göre çalışılır.' },
  { src:'/images/hero-a2.png', title:'Güçlü Hazırlık,', highlight:'Bilinçli Sürüş', text:'A2 motosiklet eğitimlerinde daha güçlü motosikletlerde hâkimiyet, frenleme ve güvenli sürüş davranışları geliştirilir.' }
];

export default function HeroSlider(){
  const [active,setActive]=useState(0);
  const slide = slides[active];
  useEffect(()=>{const t=setInterval(()=>setActive((x)=>(x+1)%slides.length),5500); return ()=>clearInterval(t)},[]);
  const next=()=>setActive((x)=>(x+1)%slides.length);
  const prev=()=>setActive((x)=>(x-1+slides.length)%slides.length);
  return <section className="relative overflow-hidden bg-navy pt-[78px]">
    <div className="absolute inset-0 top-[78px]">
      {slides.map((s,i)=><Image key={s.src} src={s.src} alt="Ayaş Sürücü Kursu eğitim görseli" fill priority={i===0} sizes="100vw" className={`object-cover object-[58%_center] transition-all duration-700 md:object-center ${i===active?'opacity-100 scale-100':'opacity-0 scale-105'}`}/>) }
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,17,31,.98)_0%,rgba(4,17,31,.90)_29%,rgba(4,17,31,.42)_52%,rgba(4,17,31,.08)_76%,rgba(4,17,31,.02)_100%)]"/>
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-navy/55 to-transparent"/>
    </div>
    <button onClick={prev} className="absolute left-4 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-black/20 px-3 py-2 text-4xl leading-none text-white/90 backdrop-blur transition hover:bg-black/40 md:block" aria-label="Önceki görsel">‹</button>
    <button onClick={next} className="absolute right-4 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-black/20 px-3 py-2 text-4xl leading-none text-white/90 backdrop-blur transition hover:bg-black/40 md:block" aria-label="Sonraki görsel">›</button>
    <div className="relative mx-auto flex min-h-[490px] max-w-[1600px] items-center px-5 md:min-h-[562px] md:px-6 xl:px-11">
      <div className="reveal max-w-[580px] py-10 md:py-14">
        <h1 className="text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl md:text-7xl">{slide.title}<br/><span className="text-gold2">{slide.highlight}</span></h1>
        <p className="mt-5 max-w-[450px] text-base font-medium leading-7 text-white/95 md:mt-6 md:text-xl md:leading-8">{slide.text}</p>
        <div className="mt-8 flex flex-wrap gap-4"><a href={site.whatsapp} className="btn-gold gap-2">Kayıt Ol</a><Link href="/iletisim" className="btn-outline-white">İletişime Geç</Link></div>
        <div className="mt-7 grid max-w-[560px] grid-cols-3 gap-2 text-white md:mt-12 md:gap-6">
          <Stat icon={<UsersIcon />} value="25+" text="Yıllık Deneyim"/>
          <Stat icon={<GradIcon />} value="15 Bin+" text="Başarılı Öğrenci"/>
          <Stat icon={<ShieldIcon />} value="100%" text="Müşteri Memnuniyeti"/>
        </div>
      </div>
    </div>
    <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-3">{slides.map((_,i)=><button key={i} onClick={()=>setActive(i)} aria-label={`${i+1}. görsel`} className={`h-2.5 rounded-full transition-all ${i===active?'w-7 bg-white':'w-2.5 bg-white/70'}`}/>)}</div>
  </section>
}
function Stat({icon,value,text}:{icon:ReactNode;value:string;text:string}){return <div className="flex flex-col items-center justify-center gap-1 text-center md:flex-row md:items-center md:justify-start md:gap-3 md:text-left"><div className="text-gold2 [&_svg]:h-7 [&_svg]:w-7 md:[&_svg]:h-[38px] md:[&_svg]:w-[38px]">{icon}</div><div><b className="block text-xl font-black leading-none text-white md:text-2xl">{value}</b><span className="block text-[11px] font-semibold leading-tight text-white/90 md:text-sm">{text}</span></div></div>}
function UsersIcon(){return <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2"/><circle cx="9.5" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>}
function GradIcon(){return <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m22 10-10-5-10 5 10 5 10-5Z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/><path d="M22 10v6"/></svg>}
function ShieldIcon(){return <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>}
