import PageHero from '@/components/PageHero';import GoogleReviews from '@/components/GoogleReviews';
export const metadata={title:'Google Yorumları'};
export default function Page(){return <main><PageHero title="Google Yorumlarımız" subtitle="Kursumuzla ilgili öğrenci deneyimlerini Google üzerinden inceleyin."/><GoogleReviews/></main>}
