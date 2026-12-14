"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  coverage,
  coverageLead,
  coverageText,
  coverageTitle,
} from "@/lib/site";
import { fadeUp, stagger } from "@/lib/motion";
import { SiteIcon } from "./icons";

export default function Coverage() {
  const reduce = useReducedMotion();

  return (
    <section className="section-pad bg-white">
      <div className="page-wrap">
        <motion.div
          {...(reduce ? {} : fadeUp)}
          className="mx-auto mb-14 max-w-3xl text-center md:mx-0 md:mb-20 md:text-left"
        >
          <p className="text-sm font-semibold tracking-[0.16em] text-[var(--accent)] uppercase md:text-base">
            {coverageTitle}
          </p>
          <h2 className="section-title mt-3">{coverageLead}</h2>
          <p className="section-lead mx-auto md:mx-0">{coverageText}</p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {coverage.map((item, index) => (
            <motion.div
              key={item.title}
              initial={reduce ? false : { opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={stagger(index)}
              whileHover={reduce ? undefined : { y: -5 }}
              className="shell group"
            >
              <div className="shell-inner flex h-full flex-col items-center px-6 py-9 text-center sm:items-start sm:px-8 sm:py-10 sm:text-left">
                <div className="icon-bubble icon-bubble-accent mb-6 transition-transform duration-500 ease-[var(--ease-soft)] group-hover:scale-110">
                  <SiteIcon name={item.icon} weight="regular" />
                </div>
                <h3 className="card-title text-pretty !text-[1.35rem] md:!text-[1.55rem]">
                  {item.title}
                </h3>
                <p className="body-copy mt-3 text-pretty">{item.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
