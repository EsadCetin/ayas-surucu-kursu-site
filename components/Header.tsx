'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { nav, site } from './data';
import { useState } from 'react';
import LogoMark from './LogoMark';

function PhoneIcon(){return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 5.15 12.8 19.8 19.8 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.77.62 2.6a2 2 0 0 1-.45 2.11L8 9.66a16 16 0 0 0 6.34 6.34l1.23-1.23a2 2 0 0 1 2.11-.45c.83.29 1.7.5 2.6.62A2 2 0 0 1 22 16.92Z"/></svg>}
function MenuIcon({open}:{open:boolean}){return open?<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>:<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>}
function WhatsAppIcon(){return <svg width="25" height="25" viewBox="0 0 32 32" fill="none" aria-hidden="true"><path fill="currentColor" d="M16.02 3.2A12.74 12.74 0 0 0 5.1 22.5L3.55 28.8l6.45-1.52A12.72 12.72 0 1 0 16.02 3.2Zm0 2.33a10.4 10.4 0 1 1-5.3 19.33l-.42-.25-3.4.8.82-3.3-.27-.43A10.4 10.4 0 0 1 16.02 5.53Zm-4.03 4.98c-.25 0-.65.1-1 .47-.35.38-1.32 1.29-1.32 3.15s1.35 3.65 1.54 3.9c.19.25 2.62 4.18 6.48 5.7 3.2 1.26 3.86.8 4.56.75.7-.06 2.27-.93 2.6-1.83.32-.9.32-1.67.22-1.83-.1-.16-.35-.25-.75-.44-.4-.2-2.27-1.12-2.62-1.25-.35-.13-.6-.2-.86.2-.25.38-.99 1.25-1.22 1.5-.22.25-.45.28-.85.1-.4-.2-1.67-.62-3.18-1.97-1.17-1.05-1.96-2.35-2.19-2.75-.22-.39-.02-.61.17-.8.18-.18.4-.46.6-.69.2-.23.26-.39.4-.65.13-.26.06-.49-.03-.69-.1-.2-.86-2.07-1.18-2.84-.3-.73-.62-.64-.86-.65h-.51Z"/></svg>}

export default function Header(){
  const [open,setOpen]=useState(false);
  const pathname = usePathname();
  const isActive = (href:string) => href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
  return <header className="fixed top-0 z-50 w-full border-b border-gold/70 bg-[#061724]/96 shadow-[0_10px_30px_rgba(0,0,0,.25)] backdrop-blur-xl">
    <div className="mx-auto flex h-[78px] max-w-[1600px] items-center justify-between px-4 xl:px-10">
      <LogoMark />
      <nav className="hidden items-center gap-7 text-[15px] font-extrabold text-white lg:flex">
        {nav.map(([t,h])=>{
          const active = isActive(h);
          return <Link key={h} href={h} className={`navlink ${active ? 'navlink-active text-gold2' : 'text-white hover:text-gold2'} transition`}>{t}</Link>
        })}
      </nav>
      <div className="hidden items-center gap-4 lg:flex">
        <a href={site.phonePrimaryHref} className="inline-flex items-center gap-2 rounded-full border border-gold/70 px-5 py-3 text-[15px] font-black text-white transition hover:bg-gold hover:text-navy"><PhoneIcon /> {site.phonePrimary}</a>
        <a href={site.phoneSecondaryHref} className="inline-flex items-center gap-2 text-[15px] font-black text-white transition hover:text-gold2"><PhoneIcon /> {site.phoneSecondary}</a>
        <a href={site.whatsapp} className="grid h-12 w-12 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105" aria-label="WhatsApp">
          <WhatsAppIcon />
        </a>
      </div>
      <button onClick={()=>setOpen(!open)} className="rounded-xl border border-white/20 p-3 text-white lg:hidden" aria-label="Menü"><MenuIcon open={open}/></button>
    </div>
    {open&&<div className="border-t border-white/10 bg-navy px-5 py-5 lg:hidden">{nav.map(([t,h])=>{const active=isActive(h);return <Link key={h} onClick={()=>setOpen(false)} href={h} className={`block rounded-lg px-3 py-3 font-semibold ${active?'bg-white/10 text-gold2':'text-white hover:bg-white/10'}`}>{t}</Link>})}<div className="mt-3 flex gap-2"><a href={site.phonePrimaryHref} className="btn-gold flex-1 text-center">Ara</a><a href={site.whatsapp} className="btn-dark flex-1 text-center">WhatsApp</a></div></div>}
  </header>
}
