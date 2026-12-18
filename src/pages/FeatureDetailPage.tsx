import { Seo } from '@/components/Seo';
import { Section, ComingSoonBadge, AvailableBadge, InlineLink } from '@/components/ui';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { FEATURES, getFeature } from '@/data/features';
import { Link } from '@/lib/router';
import { CheckCircle2, CircleDashed, ChevronRight } from 'lucide-react';

export function FeatureDetailPage({ slug }: { slug: string }) {
  const feature = getFeature(slug);
  if (!feature) return <NotFoundPage />;

  const Icon = feature.icon;
  const isAvailable = feature.status === 'available';
  const others = FEATURES.filter((f) => f.slug !== slug && f.status === 'available').slice(0, 4);

  return (
    <>
      <Seo
        title={`${feature.title} — GoxNepAI Feature`}
        description={feature.summary}
        path={`/features/${feature.slug}`}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: `What is ${feature.title} in GoxNepAI?`,
              acceptedAnswer: { '@type': 'Answer', text: feature.summary },
            },
            {
              '@type': 'Question',
              name: `Is ${feature.title} available in GoxNepAI?`,
              acceptedAnswer: {
                '@type': 'Answer',
                text: isAvailable
                  ? 'Yes, this feature is implemented and available in GoxNepAI today.'
                  : 'No, this feature is not yet implemented. It is marked as coming soon.',
              },
            },
          ],
        }}
      />

      <section className="pt-14 pb-10 px-6 max-w-4xl mx-auto">
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-6 flex-wrap">
          <Link to="/" className="hover:text-blue-600 dark:hover:text-blue-400">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/features" className="hover:text-blue-600 dark:hover:text-blue-400">Features</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-700 dark:text-slate-300">{feature.title}</span>
        </div>
        <div className="flex items-start gap-5 flex-wrap">
          <div className="p-4 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5 text-blue-600 dark:text-blue-400">
            <Icon className="w-10 h-10" />
          </div>
          <div className="min-w-0">
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white mb-3">
              {feature.title}
            </h1>
            {isAvailable ? <AvailableBadge /> : <ComingSoonBadge />}
          </div>
        </div>
        <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mt-6">
          {feature.description}
        </p>
      </section>

      <Section title={isAvailable ? 'What it includes' : 'What is planned'}>
        <ul className="space-y-2">
          {feature.bullets.map((b) => (
            <li key={b} className="flex items-start gap-2">
              {isAvailable ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              ) : (
                <CircleDashed className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              )}
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="How to use it">
        <ol className="space-y-3">
          {feature.howItWorks.map((step, i) => (
            <li key={step} className="flex items-start gap-3">
              <span className="w-7 h-7 rounded-full bg-blue-600/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-sm font-bold flex items-center justify-center shrink-0">
                {i + 1}
              </span>
              <span className="pt-1">{step}</span>
            </li>
          ))}
        </ol>
        {isAvailable && (
          <p className="pt-2">
            Ready to try it? Open GoxNepAI, sign in, and start a chat — see{' '}
            <InlineLink to="/how-to-use">How to Use</InlineLink> for a full walkthrough.
          </p>
        )}
      </Section>

      <Section title="Explore other features">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {others.map((f) => (
            <Link
              key={f.slug}
              to={`/features/${f.slug}`}
              className="p-5 rounded-xl bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-white/10 hover:border-blue-400 dark:hover:border-blue-500/30 transition-all hover:-translate-y-0.5 group"
            >
              <div className="flex items-center gap-3">
                <f.icon className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
                <span className="font-semibold text-slate-900 dark:text-white text-sm">
                  {f.title}
                </span>
                <ChevronRight className="w-4 h-4 ml-auto text-slate-400 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
        <p className="pt-2">
          <InlineLink to="/features">Back to all features</InlineLink>
        </p>
      </Section>
    </>
  );
}
