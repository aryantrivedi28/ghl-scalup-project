// app/services/training/page.tsx
import type { Metadata } from "next";
import TrainingPageClient from "./TrainingPageClient";
import { buildTrainingSchema } from "./schema";

const SITE = "https://www.ghlscaleup.com";
const PAGE_URL = `${SITE}/services/training`;
const TITLE = "GoHighLevel Training: Live, Hands-On Course | GHL Scale Up";
const DESCRIPTION =
  "Complete GoHighLevel training course with live, hands-on sessions for individuals, teams and agencies. One-to-one or group. Lifetime support.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: "website",
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "GHL Scale Up",
    // Add your OG image here if you have one, e.g.:
    // images: [{ url: `${SITE}/og/training.png`, width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    // images: [`${SITE}/og/training.png`],
  },
};

export default function TrainingPage() {
  const schema = buildTrainingSchema();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <TrainingPageClient />
    </>
  );
}