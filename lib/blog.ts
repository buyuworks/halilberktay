import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

/* ------------------------------------------------------------------
   BLOG
   Yazılar icerik/blog/*.md dosyalarındadır (üstte başlık/tarih bilgisi,
   altta Markdown metin). Halil Berktay bunları /yonetim/ yazı ekranından
   yazar; ekran dosyayı depoya kaydeder, site birkaç dakika içinde yeniden
   derlenir. Dosya adı (uzantısız) yazının adresidir: /blog/<dosya-adi>/
------------------------------------------------------------------- */

const DIR = path.join(process.cwd(), "icerik", "blog");

export interface BlogPost {
  slug: string;
  title: string;
  /** Yazarın kendi alt başlığı/girişi (isteğe bağlı) */
  subtitle?: string;
  date: string; // yyyy-mm-dd
  cover?: string;
  coverAlt?: string;
  html: string;
  readingTime: number;
}

const gun = (d: unknown) => (d instanceof Date ? d.toISOString() : String(d ?? "")).slice(0, 10);

function oku(): BlogPost[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(DIR, f), "utf8"));
      return { f, data, content };
    })
    .filter(({ data }) => data.taslak !== true && data.baslik)
    .map(({ f, data, content }) => {
      const words = content.split(/\s+/).filter(Boolean).length;
      return {
        slug: f.replace(/\.md$/, ""),
        title: String(data.baslik),
        subtitle: data.alt_baslik ? String(data.alt_baslik) : undefined,
        date: gun(data.tarih),
        cover: data.gorsel ? String(data.gorsel) : undefined,
        coverAlt: data.gorsel_aciklama ? String(data.gorsel_aciklama) : undefined,
        html: marked.parse(content, { async: false, gfm: true, breaks: false }) as string,
        readingTime: Math.max(1, Math.round(words / 220)),
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export const BLOG: BlogPost[] = oku();
export const blogHref = (p: { slug: string }) => `/blog/${p.slug}/`;
