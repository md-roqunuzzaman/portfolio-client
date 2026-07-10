import { useEffect, useState } from "react";
import { projects as fallbackProjects } from "../data/portfolioData";
import ProjectCard from "./ProjectCard";
import SectionHeading from "./SectionHeading";
import api from "../api/client";

export default function Projects() {
  const [projects, setProjects] = useState(fallbackProjects);

  useEffect(() => {
    api
      .get("/projects")
      .then((res) => {
        if (Array.isArray(res.data) && res.data.length) setProjects(res.data);
      })
      .catch(() => {
        // backend not running / unreachable — keep local fallback data
      });
  }, []);

  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-24">
      <SectionHeading
        index="05"
        title="Projects"
        subtitle="A selection of things I've built, from idea to deployment."
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
