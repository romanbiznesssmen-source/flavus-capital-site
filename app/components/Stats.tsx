"use client";

import Image from "next/image";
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
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] opacity-[0.16] md:h-[62%] md:opacity-[0.18]"
              aria-hidden
            >
              <Image
                src="/media/dubai-skyline-silhouette.webp"
                alt=""
                fill
                className="object-contain object-bottom brightness-0 invert"
                sizes="1400px"
              />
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
                        <span>{item.value}</span>
                        <span className="inline-flex h-10 w-14 items-center justify-center md:h-12 md:w-16">
                          <Image
                            src="/ae.svg"
                            alt=""
                            width={64}
                            height={50}
                            className="h-full w-full object-contain"
                          />
                        </span>
                      </>
                    ) : item.kind === "text" ? (
                      <span>{item.value}</span>
                    ) : (
                      <CountValue
                        value={item.value}
                        suffix={"suffix" in item ? item.suffix : ""}
                        active={inView}
                        reduce={reduce}
                      />
                    )}
                  </p>
                  <p className="mt-3 text-pretty text-sm font-medium leading-snug tracking-wide text-white/60 uppercase md:text-lg md:normal-case md:tracking-normal md:text-white/75">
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
