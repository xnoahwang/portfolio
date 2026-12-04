/** "See a real turn" button. Opens a drawer with one real prompt, plan, approval, and delivery with its delta report. */

"use client";

import type { ReactNode } from "react";
import { useRef, useState } from "react";
import type { RealTurn as RealTurnData } from "@/content/realTurn";
import { Drawer } from "./Drawer";
import { Field } from "./Field";
import { Rich } from "./Rich";

/** Top-level drawer section: accent heading (h3 under the drawer h2), then its content. */
function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="turn-section">
      <h3 className="eyebrow">{title}</h3>
      {children}
    </section>
  );
}

export function RealTurn({ turn }: { turn: RealTurnData }) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  return (
    <>
      <button
        ref={buttonRef}
        className="pill"
        type="button"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        See a real turn
      </button>
      <Drawer
        open={open}
        kicker={turn.kicker}
        title={turn.title}
        label={`Real turn: ${turn.title}`}
        closeLabel="Close real turn"
        returnFocusRef={buttonRef}
        onClose={() => setOpen(false)}
      >
        <div className="drawer-body">
          <Field label="About" level={3}>
            <p className="body">
              <Rich parts={turn.context} />
            </p>
          </Field>
          <Section title="Prompt">
            <blockquote className="quote">
              <p className="body">
                <Rich parts={turn.prompt} />
              </p>
            </blockquote>
          </Section>
          <Section title="Plan">
            {turn.plan.intro.map((para, index) => (
              <p key={index} className="body">
                <Rich parts={para} />
              </p>
            ))}
            <div className="subfields">
              {turn.plan.fields.map((field) => (
                <Field key={field.label} label={field.label} level={4}>
                  <p className="body">
                    <Rich parts={field.text} />
                  </p>
                </Field>
              ))}
            </div>
            <p className="body">
              <Rich parts={turn.plan.after} />
            </p>
          </Section>
          <Section title="Approval">
            <blockquote className="quote">
              <p className="body">{turn.approval}</p>
            </blockquote>
          </Section>
          <Section title="Delivered">
            <div className="subfields">
              <Field label="What was done" level={4}>
                {turn.done.map((para, index) => (
                  <p key={index} className="body">
                    <Rich parts={para} />
                  </p>
                ))}
              </Field>
              <Field label="Delta report" level={4}>
                <ul className="points">
                  {turn.delta.map((item, index) => (
                    <li key={index}>
                      <Rich parts={item} />
                    </li>
                  ))}
                </ul>
              </Field>
            </div>
          </Section>
        </div>
      </Drawer>
    </>
  );
}
