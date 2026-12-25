/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },

  images: {
    unoptimized: true,
  },

  async redirects() {
    return [
      {
        source: "/blog/how-to-get-first-gohighlevel-saas-clients",
        destination: "/blog/get-first-10-gohighlevel-saas-clients",
        permanent: true,
      },
      {
        source: "/services/saas-setup",
        destination: "/services/gohighlevel-saas-mode",
        permanent: true,
      },
      {
        source: "/services/membership-sites",
        destination: "/services/training",
        permanent: true,
      },
      {
        source: "/blog/a2p-fees-explained",
        destination: "/blog/a2p-10dlc-fees-explained",
        permanent: true,
      },
      {
        source: "/blog/gohighlevel-canadian-numbers",
        destination: "/blog/a2p-10dlc-canadian-numbers",
        permanent: true,
      },
      // Issue #10
      {
        source: "/blog/toll-free-vs-a2p",
        destination: "/blog/toll-free-vs-a2p-10dlc-gohighlevel",
        permanent: true,
      },
      // Issue #11
      {
        source: "/blog/agency-a2p-registration",
        destination: "/blog/a2p-registration-for-agencies",
        permanent: true,
      },
      {
        source: "/gohighlevel-saas-mode",
        destination: "/services/gohighlevel-saas-mode",
        permanent: true,
      },
      // Issue #13 — external backlink, fix first
      {
        source: "/services/agency-setup",
        destination: "/ghl-agency-setup-service",
        permanent: true,
      },
      {
        source: "/ghl-saas-hunt",
        destination: "/",
        permanent: true,
      },
      {
        source: "/marketing-agencies",
        destination: "/",
        permanent: true,
      },
      {
        source: "/virtual-assistant",
        destination: "/services/virtual-assistant",
        permanent: true,
      },
      // Issue #15
      {
        source: "/services/booking-setup",
        destination: "/services/calendar-booking",
        permanent: true,
      },
      {
        source: "/salesforce-to-gohighlevel",
        destination: "/blog/salesforce-to-gohighlevel-migration",
        permanent: true,
      },
      {
        source: "/zoho-to-gohighlevel",
        destination: "/blog/zoho-to-gohighlevel-migration",
        permanent: true,
      },
      {
        source: "/keap-to-gohighlevel",
        destination: "/blog/keap-to-gohighlevel-migration",
        permanent: true,
      },
      {
        source: "/blog/gohighlevel-funnel-builder-features",
        destination: "/blog/gohighlevel-funnel-builder",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
