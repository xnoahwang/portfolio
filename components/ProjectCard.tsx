/** One project card: role, STAR fields, and the hard part, each as a labelled Field. Extra actions fold under "More detail". */

import { existsSync } from "node:fs";
import path from "node:path";
import type { Project } from "@/content/projects";
import type { Segment } from "@/content/profile";
import { Field } from "./Field";
import { Flow } from "./Flow";
import { RealTurn } from "./RealTurn";
import { Rich } from "./Rich";
import { Walkthrough } from "./Walkthrough";

/** Actions shown before the fold. The rest open with a native <details>. */
const VISIBLE_ACTIONS = 3;

/** Runs at build time (static export). Without the file, the drawer shows a placeholder instead of a player. */
function hasFile(src: string) {
  return existsSync(path.join(process.cwd(), "public", src));
}

function Points({ items }: { items: Segment[][] }) {
  return (
    <ul className="points">
      {items.map((item, index) => (
        <li key={index}>
          <Rich parts={item} />
        </li>
      ))}
    </ul>
  );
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
      </header>
      <Field label="My role" level={4}>
        <p className="body">{project.role}</p>
      </Field>
      <Field label="Situation" level={4}>
        <p className="body">
          <Rich parts={project.situation} />
        </p>
      </Field>
      <Field label="Task" level={4}>
        <p className="body">
          <Rich parts={project.task} />
        </p>
      </Field>
      <Field label="Action" level={4}>
        <Points items={shown} />
        {folded.length > 0 ? (
          <details className="more">
            <summary className="mono">More detail</summary>
            <Points items={folded} />
          </details>
        ) : null}
      </Field>
      <Field label="Hard part" level={4} className="callout">
        <p className="body">
          <Rich parts={project.hardPart.problem} />
        </p>
        <Field label="Options" level={5}>
          <p className="body">
            <Rich parts={project.hardPart.options} />
          </p>
        </Field>
        <Field label="Chose" level={5}>
          <p className="body">
            <Rich parts={project.hardPart.choice} />
          </p>
        </Field>
      </Field>
      <Field label="Result" level={4}>
        <Points items={project.results} />
      </Field>
      <ul className="tags">
        {project.stack.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {project.flow ? <Flow steps={project.flow} /> : null}
      <div className="row">
        <Walkthrough
          title={project.title}
          src={project.video.src}
          hasVideo={hasVideo}
          transcript={project.video.transcript}
        />
        {project.realTurn ? <RealTurn turn={project.realTurn} /> : null}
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
