import { motion } from "framer-motion";
import { fadeUp, staggerParent, easeOut, viewportOnce } from "../lib/motion";
import { testimonials } from "../data/content";

const Testimonials = (): JSX.Element => {
  return (
    <section className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          transition={easeOut}
          className="mb-14 text-center text-4xl font-bold md:text-5xl"
        >
          Dipercaya para <span className="text-gradient">pemimpin</span>
        </motion.h2>

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {testimonials.map((item) => (
            <motion.figure
              key={item.name}
              variants={fadeUp}
              transition={easeOut}
              className="glass flex flex-col justify-between rounded-2xl p-7"
            >
              <blockquote className="text-lg leading-relaxed text-white/85">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-6">
                <div className="font-bold">{item.name}</div>
                <div className="text-sm text-white/55">{item.role}</div>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
