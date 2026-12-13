import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BLOG_POSTS, getPost } from '@/lib/blog';
import { FAQAccordion } from '@/components/FAQAccordion';
import { FAQSchema, BreadcrumbSchema } from '@/components/Schema';
import { SITE } from '@/lib/site';

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: {
      title: p.metaTitle,
      description: p.metaDescription,
      url: `/blog/${p.slug}`,
      type: 'article',
      publishedTime: p.publishedAt,
      modifiedTime: p.updatedAt,
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();

  const related = p.related.map(getPost).filter(Boolean) as ReturnType<typeof getPost>[];
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: p.title,
    description: p.metaDescription,
    datePublished: p.publishedAt,
    dateModified: p.updatedAt,
    author: { '@type': 'Organization', name: SITE.legalName },
    publisher: { '@type': 'Organization', name: SITE.legalName, url: SITE.url },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE.url}/blog/${p.slug}` },
  };

  return (
    <>
      <article>
        <header className="border-b border-ink/10 bg-bone">
          <div className="container-narrow py-14 md:py-20">
            <nav className="mb-5 text-xs text-ink/55">
              <Link href="/" className="hover:text-rust">Home</Link>
              <span className="mx-2">/</span>
              <Link href="/blog" className="hover:text-rust">Blog</Link>
              <span className="mx-2">/</span>
              <span className="text-ink/80">{p.category}</span>
            </nav>
            <span className="eyebrow">{p.category} · {p.readTime}</span>
            <h1 className="h-display mt-3 max-w-3xl">{p.title}</h1>
            <p className="mt-4 text-sm text-ink/55">
              Published <time dateTime={p.publishedAt}>{formatDate(p.publishedAt)}</time>
              {p.updatedAt !== p.publishedAt && (
                <> · Updated <time dateTime={p.updatedAt}>{formatDate(p.updatedAt)}</time></>
              )}
            </p>
          </div>
        </header>

        <div className="section">
          <div className="container-narrow">
            <div className="prose-rugged max-w-none">
              {p.intro.map((para, i) => (
                <p key={i} className="mt-0 mb-5 text-lg leading-relaxed text-ink/80">{para}</p>
              ))}

              {p.sections.map((sec, i) => (
                <section key={i} className="mt-12">
                  <h2 className="font-display text-2xl md:text-3xl text-ink leading-tight">{sec.heading}</h2>
                  <div className="mt-5 grid gap-4">
                    {sec.body.map((para, j) => (
                      <p key={j} className="text-base leading-relaxed text-ink/75">{para}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <div className="mt-14 flex flex-wrap gap-3">
              <Link href="/quote" className="btn-primary">Get a Free Estimate</Link>
              <Link href="/services" className="btn-secondary">Explore Services</Link>
            </div>
          </div>
        </div>

        {p.faqs.length > 0 && (
          <section className="section bg-white border-y border-ink/10">
            <div className="container-narrow">
              <span className="eyebrow">FAQ</span>
              <h2 className="h-section mt-3">Related questions, answered.</h2>
              <div className="mt-10">
                <FAQAccordion faqs={p.faqs} />
              </div>
            </div>
          </section>
        )}

        {related.length > 0 && (
          <section className="section">
            <div className="container-wide">
              <span className="eyebrow">Keep reading</span>
              <h2 className="h-section mt-3">Related articles.</h2>
              <ul className="mt-10 grid gap-6 md:grid-cols-3">
                {related.map((r) => r && (
                  <li key={r.slug}>
                    <Link
                      href={`/blog/${r.slug}`}
                      className="group flex h-full flex-col rounded-xl border border-ink/10 bg-white p-6 shadow-rugged hover:border-rust hover:shadow-deep transition"
                    >
                      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-rust">{r.category} · {r.readTime}</span>
                      <h3 className="mt-3 font-display text-lg text-ink leading-tight">{r.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-ink/65">{r.excerpt}</p>
                      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-rust">Read article <span aria-hidden>→</span></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </article>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <FAQSchema faqs={p.faqs} />
      <BreadcrumbSchema items={[
        { name: 'Home', href: '/' },
        { name: 'Blog', href: '/blog' },
        { name: p.title, href: `/blog/${p.slug}` },
      ]} />
    </>
  );
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}
