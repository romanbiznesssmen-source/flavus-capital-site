import Link from "next/link";
import {
  EnvelopeSimple,
  Phone,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";
import { site, whatsappUrl } from "@/lib/site";

const explore = [
  { href: "#services", label: "Services" },
  { href: "#health-check", label: "Health Check" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
] as const;

export default function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-white">
      <div className="page-wrap flex flex-col gap-12 py-14 text-center md:grid md:grid-cols-12 md:gap-10 md:py-20 md:text-left">
        <div className="md:col-span-5">
          <p className="display text-3xl text-[var(--ink)] md:text-3xl">
            {site.name}
          </p>
          <p className="body-copy mx-auto mt-4 max-w-sm md:mx-0">
            Full-service real estate across the UAE. Buy, sell, rent out and
            decide the next move for your property with clear local advice.
          </p>
        </div>

        <div className="md:col-span-3">
          <p className="text-base font-semibold tracking-wide text-[var(--ink)] md:text-lg">
            Explore
          </p>
          <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 text-base text-[var(--ink-muted)] md:flex md:flex-col md:gap-3.5 md:text-lg">
            {explore.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full bg-[var(--surface-soft)] px-4 py-3 transition-colors hover:text-[var(--ink)] md:bg-transparent md:px-0 md:py-0"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="md:col-span-4">
          <p className="text-base font-semibold tracking-wide text-[var(--ink)] md:text-lg">
            Reach us
          </p>
          <div className="mt-5 flex flex-col items-center gap-3 text-base text-[var(--ink-muted)] md:items-start md:gap-3.5 md:text-lg">
            <a
              href={site.phoneHref}
              className="inline-flex w-full max-w-sm items-center justify-center gap-2.5 rounded-full bg-[var(--surface-soft)] px-5 py-3.5 transition-colors hover:text-[var(--ink)] md:w-auto md:justify-start md:bg-transparent md:px-0 md:py-0"
            >
              <Phone className="h-5 w-5 text-[var(--accent)]" weight="regular" />
              {site.phoneDisplay}
            </a>
            <a
              href={site.emailHref}
              className="inline-flex w-full max-w-sm items-center justify-center gap-2.5 rounded-full bg-[var(--surface-soft)] px-5 py-3.5 transition-colors hover:text-[var(--ink)] md:w-auto md:justify-start md:bg-transparent md:px-0 md:py-0"
            >
              <EnvelopeSimple
                className="h-5 w-5 text-[var(--accent)]"
                weight="regular"
              />
              {site.email}
            </a>
            <a
              href={whatsappUrl("general")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full max-w-sm items-center justify-center gap-2.5 rounded-full border border-white/40 bg-white/55 px-5 py-3.5 font-semibold text-[var(--ink)] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-xl transition-colors hover:bg-white/75 md:w-auto md:justify-start md:border-0 md:bg-transparent md:px-0 md:py-0 md:font-normal md:text-[var(--ink-muted)] md:shadow-none md:backdrop-blur-none md:hover:bg-transparent md:hover:text-[var(--ink)]"
            >
              <WhatsappLogo
                className="h-5 w-5 text-[#1FAF5A]"
                weight="fill"
              />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--line)]">
        <div className="page-wrap flex flex-col items-center gap-2.5 py-6 text-center md:py-7">
          <p className="text-sm text-[var(--ink-muted)] md:text-base">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="text-base text-[var(--ink-muted)] md:text-xl">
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
