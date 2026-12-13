import type { Metadata } from 'next';
import Link from 'next/link';
import { BLOG_POSTS } from '@/lib/blog';
import { BreadcrumbSchema } from '@/components/Schema';

export const metadata: Metadata = {
  title: 'Hill Country Well Knowledge | Articles & Guides',
  description:
    'Plain-English articles on Texas Hill Country water wells — depth by aquifer, cost ranges, pump diagnostics, and rural water systems.',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'Hill Country Well Knowledge | Articles & Guides',
    description: 'Plain-English articles on Texas Hill Country water wells.',
    url: '/blog',
    type: 'website',
  },
};

export default function BlogIndexPage() {
  const sorted = [...BLOG_POSTS].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));

  return (
    <>
      <section className="border-b border-ink/10 bg-bone">
        <div className="container-wide py-14 md:py-20">
          <span className="eyebrow">Hill Country Well Knowledge</span>
          <h1 className="h-display mt-3 max-w-3xl">Real answers for Hill Country well owners.</h1>
          <p className="mt-5 max-w-2xl text-lg text-ink/70">
            No fluff, no upsell. Geology, costs, diagnostics, and what we have actually seen in the field across Gillespie, Kendall, Burnet, Blanco, and Hays counties.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-wide">
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sorted.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/blog/${p.slug}`}
                  className="group flex h-full flex-col rounded-xl border border-ink/10 bg-white p-6 shadow-rugged hover:border-rust hover:shadow-deep transition"
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-rust">{p.category} · {p.readTime}</span>
                  <h2 className="mt-3 font-display text-xl text-ink leading-tight">{p.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink/65">{p.excerpt}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-rust">Read article <span aria-hidden>→</span></span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-12 flex flex-wrap gap-3">
            <Link href="/quote" className="btn-primary">Free Estimate</Link>
            <Link href="/services" className="btn-secondary">All Services</Link>
          </div>
        </div>
      </section>

      <BreadcrumbSchema items={[{ name: 'Home', href: '/' }, { name: 'Blog', href: '/blog' }]} />
    </>
  );
}
