/** One project card: role, STAR fields, and the hard part, each as a labelled Field. */

import { existsSync } from "node:fs";
import path from "node:path";
import type { Project } from "@/content/projects";
import { ProjectCardView } from "./ProjectCardView";

/** Runs at build time (static export). Without the file, the drawer shows a placeholder instead of a player. */
function hasFile(src: string) {
  return existsSync(path.join(process.cwd(), "public", src));
}

export function ProjectCard({ project }: { project: Project }) {
  return <ProjectCardView project={project} hasVideo={hasFile(project.video.src)} />;
}
