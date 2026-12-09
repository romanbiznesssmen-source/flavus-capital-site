"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { List, X, WhatsappLogo } from "@phosphor-icons/react";
import { site, whatsappUrl } from "@/lib/site";
import { useEnquiry } from "./EnquiryProvider";
import EnquiryArrow from "./EnquiryArrow";

const nav = [
  { href: "#services", label: "Services" },
  { href: "#health-check", label: "Health Check" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { openEnquiry } = useEnquiry();

  useEffect(() => {
    const el = document.getElementById("nav-sentinel");
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);
  const solid = scrolled || open;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-5 pt-5 md:px-8 md:pt-6">
        <div
          className={`mx-auto flex h-[74px] max-w-[1400px] items-center justify-between rounded-full px-5 transition-all duration-500 ease-[var(--ease-soft)] md:h-[82px] md:px-8 ${
            solid
              ? "bg-white/90 shadow-[var(--shadow-soft)] ring-1 ring-black/5 backdrop-blur-2xl"
              : "bg-white/12 ring-1 ring-white/20 backdrop-blur-md"
          }`}
        >
          <Link
            href="#home"
            onClick={close}
            className={`display text-2xl tracking-tight transition-colors md:text-[1.7rem] ${
              solid ? "text-[var(--ink)]" : "text-white"
            }`}
          >
            {site.name}
          </Link>

          <nav className="hidden items-center gap-9 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[1.05rem] font-medium transition-colors duration-300 ${
                  solid
                    ? "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => openEnquiry("general")}
              className={`group inline-flex items-center justify-between gap-2 rounded-full py-1 pr-1 pl-3.5 text-sm font-semibold transition-all duration-300 active:scale-[0.98] sm:min-w-[9.5rem] sm:gap-3 sm:py-1.5 sm:pr-1.5 sm:pl-5 sm:text-[1.05rem] ${
                solid
                  ? "bg-[var(--surface-soft)] text-[var(--ink)] hover:bg-black/5"
                  : "bg-white/12 text-white ring-1 ring-white/25 hover:bg-white/18"
              }`}
            >
              Enquire
              <EnquiryArrow
                size="sm"
                className="ml-auto transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>

            <a
              href={whatsappUrl("general")}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden items-center gap-2.5 rounded-full px-5 py-3 text-[1.05rem] font-semibold transition-all duration-300 active:scale-[0.98] md:inline-flex ${
                solid
                  ? "bg-[var(--ink)] text-white hover:bg-[var(--accent)]"
                  : "bg-white text-[var(--ink)] hover:bg-white/90"
              }`}
            >
              <WhatsappLogo weight="fill" className="h-5 w-5" />
              WhatsApp
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors lg:hidden ${
                solid
                  ? "text-[var(--ink)] hover:bg-black/5"
                  : "text-white hover:bg-white/10"
              }`}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? (
                <X className="h-6 w-6" weight="light" />
              ) : (
                <List className="h-6 w-6" weight="light" />
              )}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-40 bg-white/95 backdrop-blur-xl lg:hidden">
          <div className="flex h-full flex-col px-6 pb-10 pt-28">
            <nav className="flex flex-1 flex-col">
              {nav.map((item, i) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={close}
                  className="display border-b border-[var(--line)] py-5 text-3xl text-[var(--ink)]"
                  style={{ transitionDelay: `${i * 40}ms` }}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  close();
                  openEnquiry("general");
                }}
                className="group inline-flex w-full items-center justify-between gap-3 rounded-full bg-[var(--surface-soft)] py-2 pr-2 pl-7 text-base font-semibold text-[var(--ink)]"
              >
                Send an enquiry
                <EnquiryArrow className="ml-auto transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <a
                href={whatsappUrl("general")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[var(--ink)] px-7 py-4 text-base font-semibold text-white"
              >
                <WhatsappLogo weight="fill" className="h-5 w-5" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
