/** A labelled block: a small grey heading on its own line with its content below. The one label pattern on the page. */

import type { ReactNode } from "react";

type Props = {
  label: string;
  /** Heading level that keeps the outline valid: h3 under a section h2, h4 under a card h3, h5 inside a card field. */
  level: 3 | 4 | 5;
  className?: string;
  children: ReactNode;
};

export function Field({ label, level, className, children }: Props) {
  const Heading = `h${level}` as const;
  return (
    <div className={className ? `field ${className}` : "field"}>
      <Heading className="label">{label}</Heading>
      {children}
    </div>
  );
}
