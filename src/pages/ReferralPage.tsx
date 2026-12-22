import Seo from '@/components/Seo';
import { canonicalFor } from '@/config/site';
import { PageHero, Section, InlineLink } from '@/components/ui';

export function ReferralPage() {
  return (
    <>
      <Seo
        title="Referral Program — Invite Friends to GoxNepAI"
        description="How the GoxNepAI referral program works: get your personal referral link, share it with friends, and earn the rewards described in the app."
        path="/referral"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'GoxNepAI Referral Program',
          url: canonicalFor('/referral'),
        }}
      />
      <PageHero
        kicker="Referral Program"
        title="Invite Friends, Earn Rewards"
        lede="Every GoxNepAI account has a personal referral link. Share it, and earn the rewards described in the app when people join through it."
      />

      <Section title="How the program works">
        <ol className="space-y-3">
          {[
            'Sign in to GoxNepAI and open the referral section.',
            'Copy your personal referral link — it is unique to your account.',
            'Share the link with friends, colleagues or anyone who might like GoxNepAI.',
            'When someone joins through your link, the referral is recorded to your account.',
            'Track your referrals and rewards in the same referral section.',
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

      <Section title="Rewards">
        <p>
          The rewards for referrals are described in the app, in the referral section next to your
          link. What you see there is the current, accurate version — this page does not list reward
          amounts separately so the app is always the single source of truth.
        </p>
      </Section>

      <Section title="Fair use">
        <p>
          Referrals should be genuine: share your link with real people, not through spam or
          self-referrals. Abuse of the program may lead to referrals being removed. See the{' '}
          <InlineLink to="/terms">Terms and Conditions</InlineLink> for the general rules.
        </p>
      </Section>

      <Section title="Questions">
        <p>
          If something is not working with your referral link or rewards,{' '}
          <InlineLink to="/contact">contact us</InlineLink> with the email address on your account.
        </p>
      </Section>
    </>
  );
}
