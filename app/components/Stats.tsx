"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { stats } from "@/lib/site";
import { fadeUp, stagger } from "@/lib/motion";

function UaeFlag({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 6"
      className={className}
      aria-hidden
      focusable="false"
    >
      <rect width="12" height="2" y="0" fill="#00732f" />
      <rect width="12" height="2" y="2" fill="#ffffff" />
      <rect width="12" height="2" y="4" fill="#000000" />
      <rect width="3" height="6" fill="#ff0000" />
    </svg>
  );
}

function CountValue({
  value,
  suffix = "",
  active,
  reduce,
}: {
  value: number;
  suffix?: string;
  active: boolean;
  reduce: boolean | null;
}) {
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, {
    stiffness: 70,
    damping: 22,
    mass: 0.8,
  });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (reduce) {
      setDisplay(value);
      return;
    }
    if (active) motionValue.set(value);
    else motionValue.set(0);
  }, [active, value, reduce, motionValue]);

  useEffect(() => {
    return spring.on("change", (latest) => {
      setDisplay(Math.round(latest));
    });
  }, [spring]);

  return (
    <span>
      {display}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.45 });

  return (
    <section ref={ref} className="bg-white pb-8 md:pb-12">
      <div className="page-wrap">
        <motion.div
          {...(reduce ? {} : fadeUp)}
          className="panel overflow-hidden bg-[var(--ink)]"
        >
          <div className="relative px-7 py-14 md:px-14 md:py-[4.5rem]">
            <div
              className="pointer-events-none absolute inset-0 opacity-40"
              style={{
                background:
                  "radial-gradient(ellipse at 12% 20%, rgba(255,255,255,0.14), transparent 42%), radial-gradient(ellipse at 88% 80%, rgba(56,140,180,0.22), transparent 45%)",
              }}
              aria-hidden
            />

            <div
              className="pointer-events-none absolute -right-6 top-1/2 hidden w-40 -translate-y-1/2 opacity-[0.12] md:block lg:w-52"
              aria-hidden
            >
              <UaeFlag className="h-auto w-full rounded-sm shadow-none" />
            </div>

            <div className="relative grid grid-cols-2 gap-10 lg:grid-cols-4 lg:gap-7">
              {stats.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={stagger(index, 0.08)}
                  className="text-center lg:text-left"
                >
                  <p className="display flex items-center justify-center gap-3 text-5xl text-white md:text-6xl lg:justify-start lg:text-[3.5rem]">
                    {item.kind === "flag" ? (
                      <>
                        <span className="inline-flex h-9 w-14 overflow-hidden rounded-[0.4rem] ring-1 ring-white/25 md:h-10 md:w-16">
                          <UaeFlag className="h-full w-full object-cover" />
                        </span>
                        <span>{item.value}</span>
                      </>
                    ) : (
                      <CountValue
                        value={item.value}
                        suffix={item.suffix}
                        active={inView}
                        reduce={reduce}
                      />
                    )}
                  </p>
                  <p className="mt-3 text-base font-medium tracking-wide text-white/60 uppercase md:text-lg md:normal-case md:tracking-normal md:text-white/75">
                    {item.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
