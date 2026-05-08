import { fallbackVideos, mebVideo, videoPlaylist } from './data';

export default function VideoGrid(){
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
            <p className="eyebrow">Zeynep Hoca Eğitim Videoları</p>
            <h2 className="text-3xl font-black text-white md:text-5xl">Videolar site içinde izlenebilir.</h2>
            <p className="mt-4 max-w-3xl leading-8 text-white/75">Kanal içerikleri ayrı siteye yönlendirmeden, gömülü YouTube oynatıcılarıyla gösterilir. Listenin tamamını üstteki oynatıcıdan, seçili eğitim başlıklarını alttaki kartlardan izleyebilirsiniz.</p>
          </div>
          <a href="https://www.youtube.com/@zeynephocaa/videos" target="_blank" className="rounded-xl border border-gold/50 px-5 py-3 text-sm font-black text-white transition hover:bg-gold hover:text-navy">Kanalı Aç</a>
        </div>
        <div className="video-frame mb-8"><iframe src={videoPlaylist} title="Zeynep Hoca tüm videolar" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen/></div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {fallbackVideos.map((v)=><article key={v.id} className="overflow-hidden rounded-2xl border border-white/10 bg-white/8 shadow-xl">
            <div className="video-frame rounded-none shadow-none"><iframe src={v.embed} title={v.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen/></div>
            <div className="p-4"><h3 className="text-base font-black text-white">{v.title}</h3></div>
          </article>)}
        </div>
      </div>
    </div>
  </section>
}
