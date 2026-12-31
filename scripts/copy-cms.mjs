// Yazı ekranı (Sveltia CMS) dosyalarını npm paketinden public/yonetim/cms/ içine kopyalar.
// "npm run build" öncesinde kendiliğinden çalışır (prebuild). Sürüm package.json'da sabitlenir,
// böylece ekran dışarıdaki bir CDN'e bağlı kalmaz ve habersiz değişmez.
import fs from "node:fs";
import path from "node:path";

const src = path.join("node_modules", "@sveltia", "cms", "dist");
const dst = path.join("public", "yonetim", "cms");
fs.rmSync(dst, { recursive: true, force: true });
// Ana dosya ek parçaları (chunks/) kendi klasöründen yükler; harita (.map) dosyaları gerekmez.
fs.cpSync(src, dst, { recursive: true, filter: (f) => !f.endsWith(".map") && !f.endsWith(".mjs") });
console.log("Sveltia CMS kopyalandı →", dst);
