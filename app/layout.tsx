import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const description = 'Ayaş Sürücü Kursu; Ankara Ayaş’ta B sınıfı manuel ve otomatik otomobil ehliyeti, A1-A2 motosiklet ehliyeti ve birebir direksiyon eğitimi sunan profesyonel sürücü kursudur.';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.ayassurucukursu.com'),
  title: {
    default: 'Ayaş Sürücü Kursu | Ankara Ayaş Ehliyet Kursu',
    template: '%s | Ayaş Sürücü Kursu'
  },
  description,
  keywords: [
    'Ayaş Sürücü Kursu',
    'Ayaş ehliyet kursu',
    'Ankara Ayaş sürücü kursu',
    'B sınıfı manuel ehliyet',
    'B sınıfı otomatik ehliyet',
    'A1 motosiklet ehliyeti',
    'A2 motosiklet ehliyeti',
    'direksiyon eğitimi'
  ],
  icons: {
    icon: [
      { url: '/icon.png', sizes: '512x512', type: 'image/png' }
    ],
    apple: [{ url: '/apple-icon.png', sizes: '512x512', type: 'image/png' }]
  },
  openGraph: {
    title: 'Ayaş Sürücü Kursu',
    description,
    url: 'https://www.ayassurucukursu.com',
    siteName: 'Ayaş Sürücü Kursu',
    locale: 'tr_TR',
    type: 'website',
    images: [
      { url: '/images/og-image.png', width: 1200, height: 630, alt: 'Ayaş Sürücü Kursu' }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ayaş Sürücü Kursu',
    description,
    images: ['/images/og-image.png']
  }
};

export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="tr"><body><Header/>{children}<Footer/><WhatsAppButton/></body></html>;
}
