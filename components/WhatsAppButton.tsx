import Image from 'next/image';
import { site } from './data';
export default function WhatsAppButton(){return <a href={site.whatsapp} aria-label="WhatsApp" className="fixed bottom-6 right-6 z-50 grid h-16 w-16 place-items-center rounded-full bg-[#25D366] shadow-2xl transition hover:scale-110"><Image src="/icons/whatsapp.svg" alt="WhatsApp" width={42} height={42}/></a>}
