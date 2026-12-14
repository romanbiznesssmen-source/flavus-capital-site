"use client";

import { FormEvent, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  ChatText,
  Clock,
  EnvelopeSimple,
  PaperPlaneTilt,
  Phone,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { site, whatsappUrl } from "@/lib/site";
import { fadeUp, stagger } from "@/lib/motion";

export default function Contact() {
  const reduce = useReducedMotion();
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: null, message: "" });

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.name,
          phone: formData.contact,
          email: formData.contact.includes("@") ? formData.contact : undefined,
          taskDescription: formData.message,
          service: "general-enquiry",
          preferredContact: "WhatsApp",
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus({
          type: "success",
          message: "Thank you. Your enquiry has been sent.",
        });
        setFormData({ name: "", contact: "", message: "" });
      } else {
        setStatus({
          type: "error",
          message: data.error || "Failed to send. Please try WhatsApp instead.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        message: "Something went wrong. Please try WhatsApp instead.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-pad scroll-mt-28 bg-white">
      <div className="page-wrap grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-16">
        <motion.div {...(reduce ? {} : fadeUp)} className="md:col-span-5">
          <h2 className="section-title">Let&apos;s Discuss Your Property Plans</h2>
          <p className="section-lead max-w-md">
            Tell us what you&apos;re looking to buy, sell, rent or review. Share
            a few details and our team will come back with clear next steps.
          </p>

          <div className="mt-6 flex w-fit max-w-full items-start gap-2.5 rounded-[1.5rem] bg-[var(--surface-soft)] px-4 py-3 text-base leading-snug text-[var(--ink-muted)] sm:items-center sm:rounded-full sm:px-5 md:text-lg">
            <Clock
              className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)] sm:mt-0"
              weight="regular"
            />
            <span className="text-pretty">
              Typical response time: within 1 hour
            </span>
          </div>

          <ul className="mt-10 space-y-3">
            {[
              {
                href: site.phoneHref,
                icon: Phone,
                label: "Phone",
                value: site.phoneDisplay,
                external: false,
              },
              {
                href: site.emailHref,
                icon: EnvelopeSimple,
                label: "Email",
                value: site.email,
                external: false,
              },
              {
                href: whatsappUrl("general"),
                icon: WhatsappLogo,
                label: "WhatsApp",
                value: "Chat on WhatsApp",
                external: true,
                fill: true as const,
              },
            ].map((item, index) => (
              <motion.li
                key={item.label}
                initial={reduce ? false : { opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={stagger(index)}
              >
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-4 rounded-[1.75rem] bg-[var(--surface-soft)] p-5 transition-all duration-500 ease-[var(--ease-soft)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)]"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[var(--accent)] shadow-[inset_0_0_0_1px_rgba(17,21,28,0.06)]">
                    <item.icon
                      className="h-6 w-6"
                      weight={item.fill ? "fill" : "regular"}
                    />
                  </span>
                  <span>
                    <span className="block text-sm text-[var(--ink-muted)]">
                      {item.label}
                    </span>
                    <span className="mt-0.5 inline-flex items-center gap-1 text-lg font-semibold text-[var(--ink)] group-hover:text-[var(--accent)]">
                      {item.value}
                      {item.external && (
                        <ArrowUpRight className="h-4 w-4 opacity-50" weight="bold" />
                      )}
                    </span>
                  </span>
                </a>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-7"
        >
          <div className="shell">
            <form
              onSubmit={handleSubmit}
              className="shell-inner bg-white p-6 md:p-9"
            >
              <div className="mb-7 flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--ink)] text-white">
                  <ChatText className="h-6 w-6" weight="regular" />
                </span>
                <div>
                  <h3 className="display text-2xl text-[var(--ink)] md:text-[1.75rem]">
                    Start an Enquiry
                  </h3>
                  <p className="mt-1.5 text-base text-[var(--ink-muted)]">
                    Prefer a written brief? Use the form and we will follow up.
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-base font-medium text-[var(--ink)]">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="rounded-[1.25rem] border-0 bg-[var(--surface-soft)] px-5 py-4 text-base text-[var(--ink)] outline-none ring-1 ring-[var(--line)] transition-shadow placeholder:text-[var(--ink-muted)]/50 focus:ring-2 focus:ring-[var(--accent)]/25"
                    autoComplete="name"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="contact" className="text-base font-medium text-[var(--ink)]">
                    Email or WhatsApp Number
                  </label>
                  <input
                    id="contact"
                    name="contact"
                    required
                    placeholder="name@email.com or +971..."
                    value={formData.contact}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, contact: e.target.value }))
                    }
                    className="rounded-[1.25rem] border-0 bg-[var(--surface-soft)] px-5 py-4 text-base text-[var(--ink)] outline-none ring-1 ring-[var(--line)] transition-shadow placeholder:text-[var(--ink-muted)]/50 focus:ring-2 focus:ring-[var(--accent)]/25"
                    autoComplete="email"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-base font-medium text-[var(--ink)]">
                    How can we help?
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Buy, sell, rent out, or request a Property Health Check..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, message: e.target.value }))
                    }
                    className="resize-y rounded-[1.25rem] border-0 bg-[var(--surface-soft)] px-5 py-4 text-base text-[var(--ink)] outline-none ring-1 ring-[var(--line)] transition-shadow placeholder:text-[var(--ink-muted)]/50 focus:ring-2 focus:ring-[var(--accent)]/25"
                  />
                </div>
              </div>

              {status.type && (
                <p
                  className={`mt-4 text-base ${
                    status.type === "success" ? "text-emerald-700" : "text-red-700"
                  }`}
                  role="status"
                >
                  {status.message}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-7 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[var(--ink)] px-7 py-4 text-base font-semibold text-white transition-all duration-500 hover:bg-[var(--accent)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 md:w-auto"
              >
                <PaperPlaneTilt className="h-5 w-5" weight="fill" />
                {isSubmitting ? "Sending..." : "Start an Enquiry"}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
