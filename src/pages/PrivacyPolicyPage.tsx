import Seo from '@/components/Seo';
import { canonicalFor } from '@/config/site';
import { PageHero, Section, InlineLink } from '@/components/ui';

export function PrivacyPolicyPage() {
  return (
    <>
      <Seo
        title="Privacy Policy — GoxNepAI"
        description="How GoxNepAI handles your information: what is collected when you use the app and the contact form, why it is collected, and the choices you have."
        path="/privacy-policy"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'GoxNepAI Privacy Policy',
          url: canonicalFor('/privacy-policy'),
        }}
      />
      <PageHero
        kicker="Legal"
        title="Privacy Policy"
        lede="What information GoxNepAI collects, why, and what you can do about it — in plain language."
      />

      <p className="px-6 max-w-4xl mx-auto pb-8 text-sm text-slate-500">
        Last updated: [PLACEHOLDER — date this policy is published or last revised].
      </p>

      <Section title="1. Who this policy applies to">
        <p>
          This policy describes how GoxNepAI handles information when you use the website and the
          GoxNepAI web application. GoxNepAI is operated by its creator. Contact details for privacy
          questions are on the <InlineLink to="/contact">Contact page</InlineLink>.
        </p>
      </Section>

      <Section title="2. Information we collect">
        <ul className="space-y-2 list-disc pl-5">
          <li>
            <strong>Account information.</strong> When you create an account, we collect your email
            address and a password (stored only in secured, hashed form by the authentication
            service).
          </li>
          <li>
            <strong>Chat content.</strong> The messages you send and the responses you receive are
            saved to your account so your chat history works across devices. You can delete chats at
            any time from the history sidebar.
          </li>
          <li>
            <strong>Contact form messages.</strong> If you use the Contact page, we store the name,
            email address, subject and message you send, and use them only to reply.
          </li>
          <li>
            <strong>Subscription and referral data.</strong> If you subscribe or participate in the
            referral program, the associated records (your plan and referral activity) are stored in
            your account.
          </li>
        </ul>
      </Section>

      <Section title="3. How we use information">
        <ul className="space-y-2 list-disc pl-5">
          <li>To provide the service: answer your prompts, keep your chat history, and manage your account.</li>
          <li>To manage subscriptions and referrals you choose to take part in.</li>
          <li>To respond to messages you send through the Contact page.</li>
          <li>To keep the service secure and prevent abuse.</li>
        </ul>
        <p>We do not sell your personal information.</p>
      </Section>

      <Section title="4. AI processing">
        <p>
          When you send a prompt, it is processed by AI services to generate the response, including
          when GoxNepAI performs a web search or works with images you attach. Do not include
          information in chats that you would not want processed as part of generating an answer.
        </p>
      </Section>

      <Section title="5. Data retention and deletion">
        <p>
          Your chats are kept while your account is active so your history remains available. You can
          delete individual chats at any time from the app. For account deletion or broader deletion
          requests, use the <InlineLink to="/contact">Contact page</InlineLink>.
        </p>
      </Section>

      <Section title="6. Your choices">
        <ul className="space-y-2 list-disc pl-5">
          <li>Delete any chat from the history sidebar at any time.</li>
          <li>Sign out on shared devices to keep your account private.</li>
          <li>Contact us to request access to, correction of, or deletion of your account data.</li>
        </ul>
      </Section>

      <Section title="7. Changes to this policy">
        <p>
          If this policy changes, the updated version will be published on this page with a new
          “last updated” date. Continued use of the service after a change means you accept the
          updated policy.
        </p>
      </Section>

      <Section title="8. Contact">
        <p>
          Privacy questions and requests go through the <InlineLink to="/contact">Contact page</InlineLink>.
        </p>
      </Section>
    </>
  );
}
