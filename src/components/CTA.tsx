import { motion } from "framer-motion";
import { scaleIn, easeOut, viewportOnce } from "../lib/motion";

const CTA = (): JSX.Element => {
  return (
    <section id="cta" className="relative px-6 py-28">
      <motion.div
        variants={scaleIn}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        transition={easeOut}
        className="radial-accent relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-violet-600/30 via-fuchsia-600/20 to-cyan-500/30 p-12 text-center backdrop-blur-xl"
      >
        <h2 className="text-4xl font-bold md:text-5xl">Siap membangun masa depan?</h2>
        <p className="mx-auto mt-4 max-w-xl text-white/75">
          Bergabunglah dengan misi kami menghadirkan energi tak terbatas bagi
          generasi mendatang.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href="#"
            className="rounded-full bg-white px-8 py-3 font-semibold text-[#05010f] transition hover:scale-105"
          >
            Hubungi kami
          </a>
          <a
            href="#"
            className="rounded-full glass px-8 py-3 font-semibold transition hover:bg-white/10"
          >
            Lihat karier
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default CTA;
