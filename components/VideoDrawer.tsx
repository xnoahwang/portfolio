/** Right-edge video drawer. Opens over the page. It does not navigate. */

"use client";

import { useEffect } from "react";

type Props = {
  open: boolean;
  title: string;
  src: string;
  transcript: string;
  onClose: () => void;
};

export function VideoDrawer({ open, title, src, transcript, onClose }: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="drawer-root">
      <button className="drawer-scrim" type="button" aria-label="Close video" onClick={onClose} />
      <aside className="drawer" role="dialog" aria-modal="true" aria-label={title}>
        <header className="drawer-head">
          <p className="eyebrow">{title}</p>
          <button className="pill" type="button" onClick={onClose}>
            Close
          </button>
        </header>
        <video className="drawer-video" controls preload="metadata" src={src}>
          <track kind="descriptions" label="Transcript is below the player" />
        </video>
        <p className="muted drawer-fallback">
          If the player stays empty, add the file at <span className="mono">{src}</span>.
        </p>
        <h3 className="eyebrow">Transcript</h3>
        <p className="body">{transcript}</p>
      </aside>
    </div>
  );
}
