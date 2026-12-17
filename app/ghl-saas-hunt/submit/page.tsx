import type { Metadata } from 'next';
import SubmitSaaSClient from './client';

const SITE_URL = 'https://www.ghlscaleup.com';
const PAGE_URL = `${SITE_URL}/ghl-saas-hunt/submit`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Submit Your GHL SaaS | GHL SaaS Directory',
  description:
    'Submit your GoHighLevel-powered SaaS product to the GHL SaaS Directory. Free listing for verified products.',
  alternates: { canonical: PAGE_URL },
  robots: { index: false, follow: true },
};

export default function SubmitSaaSPage() {
  return <SubmitSaaSClient />;
}