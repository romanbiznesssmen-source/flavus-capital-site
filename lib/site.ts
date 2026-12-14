/** Site config for Flavus Capital. Replace placeholders when brandbook and contacts arrive. */

export const site = {
  name: "Flavus Capital",
  legalName: "Flavus Capital",
  tagline: "Real Estate Across the UAE",
  description:
    "We help you buy, sell and rent property across the UAE. From finding the right home or investment to marketing your property and managing the rental process, our team provides tailored advice and hands-on support at every step.",
  heroLine:
    "Buy with clarity. Sell with confidence. Rent with the right support.",
  seoDescription:
    "Flavus Capital is a UAE real estate agency with more than a decade of Dubai market experience. Buy, sell, lease and invest across the UAE, plus a Property Health Check for owners.",
  location: "Dubai",
  locale: "en_AE",
  url: "https://flavuscapital.com",
  ogImage: "/media/hero-mural.webp",
  /** Digits only, country code included. */
  whatsappNumber: "971527199352",
  phoneDisplay: "+971 52 719 9352",
  phoneHref: "tel:+971527199352",
  email: "Customercare@flavus.ae",
  emailHref: "mailto:Customercare@flavus.ae",
  creator: {
    name: "Telebots",
    url: "https://telebots.site/en",
  },
} as const;

export type WhatsAppTopic =
  | "general"
  | "buy"
  | "sell"
  | "rent"
  | "commercial"
  | "health-check";

const WHATSAPP_MESSAGES: Record<WhatsAppTopic, string> = {
  general:
    "Hello Flavus Capital, I would like to discuss a property enquiry.",
  buy: "Hello Flavus Capital, I am interested in buying a property in the UAE.",
  sell: "Hello Flavus Capital, I would like to sell my property.",
  rent: "Hello Flavus Capital, I would like to rent out my property.",
  commercial:
    "Hello Flavus Capital, I am interested in commercial real estate in the UAE.",
  "health-check":
    "Hello Flavus Capital, I would like to request a Property Review.",
};

export function whatsappUrl(topic: WhatsAppTopic = "general"): string {
  const text = encodeURIComponent(WHATSAPP_MESSAGES[topic]);
  return `https://wa.me/${site.whatsappNumber}?text=${text}`;
}

export const coverageTitle = "Built for owners and buyers across the UAE";
export const coverageLead =
  "Your Next Move in UAE Real Estate";
export const coverageText =
  "From off-plan and resale properties to commercial real estate and rentals, we help you buy, sell, lease and invest across the UAE.";

export const coverage = [
  {
    title: "Local market expertise",
    text: "UAE market insight informs every recommendation.",
    icon: "mapPin" as const,
  },
  {
    title: "Advice shaped around your objectives",
    text: "Guidance tailored to your priorities, circumstances and timeline.",
    icon: "compass" as const,
  },
  {
    title: "Consistent execution",
    text: "Clear coordination at every stage of the process.",
    icon: "handshake" as const,
  },
  {
    title: "Direct client communication",
    text: "Timely updates and clear next steps.",
    icon: "chat" as const,
  },
] as const;

export const servicesIntro =
  "Our services span off-plan and secondary-market properties, commercial real estate and rentals across the UAE. Select a service to tell us what you’re looking for.";

export const services = [
  {
    id: "buy" as const,
    title: "Buy a Property",
    description:
      "Find a home or investment aligned with your plans. We help you compare off-plan and resale opportunities, assess the details and navigate the purchase through to handover.",
    points: [
      "Shortlist matched to your budget and objectives",
      "Review of the property, location and payment terms",
      "Support with negotiations and the purchase process",
    ],
    image: "/media/villa.png",
    topic: "buy" as WhatsAppTopic,
    icon: "house" as const,
  },
  {
    id: "sell" as const,
    title: "Sell Your Property",
    description:
      "Bring your property to market with a clear pricing and sales strategy. We coordinate buyer enquiries, viewings and negotiations through to transfer.",
    points: [
      "Pricing informed by current market conditions",
      "Property presentation and buyer outreach",
      "Viewing coordination, negotiation and transfer support",
    ],
    image: "/media/downtown.jpg",
    topic: "sell" as WhatsAppTopic,
    icon: "tag" as const,
  },
  {
    id: "rent" as const,
    title: "Rent Out Your Property",
    description:
      "Secure a suitable tenant and manage the leasing process with support from rental pricing to lease completion.",
    points: [
      "Rental pricing and market positioning",
      "Tenant enquiries, screening and selection",
      "Lease coordination and updates for the owner",
    ],
    image: "/media/marina.jpg",
    topic: "rent" as WhatsAppTopic,
    icon: "key" as const,
  },
  {
    id: "commercial" as const,
    title: "Commercial Real Estate",
    description:
      "Find commercial property suited to your business or investment requirements. We support the search, assessment and transaction across the UAE.",
    points: [
      "Property search and tailored shortlisting",
      "Assessment of location and commercial suitability",
      "Support with acquisition and transaction",
    ],
    image: "/media/towers.jpg",
    topic: "commercial" as WhatsAppTopic,
    icon: "buildings" as const,
  },
] as const;

export const healthCheckPillars = [
  {
    title: "Comparable sales",
    text: "Recent closed deals and asking prices in your building and community.",
    icon: "chart" as const,
  },
  {
    title: "Rental demand",
    text: "Occupancy signals, achievable rent and time-on-market for similar units.",
    icon: "trend" as const,
  },
  {
    title: "Ownership costs",
    text: "Service charges, expected outgoings and what they mean for net return.",
    icon: "receipt" as const,
  },
] as const;

export const processSteps = [
  {
    title: "Brief",
    text: "We understand your objectives, budget, timeline and property requirements.",
    icon: "chat" as const,
  },
  {
    title: "Advise",
    text: "We assess suitable options, market context and the key considerations for your decision.",
    icon: "compass" as const,
  },
  {
    title: "Execute",
    text: "We coordinate viewings, offers, negotiations and the transaction process.",
    icon: "file" as const,
  },
  {
    title: "Support",
    text: "We assist with handover, leasing or resale as your property plans evolve.",
    icon: "shield" as const,
  },
] as const;

export const stats = [
  {
    id: "years",
    kind: "count" as const,
    value: 10,
    suffix: "+",
    label: "Years in Dubai",
  },
  {
    id: "uae",
    kind: "flag" as const,
    value: "UAE",
    label: "Market knowledge",
  },
  {
    id: "access",
    kind: "ratio" as const,
    value: 1,
    suffix: ":1",
    label: "Personal client service",
  },
  {
    id: "support",
    kind: "text" as const,
    value: "360°",
    label: "Support",
  },
] as const;

export const aboutParagraphs = [
  "Flavus Capital is a UAE real estate agency built on more than a decade of experience in the Dubai market. We guide clients through buying, selling, leasing and property ownership, combining local market knowledge with clear advice and hands-on support.",
  "Whether you are purchasing a home, making an investment, selling a property or reviewing your next move as an owner, we help you understand your options and navigate each stage with confidence.",
] as const;

export const aboutHighlights = [
  {
    title: "Local market expertise",
    text: "UAE market insight informs every recommendation.",
    icon: "medal" as const,
  },
  {
    title: "Full-service support",
    text: "Buying, selling, leasing and ownership guidance in one place.",
    icon: "stack" as const,
  },
  {
    title: "Clear communication",
    text: "Timely updates and decisions you can act on.",
    icon: "chat" as const,
  },
] as const;

export const heroCards = [
  {
    title: "Property Health Check",
    text: "Get a clear view of your property’s value, rental potential and market position — then decide whether to hold, rent or sell.",
    href: "#health-check",
    cta: "Request a property review",
    icon: "chart" as const,
    image: "/media/towers.jpg",
  },
  {
    title: "Buy · Sell · Rent · Invest",
    text: "From off-plan launches and secondary-market properties to commercial real estate and rentals, we help you find the right opportunity and guide you through every step across the UAE.",
    href: "#services",
    cta: "Explore our services",
    icon: "house" as const,
    image: "/media/palm.jpg",
  },
] as const;

export const heroImage = "/media/hero-mural.webp";
export const healthCheckImage = "/media/hills.jpg";
