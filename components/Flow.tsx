/** A turn at a glance: each step with a one-line caption. Four across in a wide card, stacked in a narrow one. */

import type { FlowStep } from "@/content/projects";

export function Flow({ steps }: { steps: FlowStep[] }) {
  return (
    <ol className="flow">
      {steps.map((item) => (
        <li key={item.step} className="flow-step">
          <h4 className="label">{item.step}</h4>
          <p className="body">{item.caption}</p>
        </li>
      ))}
    </ol>
  );
}
