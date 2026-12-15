import { MobileActions } from "@/components/Mobile";
import type { Viewport } from "next";
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};
import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "@fontsource-variable/manrope";

import "./sabah.css";
import "./site.css";
import "./theme.css";

// Set the theme before the browser paints, including on hard reloads.
const initialTheme = `(function(){
  var saved;
  try { saved = localStorage.getItem("ayas-theme"); } catch (_) {}
  document.documentElement.dataset.theme =
    saved === "light" || saved === "dark" ? saved :
    window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
})();`;

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ayassurucukursu.com"),
  title: {
    default: "Ayaş Sürücü Kursu | Ankara Ayaş Ehliyet ve Direksiyon Eğitimi",
    template: "%s | Ayaş Sürücü Kursu",
  },
  description:
    "Ayaş Sürücü Kursu; B sınıfı, A1, A2 ehliyet ve birebir direksiyon eğitimi için profesyonel sürücü kursu.",
  itunes: { appId: "6830717505" },
  icons: { icon: "/icon.png", apple: "/apple-icon.png" },
  openGraph: {
    title: "Ayaş Sürücü Kursu",
    description: "Güvenli sürüş, güvenli gelecek.",
    url: "https://www.ayassurucukursu.com",
    siteName: "Ayaş Sürücü Kursu",
    locale: "tr_TR",
    type: "website",
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initialTheme }} />
      </head>
      <body id="baslangic">
        <Header />
        {children}
        <Footer />
        <MobileActions />
      </body>
    </html>
  );
}
