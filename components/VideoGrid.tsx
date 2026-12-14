"use client";
import { useState, useRef } from "react";
import { Play, ArrowUpRight, X } from "lucide-react";
import { fallbackVideos, mebVideo, motorcycleExamVideo } from "./data";
const covers: Record<string, string> = {
  DIfoEIs1bJ0: "/images/ders-DIfoEIs1bJ0.webp",
  l5TR6jCAc9U: "/images/ders-l5TR6jCAc9U.webp",
  EOi2l7b8LT0: "/images/ders-EOi2l7b8LT0.webp",
  rsN9hd0bhUQ: "/images/ders-rsN9hd0bhUQ.webp",
  DAyVR_jaNUA: "/images/ders-DAyVR_jaNUA.webp",
  "8QCz94CwarE": "/images/ders-8QCz94CwarE.webp",
  TMWFPzkOpQQ: "/images/ders-TMWFPzkOpQQ.webp",
  e_lDA2veMOo: "/images/ders-e_lDA2veMOo.webp",
  hWwH56NoG2g: "/images/ders-hWwH56NoG2g.webp",
  O4wQW0_APPg: "/images/ders-O4wQW0_APPg.webp",
  CGitf1zI9Pw: "/images/ders-CGitf1zI9Pw.webp",
  "6XTRld0EGlM": "/images/ders-6XTRld0EGlM.webp",
  "5K-sVzlXlV0": "/images/ders-5K-sVzlXlV0.webp",
  nBCklEd_Z6g: "/images/ders-nBCklEd_Z6g.webp",
  PlH7mnu14tU: "/images/ders-PlH7mnu14tU.webp",
  "8HU_nnOFTbc": "/images/ders-8HU_nnOFTbc.webp",
  "Lo-vs2U4FXE": "/images/ders-Lo-vs2U4FXE.webp",
};
const videos = [
  {
    id: "DIfoEIs1bJ0",
    title: "Otomobil sınavı",
    embed: mebVideo,
    group: "Sınav",
  },
  {
    id: "l5TR6jCAc9U",
    title: "Motosiklet sınavı",
    embed: motorcycleExamVideo,
    group: "Sınav",
  },
  ...fallbackVideos.map((v) => ({
    ...v,
    group: /Tanıtım/.test(v.title)
      ? "Araç tanıtımı"
      : /Park/.test(v.title)
        ? "Park"
        : "Sürüş",
  })),
];
export default function VideoGrid() {
  const [group, pick] = useState("Tümü");
  const [video, set] = useState<(typeof videos)[number]>();
  const ref = useRef<HTMLDialogElement>(null);
  const shown = videos.filter((v) => group === "Tümü" || v.group === group);
  const play = (v: (typeof videos)[number]) => {
    set(v);
    ref.current?.showModal();
  };
  return (
    <section className="wrap archive">
      <button className="media-lead" onClick={() => play(videos[0])}>
        <img src="/images/yolda.webp" alt="" />
        <span>
          <small>MEB SINAV ANİMASYONU</small>Otomobil sınavı
        </span>
        <i>
          <Play size={21} fill="currentColor" />
        </i>
      </button>
      <div className="filters" role="group" aria-label="Video konusu">
        {["Tümü", "Sınav", "Park", "Sürüş", "Araç tanıtımı"].map((g) => (
          <button key={g} aria-pressed={group === g} onClick={() => pick(g)}>
            {g}
          </button>
        ))}
      </div>
      <div className="index-label" aria-live="polite">
        {shown.length} video
      </div>
      <div className="playlist">
        {shown.map((v) => (
          <button key={v.embed} onClick={() => play(v)}>
            <span className="lesson-cover">
              <img src={covers[v.id]} alt="" loading="lazy" decoding="async" />
              <i>
                <Play size={12} fill="currentColor" />
              </i>
            </span>
            <span>
              {v.title.replace("Güzergâh Çalışması - ", "")}
              <small>
                {v.title.startsWith("Güzergâh")
                  ? "Sürüş · Temsili görsel"
                  : v.group}
              </small>
            </span>
            <ArrowUpRight size={17} />
          </button>
        ))}
      </div>
      <dialog
        className="player"
        ref={ref}
        aria-label="Ders videosu"
        onClose={() => set(undefined)}
        onClick={(e) => {
          if (e.target === ref.current) ref.current.close();
        }}
      >
        {video && (
          <div>
            <header>
              <b>{video.title}</b>
              <button aria-label="Kapat" onClick={() => ref.current?.close()}>
                <X size={21} />
              </button>
            </header>
            <iframe
              title={video.title}
              src={video.embed + "&autoplay=1"}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
            <a
              className="plain"
              target="_blank"
              rel="noreferrer"
              href={video.embed.split("?")[0].replace("embed/", "watch?v=")}
            >
              YouTube’da aç
              <ArrowUpRight size={16} />
            </a>
          </div>
        )}
      </dialog>
    </section>
  );
}
