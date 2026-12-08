"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ChatText } from "@phosphor-icons/react";
import { fadeUp } from "@/lib/motion";
import { useEnquiry } from "./EnquiryProvider";

export default function FinalCta() {
  const reduce = useReducedMotion();
  const { openEnquiry } = useEnquiry();

  return (
    <section className="bg-white pb-10 pt-8 md:pb-14 md:pt-10">
      <div className="page-wrap">
        <motion.div
          {...(reduce ? {} : fadeUp)}
          className="panel relative overflow-hidden bg-[var(--ink)]"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-50"
            style={{
              background:
                "radial-gradient(ellipse at 15% 20%, rgba(255,255,255,0.14), transparent 42%), radial-gradient(ellipse at 85% 85%, rgba(56,140,180,0.24), transparent 46%)",
            }}
            aria-hidden
          />

          <div className="relative flex flex-col items-center px-8 py-14 text-center md:px-14 md:py-[4.5rem]">
            <div className="mx-auto max-w-3xl">
              <h2 className="section-title section-title-light">
                Tell us what you need — we will reply with clear next steps
              </h2>
              <p className="section-lead section-lead-light mx-auto">
                Buying, selling, renting out or a Property Health Check. Send a
                short enquiry and we will come back the same business day.
              </p>
            </div>

            <button
              type="button"
              onClick={() => openEnquiry("general")}
              className="btn btn-primary group mt-10 pr-2.5 pl-8"
            >
              <ChatText weight="fill" className="h-6 w-6" />
              Open enquiry form
              <span className="btn-arrow bg-black/[0.06] transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-white/15">
                <ArrowUpRight className="h-5 w-5" weight="bold" />
              </span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
