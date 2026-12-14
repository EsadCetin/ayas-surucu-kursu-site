"use client";

import PageHero from "@/components/PageHero";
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
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
    ) {
      window.location.replace(iosUrl);
    }
  }, []);

  return (
    <main>
      <PageHero
        eyebrow="Öğrenci rehberi"
        title="E-sınav uygulaması"
        subtitle="Telefonunuzla QR kodu okutun veya uygulama mağazanızı seçin."
      />
      <div className="wrap stores">
        {[
          [iosUrl, "ios", "iPhone ve iPad", "App Store"],
          [androidUrl, "android", "Android", "Google Play"],
        ].map(([url, name, title, store]) => (
          <a key={name} href={url}>
            <b>{title}</b>
            <img
              src={
                name === "ios"
                  ? "/images/exam-ios.png"
                  : "/images/exam-android.png"
              }
              width="178"
              height="178"
              alt={store + " QR kodu"}
            />
            <span className="action primary">{store} ↗</span>
          </a>
        ))}
      </div>
    </main>
  );
}
