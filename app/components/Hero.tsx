"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowDown, ArrowUpRight, WhatsappLogo } from "@phosphor-icons/react";
import { heroCards, heroImage, site, whatsappUrl } from "@/lib/site";
import { easeOut } from "@/lib/motion";
import { SiteIcon } from "./icons";
import { useEnquiry } from "./EnquiryProvider";
import EnquiryArrow from "./EnquiryArrow";

function HeroCards({
  reduce,
  variant,
}: {
  reduce: boolean | null;
  variant: "overlay" | "stack";
}) {
  const isStack = variant === "stack";

  return (
    <div
      className={
        isStack
          ? "relative mx-auto max-w-lg pb-2 pt-1"
          : "relative mx-auto flex max-w-md flex-col gap-4 lg:ml-auto lg:max-w-none lg:gap-0"
      }
    >
      {heroCards.map((card, index) => {
        const isTop = index === 0;
        return (
          <motion.div
            key={card.title}
            initial={
              reduce
                ? false
                : { opacity: 0, y: 36, x: isStack ? (isTop ? -18 : 18) : 16 }
            }
            animate={{ opacity: 1, y: 0, x: 0 }}
            transition={{
              duration: 0.85,
              delay: 0.32 + index * 0.12,
              ease: easeOut,
            }}
            className={
              isStack
                ? `relative ${
                    isTop
                      ? "z-20 mb-[-1rem] ml-0 mr-4 w-[94%] -rotate-1"
                      : "z-10 ml-4 mr-0 mt-0 w-[94%] rotate-1"
                  }`
                : `relative ${
                    isTop
                      ? "lg:z-20 lg:mb-[-1.25rem] lg:mr-5 lg:w-[95%]"
                      : "lg:z-10 lg:ml-5 lg:w-[95%]"
                  }`
            }
          >
            <div
              className={
                isStack
                  ? "rounded-[1.85rem] bg-white p-1.5 shadow-[0_18px_50px_rgba(17,21,28,0.12)] ring-1 ring-black/5"
                  : "rounded-[2rem] bg-white/15 p-1.5 ring-1 ring-white/20 md:rounded-[2.25rem]"
              }
            >
              <Link
                href={card.href}
                className={`group relative block overflow-hidden rounded-[1.55rem] transition-transform duration-500 ease-[var(--ease-soft)] hover:-translate-y-1 md:rounded-[1.9rem] ${
                  !isStack && isTop ? "md:rotate-[-1deg]" : ""
                } ${!isStack && !isTop ? "md:rotate-[1deg]" : ""}`}
              >
                <div className="relative flex min-h-[220px] flex-col">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    className="object-cover transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-[1.04]"
                    sizes="(max-width: 1024px) 90vw, 420px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/20" />
                  <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/50 to-transparent" />

                  <div className="relative z-10 flex flex-1 flex-col p-5 md:p-6">
                    <div className="icon-bubble icon-bubble-glass !h-12 !w-12 md:!h-14 md:!w-14">
                      <SiteIcon
                        name={card.icon}
                        className="h-6 w-6"
                        weight="regular"
                      />
                    </div>

                    <div className="mt-auto pt-8">
                      <h3 className="card-title card-title-light !text-[1.35rem] leading-snug md:!text-[1.5rem]">
                        {card.title}
                      </h3>
                      <p className="body-copy body-copy-light mt-2.5 !text-[0.95rem] leading-relaxed md:!text-[1.02rem]">
                        {card.text}
                      </p>
                      <span className="mt-3.5 inline-flex items-center gap-1.5 text-base font-semibold text-white md:text-lg">
                        {card.cta}
                        <ArrowUpRight
                          className="h-5 w-5 shrink-0 transition-transform duration-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          weight="bold"
                        />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const { openEnquiry } = useEnquiry();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);

  return (
    <section id="home" ref={ref} className="relative bg-white">
      <div className="px-3 pt-3 md:px-5 md:pt-4">
        <div className="relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem]">
          <motion.div
            className="absolute inset-0"
            style={reduce ? undefined : { y: mediaY, scale: mediaScale }}
          >
            <Image
              src={heroImage}
              alt="Dubai skyline mural"
              fill
              priority
              className="object-cover object-center"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-black/35" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/50 to-black/88" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-transparent" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_left_center,rgba(0,0,0,0.45),transparent_58%)]" />
          </motion.div>

          <div className="relative z-10 mx-auto flex min-h-[100dvh] max-w-[1400px] items-end px-5 pb-14 pt-32 md:min-h-[calc(100dvh-2rem)] md:items-center md:px-8 md:pb-24 md:pt-28">
            <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7">
                <motion.h1
                  initial={reduce ? false : { opacity: 0, y: 44 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.95, ease: easeOut }}
                  className="display text-[3.15rem] leading-[1.02] text-white md:text-6xl lg:text-[5.15rem]"
                >
                  <span className="block text-white/90">{site.name}</span>
                  <span className="mt-2 block drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)]">
                    Real Estate
                  </span>
                  <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-2 pb-1 drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)]">
                    <span>Across the UAE</span>
                    <Image
                      src="/ae.svg"
                      alt=""
                      width={72}
                      height={57}
                      className="h-[0.72em] w-auto object-contain"
                      aria-hidden
                    />
                  </span>
                </motion.h1>

                <motion.p
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.12, ease: easeOut }}
                  className="mt-6 max-w-2xl text-xl font-semibold leading-snug text-white md:text-2xl"
                >
                  {site.heroLine}
                </motion.p>

                <motion.p
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.18, ease: easeOut }}
                  className="section-lead section-lead-light !mt-4 max-w-xl text-pretty md:max-w-2xl"
                >
                  {site.description}
                </motion.p>

                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, delay: 0.24, ease: easeOut }}
                  className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center"
                >
                  <button
                    type="button"
                    onClick={() => openEnquiry("general")}
                    className="btn btn-primary group w-full max-w-full justify-between gap-3 pr-2 pl-5 sm:w-auto sm:gap-5 sm:pr-2.5 sm:pl-8"
                  >
                    <span className="min-w-0 flex-1 text-pretty sm:flex-none">
                      Speak with an Advisor
                    </span>
                    <EnquiryArrow className="ml-auto shrink-0 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  <div className="flex items-center gap-3">
                    <Link
                      href="#services"
                      className="btn btn-secondary group flex-1 sm:flex-none"
                    >
                      Our services
                      <span className="btn-arrow !h-11 !w-11 bg-white/15 transition-transform duration-500 group-hover:translate-y-0.5">
                        <ArrowDown className="h-5 w-5" weight="bold" />
                      </span>
                    </Link>

                    <a
                      href={whatsappUrl("general")}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Chat on WhatsApp"
                      className="inline-flex h-[var(--control-h)] w-[var(--control-h)] shrink-0 items-center justify-center rounded-full bg-[#1FAF5A] text-white shadow-[0_14px_32px_rgba(31,175,90,0.35)] transition-all duration-500 ease-[var(--ease-soft)] hover:-translate-y-0.5 hover:scale-105 hover:bg-[#19a052] active:scale-[0.98]"
                    >
                      <WhatsappLogo weight="fill" className="h-7 w-7" />
                    </a>
                  </div>
                </motion.div>
              </div>

              <div className="relative hidden lg:col-span-5 lg:block">
                <HeroCards reduce={reduce} variant="overlay" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 pb-6 pt-6 md:px-8 lg:hidden">
        <HeroCards reduce={reduce} variant="stack" />
      </div>
    </section>
  );
}
