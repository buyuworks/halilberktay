import type { Metadata } from "next";
import Link from "next/link";
import { NOTLAR, notHref } from "@/lib/notlar";
import { NOTLAR_BOLUMU } from "@/lib/section";
import { formatDate } from "@/lib/format";
import { ImageSlot } from "@/components/ImageSlot";
import { GORSEL, LiveDot } from "@/components/HomeSections";

export const metadata: Metadata = {
  title: NOTLAR_BOLUMU.ad,
  description: "Halil Berktay'ın bugünlerde okudukları, izledikleri ve takip ettikleri üzerine yazıları.",
  alternates: { types: { "application/rss+xml": `${NOTLAR_BOLUMU.yol}rss.xml` } },
};

export default function NotlarPage() {
  return (
    <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-10 pt-10 sm:pt-14 pb-10">
      <header className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8">
          <div className="flex items-center gap-2.5">
            <LiveDot />
            <p className="kicker text-accent">{NOTLAR_BOLUMU.ad}</p>
          </div>
          <h1 className="font-display text-display tracking-[-0.02em] mt-3">{NOTLAR_BOLUMU.baslik}</h1>
          <p className="mt-5 font-serif text-xl text-ink-soft leading-relaxed max-w-2xl">
            Okuduğum kitaplar, takip ettiğim yazılar, izlediğim kayıtlar. Kısa notlar ve bağlantılarla.
          </p>
        </div>
        <div className="lg:col-span-4 lg:border-l lg:border-rule lg:pl-8 self-end">
          <ImageSlot src={GORSEL.G1} code="G1" ratio="3:2" label="Okuma masası" />
        </div>
      </header>

      <div className="mt-12 rule-double">
        {NOTLAR.length === 0 ? (
          <p className="py-16 font-display text-2xl text-ink-soft">İlk yazı yakında burada.</p>
        ) : (
          <ol className="divide-y divide-rule">
            {NOTLAR.map((p) => (
              <li key={p.slug}>
                <Link href={notHref(p)} className="group grid sm:grid-cols-12 gap-x-8 gap-y-2 py-9">
                  <span className="meta sm:col-span-3 pt-2">{formatDate(p.date)}</span>
                  <span className="sm:col-span-9">
                    <span className="block font-display text-[1.8rem] sm:text-[2.2rem] leading-[1.1] tracking-[-0.01em] link-underline">{p.title}</span>
                    {p.subtitle && <span className="block mt-3 font-display italic text-xl text-ink-soft leading-snug">{p.subtitle}</span>}
                    <span className="meta block mt-3">{p.readingTime} dk okuma</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}
