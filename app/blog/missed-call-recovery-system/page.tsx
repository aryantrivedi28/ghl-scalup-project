import { Metadata } from 'next';
import Script from 'next/script';
import MissedCallRecoveryClient from './client';

export const metadata: Metadata = {
  title: 'Missed Call Recovery System: What It Should Include',

  description:
    'A complete missed call recovery system does more than send one text. See its 10 components and what GoHighLevel handles natively versus with setup.',

  keywords:
    'missed call recovery system, missed call recovery, missed call automation, missed call follow up, missed call text back system, missed call text back automation, missed call lead recovery, GoHighLevel missed call system',

  authors: [{ name: 'GHL Scale Up Team' }],

  openGraph: {
    title: 'What Should a Complete Missed Call Recovery System Include?',

    description:
      'A complete missed call recovery system does more than send one text. See its 10 components and what GoHighLevel handles natively versus with setup.',

    type: 'article',

    publishedTime: '2026-11-28T00:00:00Z',

    modifiedTime: '2026-11-28T00:00:00Z',

    authors: ['GHL Scale Up Team'],

    tags: [
      'GoHighLevel',
      'Missed Calls',
      'Lead Recovery',
      'Workflow',
      '2026',
    ],

    images: [
      {
        url: 'https://www.ghlscaleup.com/images/blog/missed-call-recovery-system-og.jpg',
        width: 1200,
        height: 630,
        alt: 'What Should a Complete Missed Call Recovery System Include?',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',

    site: '@ghlscaleup',

    title: 'What Should a Complete Missed Call Recovery System Include?',

    description:
      'A complete missed call recovery system does more than send one text. See its 10 components and what GoHighLevel handles natively versus with setup.',

    images: [
      'https://www.ghlscaleup.com/images/blog/missed-call-recovery-system-og.jpg',
    ],
  },

  alternates: {
    canonical:
      'https://www.ghlscaleup.com/blog/missed-call-recovery-system',
  },
};

export default function MissedCallRecoveryPage() {
  return (
    <>
      {/* Article Schema JSON-LD */}
      <Script
        id="article-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',

            headline:
              'What Should a Complete Missed Call Recovery System Include?',

            description:
              'A complete missed call recovery system does more than send one text. See its 10 components and what GoHighLevel handles natively versus with setup.',

            image:
              'https://www.ghlscaleup.com/images/blog/missed-call-recovery-system-og.jpg',

            datePublished: '2026-11-28',
            dateModified: '2026-11-28',

            author: {
              '@type': 'Organization',
              name: 'GHL Scale Up Team',
              url: 'https://www.ghlscaleup.com',
            },

            publisher: {
              '@type': 'Organization',
              name: 'GHL Scale Up',

              logo: {
                '@type': 'ImageObject',
                url: 'https://www.ghlscaleup.com/web-app-manifest-192x192.png',
              },
            },

            articleSection: 'Missed Calls',

            keywords: [
              'missed call recovery system',
              'missed call recovery',
              'missed call automation',
              'missed call follow up',
              'missed call text back system',
              'missed call text back automation',
              'missed call lead recovery',
              'GoHighLevel missed call system',
            ],

            mainEntityOfPage: {
              '@type': 'WebPage',
              '@id':
                'https://www.ghlscaleup.com/blog/missed-call-recovery-system',
            },
          }),
        }}
      />

      {/* FAQ Schema JSON-LD */}
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',

            mainEntity: [
              {
                '@type': 'Question',
                name: 'Does GoHighLevel text every missed call?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: "According to HighLevel's documentation, its native Missed Call Text Back triggers a text for every missed call, even if the same caller tries several times in a short period. HighLevel suggests a wait step of about 20 minutes, or tags such as 1st call and 2nd call, to control repeats.",
                },
              },

              {
                '@type': 'Question',
                name: 'Is an automatic text enough to recover a missed call?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: "Sometimes. It works when a person reliably picks up replies and you don't need follow-up or tracking. Otherwise the text is only the first step. Without a handoff, a record and a way to measure results, you can't tell whether calls are actually being recovered.",
                },
              },

              {
                '@type': 'Question',
                name: 'Can the text come from a different number than the one called?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: "Yes. HighLevel says that if the number the caller dialled can't send texts, it chooses another eligible number to send from. Test what your caller will see.",
                },
              },

              {
                '@type': 'Question',
                name: 'Do I need A2P 10DLC for missed call text back?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'For US messaging, HighLevel says the sending number must be eligible, which means A2P 10DLC registration for local numbers or verification for toll-free numbers.',
                },
              },

              {
                '@type': 'Question',
                name: 'What should the first text say?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Keep it short and human. Say who you are, acknowledge the missed call and ask one simple question. Only promise what your team can deliver, and write it so it reads well without a first name.',
                },
              },

              {
                '@type': 'Question',
                name: 'Does missed call text back work for WhatsApp?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'The native text-back is SMS only. HighLevel has a separate feature for WhatsApp, called Missed Call WhatsApp Back.',
                },
              },

              {
                '@type': 'Question',
                name: "How do I know whether it's working?",
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: "Check HighLevel's Call Reporting for missed call counts, then track replies, bookings and opportunities with pipeline stages, tags or a spreadsheet. The Call Reporting article doesn't say the report shows texts sent or recovery outcomes.",
                },
              },

              {
                '@type': 'Question',
                name: 'When is the native feature enough?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: "When you have one number, low call volume and someone who replies quickly, and you don't need follow-up or pipeline automation. If you need more, a workflow built around the feature can add it.",
                },
              },
            ],
          }),
        }}
      />

      <MissedCallRecoveryClient />      {/* Breadcrumb schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.ghlscaleup.com/" },
              { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://www.ghlscaleup.com/blog" },
              { "@type": "ListItem", "position": 3, "name": "Missed Call Recovery System: What It Should Include", "item": "https://www.ghlscaleup.com/blog/missed-call-recovery-system" }
            ]
          }).replace(/</g, '\\u003c')
        }}
      />

    </>
  );
}