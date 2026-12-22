import Seo from '@/components/Seo';
import { canonicalFor } from '@/config/site';
import { PageHero, Section, InlineLink } from '@/components/ui';

export function DisclaimerPage() {
  return (
    <>
      <Seo
        title="Disclaimer — GoxNepAI"
        description="Important disclaimers about GoxNepAI: AI-generated content may be inaccurate, professional advice disclaimer, and third-party information."
        path="/disclaimer"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'GoxNepAI Disclaimer',
          url: canonicalFor('/disclaimer'),
        }}
      />
      <PageHero
        kicker="Legal"
        title="Disclaimer"
        lede="What GoxNepAI can and cannot promise about the information and content it produces."
      />

      <Section title="AI-generated content">
        <p>
          Content produced by GoxNepAI — text, code, images and summarized web results — is generated
          automatically. It can be wrong, incomplete or out of date, even when it sounds confident.
          Always review important output before acting on it, publishing it, or running it as code.
        </p>
      </Section>

      <Section title="Not professional advice">
        <p>
          GoxNepAI does not provide medical, legal, financial or other professional advice. Anything
          the assistant says on such topics is general information, not a recommendation. Consult a
          qualified professional for decisions in these areas.
        </p>
      </Section>

      <Section title="Web search results">
        <p>
          When GoxNepAI searches the web, it summarizes what it finds and references the sources.
          Those third-party sources are not controlled by GoxNepAI, and their accuracy, availability
          and content are the responsibility of their publishers.
        </p>
      </Section>

      <Section title="Accuracy of this website">
        <p>
          These information pages describe only features that are genuinely implemented. Planned
          features — such as the Android app and AI video generation — are clearly marked as coming
          soon and are not available today. If you find anything on this site that is inaccurate,{' '}
          <InlineLink to="/contact">please tell us</InlineLink> so it can be corrected.
        </p>
      </Section>

      <Section title="Limitation of liability">
        <p>
          Use of GoxNepAI and reliance on its output are at your own risk. To the maximum extent
          permitted by law, GoxNepAI’s operator is not liable for losses arising from use of the
          service or its content. See the{' '}
          <InlineLink to="/terms">Terms and Conditions</InlineLink> for the full terms.
        </p>
      </Section>
    </>
  );
}
