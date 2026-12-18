import type { ReactNode } from 'react';
import { HomePage } from '@/pages/HomePage';
import { AboutPage } from '@/pages/AboutPage';
import { CreatorStoryPage } from '@/pages/CreatorStoryPage';
import { FeaturesIndexPage } from '@/pages/FeaturesIndexPage';
import { FeatureDetailPage } from '@/pages/FeatureDetailPage';
import { HowToUsePage } from '@/pages/HowToUsePage';
import { SubscriptionPage } from '@/pages/SubscriptionPage';
import { ReferralPage } from '@/pages/ReferralPage';
import { AdminPage } from '@/pages/AdminPage';
import { ComingSoonPage } from '@/pages/ComingSoonPage';
import { FaqPage } from '@/pages/FaqPage';
import { ContactPage } from '@/pages/ContactPage';
import { PrivacyPolicyPage } from '@/pages/PrivacyPolicyPage';
import { TermsPage } from '@/pages/TermsPage';
import { DisclaimerPage } from '@/pages/DisclaimerPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { useRouter } from '@/lib/router';

/** All public routes — used by both the router and the sitemap generation. */
export const ROUTES: { path: string }[] = [
  { path: '/' },
  { path: '/about' },
  { path: '/creator-story' },
  { path: '/features' },
  { path: '/how-to-use' },
  { path: '/subscription' },
  { path: '/referral' },
  { path: '/admin' },
  { path: '/coming-soon' },
  { path: '/faq' },
  { path: '/contact' },
  { path: '/privacy-policy' },
  { path: '/terms' },
  { path: '/disclaimer' },
];

export function getRoute(): ReactNode {
  const { path } = useRouter();

  if (path === '/' || path === '') return <HomePage />;
  if (path === '/about') return <AboutPage />;
  if (path === '/creator-story') return <CreatorStoryPage />;
  if (path === '/features') return <FeaturesIndexPage />;
  if (path === '/how-to-use') return <HowToUsePage />;
  if (path === '/subscription') return <SubscriptionPage />;
  if (path === '/referral') return <ReferralPage />;
  if (path === '/admin') return <AdminPage />;
  if (path === '/coming-soon') return <ComingSoonPage />;
  if (path === '/faq') return <FaqPage />;
  if (path === '/contact') return <ContactPage />;
  if (path === '/privacy-policy') return <PrivacyPolicyPage />;
  if (path === '/terms') return <TermsPage />;
  if (path === '/disclaimer') return <DisclaimerPage />;

  if (path.startsWith('/features/')) {
    return <FeatureDetailPage slug={path.slice('/features/'.length)} />;
  }

  return <NotFoundPage />;
}
