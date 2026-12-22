import Seo from '@/components/Seo';
import { canonicalFor } from '@/config/site';
import { PageHero, Section, InlineLink } from '@/components/ui';

export function TermsPage() {
  return (
    <>
      <Seo
        title="Terms and Conditions — GoxNepAI"
        description="The terms that apply when you use the GoxNepAI website and application: accounts, acceptable use, subscriptions, referrals and disclaimers."
        path="/terms"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'GoxNepAI Terms and Conditions',
          url: canonicalFor('/terms'),
        }}
      />
      <PageHero
        kicker="Legal"
        title="Terms and Conditions"
        lede="The rules for using GoxNepAI — accounts, fair use, subscriptions, referrals and the limits of the service."
      />

      <p className="px-6 max-w-4xl mx-auto pb-8 text-sm text-slate-500">
        Last updated: [PLACEHOLDER — date these terms are published or last revised].
      </p>

      <Section title="1. Acceptance of terms">
        <p>
          By using the GoxNepAI website or application, you agree to these terms. If you do not
          agree, please do not use the service. GoxNepAI is operated by its creator; questions about
          these terms go through the <InlineLink to="/contact">Contact page</InlineLink>.
        </p>
      </Section>

      <Section title="2. Accounts">
        <ul className="space-y-2 list-disc pl-5">
          <li>You need an account to use the app. Provide accurate information and keep your password secure.</li>
          <li>You are responsible for activity that happens under your account.</li>
          <li>Do not share your account with others or create accounts to circumvent limits or bans.</li>
        </ul>
      </Section>

      <Section title="3. Acceptable use">
        <ul className="space-y-2 list-disc pl-5">
          <li>Do not use GoxNepAI to create or spread content that is illegal, harmful, or infringes others’ rights.</li>
          <li>Do not attempt to disrupt, overload, reverse-engineer or gain unauthorized access to the service.</li>
          <li>Do not misuse the referral program with fake referrals, spam or self-referrals.</li>
          <li>We may limit or suspend accounts that violate these rules.</li>
        </ul>
      </Section>

      <Section title="4. Subscriptions and payments">
        <ul className="space-y-2 list-disc pl-5">
          <li>Parts of the service may require a paid subscription. Plans and pricing are shown inside the app.</li>
          <li>Subscription management takes place inside the app in the subscription section of your account.</li>
          <li>[PLACEHOLDER: add your refund policy here — e.g. whether and when refunds are offered.]</li>
        </ul>
      </Section>

      <Section title="5. AI-generated content">
        <p>
          Responses, code and images produced by GoxNepAI are generated automatically and may be
          inaccurate or incomplete. Review anything important before relying on it — especially code
          you deploy, medical, legal or financial information, and facts you intend to publish.
        </p>
      </Section>

      <Section title="6. Intellectual property">
        <p>
          The GoxNepAI name, design and application are the property of its creator. You keep
          responsibility for the content you input, and may use the responses you generate in line
          with these terms and applicable law.
        </p>
      </Section>

      <Section title="7. Availability and changes">
        <p>
          The service is provided as an evolving product. Features may change or be discontinued, and
          planned features (see <InlineLink to="/coming-soon">Coming Soon</InlineLink>) may not
          launch on any stated timeline. We aim to communicate significant changes on this site.
        </p>
      </Section>

      <Section title="8. Limitation of liability">
        <p>
          To the maximum extent permitted by law, GoxNepAI is provided “as is” without warranties of
          any kind, and its operator is not liable for indirect or consequential damages arising from
          use of the service. Nothing in these terms limits liability that cannot be limited by law.
        </p>
      </Section>

      <Section title="9. Governing law">
        <p>
          [PLACEHOLDER: state the governing law and jurisdiction that apply to these terms, for
          example the country where the creator is established. This is intentionally left as a
          placeholder rather than invented.]
        </p>
      </Section>

      <Section title="10. Contact">
        <p>
          Questions about these terms go through the <InlineLink to="/contact">Contact page</InlineLink>.
        </p>
      </Section>
    </>
  );
}
