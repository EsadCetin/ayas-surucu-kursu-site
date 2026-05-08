import { reviews, site } from './data';

export default function GoogleReviews(){
  return <section className="bg-[#f8fafc] py-5 md:py-8">
    <div className="mx-auto grid max-w-[1500px] gap-5 px-5 lg:grid-cols-[.78fr_1.22fr]">
      <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-[0_10px_35px_rgba(15,23,42,.08)]">
        <div className="flex items-start gap-4">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white shadow-md">
            <span className="text-4xl font-black text-[#4285F4]">G</span>
          </div>
          <div>
            <h3 className="text-2xl font-black text-slate-950">Google Yorumlarımız</h3>
            <div className="mt-3 flex items-center gap-3">
              <span className="text-xl font-black text-gold">4.9</span>
              <span className="text-gold">★★★★★</span>
              <span className="text-sm font-bold text-slate-500">Öğrenci değerlendirmeleri</span>
            </div>
            <p className="mt-3 text-sm leading-7 text-slate-600">Öğrencilerimizin görüşleri bizim için çok değerli. Tüm yorumları Google işletme profilimizden inceleyebilirsiniz.</p>
            <a href={site.maps} target="_blank" className="mt-5 inline-flex rounded-xl bg-navy px-5 py-3 text-sm font-black text-white transition hover:bg-[#082947]">Tüm Yorumları Gör</a>
          </div>
        </div>
      </div>
      {site.googleReviewsWidget ? <iframe src={site.googleReviewsWidget} className="h-[360px] w-full rounded-2xl border border-slate-200 bg-white shadow-[0_10px_35px_rgba(15,23,42,.08)]" /> : <div className="grid gap-5 md:grid-cols-3">
        {reviews.map((r,i)=><article key={i} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_10px_35px_rgba(15,23,42,.08)]">
          <div className="mb-3 flex items-center justify-between"><div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-sm font-black text-navy">{r.name.charAt(0)}</div><div><b className="block text-sm text-slate-950">{r.name}</b><span className="text-xs text-slate-500">{r.time}</span></div></div><span className="font-black text-[#4285F4]">G</span></div>
          <div className="mb-3 text-sm text-gold">★★★★★</div>
          <p className="text-sm leading-7 text-slate-600">{r.text}</p>
        </article>)}
      </div>}
    </div>
  </section>
}
