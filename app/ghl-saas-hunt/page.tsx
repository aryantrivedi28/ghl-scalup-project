import type { Metadata } from 'next';
import GHLSaaSDirectoryClient from './client';

const SITE_URL = 'https://www.ghlscaleup.com';
const PAGE_URL = `${SITE_URL}/ghl-saas-hunt`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'GHL SaaS Directory | GoHighLevel-Powered SaaS Products',
  description:
    'Browse GoHighLevel-powered SaaS products, CRM tools, automation systems, and snapshots. Discover GHL SaaS built for agencies and businesses. List your own SaaS free.',
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'GHL SaaS Directory | GoHighLevel-Powered SaaS Products',
    description:
      'Browse GoHighLevel-powered SaaS products, CRM tools, automation systems, and snapshots.',
    url: PAGE_URL,
    type: 'website',
    siteName: 'GHL Scale Up',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GHL SaaS Directory | GoHighLevel-Powered SaaS Products',
    description:
      'Browse GoHighLevel-powered SaaS products, CRM tools, automation systems, and snapshots.',
  },
};

export default function GHLSaaSHuntPage() {
  return <GHLSaaSDirectoryClient />;
}