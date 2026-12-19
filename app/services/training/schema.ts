// app/services/training/schema.ts
import { FAQS } from "./faqs";

const SITE = "https://www.ghlscaleup.com";
const PAGE = `${SITE}/services/training`;

export function buildTrainingSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE}/#organization`,
        name: "GHL Scale Up",
        url: `${SITE}/`,
      },
      {
        "@type": "Service",
        "@id": `${PAGE}#service`,
        name: "GoHighLevel Training Services",
        serviceType: "GoHighLevel team training and onboarding",
        description:
          "GoHighLevel training services: a complete, hands-on course with live sessions for individuals, teams and agencies, one-to-one or group, delivered remotely in English with session recordings, customised SOPs, lifetime post-training support and white-label training for agencies.",
        provider: { "@id": `${SITE}/#organization` },
        url: PAGE,
      },
      {
        "@type": "WebPage",
        "@id": PAGE,
        url: PAGE,
        name: "GoHighLevel Training & Onboarding for Teams | GHL Scale Up",
        isPartOf: { "@id": `${SITE}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE}/services` },
          { "@type": "ListItem", position: 3, name: "Training", item: PAGE },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}