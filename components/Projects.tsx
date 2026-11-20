/** The four featured projects, in the order Noah asked for. */

import { projects } from "@/content/projects";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
  return (
    <section className="band" id="projects">
      <h2 className="eyebrow">Projects</h2>
      <div className="stack">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
