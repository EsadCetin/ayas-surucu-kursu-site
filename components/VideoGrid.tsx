'use client';
import { useState } from 'react';
import { fallbackVideos, mebVideo } from './data';

export default function VideoGrid(){
  const [active, setActive] = useState(fallbackVideos[0]);
  return <section className="section bg-white">
    <div className="mx-auto max-w-7xl px-4">
      <div className="mb-10 grid gap-8 lg:grid-cols-[.88fr_1.12fr] lg:items-center">
        <div>
          <p className="eyebrow-dark">Direksiyon Sınavı Animasyonu</p>
          <h2 className="title-dark">Güncel sınav işleyişini önceden görün.</h2>
          <p className="mt-4 leading-8 text-slate-600">T.C. Milli Eğitim Bakanlığı Özel Öğretim Kurumları Genel Müdürlüğü tarafından hazırlanan 2025 yılı itibari ile yürürlüğe giren güncel direksiyon sınavına ait animasyonu buradan izleyerek direksiyon sınavının işleyişi hakkında bilgi sahibi olabilirsiniz.</p>
        </div>
        <div className="video-frame"><iframe src={mebVideo} title="MEB Direksiyon Sınavı Animasyonu" allowFullScreen/></div>
      </div>
      <div className="rounded-[2rem] bg-gradient-to-br from-[#061724] to-[#082947] p-5 md:p-8">
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Video Arşivi</p>
            <h2 className="text-3xl font-black text-white md:text-5xl">Direksiyon Eğitimi Videoları</h2>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/10 px-5 py-3 text-sm font-bold text-white/85">{fallbackVideos.length} eğitim videosu</div>
        </div>
        <div className="video-frame mb-8"><iframe src={active.embed} title={active.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen/></div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {fallbackVideos.map((v, index)=><button key={v.id} onClick={()=>setActive(v)} className={`group overflow-hidden rounded-2xl border text-left transition ${active.id===v.id?'border-gold bg-gold text-navy':'border-white/10 bg-white/8 text-white hover:border-gold/60 hover:bg-white/12'}`}>
            <div className="relative aspect-video bg-black/30">
              <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt={v.title} className="h-full w-full object-cover opacity-85 transition group-hover:scale-105" loading="lazy" />
              <span className="absolute left-3 top-3 rounded-full bg-black/65 px-3 py-1 text-xs font-black text-white">{String(index+1).padStart(2,'0')}</span>
              <span className="absolute inset-0 grid place-items-center"><span className="grid h-12 w-12 place-items-center rounded-full bg-red-600 text-white shadow-xl">▶</span></span>
            </div>
            <div className="p-4"><h3 className="text-base font-black leading-snug">{v.title}</h3></div>
          </button>)}
        </div>
      </div>
    </div>
  </section>
}
