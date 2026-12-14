"use client";

import { FormEvent, useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, WhatsappLogo, X } from "@phosphor-icons/react";
import { whatsappUrl } from "@/lib/site";
import type { EnquiryTopic } from "./enquiry-context";

type Status = "idle" | "loading" | "success" | "error";

const SERVICE_MAP: Record<EnquiryTopic, string> = {
  general: "general-enquiry",
  buy: "buy",
  sell: "sell",
  rent: "rent",
  commercial: "commercial",
  "health-check": "health-check",
};

export default function EnquiryModal({
  open,
  onClose,
  topic,
  title,
}: {
  open: boolean;
  onClose: () => void;
  topic: EnquiryTopic;
  title: string;
}) {
  const titleId = useId();
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", phone: "", email: "" });

  useEffect(() => {
    if (!open) return;
    setStatus("idle");
    setError("");
    setForm({ name: "", phone: "", email: "" });
    const t = window.setTimeout(() => firstFieldRef.current?.focus(), 40);
    return () => window.clearTimeout(t);
  }, [open, topic, title]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const set =
    (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm((f) => ({ ...f, [key]: e.target.value }));
    };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setError("");

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.name,
          phone: form.phone,
          email: form.email,
          service: SERVICE_MAP[topic],
          preferredContact: "Email",
          taskDescription: title,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || "Failed to send");
      }
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try WhatsApp instead.",
      );
    }
  };

  return (
    <div
      className="fixed inset-0 z-[2000] flex items-end justify-stretch p-0 sm:items-center sm:justify-center sm:p-6"
      role="presentation"
    >
      <button
        type="button"
        className="absolute inset-0 border-0 bg-black/50 backdrop-blur-md"
        aria-label="Close"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="enquiry-dialog relative z-10 w-full max-w-none rounded-t-[2rem] bg-white px-5 pb-[calc(1.75rem+env(safe-area-inset-bottom,0px))] pt-3 shadow-[0_-12px_48px_rgba(17,21,28,0.18)] sm:max-w-[420px] sm:rounded-[2rem] sm:px-7 sm:py-9 sm:shadow-[0_30px_80px_rgba(17,21,28,0.18)]"
      >
        <div className="mx-auto mb-5 h-1 w-10 rounded-full bg-black/10 sm:hidden" />

        <div className="mb-5 flex items-start justify-between gap-4 sm:mb-6">
          <h2
            id={titleId}
            className="display flex-1 text-center text-xl text-[var(--ink)] sm:text-left sm:text-2xl"
          >
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--surface-soft)] text-[var(--ink)] transition-colors hover:bg-black/5 sm:inline-flex"
            aria-label="Close"
          >
            <X className="h-5 w-5" weight="bold" />
          </button>
        </div>

        {status === "success" ? (
          <div className="pb-1 text-center sm:text-left">
            <p className="display text-3xl text-[var(--ink)]">Thank you</p>
            <p className="mt-2 text-base leading-relaxed text-[var(--ink-muted)]">
              Your enquiry has been sent. We will get back to you shortly.
            </p>
          </div>
        ) : (
          <form className="flex flex-col gap-3" onSubmit={handleSubmit} noValidate>
            <input
              ref={firstFieldRef}
              type="text"
              name="name"
              autoComplete="name"
              placeholder="name"
              aria-label="Name"
              value={form.name}
              onChange={set("name")}
              required
              className="w-full rounded-full border border-black/8 bg-[var(--surface-soft)] px-6 py-4 text-base font-medium text-[var(--ink)] outline-none transition-shadow placeholder:text-[var(--ink-muted)]/55 placeholder:lowercase focus:bg-white focus:ring-2 focus:ring-[var(--accent)]/20"
            />
            <input
              type="tel"
              name="phone"
              autoComplete="tel"
              placeholder="phone"
              aria-label="Phone"
              value={form.phone}
              onChange={set("phone")}
              required
              className="w-full rounded-full border border-black/8 bg-[var(--surface-soft)] px-6 py-4 text-base font-medium text-[var(--ink)] outline-none transition-shadow placeholder:text-[var(--ink-muted)]/55 placeholder:lowercase focus:bg-white focus:ring-2 focus:ring-[var(--accent)]/20"
            />
            <input
              type="email"
              name="email"
              autoComplete="email"
              placeholder="email"
              aria-label="Email"
              value={form.email}
              onChange={set("email")}
              required
              className="w-full rounded-full border border-black/8 bg-[var(--surface-soft)] px-6 py-4 text-base font-medium text-[var(--ink)] outline-none transition-shadow placeholder:text-[var(--ink-muted)]/55 placeholder:lowercase focus:bg-white focus:ring-2 focus:ring-[var(--accent)]/20"
            />

            {status === "error" && error ? (
              <p className="px-1 text-sm text-red-700" role="alert">
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={status === "loading"}
              className="mt-2 flex w-full items-center justify-between gap-4 rounded-full bg-[var(--ink)] py-3.5 pr-3.5 pl-7 text-left text-[15px] font-extrabold tracking-[0.08em] text-white uppercase shadow-[0_14px_32px_rgba(17,21,28,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--accent)] disabled:cursor-wait disabled:opacity-70"
            >
              <span>{status === "loading" ? "Sending..." : "Send"}</span>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[var(--ink)]">
                <ArrowUpRight className="h-5 w-5" weight="bold" />
              </span>
            </button>
          </form>
        )}

        <div className="mt-7 text-center">
          <p className="mb-3 text-sm text-[var(--ink-muted)]">Or</p>
          <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-base font-medium text-[var(--ink)]">
            <span>Write to us on</span>
            <a
              href={whatsappUrl(topic)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#1FAF5A] transition-opacity hover:opacity-75"
            >
              <WhatsappLogo className="h-5 w-5" weight="fill" />
              WhatsApp
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
