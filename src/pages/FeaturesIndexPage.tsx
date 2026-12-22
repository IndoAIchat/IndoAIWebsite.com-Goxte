import Seo from '@/components/Seo';
import { canonicalFor } from '@/config/site';
import { PageHero, CardGrid, Card, InlineLink, ComingSoonBadge } from '@/components/ui';
import { FEATURES } from '@/data/features';

export function FeaturesIndexPage() {
  const available = FEATURES.filter((f) => f.status === 'available');
  const comingSoon = FEATURES.filter((f) => f.status === 'coming-soon');

  return (
    <>
      <Seo
        title="All Features — Everything GoxNepAI Can Do"
        description="The complete list of GoxNepAI features: AI chat, coding help, image generation and understanding, web search, voice, thinking mode, chat management, accounts, subscriptions, referrals and more."
        path="/features"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'GoxNepAI Features',
          url: canonicalFor('/features'),
        }}
      />
      <PageHero
        kicker="Features"
        title="All GoxNepAI Features"
        lede="Only genuinely implemented features are listed as available. Anything not finished is clearly marked as coming soon."
      />

      <section className="px-6 max-w-4xl mx-auto pb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Available today
        </h2>
        <p className="text-slate-600 dark:text-slate-400 mb-6">
          {available.length} features, all implemented and working in the app right now.
        </p>
        <CardGrid>
          {available.map((f) => (
            <Card
              key={f.slug}
              icon={<f.icon className="w-6 h-6" />}
              title={f.title}
              footer={<InlineLink to={`/features/${f.slug}`}>How it works →</InlineLink>}
            >
              {f.summary}
            </Card>
          ))}
        </CardGrid>
      </section>

      <section className="px-6 max-w-4xl mx-auto pb-20">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Coming soon
        </h2>
        <p className="text-slate-600 dark:text-slate-400 mb-6">
          Planned but not yet implemented. We will update these pages when they launch.
        </p>
        <CardGrid>
          {comingSoon.map((f) => (
            <Card
              key={f.slug}
              icon={<f.icon className="w-6 h-6" />}
              title={f.title}
              footer={
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <InlineLink to={`/features/${f.slug}`}>What is planned →</InlineLink>
                  <ComingSoonBadge />
                </div>
              }
            >
              {f.summary}
            </Card>
          ))}
        </CardGrid>
      </section>
    </>
  );
}
