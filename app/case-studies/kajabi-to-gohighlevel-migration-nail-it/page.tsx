import type { Metadata } from "next";
import CaseStudyContent from "./CaseStudyContent";

export const metadata: Metadata = {
  title: "Kajabi to GoHighLevel Migration Case Study | GHL Scale Up",
  description:
    "How GHL Scale Up moved Dr Rana Al-Falaki's NAIL-IT from Kajabi to GoHighLevel: 18 products, 109 automations into 28 workflows and 46 website pages.",
  alternates: {
    canonical:
      "https://www.ghlscaleup.com/case-studies/kajabi-to-gohighlevel-migration-nail-it",
  },
  openGraph: {
    type: "article",
    siteName: "GHL Scale Up",
    title: "Kajabi to GoHighLevel Migration Case Study | GHL Scale Up",
    description:
      "How GHL Scale Up moved Dr Rana Al-Falaki's NAIL-IT from Kajabi to GoHighLevel: 18 products, 109 automations into 28 workflows and 46 website pages.",
    url: "https://www.ghlscaleup.com/case-studies/kajabi-to-gohighlevel-migration-nail-it",
  },
  twitter: {
    card: "summary",
    title: "Kajabi to GoHighLevel Migration Case Study | GHL Scale Up",
    description:
      "How GHL Scale Up moved Dr Rana Al-Falaki's NAIL-IT from Kajabi to GoHighLevel: 18 products, 109 automations into 28 workflows and 46 website pages.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.ghlscaleup.com/#organization",
      name: "GHL Scale Up",
      url: "https://www.ghlscaleup.com/",
    },
    {
      "@type": "Article",
      headline:
        "Kajabi to GoHighLevel Migration Case Study: Rebuilding a Training Business for NAIL-IT",
      description:
        "How GHL Scale Up moved Dr Rana Al-Falaki's NAIL-IT from Kajabi to GoHighLevel: 18 products, 109 automations into 28 workflows and 46 website pages.",
      mainEntityOfPage:
        "https://www.ghlscaleup.com/case-studies/kajabi-to-gohighlevel-migration-nail-it",
      inLanguage: "en",
      about: [
        "Kajabi to GoHighLevel migration",
        "GoHighLevel workflow automation",
      ],
      author: { "@id": "https://www.ghlscaleup.com/#organization" },
      publisher: { "@id": "https://www.ghlscaleup.com/#organization" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.ghlscaleup.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Case Studies",
          item: "https://www.ghlscaleup.com/case-studies",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Kajabi to GoHighLevel Migration: NAIL-IT",
          item: "https://www.ghlscaleup.com/case-studies/kajabi-to-gohighlevel-migration-nail-it",
        },
      ],
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CaseStudyContent />
    </>
  );
}