import { site } from './data';

export default function GoogleReviews(){
  return <section className="bg-[#f8fafc] py-10" id="yorumlar">
    <div className="mx-auto max-w-[1500px] px-5">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-black text-slate-950 md:text-4xl">Google Yorumlarımız</h2>
        <div className="gold-line mx-auto mt-3" />
        <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">Bu alanda sahte veya temsili yorum gösterilmez. Google işletme profilindeki gerçek yorumları görüntüleyebilir, dilerseniz yeni yorum bırakabilirsiniz.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[.85fr_1.15fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-[0_10px_35px_rgba(15,23,42,.08)]">
          <div className="flex items-start gap-4">
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white shadow-md"><span className="text-4xl font-black text-[#4285F4]">G</span></div>
            <div>
              <h3 className="text-2xl font-black text-slate-950">Gerçek Google İşletme Yorumları</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">Google yorumları doğrudan Google işletme profilinden kontrol edilir. Widget bağlantısı eklenirse yorumlar bu bölümde canlı olarak görünür.</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href={site.maps} target="_blank" className="inline-flex rounded-xl bg-navy px-5 py-3 text-sm font-black text-white transition hover:bg-[#082947]">Yorumları Google’da Gör</a>
                <a href={site.reviewWrite} target="_blank" className="inline-flex rounded-xl border border-gold bg-white px-5 py-3 text-sm font-black text-navy transition hover:bg-gold">Google Yorumu Yaz</a>
              </div>
            </div>
          </div>
        </div>
        {site.googleReviewsWidget ? <iframe title="Google yorumları" src={site.googleReviewsWidget} className="min-h-[520px] w-full rounded-2xl border border-slate-200 bg-white shadow-[0_10px_35px_rgba(15,23,42,.08)]" /> :
        <iframe title="Ayaş Sürücü Kursu Google profili" src={site.mapsEmbed} className="min-h-[520px] w-full rounded-2xl border border-slate-200 bg-white shadow-[0_10px_35px_rgba(15,23,42,.08)]" loading="lazy" />}
      </div>
    </div>
  </section>
}
