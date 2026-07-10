import { motion } from "framer-motion";
import { education } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";

export default function Education() {
  return (
    <section id="education" className="max-w-6xl mx-auto px-6 py-24">
      <SectionHeading index="04" title="Education" />

      <div className="grid sm:grid-cols-2 gap-6">
        {education.map((ed, i) => (
          <motion.div
            key={ed.degree}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="rounded-xl border border-border bg-surface p-6"
          >
            <p className="font-mono text-xs text-teal">{ed.duration}</p>
            <h3 className="font-display font-semibold text-lg text-text mt-2">{ed.degree}</h3>
            <p className="text-muted text-sm mt-1">{ed.institution}</p>
            <p className="text-muted text-sm mt-3 leading-relaxed">{ed.detail}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
