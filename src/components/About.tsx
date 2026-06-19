import { motion } from "framer-motion";
import { fadeUp, easeOut, delay2, viewportOnce } from "../lib/motion";

const points: ReadonlyArray<string> = [
  "Energi bersih tak terbatas untuk semua",
  "Akses luar angkasa yang terjangkau",
  "Riset terbuka yang mempercepat sains",
];

const About = (): JSX.Element => {
  return (
    <section id="about" className="relative px-6 py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 md:grid-cols-2">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          transition={easeOut}
        >
          <h2 className="text-4xl font-bold md:text-5xl">
            Misi kami <span className="text-gradient">melampaui batas</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-white/70">
            NOVA berdiri di persimpangan energi dan eksplorasi. Kami percaya masa
            depan umat manusia bergantung pada sumber daya yang bersih, melimpah,
            dan dapat diakses oleh siapa saja.
          </p>
          <ul className="mt-8 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-3 text-white/80">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-cyan-400/20 text-cyan-300">
                  ✓
                </span>
                {point}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          transition={delay2}
          className="glass radial-accent relative overflow-hidden rounded-3xl p-10"
        >
          <div className="text-6xl font-bold text-gradient">2040</div>
          <p className="mt-4 text-white/70">
            Target kami menyediakan energi fusi komersial ke lebih dari 100 juta
            rumah di seluruh dunia.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 text-sm">
            <div className="glass rounded-xl p-4">
              <div className="font-bold text-white">Zero</div>
              <div className="text-white/60">Emisi karbon</div>
            </div>
            <div className="glass rounded-xl p-4">
              <div className="font-bold text-white">24/7</div>
              <div className="text-white/60">Pasokan stabil</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
