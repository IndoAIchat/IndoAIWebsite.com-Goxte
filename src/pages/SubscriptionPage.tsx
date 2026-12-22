import Seo from '@/components/Seo';
import { canonicalFor } from '@/config/site';
import { PageHero, Section, InlineLink } from '@/components/ui';

export function SubscriptionPage() {
  return (
    <>
      <Seo
        title="Subscription — GoxNepAI Plans and Pricing"
        description="GoxNepAI subscription information: a free experience plus paid plans for heavier use, viewed and managed inside the app."
        path="/subscription"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'GoxNepAI Subscription Information',
          url: canonicalFor('/subscription'),
        }}
      />
      <PageHero
        kicker="Subscription"
        title="Subscription Information"
        lede="Use GoxNepAI for free, or choose a paid plan when you need more. Plans are managed inside the app."
      />

      <Section title="Free use and paid plans">
        <p>
          GoxNepAI can be used for free. For heavier use, paid subscription plans are available that
          add capacity on top of the free experience.
        </p>
        <p>
          To keep the information you see always accurate, the current plans and their pricing are
          shown inside the app itself rather than listed on this page. Sign in, open the subscription
          section of your account, and you will see the plans available right now, what each one
          includes, and what each costs.
        </p>
      </Section>

      <Section title="How to subscribe">
        <ol className="space-y-3">
          {[
            'Sign in to GoxNepAI and open the subscription section of your account.',
            'Compare the plans shown and what each includes.',
            'Choose a plan and follow the payment steps shown in the app.',
            'Your plan is applied to your account immediately after payment.',
          ].map((step, i) => (
            <li key={step} className="flex items-start gap-3">
              <span className="w-7 h-7 rounded-full bg-blue-600/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-sm font-bold flex items-center justify-center shrink-0">
                {i + 1}
              </span>
              <span className="pt-1">{step}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Managing your plan">
        <p>
          Your current plan is always visible in your account, and managing it — reviewing it or
          changing it — happens in the same place inside the app. If you need help with a
          subscription matter, <InlineLink to="/contact">contact us</InlineLink> and include the
          email address on your account.
        </p>
      </Section>

      <Section title="Questions">
        <p>
          Common questions about accounts, chats and subscriptions are answered in the{' '}
          <InlineLink to="/faq">FAQ</InlineLink>.
        </p>
      </Section>
    </>
  );
}
