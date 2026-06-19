import { forwardRef } from "react";
import { motion } from "framer-motion";
import { fadeUp, easeOut, viewportOnce } from "../lib/motion";
import { showcaseFeatures } from "../data/content";

const Showcase = forwardRef<HTMLElement>((_props, ref): JSX.Element => {
  return (
    <section id="showcase" ref={ref} className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl text-center">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          transition={easeOut}
          className="text-4xl font-bold md:text-6xl"
        >
          Inti Energi <span className="text-gradient">NOVA</span>
        </motion.h2>
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          transition={easeOut}
          className="mx-auto mt-4 max-w-xl text-white/70"
        >
          Jantung dari setiap reaktor kami — divisualisasikan langsung. Gerakkan
          kursor dan scroll untuk berinteraksi dengan inti.
        </motion.p>
      </div>

      {/* Ruang agar inti 3D (canvas di belakang) menjadi fokus utama */}
      <div aria-hidden className="h-[45vh]" />

      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 md:grid-cols-2">
        {showcaseFeatures.map((feature, index) => (
          <motion.div
            key={feature}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            transition={easeOut}
            className="glass flex items-center gap-4 rounded-2xl p-5"
          >
            <span className="text-lg font-bold text-gradient">0{index + 1}</span>
            <span className="text-white/80">{feature}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
});

Showcase.displayName = "Showcase";
export default Showcase;
