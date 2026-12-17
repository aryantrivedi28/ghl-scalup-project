import type { Metadata } from 'next';
import WorkWithUsClient from './client';

const SITE_URL = 'https://www.ghlscaleup.com';
const PAGE_URL = `${SITE_URL}/work-with-us`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'GHL Developer Careers | Work With GHL Scale Up',
  description:
    'Join the GHL Scale Up developer pool. We hire GoHighLevel experts, marketing specialists, and project managers for ongoing client projects. Apply now.',
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function WorkWithUsPage() {
  return <WorkWithUsClient />;
}