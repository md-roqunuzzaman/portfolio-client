import { motion } from "framer-motion";
import { about } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-6 py-24">
      <SectionHeading index="01" title="About me" subtitle="A little about how I got here, and what I do when I'm not at the keyboard." />

      <div className="grid md:grid-cols-[1.4fr_0.6fr] gap-12">
        <div className="space-y-5">
          {about.paragraphs.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="text-muted leading-relaxed"
            >
              {p}
            </motion.p>
          ))}
        </div>

        <div className="grid grid-cols-3 md:grid-cols-1 gap-4">
          {about.highlights.map((h, i) => (
            <motion.div
              key={h.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-xl border border-border bg-surface p-5 text-center md:text-left"
            >
              <div className="font-display text-3xl font-bold text-teal">{h.value}</div>
              <div className="font-mono text-xs text-muted mt-1">{h.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
