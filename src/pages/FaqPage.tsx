import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Seo } from '@/components/Seo';
import { PageHero, Section, InlineLink } from '@/components/ui';

const FAQS: { q: string; a: string }[] = [
  {
    q: 'What is GoxNepAI?',
    a: 'GoxNepAI is an AI assistant web app. You can chat with it, get help with code, generate images from descriptions, ask questions about images you attach, search the web for current information, and use voice input and voice responses — all in one place.',
  },
  {
    q: 'Is GoxNepAI free to use?',
    a: 'There is a free experience. Paid subscription plans are available for heavier use; the current plans and pricing are shown inside the app in the subscription section of your account.',
  },
  {
    q: 'Do I need an account?',
    a: 'Yes — creating an account with your email address keeps your chat history, pinned chats and subscription tied to you, so they follow you across devices when you sign in.',
  },
  {
    q: 'Where are my chats saved?',
    a: 'Conversations are saved automatically to your account. Open the history sidebar to return to any past chat, continue it, rename it, pin it to the top, or delete it.',
  },
  {
    q: 'Can GoxNepAI see current information from the web?',
    a: 'Yes. When a question needs up-to-date information, GoxNepAI can search the web and compose an answer from what it finds, with references you can check.',
  },
  {
    q: 'Can it generate images?',
    a: 'Yes. Describe the picture you want and GoxNepAI generates an original image in the chat. You can refine it with follow-up messages and download the result. Video generation, on the other hand, is not available yet — it is coming soon.',
  },
  {
    q: 'Can it read images I attach?',
    a: 'Yes. Attach a photo, screenshot or diagram in a chat and ask about it — for example to read text in a screenshot, explain a chart or describe a picture.',
  },
  {
    q: 'What is Thinking Mode?',
    a: 'Thinking Mode is a toggle for harder questions. When it is on, the assistant reasons through the problem step by step before answering. Turn it off again for quick, simple questions.',
  },
  {
    q: 'Does GoxNepAI have an Android app?',
    a: 'Not yet. Currently GoxNepAI is available through its official website. The Android application has not yet been published on the Google Play Store; its launch will be announced after official publication. Beware of any store page or APK claiming to be GoxNepAI before that announcement.',
  },
  {
    q: 'Can I share or export my responses?',
    a: 'Yes. Every response can be copied to your clipboard, downloaded as a file, or shared, and generated images can be downloaded from the chat.',
  },
  {
    q: 'How does the referral program work?',
    a: 'Sign in and open the referral section to copy your personal referral link. When someone joins through your link, the referral is recorded to your account and earns the rewards described in the app.',
  },
  {
    q: 'How was GoxNepAI built?',
    a: 'GoxNepAI was developed under the vision and leadership of one human creator, with assistance from approximately three to four AI assistants through discussions, brainstorming, planning and problem-solving. The full story is on the Creator Story page.',
  },
  {
    q: 'How do I get help?',
    a: 'Use the contact page and include the email address on your account plus a description of the problem. Common questions are answered on this page.',
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/40 overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
      >
        <span className="font-semibold text-slate-900 dark:text-white text-sm sm:text-base">{q}</span>
        <ChevronDown
          className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        className={`grid transition-all duration-200 ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-4 text-slate-600 dark:text-slate-400 leading-relaxed text-sm sm:text-base">
            {a}
          </p>
        </div>
      </div>
    </div>
  );
}

export function FaqPage() {
  return (
    <>
      <Seo
        title="FAQ — GoxNepAI Frequently Asked Questions"
        description="Answers to common questions about GoxNepAI: accounts, chats, subscriptions, referrals, features, and the upcoming Android app."
        path="/faq"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: FAQS.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        }}
      />
      <PageHero
        kicker="FAQ"
        title="Frequently Asked Questions"
        lede="Honest answers about what GoxNepAI does, how accounts work, and what is coming next."
      />
      <Section>
        <div className="space-y-3">
          {FAQS.map((f) => (
            <FaqItem key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
        <p className="pt-4">
          Still have a question? <InlineLink to="/contact">Contact us</InlineLink>.
        </p>
      </Section>
    </>
  );
}
