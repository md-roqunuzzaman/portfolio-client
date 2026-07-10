import { motion } from "framer-motion";
import { skills } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="max-w-6xl mx-auto px-6 py-24">
      <SectionHeading index="02" title="Skills" subtitle="Tools and technologies I reach for most often, grouped by where they sit in the stack." />

      <div className="grid md:grid-cols-3 gap-6">
        {skills.map((group, gi) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: gi * 0.1 }}
            className="rounded-xl border border-border bg-surface p-6"
          >
            <h3 className="font-mono text-teal text-sm mb-5">{group.category}</h3>
            <div className="space-y-4">
              {group.items.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-text">{skill.name}</span>
                    <span className="text-muted font-mono text-xs">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-surface-2 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-teal to-amber"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
