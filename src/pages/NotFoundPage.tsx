import { Seo } from '@/components/Seo';
import { Link } from '@/lib/router';
import { Compass } from 'lucide-react';

export function NotFoundPage() {
  return (
    <>
      <Seo
        title="Page Not Found"
        description="The page you are looking for does not exist on the GoxNepAI website."
        path="/404"
      />
      <section className="pt-24 pb-32 px-6 max-w-2xl mx-auto text-center flex flex-col items-center">
        <div className="p-5 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5 text-blue-600 dark:text-blue-400 mb-6">
          <Compass className="w-10 h-10" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white mb-4">
          Page not found
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-8">
          The page you are looking for does not exist or has moved. Try the home page or the full
          features list instead.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            to="/"
            className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-bold shadow-lg shadow-blue-600/30 transition-all"
          >
            Go home
          </Link>
          <Link
            to="/features"
            className="px-7 py-3.5 rounded-xl font-bold border border-slate-300 dark:border-white/15 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5 transition-all"
          >
            All features
          </Link>
        </div>
      </section>
    </>
  );
}
