import type { Metadata } from 'next';
import { TrustBadges } from '@/components/TrustBadges';

export const metadata: Metadata = {
  title: 'Quote Submitted | Texas Hill Country Well & Pump',
  description: 'Your free estimate request was received. Expect a reply via text or email within one business hour.',
  alternates: { canonical: '/quote-submitted' },
  robots: { index: false, follow: false },
};

export default async function QuoteSubmittedPage({
  searchParams,
}: {
  searchParams: Promise<{ u?: string }>;
}) {
  const { u } = await searchParams;
  const urgent = Number(u) >= 4;

  return (
    <>
      <section className="section">
        <div className="container-narrow">
          <div className="mx-auto max-w-2xl rounded-xl border border-sage/40 bg-sage/10 p-6 md:p-8">
            <div className="flex items-start gap-4">
              <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-sage text-bone">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5L20 7"/></svg>
              </span>
              <div>
                <h1 className="font-display text-2xl text-ink">Got it. We’re on it.</h1>
                <p className="mt-2 text-base text-ink/75">
                  {urgent
                    ? 'Your request is flagged as urgent. Expect a reply via text or email in under 30 minutes during business hours.'
                    : 'Expect a reply via text or email within one business hour.'}
                </p>
                <p className="mt-3 text-sm text-ink/60">
                  We work by text and email, not phone tag — keep an eye on your inbox and messages so we can lock in a time fast.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white border-t border-ink/10">
        <div className="container-wide">
          <TrustBadges />
        </div>
      </section>
    </>
  );
}
