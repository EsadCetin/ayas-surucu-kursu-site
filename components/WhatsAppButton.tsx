import { site } from './data';
export default function WhatsAppButton(){return <a href={site.whatsapp} aria-label="WhatsApp" className="fixed bottom-6 right-6 z-50 grid h-16 w-16 place-items-center rounded-full bg-[#25D366] p-3 shadow-2xl ring-4 ring-white/90 transition hover:scale-110"><img src="/icons/whatsapp.svg" alt="" className="h-full w-full" /></a>}
