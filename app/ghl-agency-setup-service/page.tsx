import type { Metadata } from 'next';
import ClientPage from './client';

const SITE_URL = 'https://www.ghlscaleup.com';
const PAGE_PATH = '/ghl-agency-setup-service';
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'GoHighLevel Agency Setup Service | Live in 2 to 3 Weeks',
  description:
    'New GoHighLevel agency account set up from scratch. CRM, pipelines, automations, and email domain configured. Fixed price from $100. Live in 2 to 3 weeks. Book a free call.',
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'GoHighLevel Agency Setup Service | Live in 2 to 3 Weeks',
    description:
      'New GoHighLevel agency account set up from scratch. CRM, pipelines, automations, and email domain configured. Fixed price from $100. Live in 2 to 3 weeks.',
    url: PAGE_URL,
    type: 'website',
    siteName: 'GHL Scale Up',
    images: [
      {
        url: `${SITE_URL}/images/og/ghl-agency-setup-service.jpg`,
        width: 1200,
        height: 630,
        alt: 'GoHighLevel Agency Setup Service by GHL Scale Up',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GoHighLevel Agency Setup Service | Live in 2 to 3 Weeks',
    description:
      'New GoHighLevel agency account set up from scratch. CRM, pipelines, automations, and email domain configured. Fixed price from $100.',
    images: [`${SITE_URL}/images/og/ghl-agency-setup-service.jpg`],
  },
};

export default function Page() {
  return <ClientPage />;
}