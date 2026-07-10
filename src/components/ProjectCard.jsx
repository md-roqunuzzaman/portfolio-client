import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

export default function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group rounded-xl border border-border bg-surface overflow-hidden hover:border-teal/40 transition-colors"
    >
      <div className="overflow-hidden aspect-[16/10]">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-6">
        <h3 className="font-display font-semibold text-lg text-text">{project.name}</h3>
        <p className="text-muted text-sm mt-2 leading-relaxed">{project.summary}</p>
        <div className="flex flex-wrap gap-2 mt-4">
          {project.stack.slice(0, 4).map((s) => (
            <span key={s} className="font-mono text-[11px] px-2 py-1 rounded bg-surface-2 text-teal border border-border">
              {s}
            </span>
          ))}
        </div>
        <Link
          to={`/projects/${project.slug}`}
          className="mt-5 inline-flex items-center gap-1.5 font-mono text-sm text-teal hover:gap-2.5 transition-all"
        >
          View details <FiArrowRight />
        </Link>
      </div>
    </motion.div>
  );
}
