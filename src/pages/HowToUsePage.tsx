import { Seo } from '@/components/Seo';
import { PageHero, Section, CardGrid, Card, InlineLink } from '@/components/ui';
import { LogIn, MessageSquarePlus, Mic, Brain, History, Share2, CreditCard, Gift } from 'lucide-react';

const STEPS = [
  {
    icon: LogIn,
    title: '1. Create your account',
    text: 'Open GoxNepAI and sign up with your email address and a password. Your account keeps your chats, pins and subscription — sign in with the same details on any device and everything is there.',
  },
  {
    icon: MessageSquarePlus,
    title: '2. Start a new chat',
    text: 'Use the New Chat button to open a fresh conversation. Type your question in plain language — no special commands needed — and the assistant replies in real time. Keep asking follow-ups in the same chat; it remembers the context.',
  },
  {
    icon: Mic,
    title: '3. Use voice or attach images (optional)',
    text: 'Tap the microphone to dictate your message instead of typing. Attach an image — a screenshot, photo or diagram — and ask questions about it. Tap the speaker control on a reply to have it read aloud.',
  },
  {
    icon: Brain,
    title: '4. Turn on Thinking Mode for hard questions (optional)',
    text: 'For multi-step problems, tricky logic or careful analysis, switch on Thinking Mode so the assistant reasons step by step before answering. Leave it off for quick, simple questions.',
  },
  {
    icon: History,
    title: '5. Manage your chats',
    text: 'Every conversation is saved to your account automatically. Open the history sidebar to return to any chat. From each chat’s menu you can rename it, pin it to the top, or delete it.',
  },
  {
    icon: Share2,
    title: '6. Copy, download or share responses',
    text: 'Hover or tap a response to reveal its actions: copy it to your clipboard, download it as a file, or share it. Generated images can be downloaded too — everything GoxNepAI produces can leave the app with you.',
  },
  {
    icon: CreditCard,
    title: '7. Check your subscription (optional)',
    text: 'GoxNepAI has a free experience. If you need more capacity, open the subscription section of your account to compare plans, choose one, and manage it — all inside the app.',
  },
  {
    icon: Gift,
    title: '8. Invite friends (optional)',
    text: 'Open the referral section to copy your personal referral link. Share it with friends — referrals through your link are recorded to your account and earn the rewards described in the app.',
  },
];

export function HowToUsePage() {
  return (
    <>
      <Seo
        title="How to Use GoxNepAI — Step-by-Step Guide"
        description="A step-by-step guide to using GoxNepAI: creating an account, chatting, using voice and images, Thinking Mode, managing chat history, subscriptions and referrals."
        path="/how-to-use"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          name: 'How to use GoxNepAI',
          description:
            'Step-by-step guide to using GoxNepAI, from creating an account to managing chats, subscriptions and referrals.',
          step: STEPS.map((s, i) => ({
            '@type': 'HowToStep',
            position: i + 1,
            name: s.title.replace(/^\d+\.\s*/, ''),
            text: s.text,
          })),
        }}
      />
      <PageHero
        kicker="Guide"
        title="How to Use GoxNepAI"
        lede="From creating an account to sharing your first response — everything you can do in the app, in order."
      />

      <Section>
        <CardGrid>
          {STEPS.map((step) => (
            <Card key={step.title} icon={<step.icon className="w-6 h-6" />} title={step.title}>
              {step.text}
            </Card>
          ))}
        </CardGrid>
      </Section>

      <Section title="Tips for better results">
        <ul className="space-y-2 list-disc pl-5">
          <li>Be specific: “explain why this Python function fails” beats “help with code”.</li>
          <li>Ask follow-ups in the same chat — the conversation context helps the assistant.</li>
          <li>Use Thinking Mode when a question needs careful reasoning, not for quick facts.</li>
          <li>For current events or prices, ask directly — GoxNepAI can search the web and cite sources.</li>
          <li>Rename important chats so your history stays easy to navigate.</li>
        </ul>
        <p>
          Stuck on something? Check the <InlineLink to="/faq">FAQ</InlineLink> or{' '}
          <InlineLink to="/contact">contact us</InlineLink>.
        </p>
      </Section>
    </>
  );
}
