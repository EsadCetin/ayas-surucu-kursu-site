import PageHero from '@/components/PageHero';
import { processSteps } from '@/components/data';
export const metadata={title:'Bilgilendirme'};
export default function Page(){return <main><PageHero title="Ehliyet Alma Süreci" subtitle="Kayıttan sertifika aşamasına kadar izlemeniz gereken süreç."/><section className="section bg-slate-50"><div className="mx-auto max-w-5xl px-4"><div className="space-y-4">{processSteps.map((s,i)=><div key={i} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"><div className="flex gap-4"><span className="mt-2 h-3 w-3 shrink-0 rounded-full bg-gold"/><p className="leading-8 text-slate-700">{s}</p></div></div>)}</div></div></section></main>}
