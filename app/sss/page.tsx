import PageHero from "@/components/PageHero";
import Questions from "@/components/Questions";
export const metadata = { title: "Sık Sorulan Sorular" };
export default function Page() {
  return (
    <main>
      <PageHero title="Sık sorulan sorular" eyebrow="Yardım" />
      <Questions />
    </main>
  );
}
