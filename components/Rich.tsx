/** Renders a copy record's text segments. Bold phrases stay in the copy, not in the layout. */

import type { Segment } from "@/content/profile";

export function Rich({ parts }: { parts: Segment[] }) {
  return (
    <>
      {parts.map((part, index) =>
        part.strong ? (
          <strong key={index}>{part.text}</strong>
        ) : (
          <span key={index}>{part.text}</span>
        ),
      )}
    </>
  );
}
