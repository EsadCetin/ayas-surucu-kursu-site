
"use client";

import { useEffect } from "react";

const androidUrl =
  "https://play.google.com/store/apps/details?id=com.cizgisoft.ayas&gl=TR";

const iosUrl =
  "https://apps.apple.com/tr/app/aya%C5%9F-s%C3%BCr%C3%BCc%C3%BC-kursu/id6830717505?l=tr";

export default function UygulamaPage() {
  useEffect(() => {
    const ua = navigator.userAgent;

    if (/android/i.test(ua)) {
      window.location.replace(androidUrl);
    } else if (
      /iPhone|iPad|iPod/i.test(ua) ||
      (navigator.platform === "MacIntel" &&
        navigator.maxTouchPoints > 1)
    ) {
      window.location.replace(iosUrl);
    }
  }, []);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-6 text-center">
      <h1 className="text-3xl font-bold text-slate-900">
        Ayaş Sürücü Kursu
      </h1>

      <p className="mt-3 mb-8 text-slate-600">
        Mobil uygulamamızı hemen indirin.
      </p>

      <div className="w-full max-w-xs space-y-4">
        <a
          href={androidUrl}
          className="block rounded-xl bg-slate-900 p-4 font-semibold text-white"
        >
          Google Play'den İndir
        </a>

        <a
          href={iosUrl}
          className="block rounded-xl bg-slate-900 p-4 font-semibold text-white"
        >
          App Store'dan İndir
        </a>
      </div>
    </main>
  );
}
