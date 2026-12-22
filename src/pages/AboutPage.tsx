import Seo from '@/components/Seo';
import { canonicalFor } from '@/config/site';
import { PageHero, Section, CardGrid, Card, InlineLink } from '@/components/ui';
import { AVAILABLE_FEATURES } from '@/data/features';
import { CheckCircle2 } from 'lucide-react';

export function AboutPage() {
  return (
    <>
      <Seo
        title="About GoxNepAI — What It Is and What It Does"
        description="What GoxNepAI is, what it does, and how it is built: an AI assistant web app for chat, coding, images, search and voice."
        path="/about"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: 'About GoxNepAI',
          url: canonicalFor('/about'),
        }}
      />
      <PageHero
        kicker="About"
        title="About GoxNepAI"
        lede="One app that answers your questions, helps with code, creates images, searches the web and listens to you."
      />

      <Section title="What GoxNepAI does">
        <p>
          GoxNepAI is an AI assistant you use in your browser. You type (or speak) what you need,
          and GoxNepAI responds: a clear answer to a question, an explanation of a piece of code, an
          original image generated from your description, an answer grounded in a live web search,
          or a reading of an image you attached.
        </p>
        <p>
          It is designed for everyday use — students, developers, creators and anyone who wants a
          capable assistant without juggling separate tools for chat, images and search. Conversations
          are saved to your account so you can return to them any time, and the interface works on
          both desktop and mobile browsers.
        </p>
      </Section>

      <Section title="The features, in one place">
        <p>
          Every feature below is implemented and available today. Each has its own page explaining
          how it works and how to use it.
        </p>
        <CardGrid>
          {AVAILABLE_FEATURES.map((f) => (
            <Card
              key={f.slug}
              icon={<f.icon className="w-6 h-6" />}
              title={f.title}
              footer={<InlineLink to={`/features/${f.slug}`}>Feature details →</InlineLink>}
            >
              {f.summary}
            </Card>
          ))}
        </CardGrid>
      </Section>

      <Section title="What GoxNepAI is not">
        <p>
          GoxNepAI is not a finished suite of everything AI can do. Some capabilities are planned
          but not built yet — for example, AI video generation is{' '}
          <InlineLink to="/coming-soon">coming soon</InlineLink> and is not available today. We
          document only what actually works, and we update these pages when that changes.
        </p>
      </Section>

      <Section title="How it is made">
        <p>
          GoxNepAI was developed under the vision and leadership of a single human creator, who made
          the decisions and guided the development, working with a small number of AI assistants
          through discussions, brainstorming, planning and problem-solving. The full story is on the{' '}
          <InlineLink to="/creator-story">Creator Story page</InlineLink>.
        </p>
      </Section>

      <Section title="Availability">
        <ul className="space-y-2">
          {[
            'GoxNepAI is available today through its official website.',
            'An Android app is planned — it is not yet on the Google Play Store, and its launch will be announced after official publication.',
            'A free way to use GoxNepAI is available, with paid plans for heavier use — see Subscription.',
          ].map((item) => (
            <li key={item} className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
