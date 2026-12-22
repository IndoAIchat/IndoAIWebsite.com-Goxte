import Seo from '@/components/Seo';
import { canonicalFor } from '@/config/site';
import { PageHero, Section, InlineLink } from '@/components/ui';
import { User, Bot, Lightbulb, Compass, Hammer } from 'lucide-react';

export function CreatorStoryPage() {
  return (
    <>
      <Seo
        title="Creator Story — How GoxNepAI Was Built"
        description="The honest story of how GoxNepAI was built: one human creator leading the project, with a few AI assistants helping through discussions, planning and problem-solving."
        path="/creator-story"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: 'GoxNepAI Creator Story',
          url: canonicalFor('/creator-story'),
        }}
      />
      <PageHero
        kicker="Creator Story"
        title="One human creator. A few AI assistants."
        lede="GoxNepAI was built by a person — with AI help along the way. Here is exactly how it worked, honestly."
      />

      <Section title="The short version">
        <p>
          GoxNepAI was developed under the vision and leadership of one human creator. That person
          decided what GoxNepAI would be, made every meaningful decision about how it works, and
          guided the project from first idea to the application you can use today.
        </p>
        <p>
          Alongside the creator, approximately three to four AI assistants took part in the
          process — through discussions, brainstorming, planning and problem-solving. They were
          tools the creator worked with, not the authors of the product.
        </p>
      </Section>

      <Section title="What the human creator did">
        <div className="space-y-5">
          {[
            {
              icon: Compass,
              title: 'Set the vision',
              text: 'Decided what GoxNepAI should be: one assistant for chat, code, images, search and voice — and what it should not pretend to be.',
            },
            {
              icon: Lightbulb,
              title: 'Made the decisions',
              text: 'Chose which features to build, which to postpone, and which ideas to reject. Every feature you see exists because the creator decided it should.',
            },
            {
              icon: Hammer,
              title: 'Directed the build',
              text: 'Guided the development work end to end, tested what was produced, corrected it, and kept the project honest about what was actually finished.',
            },
          ].map((item) => (
            <div key={item.title} className="flex gap-4">
              <div className="p-3 rounded-xl h-fit border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5 text-blue-600 dark:text-blue-400 shrink-0">
                <item.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-1">{item.title}</h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="What the AI assistants did">
        <div className="flex gap-4 mb-5">
          <div className="p-3 rounded-xl h-fit border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5 text-blue-600 dark:text-blue-400 shrink-0">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white mb-1">
              Discussion partners and problem-solvers
            </h3>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              The AI assistants were used for discussions, brainstorming, planning and
              problem-solving — helping to explore ideas, think through designs and work around
              obstacles as they came up.
            </p>
          </div>
        </div>
        <p>
          To be completely clear: the AI assistants did not independently create GoxNepAI. There is
          no company behind it and no hidden team. One human creator led the work and made the
          decisions; a small number of AI tools assisted along the way. That is the whole, honest
          story.
        </p>
      </Section>

      <Section title="Why we tell you this">
        <p>
          Many products exaggerate how they are made. We would rather be accurate: if GoxNepAI is
          useful, it is because a person cared enough to make it real — and knew when to ask for
          help. If you have questions about anything on this page,{' '}
          <InlineLink to="/contact">contact us</InlineLink>.
        </p>
      </Section>
    </>
  );
}
