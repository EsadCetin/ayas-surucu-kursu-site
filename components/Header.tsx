'use client';
import Image from 'next/image';
import Link from 'next/link';
import { nav, site } from './data';
import { useState } from 'react';

function PhoneIcon(){return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 5.15 12.8 19.8 19.8 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.77.62 2.6a2 2 0 0 1-.45 2.11L8 9.66a16 16 0 0 0 6.34 6.34l1.23-1.23a2 2 0 0 1 2.11-.45c.83.29 1.7.5 2.6.62A2 2 0 0 1 22 16.92Z"/></svg>}
function MenuIcon({open}:{open:boolean}){return open?<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>:<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>}
function WhatsAppIcon(){return <svg width="25" height="25" viewBox="0 0 32 32" fill="currentColor"><path d="M16.02 3.2A12.66 12.66 0 0 0 5.18 22.43L3.6 28.8l6.52-1.53A12.67 12.67 0 1 0 16.02 3.2Zm0 2.34a10.33 10.33 0 1 1-5.28 19.2l-.47-.28-3.05.72.74-2.96-.31-.49A10.33 10.33 0 0 1 16.02 5.54Zm-4.1 5.27c-.24 0-.64.09-.98.47-.34.37-1.29 1.26-1.29 3.07s1.32 3.56 1.5 3.8c.19.25 2.55 4.08 6.3 5.55 3.12 1.23 3.76.98 4.44.92.68-.06 2.2-.9 2.51-1.77.31-.87.31-1.61.22-1.77-.09-.15-.34-.25-.71-.43-.37-.18-2.2-1.09-2.54-1.21-.34-.13-.59-.18-.84.18-.25.37-.96 1.21-1.18 1.46-.22.25-.43.28-.8.1-.37-.19-1.57-.58-2.99-1.85-1.1-.98-1.85-2.2-2.07-2.57-.22-.37-.02-.57.16-.75.17-.17.37-.43.56-.65.19-.22.25-.37.37-.62.12-.25.06-.47-.03-.65-.09-.18-.84-2.03-1.15-2.78-.3-.72-.61-.62-.84-.64l-.64-.01Z"/></svg>}

export default function Header(){
  const [open,setOpen]=useState(false);
  return <header className="fixed top-0 z-50 w-full border-b border-gold/70 bg-[#061724]/96 shadow-[0_10px_30px_rgba(0,0,0,.25)] backdrop-blur-xl">
    <div className="mx-auto flex h-[78px] max-w-[1600px] items-center justify-between px-6 xl:px-10">
      <Link href="/" className="flex items-center">
        <Image src="/images/logo-dark.png" alt="Ayaş Sürücü Kursu" width={170} height={64} className="h-16 w-auto object-contain" priority/>
      </Link>
      <nav className="hidden items-center gap-8 text-[15px] font-extrabold text-white lg:flex">
        {nav.map(([t,h])=><Link key={h} href={h} className="navlink flex items-center gap-1 transition hover:text-gold2">{t}{t==='Ehliyet Kursları' && <span className="text-gold2">⌄</span>}</Link>)}
      </nav>
      <div className="hidden items-center gap-4 lg:flex">
        <a href={site.phonePrimaryHref} className="inline-flex items-center gap-2 rounded-full border border-gold/70 px-5 py-3 text-[15px] font-black text-white transition hover:bg-gold hover:text-navy"><PhoneIcon /> {site.phonePrimary}</a>
        <a href={site.phoneSecondaryHref} className="inline-flex items-center gap-2 text-[15px] font-black text-white transition hover:text-gold2"><PhoneIcon /> {site.phoneSecondary}</a>
        <a href={site.whatsapp} className="grid h-12 w-12 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105" aria-label="WhatsApp"><WhatsAppIcon /></a>
      </div>
      <button onClick={()=>setOpen(!open)} className="rounded-xl border border-white/20 p-3 text-white lg:hidden" aria-label="Menü"><MenuIcon open={open}/></button>
    </div>
    {open&&<div className="border-t border-white/10 bg-navy px-5 py-5 lg:hidden">{nav.map(([t,h])=><Link key={h} onClick={()=>setOpen(false)} href={h} className="block rounded-lg px-3 py-3 font-semibold text-white hover:bg-white/10">{t}</Link>)}<div className="mt-3 flex gap-2"><a href={site.phonePrimaryHref} className="btn-gold flex-1 text-center">Ara</a><a href={site.whatsapp} className="btn-dark flex-1 text-center">WhatsApp</a></div></div>}
  </header>
}
