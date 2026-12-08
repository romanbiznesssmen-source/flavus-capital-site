export const easeOut = [0.16, 1, 0.3, 1] as const;

export const fadeUp = {
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.8, ease: easeOut },
};

export function stagger(i: number, base = 0.08) {
  return { duration: 0.7, delay: i * base, ease: easeOut };
}
