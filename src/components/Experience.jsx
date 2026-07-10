import { motion } from "framer-motion";
import { experience } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  if (!experience?.length) return null;

  return (
    <section id="experience" className="max-w-6xl mx-auto px-6 py-24">
      <SectionHeading index="03" title="Experience" subtitle="Where I've worked and what I worked on." />

      <div className="relative pl-8 border-l border-border space-y-10">
        {experience.map((job, i) => (
          <motion.div
            key={job.role + job.company}
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="relative"
          >
            <span className="absolute -left-[2.35rem] top-1.5 w-3 h-3 rounded-full bg-teal ring-4 ring-ink" />
            <p className="font-mono text-xs text-teal">{job.duration}</p>
            <h3 className="font-display font-semibold text-xl text-text mt-1">
              {job.role} <span className="text-muted font-normal">· {job.company}</span>
            </h3>
            <ul className="mt-3 space-y-2">
              {job.points.map((pt, j) => (
                <li key={j} className="text-muted text-sm leading-relaxed pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-teal/60">
                  {pt}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
