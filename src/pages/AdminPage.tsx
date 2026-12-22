import Seo from '@/components/Seo';
import { canonicalFor } from '@/config/site';
import { PageHero, Section, InlineLink } from '@/components/ui';
import { ShieldCheck, Lock } from 'lucide-react';

export function AdminPage() {
  return (
    <>
      <Seo
        title="Admin Features — GoxNepAI Operations"
        description="About the GoxNepAI admin panel: a private, access-controlled area used by the site owner to operate the service. Not accessible to regular users."
        path="/admin"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'GoxNepAI Admin Features',
          url: canonicalFor('/admin'),
        }}
      />
      <PageHero
        kicker="Operations"
        title="Admin Features"
        lede="GoxNepAI is operated through a private admin panel. This page explains what it is — and why you will not find a link to it."
      />

      <Section title="What the admin panel is">
        <div className="flex gap-4 mb-4">
          <div className="p-3 rounded-xl h-fit border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5 text-blue-600 dark:text-blue-400 shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white mb-1">
              A private control area for the site owner
            </h3>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              The admin panel is where the GoxNepAI owner operates the service — reviewing account
              activity and managing operational data. It exists so the service can be run properly
              and responsibly.
            </p>
          </div>
        </div>
      </Section>

      <Section title="Who can access it">
        <div className="flex gap-4 mb-4">
          <div className="p-3 rounded-xl h-fit border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5 text-blue-600 dark:text-blue-400 shrink-0">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white mb-1">
              Only the GoxNepAI owner
            </h3>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              The admin panel is not part of the public app and is not accessible to regular user
              accounts. There is no sign-up for it and no link to it in the app. If you ever see a
              page or message claiming to offer admin access to your account, it is not legitimate —
              please report it via the <InlineLink to="/contact">contact page</InlineLink>.
            </p>
          </div>
        </div>
      </Section>

      <Section title="What this means for you">
        <p>
          Nothing, in day-to-day use. The admin panel works in the background: your chats, account
          and subscriptions work the same whether or not it exists. This page simply documents that
          GoxNepAI is actively operated, not left unattended.
        </p>
        <p>
          If you need help with your account, a subscription, or a referral, the right place is the{' '}
          <InlineLink to="/contact">Contact page</InlineLink> — not the admin panel.
        </p>
      </Section>
    </>
  );
}
