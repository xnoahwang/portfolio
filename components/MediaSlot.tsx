/** Optional image. A missing file shows a labeled slot instead of a broken image. */

"use client";

import { useState } from "react";

type Props = {
  src: string;
  alt: string;
  label: string;
};

export function MediaSlot({ src, alt, label }: Props) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className="slot">
        <p className="eyebrow">{label}</p>
        <p className="muted mono">{src}</p>
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="shot" src={src} alt={alt} onError={() => setFailed(true)} />
  );
}
