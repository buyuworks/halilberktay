/* Hocanın kendi yazılarının toplandığı bölüm. Adı ileride değişebilir (ör. "Blog");
   o zaman burası, app/kenar-notlari klasörünün adı ve public/yonetim/config.yml değişir. */
export const NOTLAR_BOLUMU = {
  ad: "Kenar Notları",
  tekil: "Kenar notu",
  yol: "/kenar-notlari/",
  baslik: "Bugünlerde masamda",
  altBaslik: "Okuduklarım, izlediklerim, takip ettiklerim",
} as const;
