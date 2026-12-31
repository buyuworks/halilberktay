import type { Metadata } from "next";
import Link from "next/link";
import { BLOG, blogHref } from "@/lib/blog";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Blog",
  description: "Halil Berktay'ın bu sitede yayımladığı yazılar.",
  alternates: { types: { "application/rss+xml": "/blog/rss.xml" } },
};

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-10 pt-10 sm:pt-14 pb-10">
      <header className="max-w-3xl">
        <p className="kicker text-accent">Blog</p>
        <h1 className="font-display text-display tracking-[-0.02em] mt-3">Blog</h1>
        <p className="mt-5 font-serif text-xl text-ink-soft leading-relaxed">Bu sitede yayımlanan yazılar.</p>
      </header>

      <div className="mt-12 rule-double">
        {BLOG.length === 0 ? (
          <p className="py-16 font-display text-2xl text-ink-soft">İlk yazı yakında burada.</p>
        ) : (
          <ol className="divide-y divide-rule">
            {BLOG.map((p) => (
              <li key={p.slug}>
                <Link href={blogHref(p)} className="group grid sm:grid-cols-12 gap-x-8 gap-y-2 py-9">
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
