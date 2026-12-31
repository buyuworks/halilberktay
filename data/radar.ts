import fs from "node:fs";
import path from "node:path";
import type { RadarCategory, RadarItem, TopicId } from "@/lib/types";

/* ------------------------------------------------------------------
   KENAR NOTLARI — "Bugünlerde masamda"
   Kayıtlar icerik/kenar-notlari/*.json dosyalarındadır. Halil Berktay bunları
   /yonetim/ yazı ekranından ekler; buraya elle yazmak gerekmez.
   "ornek: true" olan kayıtlar tasarım aşamasından kalma yer tutuculardır
   (eserler gerçek, not alanı boş). Yorum uydurulmaz.
------------------------------------------------------------------- */

const DIR = path.join(process.cwd(), "icerik", "kenar-notlari");

type Kayit = {
  tarih: string | Date;
  tur: RadarCategory;
  eser: string;
  yazar?: string;
  kaynak?: string;
  baglanti?: string;
  not?: string;
  konular?: TopicId[];
  ornek?: boolean;
  yayinda?: boolean;
};

const gun = (d: string | Date) => (d instanceof Date ? d.toISOString() : String(d)).slice(0, 10);

function oku(): RadarItem[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => {
      const k = JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8")) as Kayit;
      return { f, k };
    })
    .filter(({ k }) => k.yayinda !== false && k.eser)
    .map(({ f, k }) => ({
      id: f.replace(/\.json$/, ""),
      date: gun(k.tarih),
      category: k.tur,
      itemTitle: k.eser,
      author: k.yazar || undefined,
      itemSource: k.kaynak ?? "",
      externalUrl: k.baglanti ?? "",
      berktayComment: k.not ?? "",
      tags: k.konular ?? [],
      placeholder: k.ornek || undefined,
    }))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export const RADAR: RadarItem[] = oku();

/** Halil Berktay'ın kendi eklediği (örnek olmayan) en az bir not var mı?
    Yoksa Kenar Notları menüde, aramada ve site haritasında gösterilmez; sayfa yerinde durur. */
export const HAS_REAL_NOTES = RADAR.some((r) => !r.placeholder);
