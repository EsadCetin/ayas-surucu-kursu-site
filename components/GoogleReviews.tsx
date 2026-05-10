import { site } from './data';

export default function GoogleReviews(){
  return <section className="bg-[#f8fafc] py-8">
    <div className="mx-auto max-w-[1500px] px-5">
      <div className="grid gap-6 lg:grid-cols-[.7fr_1.3fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-[0_10px_35px_rgba(15,23,42,.08)]">
          <div className="flex items-start gap-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white shadow-md">
              <span className="text-4xl font-black text-[#4285F4]">G</span>
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-950">Google Yorumlarımız</h3>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <span className="text-xl font-black text-gold">Google</span>
                <span className="text-gold">★★★★★</span>
                <span className="text-sm font-bold text-slate-500">Orijinal işletme profili</span>
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-600">Yorumlar doğrudan Google işletme profilinden incelenir. Sahte veya temsili yorum gösterilmez.</p>
              <a href={site.maps} target="_blank" className="mt-5 inline-flex rounded-xl bg-navy px-5 py-3 text-sm font-black text-white transition hover:bg-[#082947]">Google Yorumlarını Aç</a>
            </div>
          </div>
        </div>
        {site.googleReviewsWidget ? <iframe title="Google yorumları" src={site.googleReviewsWidget} className="min-h-[430px] w-full rounded-2xl border border-slate-200 bg-white shadow-[0_10px_35px_rgba(15,23,42,.08)]" /> :
        <iframe title="Ayaş Sürücü Kursu Google profili" src={site.mapsEmbed} className="min-h-[430px] w-full rounded-2xl border border-slate-200 bg-white shadow-[0_10px_35px_rgba(15,23,42,.08)]" loading="lazy" />}
      </div>
    </div>
  </section>
}
