/** Copy helper: turns "plain **bold** and `code`" into segments, so content files read like prose. */

import type { Segment } from "./profile";

export function s(text: string): Segment[] {
  return text
    .split(/(\*\*[^*]+\*\*|`[^`]+`)/)
    .filter((part) => part.length > 0)
    .map((part) => {
      if (part.startsWith("**")) return { text: part.slice(2, -2), strong: true };
      if (part.startsWith("`")) return { text: part.slice(1, -1), code: true };
      return { text: part };
    });
}
