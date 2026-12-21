import type { Metadata } from 'next';
import Link from 'next/link';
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

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
    { '@type': 'ListItem', position: 3, name: 'GoHighLevel Agency Setup', item: PAGE_URL },
  ],
};

export default function Page() {
  return (
    <>
      {/* BreadcrumbList schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Visible breadcrumb nav */}
      <nav aria-label="Breadcrumb" className="max-w-[1140px] mx-auto px-4 md:px-8 py-3 bg-[#F4F7FA] border-b border-[#E8EDF4]">
        <ol className="flex items-center gap-2 text-sm text-[#8A9BB0] flex-wrap">
          <li><Link href="/" className="text-[#0E9BF0] hover:text-[#1C2E4A] transition-colors">Home</Link></li>
          <li aria-hidden="true">›</li>
          <li><Link href="/services" className="text-[#0E9BF0] hover:text-[#1C2E4A] transition-colors">Services</Link></li>
          <li aria-hidden="true">›</li>
          <li className="text-[#1C2E4A] font-medium">GoHighLevel Agency Setup</li>
        </ol>
      </nav>

      <ClientPage />
    </>
  );
}