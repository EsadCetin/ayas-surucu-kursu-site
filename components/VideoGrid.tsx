import { fallbackVideos, mebVideo, motorcycleExamVideo } from './data';

export default function VideoGrid() {
  return (
    <section className="section bg-white">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-10">
          <div className="mx-auto max-w-4xl text-center">
            <p className="eyebrow-dark">Direksiyon Sınavı Animasyonu</p>
            <h2 className="title-dark">Güncel sınav işleyişini önceden görün.</h2>
            <p className="mt-4 leading-8 text-slate-600">
              T.C. Milli Eğitim Bakanlığı Özel Öğretim Kurumları Genel Müdürlüğü tarafından hazırlanan 2025 yılı itibari ile yürürlüğe giren güncel direksiyon sınavına ait animasyonu buradan izleyerek direksiyon sınavının işleyişi hakkında bilgi sahibi olabilirsiniz.
            </p>
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-2">
            <div>
              <div className="video-frame rounded-xl">
                <iframe
                  src={mebVideo}
                  title="Otomobil Direksiyon Sınavı Animasyonu"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <p className="mt-3 text-center text-sm font-black text-slate-900">Otomobil için</p>
            </div>

            <div>
              <div className="video-frame rounded-xl">
                <iframe
                  src={motorcycleExamVideo}
                  title="Motosiklet Direksiyon Sınavı Animasyonu"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <p className="mt-3 text-center text-sm font-black text-slate-900">Motosiklet için</p>
            </div>
          </div>
        </div>

        <div className="rounded-[2rem] bg-gradient-to-br from-[#061724] to-[#082947] p-5 md:p-8">
          <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Video Arşivi</p>
              <h2 className="text-3xl font-black text-white md:text-5xl">Direksiyon Eğitimi Videoları</h2>
              <p className="mt-3 max-w-3xl text-sm font-medium leading-7 text-white/75 md:text-base">
                Park, rampa kalkış, güzergâh, araç tanıtımı ve sınav hazırlığı videolarını her kartın içinde doğrudan izleyebilirsiniz.
              </p>
            </div>
            <div className="w-fit rounded-2xl border border-white/10 bg-white/10 px-5 py-3 text-sm font-bold text-white/85">
              {fallbackVideos.length} eğitim videosu
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {fallbackVideos.map((v, index) => (
              <article
                key={v.id}
                className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.07] shadow-[0_18px_45px_rgba(0,0,0,.22)] transition duration-300 hover:-translate-y-1 hover:border-gold/60 hover:bg-white/[0.10]"
              >
                <div className="video-frame rounded-none">
                  <iframe
                    src={v.embed}
                    title={v.title}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
                <div className="flex items-start gap-3 p-4 md:p-5">
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold text-xs font-black text-navy">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-base font-black leading-snug text-white md:text-lg">{v.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
