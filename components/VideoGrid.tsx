'use client';
import { useState } from 'react';
import { channelEmbed, fallbackVideos, mebVideo } from './data';

export default function VideoGrid(){
  const all = [{id:'channel-all', title:'@zeynephocaa Kanal Video Listesi', embed:channelEmbed}, ...fallbackVideos];
  const [active, setActive] = useState(all[0]);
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
      <div className="rounded-[2rem] bg-gradient-to-br from-[#061724] to-[#082947] p-6 md:p-8">
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Video Arşivi</p>
            <h2 className="text-3xl font-black text-white md:text-5xl">Direksiyon Eğitimi Videoları</h2>
          </div>
        </div>
        <div className="video-frame mb-8"><iframe src={active.embed} title={active.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen/></div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {all.map((v)=><button key={v.id} onClick={()=>setActive(v)} className={`rounded-2xl border p-5 text-left transition ${active.id===v.id?'border-gold bg-gold text-navy':'border-white/10 bg-white/8 text-white hover:border-gold/60 hover:bg-white/12'}`}>
            <span className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-sm font-black">▶</span>
            <h3 className="text-base font-black leading-snug">{v.title}</h3>
          </button>)}
        </div>
      </div>
    </div>
  </section>
}
