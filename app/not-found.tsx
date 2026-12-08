import Link from "next/link";
import { ArrowLeft, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { site, whatsappUrl } from "@/lib/site";

export const metadata = {
  title: "Page not found",
  description: `The page you requested could not be found on ${site.name}.`,
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden bg-white px-5 py-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(ellipse at 20% 10%, rgba(22,58,82,0.12), transparent 45%), radial-gradient(ellipse at 80% 90%, rgba(17,21,28,0.08), transparent 40%)",
        }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto w-full max-w-2xl text-center">
        <p className="text-sm font-semibold tracking-[0.2em] text-[var(--accent)] uppercase">
          404
        </p>
        <h1 className="display mt-4 text-4xl text-[var(--ink)] md:text-6xl">
          Page not found
        </h1>
        <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-[var(--ink-muted)]">
          This link does not lead anywhere on {site.name}. Head back home or
          message us on WhatsApp and we will help from there.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[var(--ink)] px-7 py-4 text-base font-semibold text-white transition-all duration-500 hover:bg-[var(--accent)] active:scale-[0.98]"
          >
            <ArrowLeft className="h-5 w-5" weight="bold" />
            Back to home
          </Link>
          <a
            href={whatsappUrl("general")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[var(--line)] bg-white px-7 py-4 text-base font-semibold text-[var(--ink)] transition-all duration-500 hover:border-[var(--accent)]/30 hover:bg-[var(--surface-soft)] active:scale-[0.98]"
          >
            <WhatsappLogo className="h-5 w-5 text-[#1FAF5A]" weight="fill" />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
