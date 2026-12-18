import { Zap } from 'lucide-react';
import { Link } from '@/lib/router';

const FOOTER_COLUMNS: { title: string; links: { label: string; to: string }[] }[] = [
  {
    title: 'Product',
    links: [
      { label: 'About GoxNepAI', to: '/about' },
      { label: 'All Features', to: '/features' },
      { label: 'How to Use', to: '/how-to-use' },
      { label: 'Subscription', to: '/subscription' },
      { label: 'Referral Program', to: '/referral' },
      { label: 'Coming Soon', to: '/coming-soon' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Creator Story', to: '/creator-story' },
      { label: 'Admin Features', to: '/admin' },
      { label: 'FAQ', to: '/faq' },
      { label: 'Contact Us', to: '/contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', to: '/privacy-policy' },
      { label: 'Terms and Conditions', to: '/terms' },
      { label: 'Disclaimer', to: '/disclaimer' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-white/5 py-12 text-sm text-slate-500">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center">
                <Zap className="w-5 h-5 text-white fill-current" />
              </div>
              <span className="text-lg font-extrabold text-slate-900 dark:text-white">GoxNepAI</span>
            </Link>
            <p className="leading-relaxed text-xs">
              An AI assistant for chat, coding, images, search and voice — built for everyday
              questions and real work.
            </p>
          </div>
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="font-semibold text-slate-700 dark:text-slate-300 mb-3">{col.title}</h3>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-slate-200 dark:border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} GoxNepAI. All rights reserved.</p>
          <p className="text-xs">GoxNepAI Android app — coming soon.</p>
        </div>
      </div>
    </footer>
  );
}
