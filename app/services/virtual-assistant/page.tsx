import type { Metadata } from 'next';
import GHLVirtualAssistantClient from './client';

const SITE_URL = 'https://www.ghlscaleup.com';
const PAGE_PATH = '/services/virtual-assistant';
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Dedicated GHL Virtual Assistant | Full Account Management Daily',
  description:
    'A dedicated GHL VA manages your GoHighLevel account daily: pipelines, workflows, campaigns, and inbox. Plans from $800/mo. Book a free call.',
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Dedicated GHL Virtual Assistant | Full Account Management Daily',
    description:
      'A dedicated GHL VA manages your GoHighLevel account daily: pipelines, workflows, campaigns, and inbox. Plans from $800/mo.',
    url: PAGE_URL,
    type: 'website',
    siteName: 'GHL Scale Up',
    images: [
      {
        url: `${SITE_URL}/images/og/ghl-virtual-assistant.jpg`,
        width: 1200,
        height: 630,
        alt: 'GoHighLevel Virtual Assistant Service by GHL Scale Up',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dedicated GHL Virtual Assistant | Full Account Management Daily',
    description:
      'A dedicated GHL VA manages your GoHighLevel account daily. Plans from $800/mo. Book a free call.',
    images: [`${SITE_URL}/images/og/ghl-virtual-assistant.jpg`],
  },
};

export default function GHLVirtualAssistantPage() {
  return <GHLVirtualAssistantClient />;
}