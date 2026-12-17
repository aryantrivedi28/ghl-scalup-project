// app/contact/page.tsx
import type { Metadata } from 'next';
import ContactClient from './ContactClient';

const SITE_URL = 'https://www.ghlscaleup.com';
const PAGE_URL = `${SITE_URL}/contact`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Contact GHL Scale Up | Book a Free GoHighLevel Strategy Call',
  description:
    'Contact GHL Scale Up to book a free 30-minute GoHighLevel strategy call. We audit your setup, identify gaps, and give you a clear action plan. Reply within 4 hours on business days.',
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Contact GHL Scale Up | Book a Free GoHighLevel Strategy Call',
    description:
      'Book a free 30-minute GoHighLevel strategy call. Get expert advice on CRM setup, automation, funnels, and more.',
    url: PAGE_URL,
    type: 'website',
    siteName: 'GHL Scale Up',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact GHL Scale Up | Book a Free GoHighLevel Strategy Call',
    description:
      'Book a free 30-minute GoHighLevel strategy call. Get expert advice on CRM setup, automation, funnels, and more.',
  },
};

export default function ContactPage() {
  return <ContactClient />;
}