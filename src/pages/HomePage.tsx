import {
  Zap,
  ShieldCheck,
  MessageSquare,
  Code2,
  ImagePlus,
  Globe,
  Eye,
  Mic,
  Brain,
  History,
  CreditCard,
  Gift,
  Smartphone,
  ChevronRight,
} from 'lucide-react';
import Seo from '@/components/Seo';
import { canonicalFor } from '@/config/site';
import { Link } from '@/lib/router';
import { SITE_DESCRIPTION } from '@/config/site';
import { AVAILABLE_FEATURES, COMING_SOON_FEATURES } from '@/data/features';
import { AndroidAnnouncement } from '@/pages/parts/AndroidAnnouncement';

const HIGHLIGHTS = [
  {
    icon: MessageSquare,
    title: 'AI Chat Assistant',
    text: 'Ask anything in plain language and get clear, conversational answers in real time.',
    slug: 'ai-chat-assistant',
  },
  {
    icon: Code2,
    title: 'AI Coding Assistance',
    text: 'Explain, debug and improve code in many languages, with copy-ready examples.',
    slug: 'ai-coding-assistance',
  },
  {
    icon: ImagePlus,
    title: 'AI Image Generation',
    text: 'Describe a picture in words and get an original image you can download.',
    slug: 'ai-image-generation',
  },
  {
    icon: Globe,
    title: 'AI Web Search',
    text: 'Answers grounded in current web results, with sources you can check.',
    slug: 'ai-web-search',
  },
  {
    icon: Eye,
    title: 'AI Image Understanding',
    text: 'Attach an image and ask questions about what is in it.',
    slug: 'ai-image-understanding',
  },
  {
    icon: Mic,
    title: 'Voice Input & Responses',
    text: 'Speak instead of typing, and have replies read aloud to you.',
    slug: 'voice-input-and-responses',
  },
  {
    icon: Brain,
    title: 'Thinking Mode',
    text: 'Step-by-step reasoning for harder problems, on demand.',
    slug: 'thinking-mode',
  },
  {
    icon: History,
    title: 'Chat History & Management',
    text: 'Every conversation is saved, organized, and fully under your control.',
    slug: 'chat-history-and-management',
  },
];

const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'GoxNepAI',
  url: canonicalFor('/'),
  description: SITE_DESCRIPTION,
};

export function HomePage() {
  return (
    <>
      <Seo
        title="GoxNepAI — AI Assistant for Chat, Code, Images and Search"
        description={SITE_DESCRIPTION}
        path="/"
        jsonLd={[
          ORGANIZATION_SCHEMA,
          {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'GoxNepAI',
            url: canonicalFor('/'),
          },
        ]}
      />

      {/* Hero */}
      <section className="relative pt-20 pb-16 px-6 max-w-4xl mx-auto text-center flex flex-col items-center">
        <div className="relative mb-8 animate-[fadeInUp_0.8s_ease-out]">
          <div className="absolute inset-0 bg-blue-500/30 blur-2xl rounded-full scale-125 animate-pulse" />
          <div className="relative w-24 h-24 rounded-3xl border shadow-2xl shadow-blue-500/20 flex items-center justify-center bg-gradient-to-b from-white to-slate-100 border-slate-200 dark:from-slate-800 dark:to-slate-900/90 dark:border-white/15">
            <Zap className="w-12 h-12 text-blue-600 dark:text-blue-400 drop-shadow-[0_0_15px_rgba(96,165,250,0.5)]" />
          </div>
        </div>
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight mb-6 leading-tight animate-[fadeInUp_0.8s_ease-out_0.1s_both] text-slate-900 dark:text-white">
          Your AI assistant for{' '}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400">
            chat, code, images and search
          </span>
        </h1>
        <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed mb-10 animate-[fadeInUp_0.8s_ease-out_0.2s_both]">
          GoxNepAI brings a chat assistant, coding help, image generation and understanding, web
          search and voice together in one app — with your history saved, your subscription managed
          in-app, and rewards for sharing it with friends.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto animate-[fadeInUp_0.8s_ease-out_0.3s_both]">
          <Link
            to="/features"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-bold text-lg shadow-lg shadow-blue-600/30 hover:shadow-blue-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
          >
            Explore All Features
            <ChevronRight className="w-5 h-5" />
          </Link>
          <Link
            to="/about"
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-lg border border-slate-300 dark:border-white/15 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5 transition-all"
          >
            What is GoxNepAI?
          </Link>
        </div>
        <p className="mt-6 text-sm text-slate-500 flex items-center gap-2 animate-[fadeInUp_0.8s_ease-out_0.4s_both]">
          <Smartphone className="w-4 h-4" />
          Web app today — Android app coming soon.
        </p>
      </section>

      {/* Feature highlights */}
      <section className="py-10 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-3">
            What GoxNepAI can do
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Every feature below is implemented and available today in the app. Each one links to a
            detail page explaining exactly how it works.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {HIGHLIGHTS.map((f) => (
            <Link
              key={f.slug}
              to={`/features/${f.slug}`}
              className="p-8 rounded-2xl bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-white/10 hover:border-blue-400 dark:hover:border-blue-500/30 transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="mb-5 p-3.5 rounded-xl w-fit border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5 text-blue-600 dark:text-blue-400 group-hover:border-blue-300 dark:group-hover:border-blue-500/30 transition-colors">
                <f.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{f.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm sm:text-base">
                {f.text}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400">
                Learn more
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            to="/features"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold border border-slate-300 dark:border-white/15 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5 transition-all"
          >
            See all {AVAILABLE_FEATURES.length + COMING_SOON_FEATURES.length} features
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Beyond features */}
      <section className="py-10 px-6 max-w-6xl mx-auto pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            to="/subscription"
            className="p-7 rounded-2xl bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-white/10 hover:border-blue-400 dark:hover:border-blue-500/30 transition-all hover:-translate-y-1 group"
          >
            <CreditCard className="w-7 h-7 text-blue-600 dark:text-blue-400 mb-4" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Subscriptions</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Use GoxNepAI free, or pick a paid plan for heavier use — managed entirely inside the
              app.
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400">
              Plans and details
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
          <Link
            to="/referral"
            className="p-7 rounded-2xl bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-white/10 hover:border-blue-400 dark:hover:border-blue-500/30 transition-all hover:-translate-y-1 group"
          >
            <Gift className="w-7 h-7 text-blue-600 dark:text-blue-400 mb-4" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Referral Program</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Get your personal referral link, share it, and earn the rewards described in the app.
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400">
              How referrals work
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
          <Link
            to="/creator-story"
            className="p-7 rounded-2xl bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-white/10 hover:border-blue-400 dark:hover:border-blue-500/30 transition-all hover:-translate-y-1 group"
          >
            <ShieldCheck className="w-7 h-7 text-blue-600 dark:text-blue-400 mb-4" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Creator Story</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              One human creator guided the whole build — with a few AI assistants helping along the
              way.
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400">
              Read the story
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        </div>
      </section>

      <AndroidAnnouncement />
    </>
  );
}
