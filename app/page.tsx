import type { Metadata } from "next";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Coverage from "./components/Coverage";
import Stats from "./components/Stats";
import Services from "./components/Services";
import PropertyHealthCheck from "./components/PropertyHealthCheck";
import HowWeWork from "./components/HowWeWork";
import About from "./components/About";
import FinalCta from "./components/FinalCta";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";
import { EnquiryProvider } from "./components/EnquiryProvider";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: `${site.name} — ${site.tagline}`,
  },
  description: site.seoDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${site.name} — ${site.tagline}`,
    description: site.seoDescription,
    url: "/",
  },
};

export default function Home() {
  return (
    <EnquiryProvider>
      <div className="min-h-[100dvh] bg-white">
        <div
          id="nav-sentinel"
          className="pointer-events-none h-px w-full"
          aria-hidden
        />
        <Header />
        <main>
          <Hero />
          <Coverage />
          <Stats />
          <Services />
          <PropertyHealthCheck />
          <HowWeWork />
          <About />
          <FinalCta />
          <Contact />
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </EnquiryProvider>
  );
}
