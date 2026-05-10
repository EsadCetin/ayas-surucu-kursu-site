import PageHero from '@/components/PageHero';
import Image from 'next/image';
import { site } from '@/components/data';

export const metadata={title:'Manuel ve Otomatik Otomobil Ehliyeti'};

export default function Page(){return <main>
  <PageHero title="Manuel ve Otomatik Otomobil Ehliyeti" subtitle="B sınıfı manuel ve otomatik araç eğitimiyle sınav sürecine güvenli hazırlık."/>
  <section className="section bg-white">
    <div className="mx-auto grid max-w-[1500px] gap-8 px-5 lg:grid-cols-2">
      <CarCard
        id="manuel"
        title="Manuel Otomobil Ehliyeti"
        label="B Sınıfı Manuel"
        img="/images/clio-training.png"
        text="Manuel otomobil ehliyeti, manuel vites araç kullanmak ve ehliyetinde otomatik vites sınırlaması olmasını istemeyen adaylar için en kapsamlı B sınıfı tercihtir. Manuel sınıfa kayıt yaptıran adaylarda eğitim ve sınav manuel araçla yapılır. Bu süreçte debriyaj kullanımı, kavrama noktası, vites geçişleri, yokuş kalkışı, park uygulamaları, şerit takibi ve sınav güzergâhı aşamalı olarak çalışılır."
        bullets={["18 yaşını dolduran adaylar başvurabilir.","Eğitim ve sınav manuel araçla yapılır.","Manuel belge otomatik vites araç kullanımını da kapsar.","Park, yokuş kalkışı ve sınav hazırlığı birebir uygulanır."]}
      />
      <CarCard
        id="otomatik"
        title="Otomatik Otomobil Ehliyeti"
        label="B Sınıfı Otomatik"
        img="/images/clio-training.png"
        text="Otomatik otomobil ehliyeti, otomatik vites araç kullanmak isteyen adaylar için sade, konforlu ve anlaşılır bir eğitim süreci sunar. Debriyaj ve manuel vites geçişleri olmadığı için aday; direksiyon hâkimiyeti, ayna kontrolü, trafik akışı, park manevraları ve sınav kurallarına daha rahat odaklanır. Bu sınıfta eğitim otomatik araçla yapılır ve sınav otomatik araçla uygulanır."
        bullets={["18 yaşını dolduran adaylar başvurabilir.","Eğitim ve sınav otomatik araçla yapılır.","Otomatik belgeyle manuel vites araç kullanılamaz.","Trafik akışı, park, geri manevra ve sınav hazırlığı çalışılır."]}
      />
    </div>
  </section>
</main>}

function CarCard(p:{id:string;title:string;label:string;img:string;text:string;bullets:string[]}){return <article id={p.id} className="card-hover overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-sm">
  <div className="relative h-80"><Image src={p.img} alt={p.title} fill className="object-cover object-center"/></div>
  <div className="p-7">
    <p className="text-xs font-black uppercase tracking-widest text-gold">{p.label}</p>
    <h2 className="mt-2 text-3xl font-black text-slate-950">{p.title}</h2>
    <p className="mt-4 leading-8 text-slate-600">{p.text}</p>
    <ul className="mt-5 space-y-3">{p.bullets.map((b)=><li key={b} className="flex gap-3 text-sm leading-6 text-slate-700"><span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-gold"/>{b}</li>)}</ul>
    <a href={site.whatsapp} className="btn-gold mt-7">Kayıt İçin İletişime Geç</a>
  </div>
</article>}
