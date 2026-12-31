import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { NOTLAR as BLOG, notHref as blogHref } from "@/lib/notlar";
import { NOTLAR_BOLUMU } from "@/lib/section";
import { formatDate } from "@/lib/format";
import { ReadingProgress, ReaderControls } from "@/components/ReaderTools";

// Statik dışa aktarımda dinamik rota en az bir sayfa ister. Henüz yazı yoksa
// tek bir boş yol üretilir ve 404 verir.
const BOS = "_";

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG.length ? BLOG.map((p) => ({ slug: p.slug })) : [{ slug: BOS }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = BLOG.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.subtitle || `${p.title}. Halil Berktay, ${formatDate(p.date)}.`,
    alternates: { canonical: blogHref(p) },
    openGraph: { type: "article", publishedTime: p.date, authors: ["Halil Berktay"], images: p.cover ? [p.cover] : undefined },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = BLOG.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = BLOG[i];
  const newer = i > 0 ? BLOG[i - 1] : undefined;
  const older = i < BLOG.length - 1 ? BLOG[i + 1] : undefined;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    datePublished: p.date,
    author: { "@type": "Person", name: "Halil Berktay" },
    image: p.cover,
  };

  return (
    <article id="yazi" className="pb-10">
      <ReadingProgress targetId="yazi" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="mx-auto max-w-page px-4 sm:px-6 lg:px-10 pt-10 sm:pt-16">
        <nav className="meta flex items-center gap-2" aria-label="Konum">
          <Link href={NOTLAR_BOLUMU.yol} className="hover:text-ink">{NOTLAR_BOLUMU.ad}</Link>
        </nav>
        <div className="max-w-4xl mt-8">
          <h1 className="font-display text-[2.4rem] sm:text-[3.6rem] lg:text-[4.2rem] leading-[1.03] tracking-[-0.02em]" style={{ textWrap: "balance" } as React.CSSProperties}>
            {p.title}
          </h1>
          {p.subtitle && <p className="mt-6 font-display italic text-[1.35rem] sm:text-[1.6rem] leading-snug text-ink-soft max-w-3xl">{p.subtitle}</p>}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 py-3 border-y border-rule">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="font-medium">Halil Berktay</span>
            <span className="meta">{formatDate(p.date)}</span>
            <span className="meta">{p.readingTime} dk okuma</span>
          </div>
          <ReaderControls />
        </div>
      </header>

      <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-10 mt-12 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-start-4 lg:col-span-6 min-w-0">
          {p.cover && (
            <figure className="mb-12">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.cover} alt={p.coverAlt ?? ""} className="w-full h-auto" />
              {p.coverAlt && <figcaption className="meta mt-3">{p.coverAlt}</figcaption>}
            </figure>
          )}
          <div className="prose-berktay" dangerouslySetInnerHTML={{ __html: p.html }} />

          {(newer || older) && (
            <nav className="mt-16 grid sm:grid-cols-2 gap-6 border-t border-rule-strong pt-6 font-sans" aria-label="Diğer yazılar">
              {older ? (
                <Link href={blogHref(older)} className="group">
                  <span className="meta inline-flex items-center gap-1"><ArrowLeft size={14} /> Önceki yazı</span>
                  <span className="block font-display text-xl mt-1 link-underline">{older.title}</span>
                </Link>
              ) : <span />}
              {newer && (
                <Link href={blogHref(newer)} className="group sm:text-right">
                  <span className="meta inline-flex items-center gap-1">Sonraki yazı <ArrowRight size={14} /></span>
                  <span className="block font-display text-xl mt-1 link-underline">{newer.title}</span>
                </Link>
              )}
            </nav>
          )}
        </div>
      </div>
    </article>
  );
}
