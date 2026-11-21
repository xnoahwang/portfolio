/** One project card in STAR order, plus the hard part. Extra actions fold under "More detail". */

import { existsSync } from "node:fs";
import path from "node:path";
import type { Project } from "@/content/projects";
import { Rich } from "./Rich";
import { Walkthrough } from "./Walkthrough";

/** Actions shown before the fold. The rest open with a native <details>. */
const VISIBLE_ACTIONS = 3;

/** Runs at build time (static export). Without the file, the drawer shows a placeholder instead of a player. */
function hasFile(src: string) {
  return existsSync(path.join(process.cwd(), "public", src));
}

export function ProjectCard({ project }: { project: Project }) {
  const shown = project.actions.slice(0, VISIBLE_ACTIONS);
  const folded = project.actions.slice(VISIBLE_ACTIONS);
  const hasVideo = hasFile(project.video.src);
  return (
    <article className="card project" id={project.id}>
      <header className="project-head">
        <p className="meta">{project.eyebrow}</p>
        <h3>{project.title}</h3>
        <p className="body tagline">{project.tagline}</p>
        <p className="role">
          <span className="mono label">My role</span> {project.role}
        </p>
      </header>
      <p className="body">
        <span className="mono label">Situation</span> <Rich parts={project.situation} />
      </p>
      <p className="body">
        <span className="mono label">Task</span> <Rich parts={project.task} />
      </p>
      <div>
        <p className="mono label">Action</p>
        <ul className="points">
          {shown.map((item, index) => (
            <li key={index}>
              <Rich parts={item} />
            </li>
          ))}
        </ul>
        {folded.length > 0 ? (
          <details className="more">
            <summary className="mono">More detail</summary>
            <ul className="points">
              {folded.map((item, index) => (
                <li key={index}>
                  <Rich parts={item} />
                </li>
              ))}
            </ul>
          </details>
        ) : null}
      </div>
      <div className="callout">
        <p className="mono label">Hard part</p>
        <p className="body">
          <Rich parts={project.hardPart.problem} />
        </p>
        <p className="body">
          <span className="mono label">Options</span> <Rich parts={project.hardPart.options} />
        </p>
        <p className="body">
          <span className="mono label">Chose</span> <Rich parts={project.hardPart.choice} />
        </p>
      </div>
      <div>
        <p className="mono label">Result</p>
        <ul className="points">
          {project.results.map((item, index) => (
            <li key={index}>
              <Rich parts={item} />
            </li>
          ))}
        </ul>
      </div>
      <ul className="tags">
        {project.stack.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {project.code ? <pre className="code">{project.code}</pre> : null}
      <div className="row">
        <Walkthrough
          title={project.title}
          src={project.video.src}
          hasVideo={hasVideo}
          transcript={project.video.transcript}
        />
        {project.links.map((link) => (
          <a
            key={link.href}
            className="pill"
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {link.label}
          </a>
        ))}
      </div>
    </article>
  );
}
