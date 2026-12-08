import Link from "next/link";
import {
  EnvelopeSimple,
  Phone,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";
import { site, whatsappUrl } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-white">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-5 py-16 md:grid-cols-12 md:gap-10 md:px-8 md:py-20">
        <div className="md:col-span-5">
          <p className="display text-2xl text-[var(--ink)] md:text-3xl">
            {site.name}
          </p>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-[var(--ink-muted)]">
            Full-service real estate across the UAE. Buy, sell, rent out and
            decide the next move for your property with clear local advice.
          </p>
        </div>

        <div className="md:col-span-3">
          <p className="text-base font-semibold tracking-wide text-[var(--ink)]">
            Explore
          </p>
          <div className="mt-4 flex flex-col gap-3.5 text-base text-[var(--ink-muted)]">
            <Link href="#services" className="transition-colors hover:text-[var(--ink)]">
              Services
            </Link>
            <Link href="#health-check" className="transition-colors hover:text-[var(--ink)]">
              Property Health Check
            </Link>
            <Link href="#about" className="transition-colors hover:text-[var(--ink)]">
              About
            </Link>
            <Link href="#contact" className="transition-colors hover:text-[var(--ink)]">
              Contact
            </Link>
          </div>
        </div>

        <div className="md:col-span-4">
          <p className="text-base font-semibold tracking-wide text-[var(--ink)]">
            Reach us
          </p>
          <div className="mt-4 space-y-3.5 text-base text-[var(--ink-muted)]">
            <a
              href={site.phoneHref}
              className="flex items-center gap-2.5 transition-colors hover:text-[var(--ink)]"
            >
              <Phone className="h-5 w-5 text-[var(--accent)]" weight="regular" />
              {site.phoneDisplay}
            </a>
            <a
              href={site.emailHref}
              className="flex items-center gap-2.5 transition-colors hover:text-[var(--ink)]"
            >
              <EnvelopeSimple className="h-5 w-5 text-[var(--accent)]" weight="regular" />
              {site.email}
            </a>
            <a
              href={whatsappUrl("general")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 transition-colors hover:text-[var(--ink)]"
            >
              <WhatsappLogo className="h-5 w-5 text-[var(--accent)]" weight="fill" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--line)]">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center gap-3 px-5 py-6 text-center md:px-8 md:py-7">
          <p className="text-base text-[var(--ink-muted)] md:text-lg">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="text-lg text-[var(--ink-muted)] md:text-xl">
            Website by{" "}
            <a
              href={site.creator.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--ink)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:underline"
            >
              {site.creator.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
