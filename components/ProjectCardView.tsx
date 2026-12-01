/** Interactive project card: tagline and action links stay visible; Show more reveals the rest. */

"use client";

import { useEffect, useRef, useState } from "react";
import type { Segment } from "@/content/profile";
import type { Project } from "@/content/projects";
import { Field } from "./Field";
import { Flow } from "./Flow";
import { RealTurn } from "./RealTurn";
import { Rich } from "./Rich";
import { Walkthrough } from "./Walkthrough";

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

export function ProjectCardView({ project, hasVideo }: { project: Project; hasVideo: boolean }) {
  const [open, setOpen] = useState(false);
  const moreRef = useRef<HTMLButtonElement>(null);
  const focusMoreAfterCollapse = useRef(false);
  const panelId = `${project.id}-details`;
  const hasActions = hasVideo || Boolean(project.realTurn) || project.links.length > 0;

  useEffect(() => {
    if (!open && focusMoreAfterCollapse.current) {
      moreRef.current?.focus();
      focusMoreAfterCollapse.current = false;
    }
  }, [open]);

  return (
    <article className="card project" id={project.id}>
      <header className="project-head">
        <p className="meta">{project.eyebrow}</p>
        <h3>{project.title}</h3>
        <p className="body tagline">{project.tagline}</p>
        {hasActions ? (
          <div className="row">
            {hasVideo ? (
              <Walkthrough
                title={project.title}
                src={project.video.src}
              />
            ) : null}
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
        ) : null}
        {open ? null : (
          <button
            ref={moreRef}
            type="button"
            className="project-toggle"
            aria-expanded={false}
            aria-controls={panelId}
            aria-label={`Show more about ${project.title}`}
            onClick={() => setOpen(true)}
          >
            Show more
          </button>
        )}
      </header>
      <div id={panelId} hidden={!open} className="project-detail">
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
          <Points items={project.actions} />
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
        <button
          type="button"
          className="project-toggle"
          aria-expanded={true}
          aria-controls={panelId}
          aria-label={`Show less about ${project.title}`}
          onClick={() => {
            focusMoreAfterCollapse.current = true;
            setOpen(false);
          }}
        >
          Show less
        </button>
      </div>
    </article>
  );
}
