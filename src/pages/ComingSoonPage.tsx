import Seo from '@/components/Seo';
import { canonicalFor } from '@/config/site';
import { PageHero, Section, CardGrid, Card, InlineLink } from '@/components/ui';
import { COMING_SOON_FEATURES } from '@/data/features';
import { Smartphone, Globe } from 'lucide-react';

export function ComingSoonPage() {
  return (
    <>
      <Seo
        title="Coming Soon — Planned GoxNepAI Features"
        description="What is coming soon to GoxNepAI: the Android app and AI video generation. These features are planned but not yet available."
        path="/coming-soon"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'GoxNepAI — Coming Soon',
          url: canonicalFor('/coming-soon'),
        }}
      />
      <PageHero
        kicker="Roadmap"
        title="Coming Soon"
        lede="Planned, but not available today. We only announce things here that are genuinely on the way — and we update this page when they launch."
      />

      <CardGrid>
        <Card icon={<Smartphone className="w-6 h-6" />} title="GoxNepAI Android App">
          <p>
            Currently, GoxNepAI is available through its official website. The Android application
            has not yet been published on the Google Play Store. Its launch will be announced after
            official publication.
          </p>
          <p className="mt-3 text-sm">
            No Play Store link or launch date exists yet — nothing on this site links to one, and we
            will never publish a fake date or a fake store page.
          </p>
        </Card>
        {COMING_SOON_FEATURES.map((f) => (
          <Card
            key={f.slug}
            icon={<f.icon className="w-6 h-6" />}
            title={f.title}
            footer={<InlineLink to={`/features/${f.slug}`}>What is planned →</InlineLink>}
          >
            {f.summary}
          </Card>
        ))}
      </CardGrid>

      <Section title="How we announce launches">
        <p>
          When one of these features is officially released, this page and the{' '}
          <InlineLink to="/features">features pages</InlineLink> will be updated the same day — the
          feature will move from “coming soon” to a full page explaining exactly how it works. Until
          then, it is not available in the app or on the website, and nothing on this site should be
          read as offering it.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-2">
          <Globe className="w-4 h-4" />
          In the meantime, everything on the <InlineLink to="/features">features list</InlineLink>{' '}
          marked “Available” works today.
        </p>
      </Section>
    </>
  );
}
