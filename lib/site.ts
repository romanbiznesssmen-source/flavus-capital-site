/** Site config for Flavus Capital. Replace placeholders when brandbook and contacts arrive. */

export const site = {
  name: "Flavus Capital",
  legalName: "Flavus Capital",
  tagline: "Real Estate Across the UAE",
  description:
    "We help you buy, sell and rent out property across the UAE, working from Dubai.",
  seoDescription:
    "Flavus Capital is a full-service real estate agency in Dubai. Buy, sell and rent out property across the UAE, plus a Property Health Check for owners deciding whether to hold, rent or sell.",
  location: "Dubai",
  locale: "en_AE",
  url: "https://flavuscapital.com",
  ogImage: "/media/hero-skyline.jpg",
  /** Digits only, country code included. Replace before launch. */
  whatsappNumber: "971500000000",
  phoneDisplay: "+971 50 000 0000",
  phoneHref: "tel:+971500000000",
  email: "hello@flavuscapital.com",
  emailHref: "mailto:hello@flavuscapital.com",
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
  | "health-check";

const WHATSAPP_MESSAGES: Record<WhatsAppTopic, string> = {
  general:
    "Hello Flavus Capital, I would like to discuss a property enquiry.",
  buy: "Hello Flavus Capital, I am interested in buying a property in the UAE.",
  sell: "Hello Flavus Capital, I would like to sell my property.",
  rent: "Hello Flavus Capital, I would like to rent out my property.",
  "health-check":
    "Hello Flavus Capital, I would like to request a Property Health Check.",
};

export function whatsappUrl(topic: WhatsAppTopic = "general"): string {
  const text = encodeURIComponent(WHATSAPP_MESSAGES[topic]);
  return `https://wa.me/${site.whatsappNumber}?text=${text}`;
}

export const coverage = [
  {
    title: "UAE-wide coverage",
    text: "Dubai, Abu Dhabi and key emirates, with local market context for every decision.",
    icon: "mapPin" as const,
  },
  {
    title: "Off-plan and resale",
    text: "New developments and secondary market homes under one clear process.",
    icon: "buildings" as const,
  },
  {
    title: "End-to-end support",
    text: "From first viewing to handover, leasing and later resale when you are ready.",
    icon: "handshake" as const,
  },
  {
    title: "Direct WhatsApp access",
    text: "Speak with us quickly, with a clear brief and next steps from the first message.",
    icon: "chat" as const,
  },
] as const;

export const services = [
  {
    id: "buy" as const,
    title: "Buy a Property",
    description:
      "Guidance on new developments and resale homes matched to your goals across the UAE.",
    points: [
      "Shortlist based on budget, lifestyle and yield",
      "Developer and community due diligence",
      "Offer strategy and contract support",
    ],
    image: "/media/villa.png",
    topic: "buy" as WhatsAppTopic,
    icon: "house" as const,
  },
  {
    id: "sell" as const,
    title: "Sell Your Property",
    description:
      "Pricing strategy, marketing and negotiation so your sale moves with clarity and pace.",
    points: [
      "Comparable pricing and timing advice",
      "Buyer outreach and viewing coordination",
      "Negotiation through to transfer",
    ],
    image: "/media/downtown.jpg",
    topic: "sell" as WhatsAppTopic,
    icon: "tag" as const,
  },
  {
    id: "rent" as const,
    title: "Rent Out Your Property",
    description:
      "Tenant sourcing, lease setup and ongoing support to keep your asset working for you.",
    points: [
      "Tenant screening and lease setup",
      "Rent positioning for your community",
      "Owner updates through the tenancy",
    ],
    image: "/media/marina.jpg",
    topic: "rent" as WhatsAppTopic,
    icon: "key" as const,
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
    text: "Share your goals, timeline and budget on WhatsApp or through the form.",
    icon: "chat" as const,
  },
  {
    title: "Advise",
    text: "We map options, risks and the clearest route for your situation.",
    icon: "compass" as const,
  },
  {
    title: "Execute",
    text: "Viewings, offers, negotiation and paperwork handled with care.",
    icon: "file" as const,
  },
  {
    title: "Support",
    text: "Handover, leasing or resale support when the next step arrives.",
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
    label: "Market coverage",
  },
  {
    id: "services",
    kind: "count" as const,
    value: 3,
    suffix: "",
    label: "Core services",
  },
  {
    id: "access",
    kind: "ratio" as const,
    value: 1,
    suffix: ":1",
    label: "Direct WhatsApp access",
  },
] as const;

export const aboutHighlights = [
  {
    title: "10 years in Dubai",
    text: "Local market experience across buying, selling and leasing cycles.",
    icon: "medal" as const,
  },
  {
    title: "Full-service agency",
    text: "One team for selection, negotiation, handover, leasing and resale.",
    icon: "stack" as const,
  },
  {
    title: "Clear communication",
    text: "Plain updates, transparent options and decisions you can act on.",
    icon: "chat" as const,
  },
] as const;

export const heroCards = [
  {
    title: "Property Health Check",
    text: "Know whether to hold, rent out or sell with clear local market analysis.",
    href: "#health-check",
    cta: "Request a check",
    icon: "chart" as const,
    image: "/media/towers.jpg",
  },
  {
    title: "Buy · Sell · Rent Out",
    text: "Full-service support across off-plan and resale properties in the UAE.",
    href: "#services",
    cta: "Explore services",
    icon: "house" as const,
    image: "/media/palm.jpg",
  },
] as const;

/** Local copies sourced from drivenproperties.com for structure mockups. */
export const heroImage = "/media/hero-skyline.jpg";
export const heroVideo = "/media/hero.mp4";
export const healthCheckImage = "/media/hills.jpg";
