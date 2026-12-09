"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { fadeUp } from "@/lib/motion";
import { useEnquiry } from "./EnquiryProvider";
import EnquiryArrow from "./EnquiryArrow";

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

          <div
            className="pointer-events-none absolute inset-x-0 -bottom-32 flex justify-center opacity-[0.18] md:-bottom-40 md:opacity-[0.22]"
            aria-hidden
          >
            <Image
              src="/media/dubai-skyline-silhouette.webp"
              alt=""
              width={1400}
              height={360}
              className="mx-auto h-auto w-[92%] max-w-5xl brightness-0 invert md:w-[88%]"
              sizes="(max-width: 1400px) 92vw, 1100px"
            />
          </div>

          <div className="relative z-10 flex flex-col items-center px-8 py-14 text-center md:px-14 md:py-[4.5rem]">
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
              className="btn btn-primary group mt-10 w-full justify-between gap-5 pr-2.5 pl-8 sm:w-auto"
            >
              Open enquiry form
              <EnquiryArrow className="ml-auto transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
