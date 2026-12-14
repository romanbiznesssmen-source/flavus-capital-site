"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { healthCheckImage, healthCheckPillars } from "@/lib/site";
import { easeOut, stagger } from "@/lib/motion";
import { SiteIcon } from "./icons";
import { useEnquiry } from "./EnquiryProvider";

export default function PropertyHealthCheck() {
  const reduce = useReducedMotion();
  const { openEnquiry } = useEnquiry();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section id="health-check" ref={ref} className="scroll-mt-28 relative">
      <div className="relative overflow-hidden">
        <motion.div
          className="absolute inset-0"
          style={reduce ? undefined : { y: imageY }}
        >
          <Image
            src={healthCheckImage}
            alt="Modern UAE tower architecture"
            fill
            className="object-cover scale-110"
            sizes="100vw"
          />
        </motion.div>
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30" />

        <div className="relative z-10 mx-auto max-w-[1400px] px-5 py-28 md:px-8 md:py-36">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center lg:gap-16">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.85, ease: easeOut }}
              className="lg:col-span-6 lg:self-center"
            >
              <p className="text-sm font-semibold tracking-[0.16em] text-white/70 uppercase md:text-base">
                Property Health Check
              </p>
              <h2 className="section-title section-title-light mt-3">
                What&apos;s the Right Next Step for Your Property?
              </h2>
              <p className="section-lead section-lead-light">
                We review comparable sales, rental demand and ownership costs to
                help you assess whether to hold, rent out or sell.
              </p>
              <button
                type="button"
                onClick={() => openEnquiry("health-check")}
                className="btn btn-primary group mt-9 w-full max-w-full justify-between gap-3 pr-2 pl-5 sm:w-auto sm:gap-4 sm:pr-2.5 sm:pl-7"
              >
                <span className="min-w-0 flex-1 text-pretty sm:flex-none">
                  Request a Property Review
                </span>
                <span className="btn-arrow shrink-0 bg-black/[0.06] transition-transform duration-500 group-hover:translate-x-0.5 group-hover:bg-white/15">
                  <ArrowUpRight className="h-5 w-5" weight="bold" />
                </span>
              </button>
            </motion.div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:col-span-6 lg:grid-cols-1 lg:gap-5">
              {healthCheckPillars.map((pillar, index) => (
                <motion.div
                  key={pillar.title}
                  initial={reduce ? false : { opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={stagger(index, 0.1)}
                  whileHover={reduce ? undefined : { x: 3 }}
                  className="rounded-[var(--radius-card)] border border-white/20 bg-black/35 p-6 backdrop-blur-md ring-1 ring-inset ring-white/10 md:p-7"
                >
                  <div className="icon-bubble icon-bubble-glass mb-4 !h-12 !w-12 md:mb-5 md:!h-14 md:!w-14">
                    <SiteIcon
                      name={pillar.icon}
                      className="h-6 w-6 md:h-7 md:w-7"
                      weight="regular"
                    />
                  </div>
                  <h3 className="card-title card-title-light !text-[1.35rem] md:!text-[1.55rem]">
                    {pillar.title}
                  </h3>
                  <p className="body-copy body-copy-light mt-2.5 !text-[1rem] md:!text-[1.05rem]">
                    {pillar.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
