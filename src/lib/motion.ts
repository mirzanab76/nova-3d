import { type Transition, type Variants } from "framer-motion";

// Variants reusable (didefinisikan di file .ts agar bersih & type-safe)
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1 },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  show: { opacity: 1, scale: 1 },
};

export const staggerParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

// Transition presets
export const easeOut: Transition = { duration: 0.6, ease: "easeOut" };
export const easeOutSlow: Transition = { duration: 0.9, ease: "easeOut" };
export const delay2: Transition = { duration: 0.6, ease: "easeOut", delay: 0.2 };
export const delay3: Transition = { duration: 0.6, ease: "easeOut", delay: 0.35 };

// Viewport preset untuk whileInView
export const viewportOnce = { once: true, amount: 0.3 } as const;
