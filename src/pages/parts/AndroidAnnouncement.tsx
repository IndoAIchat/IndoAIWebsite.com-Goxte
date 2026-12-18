import { Smartphone, Globe } from 'lucide-react';
import { Link } from '@/lib/router';

export function AndroidAnnouncement() {
  return (
    <section className="px-6 max-w-4xl mx-auto pb-20">
      <div className="rounded-2xl border border-blue-500/20 bg-gradient-to-r from-blue-900/20 via-slate-900/40 to-indigo-900/20 dark:from-blue-900/20 dark:via-slate-900/40 dark:to-indigo-900/20 from-blue-100 via-slate-100 to-indigo-100 p-8 backdrop-blur-xl">
        <div className="flex items-start gap-4">
          <div className="p-3.5 rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-blue-400 shrink-0">
            <Smartphone className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-3 flex-wrap">
              GoxNepAI Android App – Coming Soon
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
              Currently, GoxNepAI is available through its official website. The Android application
              has not yet been published on the Google Play Store. Its launch will be announced after
              official publication.
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <Globe className="w-4 h-4" />
              No Play Store link or launch date is published yet — this page will be updated when
              the app is officially released.
            </p>
          </div>
        </div>
        <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
          Meanwhile, see{' '}
          <Link to="/coming-soon" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">
            everything that is coming soon
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
