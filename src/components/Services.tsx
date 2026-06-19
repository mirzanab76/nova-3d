import { motion } from "framer-motion";
import { fadeUp, staggerParent, easeOut, viewportOnce } from "../lib/motion";
import { services } from "../data/content";

const Services = (): JSX.Element => {
  return (
    <section id="services" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          transition={easeOut}
          className="mb-14 text-center"
        >
          <h2 className="text-4xl font-bold md:text-5xl">
            Kapabilitas <span className="text-gradient">kami</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/70">
            Empat pilar yang menopang ekosistem teknologi NOVA.
          </p>
        </motion.div>

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={fadeUp}
              transition={easeOut}
              className="group glass rounded-2xl p-6 transition hover:-translate-y-2 hover:bg-white/10"
            >
              <div className="text-4xl">{service.icon}</div>
              <h3 className="mt-4 text-xl font-bold">{service.title}</h3>
              <p className="mt-2 text-sm text-white/65">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
