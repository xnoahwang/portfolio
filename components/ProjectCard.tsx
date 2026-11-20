/** One project card. Bold phrases stay in the copy record, not in the layout. */

import type { Project } from "@/content/projects";
import type { Segment } from "@/content/profile";
import { MediaSlot } from "./MediaSlot";
import { Watch } from "./Watch";

function Rich({ parts }: { parts: Segment[] }) {
  return (
    <>
      {parts.map((part, index) =>
        part.strong ? <strong key={index}>{part.text}</strong> : <span key={index}>{part.text}</span>,
      )}
    </>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card project" id={project.id}>
      <p className="meta">{project.eyebrow}</p>
      <h3>{project.title}</h3>
      <p className="body">
        <span className="mono label">Problem</span> <Rich parts={project.problem} />
      </p>
      <p className="body">
        <span className="mono label">Approach</span> <Rich parts={project.approach} />
      </p>
      <ul className="tags">
        {project.stack.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className="body">
        <span className="mono label">Result</span> <Rich parts={project.result} />
      </p>
      {project.code ? <pre className="code">{project.code}</pre> : null}
      {project.screenshots.length > 0 ? (
        <div className="shots">
          {project.screenshots.map((shot) => (
            <MediaSlot key={shot.src} src={shot.src} alt={shot.alt} label="Screenshot" />
          ))}
        </div>
      ) : null}
      <div className="row">
        <Watch
          label="Watch"
          title={project.title}
          src={project.video.src}
          transcript={project.video.transcript}
        />
        {project.links.map((link) => (
          <a key={link.href} className="pill" href={link.href} target="_blank" rel="noreferrer noopener">
            {link.label}
          </a>
        ))}
      </div>
    </article>
  );
}
