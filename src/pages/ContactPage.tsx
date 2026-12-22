import { useState, type FormEvent } from 'react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import Seo from '@/components/Seo';
import { canonicalFor } from '@/config/site';
import { PageHero, Section, InlineLink } from '@/components/ui';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

type FormState = 'idle' | 'sending' | 'sent' | 'error';

export function ContactPage() {
  const [state, setState] = useState<FormState>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const subject = String(data.get('subject') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    if (!name || !email || !message) {
      setState('error');
      setErrorMsg('Please fill in your name, email and message.');
      return;
    }

    setState('sending');
    setErrorMsg('');

    if (!isSupabaseConfigured || !supabase) {
      setState('error');
      setErrorMsg('The message service is not available right now. Please try again later.');
      return;
    }

    const { error } = await supabase.from('contact_messages').insert({ name, email, subject, message });

    if (error) {
      setState('error');
      setErrorMsg('Your message could not be sent. Please try again in a moment.');
      return;
    }

    form.reset();
    setState('sent');
  }

  return (
    <>
      <Seo
        title="Contact Us — Get Help with GoxNepAI"
        description="Contact the GoxNepAI team about your account, subscription, referrals, or anything else. Send a message and it will be answered by email."
        path="/contact"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: 'Contact GoxNepAI',
          url: canonicalFor('/contact'),
        }}
      />
      <PageHero
        kicker="Contact"
        title="Contact Us"
        lede="Questions about your account, a subscription, referrals, or anything else — send a message and we will get back to you."
      />

      <Section title="Send a message">
        <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
          <div>
            <label htmlFor="contact-name" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Your name <span aria-hidden="true" className="text-red-500">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              maxLength={120}
              autoComplete="name"
              className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900/40 border border-slate-300 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
              placeholder="e.g. Asha Sharma"
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Email address <span aria-hidden="true" className="text-red-500">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              maxLength={200}
              autoComplete="email"
              className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900/40 border border-slate-300 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label htmlFor="contact-subject" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Subject <span className="font-normal text-slate-400">(optional)</span>
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              maxLength={200}
              className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900/40 border border-slate-300 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
              placeholder="e.g. Question about my subscription"
            />
          </div>
          <div>
            <label htmlFor="contact-message" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Message <span aria-hidden="true" className="text-red-500">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={6}
              maxLength={5000}
              className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900/40 border border-slate-300 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition resize-y"
              placeholder="How can we help?"
            />
          </div>

          {state === 'sent' && (
            <div className="flex items-start gap-2 p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-sm" role="status">
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
              <span>Your message has been sent. We will reply to the email address you provided.</span>
            </div>
          )}
          {state === 'error' && (
            <div className="flex items-start gap-2 p-4 rounded-xl border border-red-500/20 bg-red-500/10 text-red-700 dark:text-red-400 text-sm" role="alert">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={state === 'sending'}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-bold shadow-lg shadow-blue-600/30 hover:shadow-blue-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-60 disabled:pointer-events-none"
          >
            <Send className="w-4 h-4" />
            {state === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          <p className="text-xs text-slate-500">
            Messages are stored securely and used only to reply to you. See the{' '}
            <InlineLink to="/privacy-policy">Privacy Policy</InlineLink>.
          </p>
        </form>
      </Section>

      <Section title="Other ways to reach this site">
        <p className="text-sm text-slate-500">
          [PLACEHOLDER: If a public email address or social media account for GoxNepAI is created
          later, list it here. No contact details are invented on this page.]
        </p>
      </Section>
    </>
  );
}
