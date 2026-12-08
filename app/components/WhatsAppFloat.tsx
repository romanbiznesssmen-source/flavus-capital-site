"use client";

import { motion, useReducedMotion } from "motion/react";
import { WhatsappLogo } from "@phosphor-icons/react";
import { whatsappUrl } from "@/lib/site";

export default function WhatsAppFloat() {
  const reduce = useReducedMotion();

  return (
    <motion.a
      href={whatsappUrl("general")}
      target="_blank"
      rel="noopener noreferrer"
      initial={reduce ? false : { opacity: 0, y: 20, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
      whileHover={reduce ? undefined : { scale: 1.04, y: -2 }}
      whileTap={{ scale: 0.97 }}
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#1FAF5A] px-5 py-3.5 text-base font-semibold text-white shadow-[0_18px_50px_rgba(31,175,90,0.38)] md:bottom-8 md:right-8 md:px-6 md:py-4"
      aria-label="Chat on WhatsApp"
    >
      <WhatsappLogo weight="fill" className="h-6 w-6 shrink-0 md:h-7 md:w-7" />
      <span>Chat on WhatsApp</span>
    </motion.a>
  );
}
