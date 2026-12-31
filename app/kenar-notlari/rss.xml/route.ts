import { NOTLAR as BLOG, notHref as blogHref } from "@/lib/notlar";
import { NOTLAR_BOLUMU } from "@/lib/section";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Kenar Notları RSS akışı */
export function GET() {
  const items = BLOG.slice(0, 50)
    .map((p) => {
      const link = `${SITE_URL}${blogHref(p)}`;
      return `<item><title>${esc(p.title)}</title><link>${link}</link><guid>${link}</guid><pubDate>${new Date(p.date).toUTCString()}</pubDate><description>${esc(p.html)}</description></item>`;
    })
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Halil Berktay · ${NOTLAR_BOLUMU.ad}</title><link>${SITE_URL}${NOTLAR_BOLUMU.yol}</link><description>Halil Berktay'ın bu sitede yayımladığı yazılar</description><language>tr</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
