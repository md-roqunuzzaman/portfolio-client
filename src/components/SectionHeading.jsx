import { motion } from "framer-motion";

export default function SectionHeading({ index, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5 }}
      className="mb-12"
    >
      <p className="font-mono text-teal text-sm mb-2">{index} —</p>
      <h2 className="font-display font-bold text-3xl sm:text-4xl text-text">{title}</h2>
      {subtitle && <p className="text-muted mt-3 max-w-xl">{subtitle}</p>}
      <div className="mt-5 h-px w-full bg-gradient-to-r from-teal/40 via-border to-transparent" />
    </motion.div>
  );
}
