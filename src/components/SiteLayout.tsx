import type { ReactNode } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ScrollToTop } from '@/components/ScrollToTop';

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-[#07090e] dark:text-white font-sans antialiased selection:bg-blue-500 selection:text-white transition-colors duration-300 overflow-x-hidden">
      <ScrollToTop />
      <div className="relative">
        <BackgroundGlow />
        <Header />
        <main>{children}</main>
        <Footer />
      </div>
    </div>
  );
}

function BackgroundGlow() {
  return (
    <>
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-blue-600/15 dark:bg-blue-600/15 blur-[120px] rounded-full" />
      <div className="pointer-events-none absolute top-1/3 right-0 w-[400px] h-[400px] bg-indigo-600/10 blur-[150px] rounded-full" />
      <div className="pointer-events-none absolute bottom-0 left-0 w-[500px] h-[400px] bg-cyan-600/10 blur-[140px] rounded-full" />
    </>
  );
}
