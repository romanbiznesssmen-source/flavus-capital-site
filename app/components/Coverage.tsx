"use client";

import { motion, useReducedMotion } from "motion/react";
import { coverage } from "@/lib/site";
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
          <h2 className="section-title">
            Built for owners and buyers across the UAE
          </h2>
          <p className="section-lead mx-auto md:mx-0">
            A focused real estate practice with clear advice, direct access and
            support through every stage of the deal.
          </p>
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
              <div className="shell-inner flex h-full flex-col items-center px-8 py-10 text-center sm:items-start sm:text-left">
                <div className="icon-bubble icon-bubble-accent mb-6 transition-transform duration-500 ease-[var(--ease-soft)] group-hover:scale-110">
                  <SiteIcon name={item.icon} weight="regular" />
                </div>
                <h3 className="card-title">{item.title}</h3>
                <p className="body-copy mt-3">{item.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
