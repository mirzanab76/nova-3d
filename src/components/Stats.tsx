import { motion } from "framer-motion";
import { fadeUp, staggerParent, easeOut, viewportOnce } from "../lib/motion";
import { stats } from "../data/content";

const Stats = (): JSX.Element => {
  return (
    <section className="relative px-6 py-16">
      <motion.div
        variants={staggerParent}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mx-auto grid max-w-5xl grid-cols-2 gap-6 md:grid-cols-4"
      >
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            variants={fadeUp}
            transition={easeOut}
            className="glass rounded-2xl p-6 text-center"
          >
            <div className="text-3xl font-bold text-gradient md:text-4xl">{stat.value}</div>
            <div className="mt-2 text-sm text-white/60">{stat.label}</div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Stats;
