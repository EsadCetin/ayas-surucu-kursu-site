import PageHero from "@/components/PageHero";
import VideoGrid from "@/components/VideoGrid";
export const metadata = { title: "Direksiyon Dersleri" };
export default function Page() {
  return (
    <main>
      <PageHero title="Direksiyon dersleri" eyebrow="Video arşivi" />
      <VideoGrid />
    </main>
  );
}
