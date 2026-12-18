import type { ReactNode } from 'react';
import { Link } from '@/lib/router';

/** Consistent inner-page hero: breadcrumb, title, lede. */
export function PageHero({
  kicker,
  title,
  lede,
}: {
  kicker?: string;
  title: string;
  lede?: string;
}) {
  return (
    <section className="pt-14 pb-10 px-6 max-w-4xl mx-auto text-center">
      {kicker && (
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-3">
          {kicker}
        </p>
      )}
      <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-5 leading-tight text-slate-900 dark:text-white">
        {title}
      </h1>
      {lede && (
        <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
          {lede}
        </p>
      )}
    </section>
  );
}

export function Section({
  title,
  children,
  id,
}: {
  title?: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="px-6 max-w-4xl mx-auto pb-14">
      {title && (
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-5">
          {title}
        </h2>
      )}
      <div className="space-y-4 text-slate-600 dark:text-slate-300 leading-relaxed">{children}</div>
    </section>
  );
}

export function CardGrid({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6">{children}</div>;
}

export function Card({
  icon,
  title,
  children,
  footer,
}: {
  icon?: ReactNode;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="p-7 rounded-2xl bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-white/10 hover:border-blue-400 dark:hover:border-blue-500/30 transition-all duration-300 hover:-translate-y-1 group">
      {icon && (
        <div className="mb-4 p-3 rounded-xl w-fit border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5 text-blue-600 dark:text-blue-400 group-hover:border-blue-300 dark:group-hover:border-blue-500/30 transition-colors">
          {icon}
        </div>
      )}
      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{title}</h3>
      <div className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
        {children}
      </div>
      {footer && <div className="mt-4">{footer}</div>}
    </div>
  );
}

export function ComingSoonBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-400/10 text-amber-600 dark:text-amber-400 border border-amber-400/20">
      Coming Soon
    </span>
  );
}

export function AvailableBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
      Available
    </span>
  );
}

export function InlineLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="text-blue-600 dark:text-blue-400 font-medium hover:underline underline-offset-2"
    >
      {children}
    </Link>
  );
}
