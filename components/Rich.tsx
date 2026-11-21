/** Renders a copy record's text segments. Bold phrases and inline code stay in the copy, not in the layout. */

import type { Segment } from "@/content/profile";

export function Rich({ parts }: { parts: Segment[] }) {
  return (
    <>
      {parts.map((part, index) => {
        if (part.strong) return <strong key={index}>{part.text}</strong>;
        if (part.code)
          return (
            <code key={index} className="code-inline">
              {part.text}
            </code>
          );
        return <span key={index}>{part.text}</span>;
      })}
    </>
  );
}
