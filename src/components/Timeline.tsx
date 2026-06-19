import { motion } from "framer-motion";
import { fadeUp, easeOut, viewportOnce } from "../lib/motion";
import { milestones } from "../data/content";

const Timeline = (): JSX.Element => {
  return (
    <section id="timeline" className="relative px-6 py-28">
      <div className="mx-auto max-w-3xl">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          transition={easeOut}
          className="mb-14 text-center text-4xl font-bold md:text-5xl"
        >
          Perjalanan <span className="text-gradient">kami</span>
        </motion.h2>

        <div className="relative border-l border-white/15 pl-8">
          {milestones.map((milestone) => (
            <motion.div
              key={milestone.year}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              transition={easeOut}
              className="relative mb-10"
            >
              <span className="absolute -left-[2.65rem] flex h-5 w-5 items-center justify-center rounded-full bg-cyan-400 glow" />
              <div className="text-sm font-bold text-cyan-300">{milestone.year}</div>
              <h3 className="mt-1 text-xl font-bold">{milestone.title}</h3>
              <p className="mt-1 text-white/65">{milestone.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
