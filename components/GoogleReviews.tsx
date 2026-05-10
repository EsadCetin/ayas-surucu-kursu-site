'use client';

import Script from 'next/script';
import { site } from './data';

export default function GoogleReviews(){
  return <section className="bg-[#f8fafc] py-10" id="yorumlar">
    <div className="mx-auto max-w-[1500px] px-5">
      <div className="mb-7 text-center">
        <p className="eyebrow-dark">Öğrenci Değerlendirmeleri</p>
        <h2 className="text-3xl font-black text-slate-950 md:text-4xl">Google Yorumlarımız</h2>
        <div className="gold-line mx-auto mt-3" />
        <p className="mx-auto mt-4 max-w-3xl leading-7 text-slate-600">Kursumuz hakkında yapılan gerçek Google değerlendirmelerini aşağıdan inceleyebilir, dilerseniz kendi deneyiminizi de paylaşabilirsiniz.</p>
      </div>
      <div className="rounded-[2rem] border border-slate-200 bg-white p-4 shadow-[0_18px_50px_rgba(15,23,42,.10)] md:p-7">
        <div className="mb-6 flex flex-col gap-4 rounded-3xl bg-gradient-to-r from-[#061724] to-[#082947] p-5 text-white md:flex-row md:items-center md:justify-between md:p-6">
          <div>
            <h3 className="text-2xl font-black">Gerçek Google işletme yorumları</h3>
            <p className="mt-2 text-sm leading-6 text-white/80">Bu bölüm Elfsight Google Reviews widget’ı ile Google işletme yorumlarınızı canlı gösterir.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={site.maps} target="_blank" rel="noreferrer" className="rounded-xl border border-white/25 px-5 py-3 text-sm font-black text-white transition hover:bg-white hover:text-navy">Google’da Gör</a>
            <a href={site.reviewWrite} target="_blank" rel="noreferrer" className="rounded-xl bg-gold px-5 py-3 text-sm font-black text-navy transition hover:bg-gold2">Yorum Yap</a>
          </div>
        </div>
        <Script src="https://static.elfsight.com/platform/platform.js" strategy="afterInteractive" />
        <div className="min-h-[430px] overflow-hidden rounded-2xl bg-white">
          <div className="elfsight-app-f2c7097c-668c-4a4b-8b4f-acded5820663" data-elfsight-app-lazy />
        </div>
      </div>
    </div>
  </section>
}
