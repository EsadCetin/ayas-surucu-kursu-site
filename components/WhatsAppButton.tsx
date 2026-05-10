import Image from 'next/image';
import { site } from './data';

export default function WhatsAppButton(){
  return (
    <a href={site.whatsapp} aria-label="WhatsApp" className="fixed bottom-6 right-6 z-50 grid h-16 w-16 place-items-center rounded-full shadow-2xl ring-4 ring-white/90 transition hover:scale-110">
      <Image src="/icons/whatsapp.png" alt="WhatsApp" width={64} height={64} className="h-full w-full object-contain" />
    </a>
  );
}
