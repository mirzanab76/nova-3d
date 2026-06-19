import { motion } from "framer-motion";
import { fadeUp, easeOut, easeOutSlow, delay2, delay3 } from "../lib/motion";

const Hero = (): JSX.Element => {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center"
    >
      <motion.span
        variants={fadeUp}
        initial="hidden"
        animate="show"
        transition={easeOut}
        className="mb-6 rounded-full glass px-4 py-1.5 text-sm font-medium text-white/80"
      >
        ✦ Fusion Energy & Aerospace Systems
      </motion.span>

      <motion.h1
        variants={fadeUp}
        initial="hidden"
        animate="show"
        transition={easeOutSlow}
        className="max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight md:text-8xl"
      >
        Powering the <span className="text-gradient">next frontier</span>
      </motion.h1>

      <motion.p
        variants={fadeUp}
        initial="hidden"
        animate="show"
        transition={delay2}
        className="mt-6 max-w-xl text-lg text-white/70"
      >
        NOVA membangun reaktor fusi generasi baru dan sistem orbital untuk
        mendorong batas energi dan eksplorasi umat manusia.
      </motion.p>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        transition={delay3}
        className="mt-10 flex flex-wrap items-center justify-center gap-4"
      >
        <a
          href="#showcase"
          className="rounded-full bg-white px-7 py-3 font-semibold text-[#05010f] transition hover:scale-105"
        >
          Explore technology
        </a>
        <a
          href="#about"
          className="rounded-full glass px-7 py-3 font-semibold transition hover:bg-white/10"
        >
          Our mission
        </a>
      </motion.div>

      <div className="pointer-events-none absolute bottom-8 text-xs uppercase tracking-[0.3em] text-white/40">
        Scroll to explore
      </div>
    </section>
  );
};

export default Hero;
