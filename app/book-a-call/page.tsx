import type { Metadata } from 'next';
import BookACallClient from './client';

const SITE_URL = 'https://www.ghlscaleup.com';
const PAGE_PATH = '/book-a-call';
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Book a Free GoHighLevel Strategy Call | GHL Scale Up',
  description:
    'Book a free 45-minute GoHighLevel strategy call. Discuss your GHL setup, automation, or VA needs. Fixed price agreed before work starts. No commitment required.',
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Book a Free GoHighLevel Strategy Call | GHL Scale Up',
    description:
      'Book a free 45-minute GoHighLevel strategy call. Discuss your GHL setup, automation, or VA needs.',
    url: PAGE_URL,
    type: 'website',
    siteName: 'GHL Scale Up',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Book a Free GoHighLevel Strategy Call | GHL Scale Up',
    description:
      'Book a free 45-minute GoHighLevel strategy call. Discuss your GHL setup, automation, or VA needs.',
  },
};

export default function BookACallPage() {
  return <BookACallClient />;
}