import PageHero from '@/components/PageHero';import { faq } from '@/components/data';
export const metadata={title:'Sık Sorulan Sorular'};
export default function Page(){return <main><PageHero title="Sık Sorulan Sorular" subtitle="Ehliyet süreciyle ilgili merak edilenler."/><section className="section bg-white"><div className="mx-auto max-w-4xl space-y-4 px-4">{faq.map(({q,a})=><div key={q} className="rounded-3xl border bg-slate-50 p-6 shadow-sm"><h2 className="text-xl font-black text-slate-950">{q}</h2><p className="mt-3 leading-7 text-slate-600">{a}</p></div>)}</div></section></main>}
