import { site } from "@/lib/site";

export default function JsonLd() {
  const organization = {
    "@context": "https://schema.org",
    "@type": ["RealEstateAgent", "Organization"],
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: `${site.url}/icon`,
    image: `${site.url}${site.ogImage}`,
    description: site.seoDescription,
    email: site.email,
    telephone: site.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location,
      addressCountry: "AE",
    },
    areaServed: {
      "@type": "Country",
      name: "United Arab Emirates",
    },
    sameAs: [`https://wa.me/${site.whatsappNumber}`],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: site.phoneDisplay,
        email: site.email,
        availableLanguage: ["English"],
        areaServed: "AE",
      },
    ],
    makesOffer: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Buy a Property",
          description:
            "Guidance on new developments and resale homes across the UAE.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Sell Your Property",
          description:
            "Pricing strategy, marketing and negotiation for property sales.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Rent Out Your Property",
          description:
            "Tenant sourcing, lease setup and ongoing rental support.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Commercial Real Estate",
          description:
            "Commercial property search, assessment and transaction support across the UAE.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Property Health Check",
          description:
            "Market analysis to help owners decide whether to hold, rent out or sell.",
        },
      },
    ],
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.url,
    description: site.seoDescription,
    inLanguage: "en",
    publisher: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
  };

  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${site.url}/#webpage`,
    url: site.url,
    name: `${site.name} — ${site.tagline}`,
    description: site.seoDescription,
    isPartOf: {
      "@type": "WebSite",
      url: site.url,
      name: site.name,
    },
    about: {
      "@type": "Organization",
      name: site.name,
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${site.url}${site.ogImage}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }}
      />
    </>
  );
}
