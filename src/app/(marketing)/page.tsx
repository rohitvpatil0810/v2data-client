import { FEATURES, FeaturesGrid } from '@/components/marketing/features-grid';
import { Faq } from '@/components/marketing/faq';
import { FinalCta } from '@/components/marketing/final-cta';
import { Hero } from '@/components/marketing/hero';
import { HowItWorks } from '@/components/marketing/how-it-works';
import { PricingPanel } from '@/components/marketing/pricing-panel';
import { Button } from '@/components/ui/button';
import { Section } from '@/components/ui/section';
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/site';

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
    },
    {
      '@type': 'SoftwareApplication',
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      applicationCategory: 'MultimediaApplication',
      operatingSystem: 'Web',
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Hero />

      <Section tone="white" ariaLabelledby="features-heading">
        <div className="max-w-3xl">
          <p className="eyebrow">What v2data does</p>
          <h2 id="features-heading" className="mt-4 font-display text-h2 font-semibold text-ink">
            Record, transcribe, then read the notes
          </h2>
          <p className="mt-4 text-lead text-muted">
            Two ways to start, and one finished result: a transcript with clear, titled
            notes.
          </p>
        </div>
        <FeaturesGrid
          items={FEATURES.filter((feature) =>
            ['Upload a recording', 'Record live', 'Notes you can scan'].includes(feature.title),
          )}
        />
        <div className="mt-10">
          <Button href="/features" variant="text">
            See all features
          </Button>
        </div>
      </Section>

      <HowItWorks />

      <Section tone="paper" ariaLabelledby="pricing-heading">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="eyebrow">Pricing</p>
            <h2 id="pricing-heading" className="mt-4 font-display text-h2 font-semibold text-ink">
              Free while v2data is in beta
            </h2>
            <p className="mt-4 text-lead text-muted">
              Create an account, verify your email, and upload or record live at no cost
              during beta. No payment details are collected.
            </p>
          </div>
          <PricingPanel />
        </div>
      </Section>

      <Faq />
      <FinalCta />
    </>
  );
}
