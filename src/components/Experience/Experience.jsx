import { m } from "framer-motion";
import experiences from "./experiences";

// One column: dates on the left, details on the right.
const Experience = () => (
  <section className="bg-white dark:bg-black text-zinc-900 dark:text-white px-6 md:px-24 py-20">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-extrabold mb-10">Experience</h2>

      <ol className="border-t border-zinc-200 dark:border-zinc-800">
        {experiences.map((exp) => (
          <m.li
            key={`${exp.company}-${exp.duration}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="grid gap-2 md:grid-cols-[14rem_1fr] md:gap-10 py-8 border-b border-zinc-200 dark:border-zinc-800"
          >
            <p className="text-sm text-zinc-500 md:pt-1">{exp.duration}</p>
            <div>
              <h3 className="text-xl font-bold">{exp.role}</h3>
              <p className="font-medium text-zinc-500 dark:text-zinc-400 mb-3">{exp.company}</p>
              <p className="max-w-2xl leading-relaxed text-zinc-600 dark:text-zinc-300">
                {exp.description}
              </p>
            </div>
          </m.li>
        ))}
      </ol>
    </div>
  </section>
);

export default Experience;
