import { Metadata } from 'next';
import Script from 'next/script';
import TestGHLAppointmentRemindersClient from './client';

const SLUG = 'test-gohighlevel-appointment-reminders';
const CANONICAL = `https://www.ghlscaleup.com/blog/${SLUG}`;
const OG_IMAGE = `https://www.ghlscaleup.com/images/blog/${SLUG}-og.jpg`;
const SITE_LOGO = 'https://www.ghlscaleup.com/web-app-manifest-192x192.png';

export const metadata: Metadata = {
  title: 'Test GoHighLevel Appointment Reminders: Right Contact Check',
  description:
    'Run a safe test booking in GoHighLevel, confirm the appointment is on the right contact, and prove each reminder was sent, accepted and received.',
  keywords:
    'gohighlevel appointment reminders, gohighlevel test booking, gohighlevel appointment confirmation, ghl calendar notifications, gohighlevel appointment status, gohighlevel sms not sending, gohighlevel calendar time zone, test a gohighlevel workflow, gohighlevel workflow not working',
  authors: [{ name: 'Radhika Agrawal' }],
  openGraph: {
    title: 'Test GoHighLevel Appointment Reminders: Right Contact Check',
    description:
      'Run a safe test booking in GoHighLevel, confirm the appointment is on the right contact, and prove each reminder was sent, accepted and received.',
    type: 'article',
    url: CANONICAL,
    publishedTime: '2026-12-14T00:00:00Z',
    modifiedTime: '2026-12-14T00:00:00Z',
    authors: ['Radhika Agrawal'],
    tags: ['GoHighLevel', 'Appointment Reminders', 'Tutorial', 'Workflow', '2026'],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Five checks for testing GoHighLevel appointment reminders: booking, contact, automation, recipient and delivery',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ghlscaleup',
    title: 'Test GoHighLevel Appointment Reminders: Right Contact Check',
    description:
      'Run a safe test booking in GoHighLevel, confirm the appointment is on the right contact, and prove each reminder was sent, accepted and received.',
    images: [OG_IMAGE],
  },
  alternates: { canonical: CANONICAL },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
};

export default function TestGHLAppointmentRemindersPage() {
  return (
    <>
      {/* Part C @graph: BlogPosting + BreadcrumbList. No FAQPage, no HowTo, no ratings. */}
      <Script
        id="schema-graph"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'BlogPosting',
                headline:
                  'How to Run a Test Booking in GoHighLevel and Check Reminders Reach the Right Contact',
                description:
                  'Run a safe test booking in GoHighLevel, confirm the appointment is on the right contact, and prove each reminder was sent, accepted and received.',
                url: CANONICAL,
                mainEntityOfPage: CANONICAL,
                datePublished: '2026-12-14',
                dateModified: '2026-12-14',
                author: {
                  '@type': 'Person',
                  name: 'Radhika Agrawal',
                  jobTitle: 'VP Growth and Marketing',
                  worksFor: {
                    '@type': 'Organization',
                    name: 'GHL Scale Up',
                    url: 'https://www.ghlscaleup.com/',
                  },
                },
                publisher: {
                  '@type': 'Organization',
                  name: 'GHL Scale Up',
                  url: 'https://www.ghlscaleup.com/',
                  logo: { '@type': 'ImageObject', url: SITE_LOGO },
                },
                image: OG_IMAGE,
                about: ['GoHighLevel', 'Appointment reminders', 'Workflow testing'],
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  {
                    '@type': 'ListItem',
                    position: 1,
                    name: 'Home',
                    item: 'https://www.ghlscaleup.com/',
                  },
                  {
                    '@type': 'ListItem',
                    position: 2,
                    name: 'Blog',
                    item: 'https://www.ghlscaleup.com/blog',
                  },
                  {
                    '@type': 'ListItem',
                    position: 3,
                    name: 'Test GoHighLevel Appointment Reminders',
                    item: CANONICAL,
                  },
                ],
              },
            ],
          }),
        }}
      />

      <TestGHLAppointmentRemindersClient />
    </>
  );
}