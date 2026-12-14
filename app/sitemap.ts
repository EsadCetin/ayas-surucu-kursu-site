import type { MetadataRoute } from "next";
const routes = [
  "",
  "/hakkimizda",
  "/ehliyet-kurslari",
  "/otomobil-ehliyeti",
  "/motosiklet-ehliyeti",
  "/direksiyon-dersleri",
  "/bilgilendirme",
  "/yorumlar",
  "/iletisim",
  "/sss",
  "/uygulama",
  "/gizlilik-politikasi",
];
export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({
    url: `https://www.ayassurucukursu.com${r}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: r === "" ? 1 : 0.8,
  }));
}
