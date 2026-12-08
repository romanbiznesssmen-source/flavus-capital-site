"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check } from "@phosphor-icons/react";
import { services } from "@/lib/site";
import { fadeUp, stagger } from "@/lib/motion";
import { SiteIcon } from "./icons";
import { useEnquiry } from "./EnquiryProvider";

export default function Services() {
  const reduce = useReducedMotion();
  const { openEnquiry } = useEnquiry();

  return (
    <section id="services" className="scroll-mt-28 bg-white pb-24 pt-8 md:pb-36 md:pt-10">
      <div className="page-wrap">
        <motion.div
          {...(reduce ? {} : fadeUp)}
          className="mb-14 max-w-2xl md:mb-16"
        >
          <h2 className="section-title">Services</h2>
          <p className="section-lead">
            We work with both new developments and resale properties across the
            UAE. Tap a service to send a short enquiry.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
          {services.map((service, index) => {
            const span =
              index === 0
                ? "md:col-span-7 md:min-h-[560px]"
                : index === 1
                  ? "md:col-span-5 md:min-h-[560px]"
                  : "md:col-span-12 md:min-h-[380px]";

            return (
              <motion.div
                key={service.id}
                initial={reduce ? false : { opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={stagger(index, 0.1)}
                whileHover={reduce ? undefined : { y: -4 }}
                className={`shell ${span}`}
              >
                <button
                  type="button"
                  onClick={() => openEnquiry(service.topic, service.title)}
                  className="shell-inner group relative block min-h-[440px] w-full cursor-pointer bg-transparent text-left md:min-h-full"
                >
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-1000 ease-[var(--ease-soft)] group-hover:scale-[1.05]"
                    sizes="(max-width: 768px) 100vw, 60vw"
                  />
                  <div className="absolute inset-0 bg-black/25" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/25" />
                  <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/55 to-transparent" />

                  <div className="icon-bubble icon-bubble-glass absolute left-7 top-7 transition-transform duration-500 group-hover:scale-110 md:left-9 md:top-9">
                    <SiteIcon name={service.icon} weight="regular" />
                  </div>

                  <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-11">
                    <div className="flex items-end justify-between gap-5">
                      <div className="min-w-0 flex-1">
                        <h3 className="display text-[2rem] text-white md:text-[2.9rem]">
                          {service.title}
                        </h3>
                        <p className="body-copy body-copy-light mt-3.5 max-w-xl">
                          {service.description}
                        </p>
                        <ul className="mt-6 space-y-3">
                          {service.points.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2.5 text-[1.0625rem] text-white md:text-lg"
                            >
                              <Check
                                className="mt-1 h-5 w-5 shrink-0 text-white/90"
                                weight="bold"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <span className="icon-bubble shrink-0 bg-white text-[var(--ink)] transition-transform duration-500 ease-[var(--ease-soft)] group-hover:translate-x-1 group-hover:-translate-y-1">
                        <ArrowUpRight weight="bold" />
                      </span>
                    </div>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
