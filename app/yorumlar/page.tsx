import PageHero from "@/components/PageHero";
import GoogleReviews from "@/components/GoogleReviews";
export const metadata = { title: "Öğrenci Yorumları" };
export default function Page() {
  return (
    <main>
      <PageHero
        title="Öğrenci yorumları"
        eyebrow="Google yorumları"
        subtitle="Kursiyerlerimizin Google’da paylaştığı deneyimlerden bir seçki."
      />
      <GoogleReviews />
    </main>
  );
}
