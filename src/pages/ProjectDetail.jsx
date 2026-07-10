import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowLeft, FiExternalLink, FiGithub } from "react-icons/fi";
import { projects as fallbackProjects } from "../data/portfolioData";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../api/client";

export default function ProjectDetail() {
  const { slug } = useParams();
  const [project, setProject] = useState(
    fallbackProjects.find((p) => p.slug === slug) || null
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api
      .get(`/projects/${slug}`)
      .then((res) => setProject(res.data))
      .catch(() => {
        setProject(fallbackProjects.find((p) => p.slug === slug) || null);
      })
      .finally(() => setLoading(false));
  }, [slug]);

  if (!loading && !project) {
    return (
      <div>
        <Navbar />
        <div className="max-w-3xl mx-auto px-6 pt-40 pb-24 text-center">
          <h1 className="font-display text-2xl text-text">Project not found</h1>
          <Link to="/#projects" className="text-teal font-mono text-sm mt-4 inline-block">
            ← Back to projects
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <div className="max-w-3xl mx-auto px-6 pt-32 pb-24">
        <Link to="/#projects" className="inline-flex items-center gap-2 font-mono text-sm text-teal hover:gap-3 transition-all mb-8">
          <FiArrowLeft /> Back to projects
        </Link>

        {project && (
          <motion.article initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <img src={project.image} alt={project.name} className="w-full rounded-xl border border-border mb-8 aspect-[16/9] object-cover" />

            <h1 className="font-display font-bold text-3xl sm:text-4xl text-text">{project.name}</h1>

            <div className="flex flex-wrap gap-2 mt-4">
              {project.stack.map((s) => (
                <span key={s} className="font-mono text-xs px-2.5 py-1 rounded bg-surface-2 text-teal border border-border">
                  {s}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 mt-6">
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md bg-teal px-4 py-2.5 text-sm font-mono font-semibold text-ink hover:bg-teal/90 transition-colors">
                  <FiExternalLink /> Live project
                </a>
              )}
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2.5 text-sm font-mono text-text hover:border-teal/50 hover:text-teal transition-colors">
                  <FiGithub /> GitHub repo
                </a>
              )}
            </div>

            <section className="mt-10">
              <h2 className="font-mono text-teal text-sm mb-3">Overview</h2>
              <p className="text-muted leading-relaxed">{project.description}</p>
            </section>

            <section className="mt-8">
              <h2 className="font-mono text-teal text-sm mb-3">Challenges</h2>
              <p className="text-muted leading-relaxed">{project.challenges}</p>
            </section>

            <section className="mt-8">
              <h2 className="font-mono text-teal text-sm mb-3">Future improvements</h2>
              <p className="text-muted leading-relaxed">{project.improvements}</p>
            </section>
          </motion.article>
        )}
      </div>
      <Footer />
    </div>
  );
}
